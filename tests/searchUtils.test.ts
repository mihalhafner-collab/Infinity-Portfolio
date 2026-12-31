import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeSearchText, formatIsoToDeSearchable, formatAmountSearchable, buildSearchIndexEntry, parseSearchQuery, scoreSearchIndex } from '../src/searchUtils.ts';

const sample = buildSearchIndexEntry({ exactKeys: ['TEST-42'], primary: ['Musterfläche', 'Werkzeug'], secondary: ['Beispielobjekt'], keywords: ['Mai'] });
test('normalizes diacritics and sharp s', () => assert.equal(normalizeSearchText('  Maßfläche  '), 'massflache'));
test('search supports German date and amount formatting', () => {
  assert.ok(formatIsoToDeSearchable('2026-03-05').includes('märz'));
  assert.ok(formatAmountSearchable(12.5).includes('12,50'));
});
test('alternate umlaut spelling matches', () => assert.ok(scoreSearchIndex(parseSearchQuery('Musterflaeche'), sample) > 0));
test('all query terms must match', () => {
  assert.ok(scoreSearchIndex(parseSearchQuery('Werkzeug Mai'), sample) > 0);
  assert.equal(scoreSearchIndex(parseSearchQuery('Werkzeug Unbekannt'), sample), 0);
});
test('identifier search ranks above broad text matches', () => {
  assert.ok(scoreSearchIndex(parseSearchQuery('#TEST-42'), sample) > scoreSearchIndex(parseSearchQuery('Werkzeug'), sample));
});
test('empty query remains usable', () => assert.equal(scoreSearchIndex(parseSearchQuery(''), sample), 1));
