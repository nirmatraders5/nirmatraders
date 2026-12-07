const fs = require('fs');
const path = require('path');

const stampPath = path.join(__dirname, '../public/stamp/nirma_stamp_new.png');
const targetTs = path.join(__dirname, '../src/utils/stampAsset.ts');

const buf = fs.readFileSync(stampPath);
const b64 = buf.toString('base64');
console.log('PNG size:', buf.length, 'Base64 length:', b64.length);

const content = `export const NIRMA_STAMP_BASE64 = "data:image/png;base64,${b64}";\n`;
fs.writeFileSync(targetTs, content, 'utf8');
console.log('Successfully written new stamp asset to stampAsset.ts!');

