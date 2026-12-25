function isValidMobile(number) {
  return /^[6-9]\d{9}$/.test(String(number).trim());
}

function isValidPincode(pin) {
  return /^[1-9][0-9]{5}$/.test(String(pin).trim());
}

function isValidPAN(pan) {
  return /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(String(pan).trim().toUpperCase());
}

function isValidIFSC(ifsc) {
  return /^[A-Z]{4}0[A-Z0-9]{6}$/.test(String(ifsc).trim().toUpperCase());
}

function isValidUPI(upi) {
  return /^[\w.\-]{2,}@[a-zA-Z]{2,}$/.test(String(upi).trim());
}

const GSTIN_CHARS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

// The last character of a GSTIN is calculated from the first 14 (Luhn mod 36).
function gstinCheckChar(first14) {
  let sum = 0;
  for (let i = 0; i < 14; i++) {
    const product = GSTIN_CHARS.indexOf(first14[i]) * (i % 2 === 0 ? 1 : 2);
    sum += Math.floor(product / 36) + (product % 36);
  }
  return GSTIN_CHARS[(36 - (sum % 36)) % 36];
}

// Checks a regular taxpayer's GSTIN: state code (01-38 or 97), PAN,
// registration number, the letter Z and the check character.
// Special registrations (such as TDS, TCS and UIN) use other layouts and return false.
function isValidGSTIN(gstin) {
  const value = String(gstin).trim().toUpperCase();
  if (!/^(0[1-9]|[12][0-9]|3[0-8]|97)[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(value)) {
    return false;
  }
  return gstinCheckChar(value.slice(0, 14)) === value[14];
}

// Verhoeff checksum tables.
const VERHOEFF_MULTIPLY = [
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  [1, 2, 3, 4, 0, 6, 7, 8, 9, 5],
  [2, 3, 4, 0, 1, 7, 8, 9, 5, 6],
  [3, 4, 0, 1, 2, 8, 9, 5, 6, 7],
  [4, 0, 1, 2, 3, 9, 5, 6, 7, 8],
  [5, 9, 8, 7, 6, 0, 4, 3, 2, 1],
  [6, 5, 9, 8, 7, 1, 0, 4, 3, 2],
  [7, 6, 5, 9, 8, 2, 1, 0, 4, 3],
  [8, 7, 6, 5, 9, 3, 2, 1, 0, 4],
  [9, 8, 7, 6, 5, 4, 3, 2, 1, 0]
];
const VERHOEFF_PERMUTE = [
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  [1, 5, 7, 6, 2, 8, 3, 0, 9, 4],
  [5, 8, 0, 3, 7, 9, 6, 1, 4, 2],
  [8, 9, 1, 6, 0, 4, 3, 5, 2, 7],
  [9, 4, 5, 3, 1, 2, 6, 8, 7, 0],
  [4, 2, 8, 6, 5, 7, 3, 9, 0, 1],
  [2, 7, 9, 3, 8, 0, 6, 4, 1, 5],
  [7, 0, 4, 6, 9, 1, 3, 2, 5, 8]
];

function passesVerhoeff(digits) {
  let check = 0;
  for (let i = 0; i < digits.length; i++) {
    const digit = Number(digits[digits.length - 1 - i]);
    check = VERHOEFF_MULTIPLY[check][VERHOEFF_PERMUTE[i % 8][digit]];
  }
  return check === 0;
}

// Checks the format only: 12 digits, not starting with 0 or 1, not the same
// read backwards, with a correct check digit. Groups of four may be separated
// by a space or a hyphen. It cannot tell whether the number was ever issued.
function isValidAadhaarFormat(aadhaar) {
  const value = String(aadhaar).trim();
  if (!/^[2-9]\d{3}[ -]?\d{4}[ -]?\d{4}$/.test(value)) return false;
  const digits = value.replace(/[ -]/g, '');
  if (digits === [...digits].reverse().join('')) return false;
  return passesVerhoeff(digits);
}

module.exports = {
  isValidMobile,
  isValidPincode,
  isValidPAN,
  isValidIFSC,
  isValidUPI,
  isValidGSTIN,
  isValidAadhaarFormat
};
