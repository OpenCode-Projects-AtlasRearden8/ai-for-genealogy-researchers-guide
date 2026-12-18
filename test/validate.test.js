'use strict';
const test = require('node:test');
const assert = require('node:assert');
const path = require('path');
const validate = require('../validate.js');

const root = path.join(__dirname, '..');

test('countWords basic', () => {
  assert.strictEqual(validate.countWords('hello world'), 2);
  assert.strictEqual(validate.countWords(''), 0);
  assert.strictEqual(validate.countWords(' a  b '), 2);
});

test('extractMarkdownLinks filters external and anchors', () => {
  const text = 'See [docs](docs/a.md) and [web](https://example.com) and [anchor](#x) and [mail](mailto:a@b.c)';
  const links = validate.extractMarkdownLinks(text);
  assert.deepStrictEqual(links, ['docs/a.md']);
});

test('totalWordCount at least 3000', () => {
  assert.ok(validate.totalWordCount(root) >= 3000);
});

test('validateProject passes', () => {
  const result = validate.validateProject(root);
  assert.strictEqual(result.ok, true, JSON.stringify(result.errors));
});

test('validateIdea checks labels', () => {
  const errors = validate.validateIdea(root);
  assert.deepStrictEqual(errors, []);
});

test('validateLicense checks copyright', () => {
  const errors = validate.validateLicense(root);
  assert.deepStrictEqual(errors, []);
});

test('validateReadme has usage commands', () => {
  const errors = validate.validateReadme(root);
  assert.deepStrictEqual(errors, []);
});
