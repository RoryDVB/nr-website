// Draaien met: node --test src/lib/concept.test.ts
import test from 'node:test';
import assert from 'node:assert/strict';
import { START, encode, decode, sanitize } from './concept.ts';
import { advies } from '../data/concept-rules.ts';

test('een gedeelde link opent precies hetzelfde concept', () => {
  const c = { ...START, d: ['daluren', 'groepslessen'], n: 9, w: 2 as const, l: 'goud' as const, mo: 'challenge' as const };
  assert.deepEqual(decode(encode(c)), c);
});
test('kapotte of gemanipuleerde links geven een geldig concept of null', () => {
  assert.equal(decode('geen-json'), null);
  assert.deepEqual(sanitize({ n: 99, m: -5, w: 7 as never, l: 'paars' as never }), { ...START, n: 12, m: 15 });
});
test('advies blijft binnen 2 tot 12 systemen en volgt de doelen', () => {
  for (const m of [15, 60, 200]) {
    const a = advies({ d: ['groepslessen'], t: 'fitnessclub', p: 'uitbreiding', m });
    assert.ok(a.n >= 2 && a.n <= 12);
    assert.equal(a.mo, 'groep');
  }
  assert.equal(advies({ d: ['personal-training'], t: 'pt-studio', p: 'uitbreiding', m: 200 }).n, 4);
  assert.equal(advies({ d: ['daluren'], t: 'fysio', p: 'nieuwbouw', m: 60 }).w, 2);
});
