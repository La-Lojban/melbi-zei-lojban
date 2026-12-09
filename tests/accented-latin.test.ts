import assert from 'node:assert/strict';
import { test } from 'node:test';
import { latinToAccentedLatin, preprocess } from '../src/lojban-utils.ts';
import { FONTS, UTF_COPY_FONTS } from '../src/types.ts';

test('moves explicit stress to the vowel nucleus and lowercases the syllable', () => {
  assert.equal(latinToAccentedLatin('dAnlu dAnlU PRAmi COI cAInu .IAn la .UI'),
    'dánlu dánlú prámi cói cáinu ·Ián la ·uí');
  assert.equal(latinToAccentedLatin("prami .ui mi'e .ALis. .djaN. .dja,Un."),
    'prami ·ui mi\'e ·Ális· ·Djan· ·Dja,ún·');
});

test('capitalizes cmevla and spaces their pause dots only at unspaced boundaries', () => {
  assert.equal(latinToAccentedLatin('coi.djan.do .alis..meris.\n  .io'),
    'coi ·Djan· do ·Alis· ·Meris·\n  ·io');
  assert.equal(latinToAccentedLatin('.djan. .alis.djan.\tmeris'), '·Djan· ·Alis· Djan·\tMeris');
  assert.equal(latinToAccentedLatin('mi.ui .i'), 'mi·ui ·i');
});

test('registers the orthography for rendering and copying', () => {
  const font = 'accented-latin';
  assert.ok(FONTS.some(({ value }) => value === font));
  assert.ok(UTF_COPY_FONTS.has(font));
  assert.equal(preprocess({ text: 'coi.la.dJAn.', font }), 'coi·la ·Dján·');
});
