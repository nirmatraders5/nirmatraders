const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

// CRC32 implementation
function crc32(buf) {
  let table = new Int32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[i] = c;
  }
  let c = -1;
  for (let i = 0; i < buf.length; i++) {
    c = table[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ -1) >>> 0;
}

function makeChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const typeAndData = Buffer.concat([typeBuf, data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(typeAndData), 0);
  return Buffer.concat([len, typeAndData, crc]);
}

function encodePNG(width, height, rgbaBuffer) {
  const sig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // 8-bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;
  const ihdrChunk = makeChunk('IHDR', ihdr);

  const stride = 1 + width * 4;
  const scanlines = Buffer.alloc(height * stride);
  for (let y = 0; y < height; y++) {
    const scanlineOffset = y * stride;
    scanlines[scanlineOffset] = 0; // Filter None
    rgbaBuffer.copy(scanlines, scanlineOffset + 1, y * width * 4, (y + 1) * width * 4);
  }

  const idatData = zlib.deflateSync(scanlines, { level: 9 });
  const idatChunk = makeChunk('IDAT', idatData);
  const iendChunk = makeChunk('IEND', Buffer.alloc(0));

  return Buffer.concat([sig, ihdrChunk, idatChunk, iendChunk]);
}

function decodePNG(buf) {
  let idat = [];
  let pos = 8;
  let width = 0, height = 0;
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.slice(pos + 4, pos + 8).toString('ascii');
    if (type === 'IHDR') {
      width = buf.readUInt32BE(pos + 8);
      height = buf.readUInt32BE(pos + 12);
    } else if (type === 'IDAT') {
      idat.push(buf.slice(pos + 8, pos + 8 + len));
    }
    pos += 12 + len;
  }
  const raw = zlib.inflateSync(Buffer.concat(idat));
  const bpp = 4;
  const stride = 1 + width * bpp;
  const imgData = Buffer.alloc(width * height * 4);
  let prevRow = Buffer.alloc(width * 4);

  for (let y = 0; y < height; y++) {
    const filter = raw[y * stride];
    const rowStart = y * stride + 1;
    const currRow = Buffer.alloc(width * 4);

    for (let x = 0; x < width * 4; x++) {
      const rawVal = raw[rowStart + x];
      const a = x >= 4 ? currRow[x - 4] : 0;
      const b = prevRow[x];
      const c = x >= 4 ? prevRow[x - 4] : 0;
      let recon = 0;
      if (filter === 0) recon = rawVal;
      else if (filter === 1) recon = (rawVal + a) & 0xff;
      else if (filter === 2) recon = (rawVal + b) & 0xff;
      else if (filter === 3) recon = (rawVal + Math.floor((a + b) / 2)) & 0xff;
      else if (filter === 4) {
        const p = a + b - c;
        const pa = Math.abs(p - a);
        const pb = Math.abs(p - b);
        const pc = Math.abs(p - c);
        let pr = (pa <= pb && pa <= pc) ? a : ((pb <= pc) ? b : c);
        recon = (rawVal + pr) & 0xff;
      }
      currRow[x] = recon;
    }
    currRow.copy(imgData, y * width * 4);
    currRow.copy(prevRow);
  }
  return { width, height, data: imgData };
}

// Resample / resize buffer with bilinear filtering
function resizeImage(srcData, srcW, srcH, dstW, dstH) {
  const dst = Buffer.alloc(dstW * dstH * 4);
  const xRatio = (srcW - 1) / dstW;
  const yRatio = (srcH - 1) / dstH;

  for (let y = 0; y < dstH; y++) {
    const srcY = y * yRatio;
    const yFloor = Math.floor(srcY);
    const yCeil = Math.min(srcH - 1, Math.ceil(srcY));
    const yWeight = srcY - yFloor;

    for (let x = 0; x < dstW; x++) {
      const srcX = x * xRatio;
      const xFloor = Math.floor(srcX);
      const xCeil = Math.min(srcW - 1, Math.ceil(srcX));
      const xWeight = srcX - xFloor;

      for (let c = 0; c < 4; c++) {
        const p00 = srcData[(yFloor * srcW + xFloor) * 4 + c];
        const p10 = srcData[(yFloor * srcW + xCeil) * 4 + c];
        const p01 = srcData[(yCeil * srcW + xFloor) * 4 + c];
        const p11 = srcData[(yCeil * srcW + xCeil) * 4 + c];

        const top = p00 * (1 - xWeight) + p10 * xWeight;
        const bot = p01 * (1 - xWeight) + p11 * xWeight;
        const val = Math.round(top * (1 - yWeight) + bot * yWeight);
        dst[(y * dstW + x) * 4 + c] = Math.max(0, Math.min(255, val));
      }
    }
  }
  return dst;
}

// Create White-on-Dark version
// Preserves red architectural facet/line, turns black/dark into clean white
function makeWhiteVariant(rgbaData) {
  const out = Buffer.from(rgbaData);
  for (let i = 0; i < out.length; i += 4) {
    const r = out[i], g = out[i + 1], b = out[i + 2], a = out[i + 3];
    if (a > 10) {
      // Check if red
      const isRed = (r > 120 && (r - g) > 40 && (r - b) > 40);
      if (!isRed) {
        // Dark pixels become white, keeping anti-aliasing curve
        // Pure black (0) -> 255. Semi-gray -> high brightness white
        out[i] = 255;
        out[i + 1] = 255;
        out[i + 2] = 255;
        // Keep alpha
      }
    }
  }
  return out;
}

// Create Watermark version (adjust alpha to ~18%)
function makeWatermarkVariant(rgbaData, targetAlphaMultiplier = 0.20) {
  const out = Buffer.from(rgbaData);
  for (let i = 0; i < out.length; i += 4) {
    out[i + 3] = Math.round(out[i + 3] * targetAlphaMultiplier);
  }
  return out;
}

// Create Windows ICO file containing PNG image data
function makeIco(pngBuffer, size = 32) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type 1 = icon
  header.writeUInt16LE(1, 4); // 1 image

  const dir = Buffer.alloc(16);
  dir.writeUInt8(size > 255 ? 0 : size, 0); // width
  dir.writeUInt8(size > 255 ? 0 : size, 1); // height
  dir.writeUInt8(0, 2); // color palette
  dir.writeUInt8(0, 3); // reserved
  dir.writeUInt16LE(1, 4); // color planes
  dir.writeUInt16LE(32, 6); // bits per pixel
  dir.writeUInt32LE(pngBuffer.length, 8); // image size
  dir.writeUInt32LE(22, 12); // image offset (6 + 16)

  return Buffer.concat([header, dir, pngBuffer]);
}

// Main generation pipeline
function run() {
  const sourcePath = 'C:/Users/hrp65/.gemini/antigravity/brain/76b9ec35-b8d8-45ec-b4bf-922dd1e7b8e7/.user_uploaded/media_1794680323724_e5cfafb9.png';
  const projectDir = 'C:/D/nirma trader';
  const logoDir = path.join(projectDir, 'public/logo');
  const publicDir = path.join(projectDir, 'public');

  console.log('Reading source image:', sourcePath);
  const srcFileBuffer = fs.readFileSync(sourcePath);
  const { width: fullW, height: fullH, data: fullData } = decodePNG(srcFileBuffer);
  console.log(`Decoded source: ${fullW}x${fullH}`);

  // 1. Full Logo PNG (Exact source)
  const fullPng = srcFileBuffer;
  fs.writeFileSync(path.join(logoDir, 'logo-full.png'), fullPng);

  // 2. Full Logo White Variant
  const fullWhiteData = makeWhiteVariant(fullData);
  const fullWhitePng = encodePNG(fullW, fullH, fullWhiteData);
  fs.writeFileSync(path.join(logoDir, 'logo-full-white.png'), fullWhitePng);

  // 3. Full Logo SVGs
  const fullBase64 = fullPng.toString('base64');
  const fullWhiteBase64 = fullWhitePng.toString('base64');
  const fullSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${fullW} ${fullH}" width="${fullW}" height="${fullH}">
  <image href="data:image/png;base64,${fullBase64}" width="${fullW}" height="${fullH}" />
</svg>`;
  const fullWhiteSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${fullW} ${fullH}" width="${fullW}" height="${fullH}">
  <image href="data:image/png;base64,${fullWhiteBase64}" width="${fullW}" height="${fullH}" />
</svg>`;
  fs.writeFileSync(path.join(logoDir, 'logo-full.svg'), fullSvg);
  fs.writeFileSync(path.join(logoDir, 'logo-full-white.svg'), fullWhiteSvg);

  // 4. Extract Icon Mark (x: 0..260, y: 0..269)
  // Fit into square canvas of 280x280 with slight breathing room
  const iconCanvasSize = 280;
  const iconW = 260;
  const iconH = 269;
  const offsetX = Math.round((iconCanvasSize - iconW) / 2); // 10
  const offsetY = Math.round((iconCanvasSize - iconH) / 2); // 5

  const iconData = Buffer.alloc(iconCanvasSize * iconCanvasSize * 4);
  for (let y = 0; y < iconH; y++) {
    for (let x = 0; x < iconW; x++) {
      const srcIdx = (y * fullW + x) * 4;
      const dstIdx = ((y + offsetY) * iconCanvasSize + (x + offsetX)) * 4;
      fullData.copy(iconData, dstIdx, srcIdx, srcIdx + 4);
    }
  }

  const iconPng = encodePNG(iconCanvasSize, iconCanvasSize, iconData);
  fs.writeFileSync(path.join(logoDir, 'logo-icon.png'), iconPng);

  const iconWhiteData = makeWhiteVariant(iconData);
  const iconWhitePng = encodePNG(iconCanvasSize, iconCanvasSize, iconWhiteData);
  fs.writeFileSync(path.join(logoDir, 'logo-icon-white.png'), iconWhitePng);

  const iconBase64 = iconPng.toString('base64');
  const iconWhiteBase64 = iconWhitePng.toString('base64');
  const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${iconCanvasSize} ${iconCanvasSize}" width="${iconCanvasSize}" height="${iconCanvasSize}">
  <image href="data:image/png;base64,${iconBase64}" width="${iconCanvasSize}" height="${iconCanvasSize}" />
</svg>`;
  const iconWhiteSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${iconCanvasSize} ${iconCanvasSize}" width="${iconCanvasSize}" height="${iconCanvasSize}">
  <image href="data:image/png;base64,${iconWhiteBase64}" width="${iconCanvasSize}" height="${iconCanvasSize}" />
</svg>`;
  fs.writeFileSync(path.join(logoDir, 'logo-icon.svg'), iconSvg);
  fs.writeFileSync(path.join(logoDir, 'logo-icon-white.svg'), iconWhiteSvg);

  // 5. Favicon and App Icons
  // Favicon SVG
  fs.writeFileSync(path.join(publicDir, 'favicon.svg'), iconSvg);

  // Favicon PNG 64x64
  const fav64Data = resizeImage(iconData, iconCanvasSize, iconCanvasSize, 64, 64);
  const fav64Png = encodePNG(64, 64, fav64Data);
  fs.writeFileSync(path.join(publicDir, 'favicon.png'), fav64Png);

  // Apple Touch Icon 180x180
  const apple180Data = resizeImage(iconData, iconCanvasSize, iconCanvasSize, 180, 180);
  const apple180Png = encodePNG(180, 180, apple180Data);
  fs.writeFileSync(path.join(publicDir, 'apple-touch-icon.png'), apple180Png);

  // Favicon ICO 32x32
  const fav32Data = resizeImage(iconData, iconCanvasSize, iconCanvasSize, 32, 32);
  const fav32Png = encodePNG(32, 32, fav32Data);
  const favIco = makeIco(fav32Png, 32);
  fs.writeFileSync(path.join(publicDir, 'favicon.ico'), favIco);

  // 6. Stacked & Wordmark files
  // logo-stacked can be full logo (fits in landscape/stack)
  fs.writeFileSync(path.join(logoDir, 'logo-stacked.png'), fullPng);
  fs.writeFileSync(path.join(logoDir, 'logo-stacked.svg'), fullSvg);
  fs.writeFileSync(path.join(logoDir, 'logo-stacked-white.png'), fullWhitePng);
  fs.writeFileSync(path.join(logoDir, 'logo-stacked-white.svg'), fullWhiteSvg);

  // logo-wordmark
  const wmStartX = 300;
  const wmW = fullW - wmStartX; // 724
  const wmH = fullH;
  const wmData = Buffer.alloc(wmW * wmH * 4);
  for (let y = 0; y < wmH; y++) {
    for (let x = 0; x < wmW; x++) {
      const srcIdx = (y * fullW + (x + wmStartX)) * 4;
      const dstIdx = (y * wmW + x) * 4;
      fullData.copy(wmData, dstIdx, srcIdx, srcIdx + 4);
    }
  }
  const wmPng = encodePNG(wmW, wmH, wmData);
  fs.writeFileSync(path.join(logoDir, 'logo-wordmark.png'), wmPng);
  const wmBase64 = wmPng.toString('base64');
  fs.writeFileSync(path.join(logoDir, 'logo-wordmark.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${wmW} ${wmH}" width="${wmW}" height="${wmH}"><image href="data:image/png;base64,${wmBase64}" width="${wmW}" height="${wmH}" /></svg>`);

  const wmWhiteData = makeWhiteVariant(wmData);
  const wmWhitePng = encodePNG(wmW, wmH, wmWhiteData);
  fs.writeFileSync(path.join(logoDir, 'logo-wordmark-white.png'), wmWhitePng);
  const wmWhiteBase64 = wmWhitePng.toString('base64');
  fs.writeFileSync(path.join(logoDir, 'logo-wordmark-white.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${wmW} ${wmH}" width="${wmW}" height="${wmH}"><image href="data:image/png;base64,${wmWhiteBase64}" width="${wmW}" height="${wmH}" /></svg>`);

  // 7. Watermarks
  const watermarkData = makeWatermarkVariant(fullData, 0.20);
  const watermarkPng = encodePNG(fullW, fullH, watermarkData);
  fs.writeFileSync(path.join(logoDir, 'logo-watermark-20pct.png'), watermarkPng);
  fs.writeFileSync(path.join(logoDir, 'logo-watermark-baked.png'), watermarkPng);
  fs.writeFileSync(path.join(logoDir, 'logo-watermark-user.png'), watermarkPng);

  // 8. Update src/utils/logoAsset.ts
  const logoAssetTs = `export const NIRMA_LOGO_BASE64 = "data:image/png;base64,${fullBase64}";\n`;
  fs.writeFileSync(path.join(projectDir, 'src/utils/logoAsset.ts'), logoAssetTs);

  // 9. Update src/utils/watermarkAsset.ts
  const watermarkBase64 = watermarkPng.toString('base64');
  const watermarkAssetTs = `export const NIRMA_WATERMARK_BASE64 = "data:image/png;base64,${watermarkBase64}";\n`;
  fs.writeFileSync(path.join(projectDir, 'src/utils/watermarkAsset.ts'), watermarkAssetTs);

  console.log('Successfully generated all logo assets!');
}

run();
