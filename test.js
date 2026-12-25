const test = require('node:test');
const assert = require('node:assert');
const { isValidGSTIN, isValidAadhaarFormat } = require('./index.js');

// Every number here is made up. None is taken from a real person or business.

const GSTIN = '27ABCPE1234F1ZB';
const AADHAAR = '234123412346';

test('accepts well-formed GSTINs', () => {
  for (const value of ['27ABCPE1234F1ZB', '07ABCPE1234FAZ4', '38ABCPE1234F1Z8', '97ABCPE1234F1Z4']) {
    assert.strictEqual(isValidGSTIN(value), true, value);
  }
});

test('ignores case and surrounding spaces in a GSTIN', () => {
  assert.strictEqual(isValidGSTIN(` ${GSTIN.toLowerCase()} `), true);
});

test('rejects every wrong GSTIN check character', () => {
  for (const char of '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ') {
    if (char === GSTIN[14]) continue;
    assert.strictEqual(isValidGSTIN(GSTIN.slice(0, 14) + char), false, char);
  }
});

test('rejects a bad GSTIN structure even when the check character is right', () => {
  // Unknown state codes 00 and 39, registration number 0, and C instead of Z.
  for (const value of ['00ABCPE1234F1ZR', '39ABCPE1234F1Z6', '27ABCPE1234F0ZC', '27ABCPE1234F1CM']) {
    assert.strictEqual(isValidGSTIN(value), false, value);
  }
});

test('rejects GSTINs of the wrong length and non-GSTIN input', () => {
  for (const value of [GSTIN.slice(0, 14), GSTIN + '0', '', null, undefined, 27, {}]) {
    assert.strictEqual(isValidGSTIN(value), false, String(value));
  }
});

test('accepts a well-formed Aadhaar number, plain or in groups of four', () => {
  for (const value of [AADHAAR, 234123412346, '2341 2341 2346', '2341-2341-2346', ` ${AADHAAR} `]) {
    assert.strictEqual(isValidAadhaarFormat(value), true, String(value));
  }
});

test('rejects any single wrong Aadhaar digit', () => {
  for (let i = 0; i < 12; i++) {
    for (const digit of '0123456789') {
      if (digit === AADHAAR[i]) continue;
      const value = AADHAAR.slice(0, i) + digit + AADHAAR.slice(i + 1);
      assert.strictEqual(isValidAadhaarFormat(value), false, value);
    }
  }
});

test('rejects Aadhaar numbers with two neighbouring digits swapped', () => {
  for (let i = 0; i < 11; i++) {
    if (AADHAAR[i] === AADHAAR[i + 1]) continue;
    const value = AADHAAR.slice(0, i) + AADHAAR[i + 1] + AADHAAR[i] + AADHAAR.slice(i + 2);
    assert.strictEqual(isValidAadhaarFormat(value), false, value);
  }
});

test('rejects Aadhaar numbers starting with 0 or 1, and palindromes', () => {
  // These all have a correct check digit, so only the format rules reject them.
  for (const value of ['012341234123', '123412341234', '234574475432']) {
    assert.strictEqual(isValidAadhaarFormat(value), false, value);
  }
});

test('rejects Aadhaar numbers of the wrong length and non-Aadhaar input', () => {
  for (const value of ['23412341234', '2341234123460', '23 41 2341 2346', '2341a3412346', '', null, undefined, {}]) {
    assert.strictEqual(isValidAadhaarFormat(value), false, String(value));
  }
});
