'use strict';
// Single source of truth for the curated 36-entry Composition Atlas (6 categories x 6)
// and the complete 84-ID retirement/integration map from the legacy 120-entry catalog.

const categories = [
  { id: 'placement', label: '配置と分割' },
  { id: 'lines', label: '線と視線誘導' },
  { id: 'space', label: '余白とリズム' },
  { id: 'grouping', label: 'まとまりと知覚' },
  { id: 'depth', label: '奥行きと視点' },
  { id: 'value', label: '明暗とコントラスト' },
];

const curated = [
  // 1. placement (配置と分割)
  {
    id: 'C-001',
    categoryId: 'placement',
    titleJa: '三分割法',
    titleEn: 'Rule of Thirds',
    aliases: ['rule of thirds', 'thirds grid', '3x3 grid', 'off-center', 'power points'],
    integrateIds: ['C-106', 'C-111'],
  },
  {
    id: 'C-002',
    categoryId: 'placement',
    titleJa: '中央構図',
    titleEn: 'Central Composition',
    aliases: ['central composition', 'centered', 'center framing', 'bullseye', 'portrait center'],
    integrateIds: ['C-105'],
  },
  {
    id: 'C-003',
    categoryId: 'placement',
    titleJa: '左右対称',
    titleEn: 'Bilateral Symmetry',
    aliases: ['bilateral symmetry', 'symmetry', 'symmetrical', 'mirror balance', 'axial symmetry'],
    integrateIds: ['C-084'],
  },
  {
    id: 'C-004',
    categoryId: 'placement',
    titleJa: '非対称バランス',
    titleEn: 'Asymmetric Balance',
    aliases: ['asymmetric balance', 'asymmetry', 'visual weight', 'counterbalance', 'dynamic balance'],
    integrateIds: ['C-015', 'C-016'],
  },
  {
    id: 'C-006',
    categoryId: 'placement',
    titleJa: '三角構図',
    titleEn: 'Triangular Composition',
    aliases: ['triangular composition', 'triangle', 'pyramid composition', 'three-point stability'],
    integrateIds: ['C-103'],
  },
  {
    id: 'C-011',
    categoryId: 'placement',
    titleJa: 'フレーム内フレーム',
    titleEn: 'Frame within a Frame',
    aliases: ['frame within a frame', 'natural framing', 'sub-framing', 'portal framing', 'doorway'],
    integrateIds: ['C-046', 'C-074'],
  },

  // 2. lines (線と視線誘導)
  {
    id: 'C-010',
    categoryId: 'lines',
    titleJa: 'リーディングライン',
    titleEn: 'Leading Lines',
    aliases: ['leading lines', 'eye guidance', 'converging path', 'directional line'],
    integrateIds: ['C-045', 'C-079'],
  },
  {
    id: 'C-005',
    categoryId: 'lines',
    titleJa: '対角線構図',
    titleEn: 'Diagonal Flow',
    aliases: ['diagonal flow', 'diagonal composition', 'dynamic diagonal', 'oblique energy'],
    integrateIds: ['C-087'],
  },
  {
    id: 'C-008',
    categoryId: 'lines',
    titleJa: 'S字・曲線構図',
    titleEn: 'S-Curve & Continuity',
    aliases: ['s-curve', 's curve', 'curved flow', 'continuity', 'winding line'],
    integrateIds: ['C-030'],
  },
  {
    id: 'C-007',
    categoryId: 'lines',
    titleJa: '放射状構図',
    titleEn: 'Radial Composition',
    aliases: ['radial composition', 'radial lines', 'sunburst', 'centripetal', 'focal burst'],
    integrateIds: [],
  },
  {
    id: 'C-009',
    categoryId: 'lines',
    titleJa: 'L字・アンカー構図',
    titleEn: 'L-Frame Anchor',
    aliases: ['l-frame', 'l-shape', 'l composition', 'anchor frame', 'corner anchor'],
    integrateIds: [],
  },
  {
    id: 'C-012',
    categoryId: 'lines',
    titleJa: '黄金比・黄金螺旋',
    titleEn: 'Golden Ratio & Spiral',
    aliases: ['golden ratio', 'golden spiral', 'fibonacci spiral', 'phi grid'],
    integrateIds: [],
  },

  // 3. space (余白とリズム)
  {
    id: 'C-014',
    categoryId: 'space',
    titleJa: 'ネガティブスペース',
    titleEn: 'Negative Space',
    aliases: ['negative space', 'white space', 'breathing room', 'minimalist space', 'ma'],
    integrateIds: ['C-018', 'C-082', 'C-115'],
  },
  {
    id: 'C-017',
    categoryId: 'space',
    titleJa: '画面占有率とスケール差',
    titleEn: 'Scale & Dominance',
    aliases: ['scale and dominance', 'subject size', 'fill the frame', 'monumental scale', 'tiny figure'],
    integrateIds: ['C-073', 'C-075', 'C-112'],
  },
  {
    id: 'C-021',
    categoryId: 'space',
    titleJa: '反復とリズム',
    titleEn: 'Repetition & Rhythm',
    aliases: ['repetition', 'rhythm', 'pattern', 'cadence', 'modular intervals'],
    integrateIds: [],
  },
  {
    id: 'C-022',
    categoryId: 'space',
    titleJa: '破調と孤立',
    titleEn: 'Isolation & Break',
    aliases: ['isolation', 'pattern break', 'anomaly', 'focal disruption', 'odd one out'],
    integrateIds: ['C-019', 'C-083'],
  },
  {
    id: 'C-020',
    categoryId: 'space',
    titleJa: '密度の対比',
    titleEn: 'Density Contrast',
    aliases: ['density contrast', 'busy vs quiet', 'visual rest', 'detail clustering'],
    integrateIds: ['C-116'],
  },
  {
    id: 'C-023',
    categoryId: 'space',
    titleJa: '画面端の緊張と視線の余白',
    titleEn: 'Edge Tension & Lead Room',
    aliases: ['edge tension', 'lead room', 'looking room', 'nose room', 'cropping edge'],
    integrateIds: ['C-057', 'C-077', 'C-085'],
  },

  // 4. grouping (まとまりと知覚)
  {
    id: 'C-025',
    categoryId: 'grouping',
    titleJa: '図と地・シルエット分離',
    titleEn: 'Figure-Ground & Silhouette',
    aliases: ['figure-ground', 'silhouette', 'contour clarity', 'shape separation', 'gestalt'],
    integrateIds: ['C-024', 'C-026', 'C-063'],
  },
  {
    id: 'C-027',
    categoryId: 'grouping',
    titleJa: '近接と共通領域',
    titleEn: 'Proximity & Common Region',
    aliases: ['proximity', 'common region', 'gestalt grouping', 'visual clusters', 'card container'],
    integrateIds: ['C-031', 'C-036'],
  },
  {
    id: 'C-028',
    categoryId: 'grouping',
    titleJa: '類同と整列',
    titleEn: 'Similarity & Alignment',
    aliases: ['similarity', 'alignment', 'grid alignment', 'gestalt similarity', 'visual echo'],
    integrateIds: ['C-034'],
  },
  {
    id: 'C-029',
    categoryId: 'grouping',
    titleJa: '閉合と補完',
    titleEn: 'Closure & Occlusion',
    aliases: ['closure', 'occlusion', 'implied shape', 'gestalt closure', 'overlapping forms'],
    integrateIds: ['C-080'],
  },
  {
    id: 'C-013',
    categoryId: 'grouping',
    titleJa: '主題と副題の階層',
    titleEn: 'Primary-Secondary Hierarchy',
    aliases: ['visual hierarchy', 'primary secondary', 'focal order', 'reading order', 'dominance'],
    integrateIds: ['C-035'],
  },
  {
    id: 'C-088',
    categoryId: 'grouping',
    titleJa: '視線リレーと関係性',
    titleEn: 'Eye-Line & Framing Pairs',
    aliases: ['eye-line', 'eyeline', 'gaze relay', 'sightline', 'character framing'],
    integrateIds: ['C-093', 'C-098'],
  },

  // 5. depth (奥行きと視点)
  {
    id: 'C-037',
    categoryId: 'depth',
    titleJa: '一点・二点透視',
    titleEn: 'Linear Perspective',
    aliases: ['linear perspective', 'one-point perspective', 'two-point perspective', 'vanishing point'],
    integrateIds: ['C-038', 'C-039', 'C-100', 'C-102'],
  },
  {
    id: 'C-041',
    categoryId: 'depth',
    titleJa: '前景・中景・背景の層',
    titleEn: 'Spatial Layers',
    aliases: ['spatial layers', 'foreground midground background', 'depth layering', 'three planes'],
    integrateIds: ['C-033', 'C-043', 'C-048', 'C-101'],
  },
  {
    id: 'C-040',
    categoryId: 'depth',
    titleJa: '地平線の高さ',
    titleEn: 'Horizon Placement',
    aliases: ['horizon placement', 'high horizon', 'low horizon', 'sky vs ground ratio'],
    integrateIds: ['C-108'],
  },
  {
    id: 'C-049',
    categoryId: 'depth',
    titleJa: 'ショットサイズ（引きと寄り）',
    titleEn: 'Shot Scale',
    aliases: ['shot scale', 'long shot', 'medium shot', 'close-up', 'framing distance'],
    integrateIds: ['C-050', 'C-051', 'C-094'],
  },
  {
    id: 'C-054',
    categoryId: 'depth',
    titleJa: 'アングル（見上げ・俯瞰）',
    titleEn: 'Camera Angle',
    aliases: ['camera angle', 'low angle', 'high angle', 'bird eye view', 'worm eye view'],
    integrateIds: ['C-052', 'C-053', 'C-055', 'C-113'],
  },
  {
    id: 'C-056',
    categoryId: 'depth',
    titleJa: 'ダッチアングルと遠近誇張',
    titleEn: 'Dutch Tilt & Foreshortening',
    aliases: ['dutch tilt', 'dutch angle', 'canted angle', 'foreshortening', 'wide angle distortion'],
    integrateIds: ['C-047', 'C-060'],
  },

  // 6. value (明暗とコントラスト)
  {
    id: 'C-061',
    categoryId: 'value',
    titleJa: '二値の明暗設計（ノタン）',
    titleEn: 'Notan Value Massing',
    aliases: ['notan', 'value massing', 'two-value study', 'light dark shapes', 'chiaroscuro'],
    integrateIds: ['C-062', 'C-114'],
  },
  {
    id: 'C-067',
    categoryId: 'value',
    titleJa: '局所コントラスト',
    titleEn: 'Focal Contrast',
    aliases: ['focal contrast', 'local contrast', 'contrast hierarchy', 'value focal point'],
    integrateIds: ['C-064'],
  },
  {
    id: 'C-065',
    categoryId: 'value',
    titleJa: 'ローキーとハイキー',
    titleEn: 'Low-Key & High-Key',
    aliases: ['low-key', 'high-key', 'key lighting', 'dark mood', 'bright airy'],
    integrateIds: ['C-066'],
  },
  {
    id: 'C-068',
    categoryId: 'value',
    titleJa: '光源と逆光リムライト',
    titleEn: 'Light Direction & Rim Light',
    aliases: ['rim light', 'backlighting', 'light direction', 'edge light', 'contre-jour'],
    integrateIds: ['C-069'],
  },
  {
    id: 'C-070',
    categoryId: 'value',
    titleJa: '色面配分と一点アクセント',
    titleEn: 'Color Mass & Accent',
    aliases: ['color mass', 'color accent', 'spot color', '70-25-5 rule', 'selective color'],
    integrateIds: ['C-071'],
  },
  {
    id: 'C-072',
    categoryId: 'value',
    titleJa: 'エッジの硬さと大気遠近',
    titleEn: 'Edge Control & Atmospheric Depth',
    aliases: ['edge control', 'atmospheric perspective', 'aerial perspective', 'hard soft edges'],
    integrateIds: ['C-044'],
  },
];

// Additional 24 legacy IDs not explicitly listed in integrateIds -> closest canonical curated ID.
const supplementalRedirects = {
  'C-032': 'C-028',
  'C-042': 'C-037',
  'C-058': 'C-023',
  'C-059': 'C-088',
  'C-076': 'C-011',
  'C-078': 'C-004',
  'C-081': 'C-088',
  'C-086': 'C-008',
  'C-089': 'C-020',
  'C-090': 'C-010',
  'C-091': 'C-004',
  'C-092': 'C-088',
  'C-095': 'C-022',
  'C-096': 'C-021',
  'C-097': 'C-002',
  'C-099': 'C-025',
  'C-104': 'C-013',
  'C-107': 'C-001',
  'C-109': 'C-013',
  'C-110': 'C-001',
  'C-117': 'C-001',
  'C-118': 'C-020',
  'C-119': 'C-061',
  'C-120': 'C-001',
};

const retiredRedirects = { ...supplementalRedirects };
for (const entry of curated) {
  for (const oldId of entry.integrateIds) {
    retiredRedirects[oldId] = entry.id;
  }
}

const curatedById = new Map(curated.map((c) => [c.id, c]));
const curatedIds = curated.map((c) => c.id);

module.exports = {
  categories,
  curated,
  curatedIds,
  curatedById,
  retiredRedirects,
};
