// Editorial covers, pure-abstract 3:2 specimens, and woodblock print artwork metadata.
// Phase 1 curated set: Placement & Grid (C-001, C-002, C-003, C-004, C-006, C-011) + C-005, C-014.
const ink = '#141519',
  graphite = '#4C4F57',
  stone = '#9B9890',
  mist = '#CBC7BC',
  paper = '#ECEAE2',
  red = '#E5391E',
  cobalt = '#2555FF';

function svg(body, background = paper) {
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200" width="300" height="200"><rect width="300" height="200" fill="' +
    background +
    '"/>' +
    body +
    '</svg>'
  );
}

// 100% pure-abstract 3:2 Swiss-graphic thumbnails (no figurative clip-art remnants).
const abstractPaths = {
  // 01 Rule of Thirds: black lower-third band, muted right-third column, vermilion focal disc at (200, 66.7)
  'C-001':
    '<rect x="0" y="133.3" width="300" height="66.7" fill="' +
    ink +
    '"/><rect x="200" y="0" width="100" height="133.3" fill="' +
    mist +
    '" opacity="0.55"/><circle cx="200" cy="66.7" r="24" fill="' +
    red +
    '"/>',
  // 02 Central Composition: monumental centered ink column + vermilion core on exact center axis
  'C-002':
    '<rect x="0" y="168" width="300" height="32" fill="' +
    mist +
    '"/><rect x="114" y="34" width="72" height="134" fill="' +
    ink +
    '"/><circle cx="150" cy="96" r="18" fill="' +
    red +
    '"/>',
  // 03 Bilateral Symmetry: mirrored ink portals flanking exact center axis with tiny vermilion focal core
  'C-003':
    '<rect x="0" y="164" width="300" height="36" fill="' +
    mist +
    '"/><path fill="' +
    ink +
    '" d="M24 28h104v136H94V62H58v102H24Zm148 0h104v136h-34V62h-36v102h-34Z"/><circle cx="150" cy="144" r="10" fill="' +
    red +
    '"/>',
  // 04 Asymmetric Balance: massive left monolith countered by a single distant vermilion disc
  'C-004':
    '<path fill="' +
    ink +
    '" d="M0 0h118l14 200H0Z"/><rect x="122" y="106" width="178" height="4" fill="' +
    mist +
    '"/><circle cx="246" cy="116" r="14" fill="' +
    red +
    '"/>',
  // 05 Diagonal Flow: three weighted diagonal bands ascending ~32deg toward upper-right vermilion disc
  'C-005':
    '<polygon points="-10,170 268,-10 300,-10 300,14 22,200 -10,200" fill="' +
    ink +
    '"/><polygon points="64,200 300,47 300,74 106,200" fill="' +
    graphite +
    '"/><polygon points="154,200 300,105 300,120 178,200" fill="' +
    mist +
    '"/><circle cx="206" cy="60" r="17" fill="' +
    red +
    '"/>',
  // 06 Triangular Composition: broad low ink base weights anchoring a tall vermilion apex
  'C-006':
    '<rect x="0" y="152" width="300" height="48" fill="' +
    mist +
    '"/><polygon points="150,38 168,144 132,144" fill="' +
    red +
    '"/><polygon points="48,164 88,128 114,164" fill="' +
    ink +
    '"/><polygon points="186,164 214,126 254,164" fill="' +
    ink +
    '"/>',
  // 11 Frame within a Frame: heavy ink outer portal framing a luminous paper aperture and vermilion disc
  'C-011':
    '<rect x="0" y="0" width="300" height="200" fill="' +
    ink +
    '"/><rect x="52" y="28" width="196" height="144" fill="' +
    graphite +
    '"/><rect x="78" y="44" width="144" height="112" fill="' +
    paper +
    '"/><rect x="78" y="124" width="144" height="32" fill="' +
    mist +
    '"/><circle cx="164" cy="84" r="14" fill="' +
    red +
    '"/>',
  // 14 Negative Space: pure uninterrupted void with a single geometric vermilion point + tiny ink anchor
  'C-014':
    '<circle cx="236" cy="148" r="11" fill="' +
    red +
    '"/><rect x="252" y="153" width="6" height="6" fill="' +
    ink +
    '"/>',
};

const abstractGuides = {
  'C-001': 'M100 0v200M200 0v200M0 66.7h300M0 133.3h300M172 66.7a28 28 0 1 0 56 0a28 28 0 1 0-56 0',
  'C-002': 'M150 0v200M0 96h300M126 96a24 24 0 1 0 48 0a24 24 0 1 0-48 0',
  'C-003': 'M150 0v200M58 100h184',
  'C-004': 'M150 0v200M62 168h184M150 168l-6 12h12Z',
  'C-005': 'M16 184L256 28M245 26L257 27L252 38',
  'C-006': 'M150 38L68 158H234Z',
  'C-011': 'M52 28h196v144H52ZM78 44h144v112H78Z',
  'C-014': 'M18 18h194v156H18Z',
};

// Unified woodblock / linocut editorial artwork examples with aligned X-RAY overlays.
const woodblockExamples = {
  'C-001': {
    src: '/art/composition/woodblock/C-001.jpg',
    caption: '右1/3の縦ラインに松と朱の太陽を据え、下1/3に岩場の地平線を配置。左2/3の広い紙面が静かな余韻を生む。',
    overlay:
      '<line x1="100" y1="0" x2="100" y2="200" stroke-width="1.1" stroke-dasharray="4 3"/>' +
      '<line x1="200" y1="0" x2="200" y2="200" stroke-width="1.1" stroke-dasharray="4 3"/>' +
      '<line x1="0" y1="66.7" x2="300" y2="66.7" stroke-width="1.1" stroke-dasharray="4 3"/>' +
      '<line x1="0" y1="133.3" x2="300" y2="133.3" stroke-width="1.1" stroke-dasharray="4 3"/>' +
      '<circle cx="200" cy="52" r="26" stroke-width="1.5"/>',
  },
  'C-002': {
    src: '/art/composition/woodblock/C-002.jpg',
    caption: '画面の垂直・水平中心軸に灯籠と朱の丸窓を正対させ、左右に等しい余白を残すことで静謐な威厳をつくる。',
    overlay:
      '<line x1="150" y1="0" x2="150" y2="200" stroke-width="1.2" stroke-dasharray="4 3"/>' +
      '<line x1="0" y1="92" x2="300" y2="92" stroke-width="1.1" stroke-dasharray="4 3"/>' +
      '<circle cx="150" cy="92" r="22" stroke-width="1.5"/>',
  },
  'C-003': {
    src: '/art/composition/woodblock/C-003.jpg',
    caption: '中心軸を境に鳥居・塀・木立を左右鏡写しに組むことで秩序と格式を生み、軸上の小さな朱衣の人物へ視線を集める。',
    overlay:
      '<line x1="150" y1="0" x2="150" y2="200" stroke-width="1.4" stroke-dasharray="4 3"/>' +
      '<circle cx="150" cy="144" r="18" stroke-width="1.4"/>',
  },
  'C-004': {
    src: '/art/composition/woodblock/C-004.jpg',
    caption: '左40%を占める黒の断崖モノリスに対し、中央を広く空けて右端に小さな朱のヨットを1艘だけ置き、距離で重さを釣り合わせた。',
    overlay:
      '<line x1="150" y1="0" x2="150" y2="200" stroke-width="1.1" stroke-dasharray="4 3"/>' +
      '<line x1="62" y1="164" x2="255" y2="164" stroke-width="1.5"/>' +
      '<circle cx="62" cy="164" r="3.5" fill="' +
      cobalt +
      '"/><circle cx="255" cy="164" r="3.5" fill="' +
      cobalt +
      '"/><polygon points="150,164 143,177 157,177" fill="' +
      cobalt +
      '" stroke="none"/>',
  },
  'C-005': {
    src: '/art/composition/woodblock/C-005.jpg',
    caption: '左下から右上へ鋭く駆け上がる階段の対角線が視線を一気に運び、上昇ライン上の朱いコートの人物へ吸い寄せる。',
    overlay:
      '<line x1="16" y1="192" x2="282" y2="12" stroke-width="1.6" stroke-dasharray="5 3"/>' +
      '<polyline points="270,11 283,11 278,23" stroke-width="1.6"/>' +
      '<circle cx="204" cy="48" r="18" stroke-width="1.3"/>',
  },
  'C-006': {
    src: '/art/composition/woodblock/C-006.jpg',
    caption: '中央の背の高い朱の花器を頂点に、手前左右の黒い岩2つが広い底辺を支える安定した三角形を形成している。',
    overlay:
      '<polygon points="150,44 76,154 224,154" stroke-width="1.5" stroke-dasharray="4 3"/>' +
      '<circle cx="150" cy="44" r="5" fill="' +
      cobalt +
      '"/>',
  },
  'C-011': {
    src: '/art/composition/woodblock/C-011.jpg',
    caption: '暗い建築の扉と柱が二重の額縁（フレーム）となり、奥の明るい紙面に浮かぶ朱の太陽と塔へ視線を集中させる。',
    overlay:
      '<rect x="46" y="24" width="208" height="154" stroke-width="1.2" stroke-dasharray="4 3"/>' +
      '<rect x="92" y="40" width="116" height="118" stroke-width="1.4" stroke-dasharray="4 3"/>' +
      '<circle cx="168" cy="84" r="16" stroke-width="1.4"/>',
  },
  'C-014': {
    src: '/art/composition/woodblock/C-014.jpg',
    caption: '画面の約9割を潔い紙の白として残し、細い地平線と右下の朱い傘の旅人だけに絞り込むことで、圧倒的な静けさと存在感を生む。',
    overlay:
      '<rect x="16" y="16" width="176" height="138" stroke-width="1.3" stroke-dasharray="4 3"/>' +
      '<circle cx="223" cy="154" r="24" stroke-width="1.4"/>',
  },
};

const poster = {
  composition: svg(
    '<path d="M-20 217 176 -12h54L59 214Zm124-9L280-12h29L144 213Z" fill="' +
      ink +
      '"/><circle cx="106" cy="57" r="36" fill="' +
      red +
      '"/>',
  ),
  styles: svg(
    '<path d="M80 200V77a70 70 0 0 1 140 0v123" fill="' +
      paper +
      '"/><path d="M100 200V80a50 50 0 0 1 100 0v120" fill="' +
      ink +
      '"/><path d="M119 200V82a31 31 0 0 1 62 0v118" fill="' +
      paper +
      '"/><path d="M138 200V84a12 12 0 0 1 24 0v116" fill="' +
      red +
      '"/>',
    ink,
  ),
  browse: svg(
    Array.from(
      { length: 18 },
      (_, i) =>
        '<path d="M-25 ' +
        (206 - i * 8) +
        ' Q90 ' +
        (8 - i * 9) +
        ' 154 ' +
        (113 - i * 6) +
        'T335 ' +
        (40 - i * 5) +
        '" fill="none" stroke="' +
        ink +
        '" stroke-width="3"/>',
    ).join('') +
      '<circle cx="233" cy="51" r="23" fill="' +
      red +
      '"/>',
  ),
};

const covers = Object.fromEntries(Object.entries(abstractPaths).map(([k, v]) => [k, svg(v)]));

module.exports = {
  covers,
  guides: abstractGuides,
  woodblockExamples,
  poster,
  svg,
  ink,
  paper,
  red,
};
