import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildCombined } from '../atlas/prompt.mjs';
import { directions, finishes } from '../atlas/directions.mjs';
import { selectRows } from '../atlas/list.mjs';
const read = (name) => JSON.parse(readFileSync('dist/catalog/' + name + '.json', 'utf8'));
const { axes } = read('prompt-builder');
const maps = Object.fromEntries(
  Object.entries(axes).map(([axis, v]) => [axis, new Map(v.items.map((i) => [i.id, i]))]),
);
const rows = read('index/search');
for (const [name, , ids] of directions) {
  const hits = selectRows(rows, new URLSearchParams({ q: name }));
  for (const id of ids.split(' '))
    assert(
      hits.some((r) => r.id === id),
      name + ' ' + id,
    );
}
for (const id of Object.keys(finishes))
  assert(
    rows.some((r) => r.section === 'styles' && r.id === id),
    id,
  );
assert(selectRows(rows, new URLSearchParams({ q: '煽り' })).some((r) => r.id === 'A-008'));
let count = 0;
function verify(c, a, p) {
  for (const mode of ['still', 'video', 'tokens', 'ja']) {
    const result = buildCombined({ c, a, p, mode, s: 'a paper crane' }, maps);
    assert(
      !result.empty && result.text.length > 8 && !/undefined|\{subject\}|\{setting\}/.test(result.text),
      [c, a, p, mode].join(' '),
    );
    if (mode === 'ja') for (const id of [c, a, p].filter(Boolean)) assert(result.text.includes(id));
    count++;
  }
}
for (const c of maps.composition.keys()) {
  verify(c, '', '');
  for (const a of maps.angles.keys()) for (const p of maps.poses.keys()) verify(c, a, p);
}
for (const a of maps.angles.keys()) verify('', a, '');
for (const p of maps.poses.keys()) verify('', '', p);
assert.equal(count, (36 * 24 * 24 + 84) * 4);
console.log('PASS', count, 'prompt text cases and curated discovery links');
for (const row of rows.filter((r) => ['poses', 'angles', 'composition', 'knowledge'].includes(r.section))) {
  const doc = read('items' + row.path);
  assert(
    doc.sources?.length && doc.sources.every((s) => s.url && s.scope),
    row.id + ' needs scoped references',
  );
  assert.equal(doc.publicationStatus, 'draft', row.id);
}
console.log('PASS 264 draft records with scoped references (metadata only)');
