# india-dev-utils

Simple validators for Indian developers. No dependencies.

## Install
```bash
npm install github:manirajmadireddy1-ai/india-dev-utils
```

## GSTIN and Aadhaar format

```js
const { isValidGSTIN, isValidAadhaarFormat } = require('india-dev-utils');

isValidGSTIN('27ABCPE1234F1ZB');         // true
isValidGSTIN('27ABCPE1234F1Z0');         // false, wrong check character

isValidAadhaarFormat('2341 2341 2346');  // true
isValidAadhaarFormat('2341 2341 2347');  // false, wrong check digit
```

These functions catch typing mistakes. `true` means the number is correctly formed. It does not mean the number was issued, is active, or belongs to a particular person or business.

- `isValidGSTIN` covers regular taxpayer GSTINs. Special registrations such as TDS, TCS and UIN use other layouts and return `false`.
- `isValidAadhaarFormat` runs on your own machine and sends nothing anywhere. Avoid storing or logging full Aadhaar numbers.

The numbers above are made-up examples.

## Run the tests

```bash
npm test
```
