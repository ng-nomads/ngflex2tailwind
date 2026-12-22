/** Compares the CLI result of every golden case with its saved snapshot. */
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { runCase, listCases } = require('./run-case');

const expectedDir = path.join(__dirname, 'expected');

for (const name of listCases()) {
  test(`golden case: ${name}`, () => {
    const expected = fs.readFileSync(path.join(expectedDir, `${name}.txt`), 'utf8');
    assert.strictEqual(runCase(name), expected);
  });
}
