const test = require('node:test');
const assert = require('node:assert');
const { capitalize, reverse, truncate } = require('../index.js');

test('capitalize uppercases the first letter', () => {
  assert.strictEqual(capitalize('hello'), 'Hello');
});

test('capitalize handles an empty string', () => {
  assert.strictEqual(capitalize(''), '');
});

test('reverse reverses a string', () => {
  assert.strictEqual(reverse('hello'), 'olleh');
});

test('truncate leaves short strings unchanged', () => {
  assert.strictEqual(truncate('hello', 10), 'hello');
});

test('truncate shortens long strings and appends ...', () => {
  assert.strictEqual(truncate('hello world', 5), 'hello...');
});
