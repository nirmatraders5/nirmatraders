import jsPDF from 'jspdf';
import { NIRMA_STAMP_BASE64 } from './stampAsset';

export interface ProformaItem {
  id: string;
  name: string; // e.g. "BED" or "Cement"
  description?: string; // e.g. "General Supply"
  hsn: string; // default "940360" or "72149990"
  quantity: number; // e.g. 1.000
  unit: string; // "NOS" | "TON." | "KG."
  rate: number; // e.g. 3300.000
  per: string; // "NOS" | "TON." | "KG."
  amount: number; // quantity * rate
}

export interface ProformaInvoice {
  id: string;
  invoiceNo: string; // e.g. "639"
  date: string; // e.g. "2026-11-14"
  modeOfPayment: string; // e.g. "SAME DAY"
  referenceNoDate: string;
  otherReferences: string;
  buyersOrderNo: string;
  buyersOrderDate: string;
  dispatchDocNo: string; // e.g. "PO- 1"
  deliveryNote?: string;
  deliveryNoteDate: string;
  dispatchedThrough: string; // e.g. "Road Transport"
  destination: string; // e.g. "Dahej" / "Bharuch"
  termsOfDelivery: string;

  // Consignee (Ship to)
  consigneeName: string;
  consigneeAddress: string;
  consigneeGstin: string;
  consigneeState: string;
  consigneeStateCode: string;

  // Buyer (Bill to)
  buyerName: string;
  buyerAddress: string;
  buyerPhones?: string;
  buyerEmail?: string;
  buyerGstin: string;
  buyerState: string;
  buyerStateCode: string;

  // Line items
  items: ProformaItem[];

  // Charges & Calculations
  itemsSubtotal: number;
  loadingCharges: number;
  taxableValue: number;
  cgstRate: number;
  cgstAmount: number;
  sgstRate: number;
  sgstAmount: number;
  igstRate: number;
  igstAmount: number;
  roundOff: number;
  grandTotal: number;
  totalQuantity: number;
  totalUnit: string;

  // In Words
  amountInWords: string;
  taxAmountInWords: string;

  // Company Details
  companyName: string;
  companyAddress: string;
  companyUdyam: string;
  companyGstin: string;
  companyPan: string;
  companyState: string;
  companyEmail: string;

  // Company Bank Details
  bankHolderName?: string;
  bankName?: string;
  bankAccountNo?: string;
  bankIfsc?: string;

  status: 'draft' | 'sent' | 'approved';
  createdAt: string;
  inquiryId?: string;
}

// Backward compatibility QuotationItem & Quotation interfaces
export interface QuotationItem {
  id: string;
  name: string;
  description?: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  loadingPerUnit: number;
  total: number;
}

export interface Quotation {
  id: string;
  quotationNumber: string;
  date: string;
  validUntil: string;
  inquiryId?: string;
  clientName: string;
  clientCompany: string;
  clientPhone: string;
  clientEmail: string;
  clientAddress: string;
  clientGstin?: string;
  items: QuotationItem[];
  subtotal: number;
  totalLoading: number;
  transportCharges: number;
  discount: number;
  gstRate: number;
  gstAmount: number;
  grandTotal: number;
  notes: string;
  status: 'draft' | 'sent' | 'approved' | 'completed';
  createdAt: string;
}

// Convert Number to Indian Words with Paise support
export function numberToIndianWords(num: number): string {
  if (isNaN(num) || num === 0) return 'INR Zero Only';

  const a = [
    '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
    'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen',
    'Seventeen', 'Eighteen', 'Nineteen'
  ];
  const b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

  function convertGroup(val: number): string {
    let str = '';
    if (val > 19) {
      str += b[Math.floor(val / 10)] + (val % 10 !== 0 ? ' ' + a[val % 10] : '');
    } else {
      str += a[val];
    }
    return str;
  }

  const integerPart = Math.floor(Math.abs(num));
  const decimalPart = Math.round((Math.abs(num) - integerPart) * 100);

  const crore = Math.floor(integerPart / 10000000);
  let rem = integerPart % 10000000;
  const lakh = Math.floor(rem / 100000);
  rem = rem % 100000;
  const thousand = Math.floor(rem / 1000);
  rem = rem % 1000;
  const hundred = Math.floor(rem / 100);
  const ones = rem % 100;

  let words = '';
  if (crore > 0) words += convertGroup(crore) + ' Crore ';
  if (lakh > 0) words += convertGroup(lakh) + ' Lakh ';
  if (thousand > 0) words += convertGroup(thousand) + ' Thousand ';
  if (hundred > 0) words += convertGroup(hundred) + ' Hundred ';
  if (ones > 0) words += convertGroup(ones) + ' ';

  words = words.trim();
  if (!words) words = 'Zero';

  let result = 'INR ' + words;
  if (decimalPart > 0) {
    result += ' and ' + convertGroup(decimalPart) + ' paise';
  }
  result += ' Only';
  return result;
}

// Format Currency with commas in Indian numbering (supports custom decimal places, default 3 for standard invoice)
export function formatIndianNumber(val: number | string, decimals: number = 3): string {
  const num = Number(val);
  if (isNaN(num)) return decimals > 0 ? ('0.' + '0'.repeat(decimals)) : '0';
  const parts = num.toFixed(decimals).split('.');
  let lastThree = parts[0].substring(parts[0].length - 3);
  const otherNumbers = parts[0].substring(0, parts[0].length - 3);
  if (otherNumbers !== '') {
    lastThree = ',' + lastThree;
  }
  const formatted = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + lastThree;
  return decimals > 0 ? `${formatted}.${parts[1]}` : formatted;
}

/**
 * Recalculate all totals, loading charges, CGST, SGST, IGST, Round-off, and Grand Total
 */
export function calculateProformaCalculations(
  items: ProformaItem[],
  loadingCharges: number = 0,
  isInterstate: boolean = false,
  taxRate: number = 18
): {
  itemsSubtotal: number;
  loadingCharges: number;
  taxableValue: number;
  cgstRate: number;
  cgstAmount: number;
  sgstRate: number;
  sgstAmount: number;
  igstRate: number;
  igstAmount: number;
  roundOff: number;
  grandTotal: number;
  totalQuantity: number;
  amountInWords: string;
  taxAmountInWords: string;
} {
  let itemsSubtotal = 0;
  let totalQuantity = 0;

  items.forEach(it => {
    const itAmt = Number(it.quantity || 0) * Number(it.rate || 0);
    itemsSubtotal += itAmt;
    totalQuantity += Number(it.quantity || 0);
  });

  const taxableValue = itemsSubtotal + Number(loadingCharges || 0);

  let cgstRate = 0;
  let cgstAmount = 0;
  let sgstRate = 0;
  let sgstAmount = 0;
  let igstRate = 0;
  let igstAmount = 0;

  if (isInterstate) {
    igstRate = taxRate;
    igstAmount = (taxableValue * igstRate) / 100;
  } else {
    cgstRate = taxRate / 2;
    sgstRate = taxRate / 2;
    cgstAmount = (taxableValue * cgstRate) / 100;
    sgstAmount = (taxableValue * sgstRate) / 100;
  }

  const rawTotal = taxableValue + cgstAmount + sgstAmount + igstAmount;
  const roundedGrandTotal = Math.round(rawTotal);
  const roundOff = Number((roundedGrandTotal - rawTotal).toFixed(2));
  const grandTotal = roundedGrandTotal;

  const totalTax = cgstAmount + sgstAmount + igstAmount;

  return {
    itemsSubtotal: Number(itemsSubtotal.toFixed(2)),
    loadingCharges: Number(Number(loadingCharges || 0).toFixed(2)),
    taxableValue: Number(taxableValue.toFixed(2)),
    cgstRate,
    cgstAmount: Number(cgstAmount.toFixed(2)),
    sgstRate,
    sgstAmount: Number(sgstAmount.toFixed(2)),
    igstRate,
    igstAmount: Number(igstAmount.toFixed(2)),
    roundOff,
    grandTotal,
    totalQuantity: Number(totalQuantity.toFixed(3)),
    amountInWords: numberToIndianWords(grandTotal),
    taxAmountInWords: numberToIndianWords(totalTax)
  };
}

/**
 * Format Current Date in "14-Nov-26" standard invoice format
 */
export function formatProformaDate(dateStr?: string): string {
  const d = dateStr ? new Date(dateStr) : new Date();
  if (isNaN(d.getTime())) return dateStr || '';

  const day = d.getDate().toString().padStart(2, '0');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const month = months[d.getMonth()];
  const year = d.getFullYear().toString().slice(-2);

  return `${day}-${month}-${year}`;
}

/**
 * Build the jsPDF Document with 1:1 Official Company Template
 * Matching the exact "Perfomance Invoice" layout requested by user
 */
export function buildProformaPDFDocument(invoice: ProformaInvoice): jsPDF {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  // A4 Page dimensions: 210 x 297 mm
  // 1. Top Title: "Perfomance Invoice" (Centered at Y = 11mm, above the box)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(0, 0, 0);
  doc.text('Perfomance Invoice', 105, 11, { align: 'center' });

  // 2. Outer Border Box: x = 8, y = 14, width = 194, height = 267 (Ends at Y = 281mm)
  doc.setDrawColor(0, 0, 0);
  doc.setLineWidth(0.35);
  doc.rect(8, 14, 194, 267);

  // ----------------------------------------------------
  // 3. HEADER SECTION (y = 14 to y = 88)
  // ----------------------------------------------------
  // Vertical line separating Left (Company & Client Info) and Right (Metadata Grid) at X = 104
  doc.line(104, 14, 104, 88);

  // 3A. LEFT COLUMN:
  // (a) Company Information (y = 14 to 39.5)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text(invoice.companyName || 'NIRMA TRADERS', 11, 18.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.2);
  doc.text('B-40, Parth Nagar, BHOLAV,', 11, 22);
  doc.text('BHARUCH', 11, 25.5);
  doc.text('GUJARAT', 11, 29);
  doc.text(`GSTIN/UIN: ${invoice.companyGstin || '24AHYPR3827P1ZA'}`, 11, 32.5);
  doc.text(`State Name : ${invoice.companyState || 'Gujarat, Code : 24'}`, 11, 35.5);
  doc.text(`E-Mail : ${invoice.companyEmail || 'navalsingh6309@gmail.com'}`, 11, 38.5);

  // (b) Consignee (Ship to) (y = 39.5 to 63.5)
  doc.line(8, 39.5, 104, 39.5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.text('Consignee (Ship to)', 11, 43.5);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.text(invoice.consigneeName || invoice.buyerName || 'Client Name', 11, 47.5, { maxWidth: 90 });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.2);
  const consigneeAddr = invoice.consigneeAddress || 'Tarabda Falia, Vav, Vagra, Bharuch';
  const cAddrLines = doc.splitTextToSize(consigneeAddr, 90);
  if (cAddrLines.length > 0) doc.text(cAddrLines[0], 11, 51.5);
  if (cAddrLines.length > 1) doc.text(cAddrLines[1], 11, 55);

  doc.text(`GSTIN/UIN       : ${invoice.consigneeGstin || invoice.buyerGstin || '24AWHPG2115P1ZK'}`, 11, 58.5);
  doc.text(`State Name     : ${invoice.consigneeState || 'Gujarat, Code : 24'}`, 11, 61.8);

  // (c) Buyer (Bill to) (y = 63.5 to 88)
  doc.line(8, 63.5, 104, 63.5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.text('Buyer (Bill to)', 11, 67.5);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.text(invoice.buyerName || 'Client Name', 11, 71.5, { maxWidth: 90 });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.2);
  const buyerAddr = invoice.buyerAddress || 'Tarabda Falia, Vav, Vagra, Bharuch';
  const bAddrLines = doc.splitTextToSize(buyerAddr, 90);
  if (bAddrLines.length > 0) doc.text(bAddrLines[0], 11, 75.5);
  if (bAddrLines.length > 1) doc.text(bAddrLines[1], 11, 79);

  doc.text(`GSTIN/UIN       : ${invoice.buyerGstin || '24AWHPG2115P1ZK'}`, 11, 82.5);
  doc.text(`State Name     : ${invoice.buyerState || 'Gujarat, Code : 24'}`, 11, 86);

  // 3B. RIGHT COLUMN: 7-Row Metadata Grid (y = 14 to 88)
  // Subdivided at x = 153 for rows 1 to 6
  doc.line(153, 14, 153, 77.5);
  doc.line(104, 24.5, 202, 24.5);
  doc.line(104, 35, 202, 35);
  doc.line(104, 45.5, 202, 45.5);
  doc.line(104, 56, 202, 56);
  doc.line(104, 66.5, 202, 66.5);
  doc.line(104, 77.5, 202, 77.5);

  function drawCell(x: number, y: number, label: string, val: string, isBold: boolean = true) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.8);
    doc.text(label, x + 2, y + 3.8);
    if (val) {
      doc.setFont('helvetica', isBold ? 'bold' : 'normal');
      doc.setFontSize(7.8);
      doc.text(val, x + 2, y + 8);
    }
  }

  drawCell(104, 14, 'Invoice No.', invoice.invoiceNo || '639');
  drawCell(153, 14, 'Dated', formatProformaDate(invoice.date));
  drawCell(104, 24.5, 'Delivery Note', invoice.deliveryNote || '');
  drawCell(153, 24.5, 'Mode/Terms of Payment', invoice.modeOfPayment || 'SAME DAY');
  drawCell(104, 35, 'Reference No. & Date.', invoice.referenceNoDate || '');
  drawCell(153, 35, 'Other References', invoice.otherReferences || '');
  drawCell(104, 45.5, 'Buyer’s Order No.', invoice.buyersOrderNo || '');
  drawCell(153, 45.5, 'Dated', formatProformaDate(invoice.buyersOrderDate || invoice.date));
  drawCell(104, 56, 'Dispatch Doc No.', invoice.dispatchDocNo || 'PO- 1');
  drawCell(153, 56, 'Delivery Note Date', invoice.deliveryNoteDate || '');
  drawCell(104, 66.5, 'Dispatched through', invoice.dispatchedThrough || 'Road Transport');
  drawCell(153, 66.5, 'Destination', invoice.destination || 'Dahej');
  drawCell(104, 77.5, 'Terms of Delivery', invoice.termsOfDelivery || invoice.buyersOrderNo || '');

  // ----------------------------------------------------
  // 4. MAIN LINE ITEMS TABLE (y = 88 to 175)
  // ----------------------------------------------------
  doc.line(8, 88, 202, 88);
  doc.line(8, 95.5, 202, 95.5);

  // Column vertical lines:
  // x = 8, 15, 104, 124, 148, 168, 178, 202
  const colLines = [15, 104, 124, 148, 168, 178];
  colLines.forEach(x => doc.line(x, 88, x, 169));

  // Table Column Headers
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.8);
  doc.text('Sl', 11.5, 91.5, { align: 'center' });
  doc.text('No.', 11.5, 94.5, { align: 'center' });
  doc.text('Description of Goods', 59.5, 92.5, { align: 'center' });
  doc.text('HSN/SAC', 114, 92.5, { align: 'center' });
  doc.text('Quantity', 136, 92.5, { align: 'center' });
  doc.text('Rate', 158, 92.5, { align: 'center' });
  doc.text('per', 173, 92.5, { align: 'center' });
  doc.text('Amount', 190, 92.5, { align: 'center' });

  // Render Line items
  let curY = 101;
  invoice.items.forEach((item, idx) => {
    if (curY > 140) return;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.text((idx + 1).toString(), 11.5, curY, { align: 'center' });

    doc.setFont('helvetica', 'bold');
    doc.text(item.name.toUpperCase(), 17, curY, { maxWidth: 84 });

    if (item.description) {
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(6.8);
      doc.text(item.description, 17, curY + 3.5, { maxWidth: 84 });
    }

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.text(item.hsn || '940360', 114, curY, { align: 'center' });

    doc.setFont('helvetica', 'bold');
    doc.text(`${formatIndianNumber(item.quantity, 3)} ${item.unit || 'NOS'}`, 146, curY, { align: 'right' });

    doc.setFont('helvetica', 'normal');
    doc.text(formatIndianNumber(item.rate, 3), 166, curY, { align: 'right' });
    doc.text(item.per || item.unit || 'NOS', 173, curY, { align: 'center' });

    doc.setFont('helvetica', 'bold');
    doc.text(formatIndianNumber(item.amount, 3), 200, curY, { align: 'right' });

    curY += item.description ? 8 : 6;
  });

  // Taxes & Charges inside the table body (below items)
  let taxY = Math.max(curY + 4, 128);

  // Loading charges (if any)
  if (invoice.loadingCharges > 0) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.text('Loading & Unloading Charges', 102, taxY, { align: 'right' });
    doc.text(formatIndianNumber(invoice.loadingCharges, 3), 200, taxY, { align: 'right' });
    taxY += 5.5;
  }

  // CGST & SGST (or IGST)
  if (invoice.igstAmount > 0) {
    doc.setFont('helvetica', 'bolditalic');
    doc.setFontSize(7.5);
    doc.text(`IGST ${invoice.igstRate}%`, 102, taxY, { align: 'right' });
    doc.setFont('helvetica', 'normal');
    doc.text(`${invoice.igstRate} %`, 173, taxY, { align: 'center' });
    doc.setFont('helvetica', 'bold');
    doc.text(formatIndianNumber(invoice.igstAmount, 3), 200, taxY, { align: 'right' });
    taxY += 5.5;
  } else {
    doc.setFont('helvetica', 'bolditalic');
    doc.setFontSize(7.5);
    doc.text(`CGST ${invoice.cgstRate}%`, 102, taxY, { align: 'right' });
    doc.setFont('helvetica', 'normal');
    doc.text(`${invoice.cgstRate} %`, 173, taxY, { align: 'center' });
    doc.setFont('helvetica', 'bold');
    doc.text(formatIndianNumber(invoice.cgstAmount, 3), 200, taxY, { align: 'right' });
    taxY += 5.5;

    doc.setFont('helvetica', 'bolditalic');
    doc.text(`SGST ${invoice.sgstRate}%`, 102, taxY, { align: 'right' });
    doc.setFont('helvetica', 'normal');
    doc.text(`${invoice.sgstRate} %`, 173, taxY, { align: 'center' });
    doc.setFont('helvetica', 'bold');
    doc.text(formatIndianNumber(invoice.sgstAmount, 3), 200, taxY, { align: 'right' });
    taxY += 5.5;
  }

  // Round Off (if any)
  if (invoice.roundOff !== 0) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.text('Round Off', 102, taxY, { align: 'right' });
    const roundOffStr = invoice.roundOff < 0 ? `(-)${Math.abs(invoice.roundOff).toFixed(3)}` : `(+) ${invoice.roundOff.toFixed(3)}`;
    doc.text(roundOffStr, 200, taxY, { align: 'right' });
  }

  // Table Total Row (y = 169 to 175)
  doc.line(8, 169, 202, 169);
  doc.line(8, 175, 202, 175);
  // Vertical column dividers through total row
  doc.line(124, 169, 124, 175);
  doc.line(148, 169, 148, 175);
  doc.line(178, 169, 178, 175);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.text('Total', 120, 173.5, { align: 'right' });

  doc.setFont('helvetica', 'bold');
  doc.text(`${formatIndianNumber(invoice.totalQuantity, 3)} ${invoice.totalUnit || 'NOS'}`, 146, 173.5, { align: 'right' });
  doc.text(`₹ ${formatIndianNumber(invoice.grandTotal, 3)}`, 200, 173.5, { align: 'right' });

  // ----------------------------------------------------
  // 5. AMOUNT IN WORDS (y = 175 to 184)
  // ----------------------------------------------------
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.8);
  doc.text('Amount Chargeable (in words)', 11, 178.5);
  doc.text('E. & O.E', 200, 178.5, { align: 'right' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.8);
  doc.text(invoice.amountInWords || numberToIndianWords(invoice.grandTotal), 11, 182.5, { maxWidth: 188 });
  doc.line(8, 184, 202, 184);

  // ----------------------------------------------------
  // 6. HSN / SAC TAX BREAKDOWN TABLE (y = 184 to 207)
  // ----------------------------------------------------
  doc.line(8, 189, 202, 189); // sub-header divider
  doc.line(8, 193, 202, 193); // header bottom line
  doc.line(8, 201, 202, 201); // tax rows bottom line
  doc.line(8, 207, 202, 207); // total tax row bottom line

  // Vertical column lines in tax table:
  // x = 44, 76, 118, 160 (from y=184 to 207)
  // x = 94, 136 (from y=189 to 207)
  [44, 76, 118, 160].forEach(x => doc.line(x, 184, x, 207));
  [94, 136].forEach(x => doc.line(x, 189, x, 207));

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.8);
  doc.text('HSN/SAC', 26, 188.5, { align: 'center' });
  doc.text('Taxable', 60, 187, { align: 'center' });
  doc.text('Value', 60, 190.5, { align: 'center' });

  if (invoice.igstAmount > 0) {
    doc.text('Integrated Tax', 118, 188.5, { align: 'center' });
    doc.text('Rate', 97, 192, { align: 'center' });
    doc.text('Amount', 139, 192, { align: 'center' });
  } else {
    doc.text('CGST', 97, 188.5, { align: 'center' });
    doc.text('Rate', 85, 192, { align: 'center' });
    doc.text('Amount', 106, 192, { align: 'center' });

    doc.text('SGST/UTGST', 139, 188.5, { align: 'center' });
    doc.text('Rate', 127, 192, { align: 'center' });
    doc.text('Amount', 148, 192, { align: 'center' });
  }

  doc.text('Total', 181, 187, { align: 'center' });
  doc.text('Tax Amount', 181, 190.5, { align: 'center' });

  // Tax Row values
  const totalTaxAmount = invoice.cgstAmount + invoice.sgstAmount + invoice.igstAmount;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.2);
  doc.text(invoice.items[0]?.hsn || '940360', 11, 198);
  doc.text(formatIndianNumber(invoice.taxableValue, 3), 74, 198, { align: 'right' });

  if (invoice.igstAmount > 0) {
    doc.text(`${invoice.igstRate}%`, 97, 198, { align: 'center' });
    doc.text(formatIndianNumber(invoice.igstAmount, 3), 158, 198, { align: 'right' });
  } else {
    doc.text(`${invoice.cgstRate}%`, 85, 198, { align: 'center' });
    doc.text(formatIndianNumber(invoice.cgstAmount, 3), 116, 198, { align: 'right' });

    doc.text(`${invoice.sgstRate}%`, 127, 198, { align: 'center' });
    doc.text(formatIndianNumber(invoice.sgstAmount, 3), 158, 198, { align: 'right' });
  }
  doc.text(formatIndianNumber(totalTaxAmount, 3), 200, 198, { align: 'right' });

  // Tax Total Row
  doc.setFont('helvetica', 'bold');
  doc.text('Total', 26, 205, { align: 'center' });
  doc.text(formatIndianNumber(invoice.taxableValue, 3), 74, 205, { align: 'right' });
  if (invoice.igstAmount > 0) {
    doc.text(formatIndianNumber(invoice.igstAmount, 3), 158, 205, { align: 'right' });
  } else {
    doc.text(formatIndianNumber(invoice.cgstAmount, 3), 116, 205, { align: 'right' });
    doc.text(formatIndianNumber(invoice.sgstAmount, 3), 158, 205, { align: 'right' });
  }
  doc.text(formatIndianNumber(totalTaxAmount, 3), 200, 205, { align: 'right' });

  // ----------------------------------------------------
  // 7. TAX AMOUNT IN WORDS (y = 207 to 214)
  // ----------------------------------------------------
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.8);
  doc.text('Tax Amount (in words)  : ', 11, 211.5);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text(invoice.taxAmountInWords || numberToIndianWords(totalTaxAmount), 44, 211.5);
  doc.line(8, 214, 202, 214);

  // ----------------------------------------------------
  // 8. BOTTOM SECTION (y = 214 to 281)
  // ----------------------------------------------------
  // Vertical divider between Left (Declaration) and Right (Bank & Signatory) at x = 104
  doc.line(104, 214, 104, 281);

  // LEFT: Declaration
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.8);
  doc.text('Declaration', 11, 218.5);
  doc.setFontSize(6.5);
  doc.text('1. Good Once Sold Will Not Be Taken Back.', 11, 223);
  doc.text('2. Payment Of Bill Should Be Made Against', 11, 227);
  doc.text('Delivery By Cash/Bank At Par A/C.', 11, 231);
  doc.text('Payee Cheque Only.', 11, 235);
  doc.text('3. Subject to Bharuch Jurisdiction', 11, 240);
  doc.text('E.&.O.E.', 11, 245);

  // RIGHT: Bank Details (y = 214 to 239)
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.8);
  doc.text("Company's Bank Details", 106, 218.5);

  doc.setFontSize(6.8);
  doc.text("A/c Holder's Name  : ", 106, 223);
  doc.setFont('helvetica', 'bold');
  doc.text(invoice.bankHolderName || 'NIRMA TRADERS', 138, 223);

  doc.setFont('helvetica', 'normal');
  doc.text('Bank Name               : ', 106, 227);
  doc.setFont('helvetica', 'bold');
  doc.text(invoice.bankName || 'BANK OF BARODA', 138, 227);

  doc.setFont('helvetica', 'normal');
  doc.text('A/c No.                    : ', 106, 231);
  doc.setFont('helvetica', 'bold');
  doc.text(invoice.bankAccountNo || '26050200000569', 138, 231);

  doc.setFont('helvetica', 'normal');
  doc.text('Branch & IFS Code  : ', 106, 235);
  doc.setFont('helvetica', 'bold');
  doc.text(invoice.bankIfsc || 'DAHEJ & BARB0DAHEJX', 138, 235);

  // Horizontal divider dividing bank details and signature
  doc.line(104, 239, 202, 239);

  // RIGHT: Signatory Box (y = 239 to 281)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text(`for ${invoice.companyName || 'NIRMA TRADERS'}`, 200, 244, { align: 'right' });

  // Embedded User Official Stamp
  try {
    doc.addImage(NIRMA_STAMP_BASE64, 'PNG', 152, 246, 35, 26.1);
  } catch (err) {
    console.warn('Could not add stamp image:', err);
  }

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.2);
  doc.text('Authorised Signatory', 200, 276, { align: 'right' });

  // 9. Bottom exterior text
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.8);
  doc.text('This is a Computer Generated Invoice', 105, 286, { align: 'center' });

  return doc;
}

/**
 * Generate and Download Official PROFORMA INVOICE PDF File
 */
export function generateProformaInvoicePDF(invoice: ProformaInvoice): void {
  const doc = buildProformaPDFDocument(invoice);
  const cleanInvNo = (invoice.invoiceNo || '639').replace(/[^a-zA-Z0-9_-]/g, '_');
  const cleanClient = (invoice.buyerName || 'Client').replace(/[^a-zA-Z0-9_-]/g, '_').substring(0, 30);
  const fileName = `Perfomance_Invoice_${cleanInvNo}_${cleanClient}.pdf`;

  try {
    const rawDataUri = doc.output('datauristring');
    const dataUri = rawDataUri.replace('filename=generated.pdf', `filename=${fileName}`);
    const downloadAnchor = document.createElement('a');
    downloadAnchor.style.display = 'none';
    downloadAnchor.href = dataUri;
    downloadAnchor.download = fileName;
    downloadAnchor.setAttribute('download', fileName);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();

    setTimeout(() => {
      if (document.body.contains(downloadAnchor)) {
        document.body.removeChild(downloadAnchor);
      }
    }, 1500);
  } catch (err) {
    console.warn('Data URI download fallback to doc.save:', err);
    doc.save(fileName);
  }
}

/**
 * Open Proforma Invoice directly in a new browser tab for immediate view/print
 */
export function openProformaPDFInNewTab(invoice: ProformaInvoice): void {
  const doc = buildProformaPDFDocument(invoice);
  const pdfBlob = doc.output('blob');
  const blobUrl = URL.createObjectURL(pdfBlob);
  const win = window.open(blobUrl, '_blank');
  if (!win) {
    doc.save(`Perfomance_Invoice_${invoice.invoiceNo || '639'}.pdf`);
  }
}

// Legacy PDF Generator for backward compatibility
export function generateQuotationPDF(quote: Quotation): void {
  const proformaItems: ProformaItem[] = quote.items.map(item => ({
    id: item.id,
    name: item.name,
    description: item.description || '',
    hsn: '940360',
    quantity: item.quantity,
    unit: item.unit.toUpperCase() === 'KG' ? 'KG.' : (item.unit.toUpperCase() === 'TON' ? 'TON.' : 'NOS'),
    rate: item.unitPrice,
    per: item.unit.toUpperCase() === 'KG' ? 'KG.' : (item.unit.toUpperCase() === 'TON' ? 'TON.' : 'NOS'),
    amount: item.quantity * item.unitPrice
  }));

  const calcs = calculateProformaCalculations(
    proformaItems,
    quote.totalLoading || 0,
    false,
    quote.gstRate || 18
  );

  const proforma: ProformaInvoice = {
    id: quote.id,
    invoiceNo: quote.quotationNumber.replace(/^SS\/EST\/\d+\//, '') || '639',
    date: quote.date,
    modeOfPayment: 'SAME DAY',
    referenceNoDate: '',
    otherReferences: '',
    buyersOrderNo: quote.clientPhone || '9724316439',
    buyersOrderDate: quote.date,
    dispatchDocNo: 'PO- 1',
    deliveryNoteDate: '',
    dispatchedThrough: 'Road Transport',
    destination: 'Dahej',
    termsOfDelivery: quote.clientPhone || '9724316439',
    consigneeName: quote.clientCompany || quote.clientName,
    consigneeAddress: quote.clientAddress || 'Dahej Site, Gujarat',
    consigneeGstin: quote.clientGstin || '24AWHPG2115P1ZK',
    consigneeState: 'Gujarat, Code : 24',
    consigneeStateCode: '24',
    buyerName: quote.clientCompany || quote.clientName,
    buyerAddress: quote.clientAddress || 'Dahej Site, Gujarat',
    buyerPhones: quote.clientPhone ? `M - ${quote.clientPhone}` : 'M - 9724316439',
    buyerEmail: quote.clientEmail,
    buyerGstin: quote.clientGstin || '24AWHPG2115P1ZK',
    buyerState: 'Gujarat, Code : 24',
    buyerStateCode: '24',
    items: proformaItems,
    itemsSubtotal: calcs.itemsSubtotal,
    loadingCharges: calcs.loadingCharges,
    taxableValue: calcs.taxableValue,
    cgstRate: calcs.cgstRate,
    cgstAmount: calcs.cgstAmount,
    sgstRate: calcs.sgstRate,
    sgstAmount: calcs.sgstAmount,
    igstRate: calcs.igstRate,
    igstAmount: calcs.igstAmount,
    roundOff: calcs.roundOff,
    grandTotal: calcs.grandTotal,
    totalQuantity: calcs.totalQuantity,
    totalUnit: proformaItems[0]?.unit || 'NOS',
    amountInWords: calcs.amountInWords,
    taxAmountInWords: calcs.taxAmountInWords,
    companyName: 'NIRMA TRADERS',
    companyAddress: 'B-40, Parth Nagar, BHOLAV, BHARUCH, GUJARAT',
    companyUdyam: 'UDYAM-GJ-06-0040252',
    companyGstin: '24AHYPR3827P1ZA',
    companyPan: 'AHYPR3827P',
    companyState: 'Gujarat, Code : 24',
    companyEmail: 'navalsingh6309@gmail.com',
    bankHolderName: 'NIRMA TRADERS',
    bankName: 'BANK OF BARODA',
    bankAccountNo: '26050200000569',
    bankIfsc: 'DAHEJ & BARB0DAHEJX',
    status: quote.status === 'completed' ? 'approved' : quote.status,
    createdAt: quote.createdAt,
    inquiryId: quote.inquiryId
  };

  generateProformaInvoicePDF(proforma);
}
