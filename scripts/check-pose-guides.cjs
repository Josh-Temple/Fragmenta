// Pose & Gesture Atlas schema, category balance, AI prompt spec, cross-links, and SVG checks.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const source = JSON.parse(fs.readFileSync(path.join(root, 'data/pose-guides.json'), 'utf8'));
const comp = JSON.parse(fs.readFileSync(path.join(root, 'data/composition-guides.json'), 'utf8'));
const angles = JSON.parse(fs.readFileSync(path.join(root, 'data/camera-angles.json'), 'utf8'));
const { poseArt, poseThumb, poseGuide } = require('../atlas/pose-art.cjs');

function assert(ok, msg) {
  if (!ok) throw Error('PoseGuides: ' + msg);
}

assert(source.schemaVersion === 1 && source.kind === 'pose-guides', 'metadata');
assert(source.categories.length === 4, 'expected 4 categories');
assert(source.guides.length === 24, 'expected 24 curated pose entries');
assert(new Set(source.guides.map((g) => g.id)).size === 24, 'duplicate IDs');

const cats = new Set(source.categories.map((c) => c.id));
const compIds = new Set(comp.guides.map((g) => g.id));
const angleIds = new Set(angles.guides.map((g) => g.id));
for (const cat of source.categories) {
  assert(
    source.guides.filter((g) => g.categoryId === cat.id).length === 6,
    'expected 6 entries in category: ' + cat.id,
  );
}

for (const g of source.guides) {
  const pair = require('../atlas/pose-plates/' + g.id + '.json');
  assert(pair.example.src !== pair.comparison.src, 'identical poses: ' + g.id);
  for (const [variant, plate] of Object.entries(pair)) {
    const bytes = Buffer.from(plate.src, 'base64');
    assert(bytes.toString('ascii', 8, 12) === 'WEBP' && bytes.readUInt32LE(4) + 8 === bytes.length, 'invalid WebP: ' + g.id);
    assert(/^M[MLH0-9 ,.-]+$/.test(plate.guide) && poseArt(g, variant).includes(plate.src), 'invalid plate: ' + g.id);
  }
  assert(cats.has(g.categoryId), 'unknown category: ' + g.id);
  assert(typeof g.titleJa === 'string' && g.titleJa.length >= 3, 'missing titleJa: ' + g.id);
  assert(typeof g.titleEn === 'string' && g.titleEn.length >= 3, 'missing titleEn: ' + g.id);
  assert(Array.isArray(g.aliases) && g.aliases.length >= 2, 'missing aliases: ' + g.id);
  assert(
    [g.definition, g.whyItWorks, g.changed, g.example, g.contrast, g.aiInstruction].every(
      (s) => typeof s === 'string' && s.length >= 10,
    ),
    'incomplete text fields: ' + g.id,
  );
  assert(Array.isArray(g.useCases) && g.useCases.length >= 2, 'missing useCases: ' + g.id);
  assert(Array.isArray(g.pitfalls) && g.pitfalls.length >= 2, 'missing pitfalls: ' + g.id);
  assert(Array.isArray(g.relatedCompositionIds) && g.relatedCompositionIds.length >= 1, 'missing relatedCompositionIds: ' + g.id);
  assert(Array.isArray(g.relatedAngleIds) && g.relatedAngleIds.length >= 1, 'missing relatedAngleIds: ' + g.id);
  for (const cid of g.relatedCompositionIds) assert(compIds.has(cid), 'unknown composition link ' + cid + ' in ' + g.id);
  for (const aid of g.relatedAngleIds) assert(angleIds.has(aid), 'unknown angle link ' + aid + ' in ' + g.id);
  assert(g.aiPromptSpec?.primaryTokens?.length >= 3, 'missing primaryTokens: ' + g.id);
  assert(g.aiPromptSpec?.avoidTokens?.length >= 2, 'missing avoidTokens: ' + g.id);
  assert(typeof g.aiPromptSpec?.templates?.stillEn === 'string' && g.aiPromptSpec.templates.stillEn.length >= 20, 'missing stillEn: ' + g.id);
  assert(typeof g.aiPromptSpec?.templates?.videoEn === 'string' && g.aiPromptSpec.templates.videoEn.length >= 20, 'missing videoEn: ' + g.id);
  assert(poseArt(g, 'example').includes('<svg') && poseArt(g, 'comparison').includes('<svg'), 'missing SVG artwork: ' + g.id);
  assert(poseThumb(g).includes('<svg') && poseGuide(g).length > 5, 'missing thumb/guide: ' + g.id);
}

console.log('PASS: 24 pose entries / 4 categories, 48 comparison SVGs + X-RAY guides, AI prompt specs, composition & angle cross-links');
