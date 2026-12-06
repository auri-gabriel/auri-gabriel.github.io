import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

test('localized route sources exist', () => {
  assert.equal(existsSync('src/pages/[lang]/index.astro'), true);
  assert.equal(existsSync('src/pages/index.astro'), true);
});

test('deployment keeps the custom domain', () => {
  assert.equal(readFileSync('CNAME', 'utf8').trim(), 'aurigabriel.com');
});

test('localized content remains available', () => {
  assert.equal(existsSync('src/i18n/locales/en.json'), true);
  assert.equal(existsSync('src/i18n/locales/pt.json'), true);
});
