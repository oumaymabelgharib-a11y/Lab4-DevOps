const test = require('node:test');
const assert = require('node:assert/strict');
const { add, multiply } = require('./index.js');

test('add(2, 3) = 5', () => {
  assert.strictEqual(add(2, 3), 5);
});

test('multiply(4, 5) = 20', () => {
  assert.strictEqual(multiply(4, 5), 20);
});

test('add(-3, 3) = 0', () => {
  assert.strictEqual(add(-3, 3), 0);
});

test('multiply(7, 0) = 0', () => {
  assert.strictEqual(multiply(7, 0), 0);
});

test('multiply(-4, -5) = 20', () => {
  assert.strictEqual(multiply(-4, -5), 20);
});
