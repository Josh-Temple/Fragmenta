// Composition guide schema, geometry, editorial fields and route consistency.
// The illustrations are editorial schematics, not validated examples.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const source = JSON.parse(read('data/composition-guides.json'));
const { build } = require('./composition/build.cjs');
const { curatedIds } = require('./composition/curated36.cjs');
function assert(ok, msg) { if (!ok) throw Error('Composition: ' + msg); }
assert(source.schemaVersion === 2 && source.status === 'draft_unreviewed', 'metadata');
assert(source.guides.length === 36, 'expected 36 curated composition entries');
assert(new Set(source.guides.map(g => g.id)).size === 36, 'duplicate IDs');
assert(curatedIds.every(id => source.guides.some(g => g.id === id)), 'curated inventory');
assert(source.categories.length === 6, 'expected 6 categories');
assert(source.kind === 'composition-guides', 'unexpected catalog kind');
const cats = new Set(source.categories.map(g => g.id));
assert(cats.size === 6, 'duplicate categories');
for (const cat of source.categories)
  assert(source.guides.filter(g => g.categoryId === cat.id).length === 6, 'expected 6 entries in category: ' + cat.id);

// Authored source modules in scripts/composition/entries/*.cjs + curated36.cjs must stay in sync with the JSON.
const { text: builtText, authored } = build();
assert(authored === 36, 'expected 36 curated authored entries, got ' + authored);
assert(read('data/composition-guides.json') === builtText, 'data/composition-guides.json is out of sync with scripts/composition/build.cjs');

const validColor = (c, allowNone = false) =>
  Number.isInteger(c) && (c >= 0 && c <= 7 || (allowNone && c === -1));

function checkShape(shape, label) {
  assert(Array.isArray(shape) && ['rect', 'circle', 'line', 'poly', 'text', 'path'].includes(shape[0]), 'unknown shape: ' + label);
  const type = shape[0];
  if (type === 'rect') {
    const [, x, y, w, h, color] = shape;
    assert(shape.length === 6 && [x, y, w, h].every(Number.isFinite) && w > 0 && h > 0 && validColor(color, true),
      'invalid rectangle geometry: ' + label);
  } else if (type === 'circle') {
    const [, x, y, r, color] = shape;
    assert(shape.length === 5 && [x, y, r].every(Number.isFinite) && r > 0 && validColor(color),
      'invalid circle geometry: ' + label);
  } else if (type === 'line') {
    const [, x, y, x2, y2, color, width] = shape;
    assert(shape.length === 7 && [x, y, x2, y2, width].every(Number.isFinite) && width > 0 && validColor(color),
      'invalid line geometry: ' + label);
  } else if (type === 'text') {
    const [, x, y, caption, color, fontSize] = shape;
    assert(shape.length === 6 && typeof caption === 'string' && caption.trim().length > 0 &&
      caption.length <= 16 && [x, y, fontSize].every(Number.isFinite) &&
      fontSize >= 7 && fontSize <= 18 && validColor(color),
      'invalid text geometry: ' + label);
  } else if (type === 'poly') {
    const [, coords, color] = shape;
    const pairs = String(coords).trim().split(/\s+/).map(pair => pair.split(',').map(Number));
    assert(shape.length === 3 && pairs.length >= 3 &&
      pairs.every(pair => pair.length === 2 && pair.every(Number.isFinite)) && validColor(color),
      'invalid polygon geometry: ' + label);
  } else if (type === 'path') {
    const [, d, fill, stroke, width] = shape;
    assert(shape.length >= 5 && shape.length <= 6 && typeof d === 'string' && d.trim().length > 0 &&
      validColor(fill, true) && validColor(stroke, true) && Number.isFinite(width) && width >= 0,
      'invalid path geometry: ' + label);
  }
}

for (const guide of source.guides) {
  assert(cats.has(guide.categoryId), 'unknown category: ' + guide.id);
  assert(typeof guide.titleJa === 'string' && guide.titleJa.length >= 3, 'missing title: ' + guide.id);
  assert(typeof guide.titleEn === 'string' && guide.titleEn.length >= 3, 'missing English title: ' + guide.id);
  assert(Array.isArray(guide.aliases) && guide.aliases.length >= 2, 'missing English aliases: ' + guide.id);
  assert([guide.definition, guide.whyItWorks, guide.example, guide.contrast, guide.comparisonPoint, guide.aiInstruction]
    .every(s => typeof s === 'string' && s.length >= 15), 'incomplete editorial guidance: ' + guide.id);
  assert(typeof guide.changed === 'string' && guide.changed.length >= 6, 'missing changed variable: ' + guide.id);
  assert(Array.isArray(guide.useCases) && guide.useCases.length >= 2, 'missing useCases: ' + guide.id);
  assert(Array.isArray(guide.pitfalls) && guide.pitfalls.length >= 2, 'missing pitfalls: ' + guide.id);
  assert(guide.aiPromptSpec && Array.isArray(guide.aiPromptSpec.primaryTokens) && guide.aiPromptSpec.primaryTokens.length >= 3,
    'missing aiPromptSpec.primaryTokens: ' + guide.id);
  assert(Array.isArray(guide.aiPromptSpec.avoidTokens) && guide.aiPromptSpec.avoidTokens.length >= 2,
    'missing aiPromptSpec.avoidTokens: ' + guide.id);
  assert(typeof guide.aiPromptSpec.templates?.stillEn === 'string' && guide.aiPromptSpec.templates.stillEn.length >= 20,
    'missing aiPromptSpec.templates.stillEn: ' + guide.id);
  assert(typeof guide.aiPromptSpec.templates?.videoEn === 'string' && guide.aiPromptSpec.templates.videoEn.length >= 20,
    'missing aiPromptSpec.templates.videoEn: ' + guide.id);
  assert(typeof guide.aiPromptSpec.templates?.jaGuide === 'string' && guide.aiPromptSpec.templates.jaGuide.length >= 12,
    'missing aiPromptSpec.templates.jaGuide: ' + guide.id);
  assert(guide.reviewStatus === 'draft_unreviewed' && guide.evidenceStatus === 'not_checked', 'draft status: ' + guide.id);
  for (const v of ['example', 'comparison']) {
    const diagram = guide.diagram[v];
    assert(Array.isArray(diagram) && diagram.length > 0, 'empty ' + v + ' diagram: ' + guide.id);
    for (const sh of diagram) checkShape(sh, guide.id + '/' + v);
    const guidesLayer = guide.diagram.guides?.[v];
    assert(Array.isArray(guidesLayer) && guidesLayer.length > 0, 'empty ' + v + ' guides: ' + guide.id);
    for (const sh of guidesLayer) checkShape(sh, guide.id + '/guides/' + v);
  }
  const sameSource = JSON.stringify(guide.diagram.example) === JSON.stringify(guide.diagram.comparison);
  assert(!sameSource, 'comparison must differ: ' + guide.id);
  for (const id of guide.sourceIds) assert(Object.hasOwn(source.sources, id), 'unknown source: ' + id);
  assert(guide.relatedLegacyIds.every(id => id.startsWith('idea-')), 'legacy ref prefix: ' + guide.id);
}

const app = read('App.tsx'), listing = read('pages/KnowledgeBase.tsx');
assert(app.includes('path="/composition"') && listing.includes('to="/composition"'), 'composition link and route missing');
assert(read('pages/Composition.tsx').includes('CompositionDiagram'), 'visual comparison missing');
assert(read('scripts/export-knowledge.cjs').includes('composition-guides.json'), 'public export missing');
assert(read('pages/Composition.tsx').includes('guide.comparisonPoint'), 'comparison point not rendered');
assert(read('pages/Composition.tsx').includes('guide.diagramNote'), 'diagram limitation not rendered');
assert(read('components/CompositionDiagram.tsx').includes("if (kind === 'text')"), 'text annotation renderer missing');
assert(read('components/CompositionDiagram.tsx').includes("if (kind === 'path')"), 'path renderer missing');
assert(read('pages/Composition.tsx').includes('composition-atlas-title'), 'atlas view missing');

for (const [id, ref] of Object.entries(source.sources)) {
  const url = new URL(ref.url);
  assert(url.protocol === 'https:' && !url.username && !url.password &&
    url.hostname !== 'localhost' && !url.hostname.endsWith('.localhost'), 'unsafe source: ' + id);
}

const at = id => source.guides.find(g => g.id === id);
assert(at('C-012')?.diagramNote?.length >= 28, 'missing limitation on C-012');
assert(at('C-012').sourceIds.includes('golden-ratio-review'), 'missing scoped evidence: C-012/golden-ratio-review');

const vp037 = at('C-037').diagram.comparison.filter(s => s[0] === 'line').map(s => s[3] + ',' + s[4]);
assert(new Set(vp037).size > 1, 'C-037 comparison must not converge to one vanishing point');

console.log('PASS: 36 curated schemaVersion 2 guides / 6 categories, 72 diagrams + guides, English aliases, source sync, route and export hook');
