const test = require('node:test');
const assert = require('node:assert');
const { capitalize, reverse } = require('../index.js');

test('capitalize uppercases the first letter', () => {
  assert.strictEqual(capitalize('hello'), 'Hello');
});

test('capitalize handles an empty string', () => {
  assert.strictEqual(capitalize(''), '');
});

test('reverse reverses a string', () => {
  assert.strictEqual(reverse('hello'), 'olleh');
});
