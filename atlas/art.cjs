// Editorial covers, pure-abstract 3:2 specimens, and woodblock print artwork metadata.
// Curated set (36 / 36):
//   1. Placement & Grid (6):   C-001, C-002, C-003, C-004, C-006, C-011
//   2. Lines & Flow (6):       C-005, C-007, C-008, C-009, C-010, C-012
//   3. Space & Rhythm (6):     C-014, C-017, C-020, C-021, C-022, C-023
//   4. Grouping & Gestalt (6): C-013, C-025, C-027, C-028, C-029, C-088
//   5. Depth & Camera (6):     C-037, C-040, C-041, C-049, C-054, C-056
//   6. Value & Contrast (6):   C-061, C-065, C-067, C-068, C-070, C-072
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

const radialSpokes = Array.from(
  { length: 24 },
  (_, i) =>
    '<path d="M150 100 360 95 360 105Z" fill="' +
    ink +
    '" transform="rotate(' +
    (i * 360) / 24 +
    ' 150 100)"/>',
).join('');

const densityCluster = [
  [0, 0, 42, 34, ink],
  [46, 0, 32, 24, graphite],
  [82, 0, 48, 28, ink],
  [0, 38, 28, 44, graphite],
  [32, 38, 52, 30, ink],
  [88, 32, 38, 36, stone],
  [0, 86, 48, 38, ink],
  [52, 72, 34, 48, graphite],
  [90, 72, 42, 30, ink],
  [0, 128, 36, 40, stone],
  [40, 124, 54, 44, ink],
  [98, 106, 30, 52, graphite],
  [0, 172, 62, 28, ink],
  [66, 172, 44, 28, graphite],
  [114, 162, 24, 38, ink],
]
  .map(([x, y, w, h, f]) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"/>')
  .join('');

const rhythmBars = Array.from(
  { length: 7 },
  (_, i) => '<rect x="' + (28 + i * 38) + '" y="22" width="16" height="156" fill="' + ink + '"/>',
).join('');

const breakBlocks = [0, 1, 2, 3, 4, 5]
  .map((i) => {
    const x = 30 + i * 44;
    if (i === 4) {
      return (
        '<rect x="' +
        x +
        '" y="58" width="22" height="84" fill="' +
        red +
        '" transform="rotate(11 ' +
        (x + 11) +
        ' 100)"/>'
      );
    }
    return '<rect x="' + x + '" y="58" width="22" height="84" fill="' + ink + '"/>';
  })
  .join('');

// 100% pure-abstract 3:2 Swiss-graphic thumbnails (no figurative clip-art remnants).
const abstractPaths = {
  // 1. Placement & Grid
  'C-001':
    '<rect x="0" y="133.3" width="300" height="66.7" fill="' +
    ink +
    '"/><rect x="200" y="0" width="100" height="133.3" fill="' +
    mist +
    '" opacity="0.55"/><circle cx="200" cy="66.7" r="24" fill="' +
    red +
    '"/>',
  'C-002':
    '<rect x="0" y="168" width="300" height="32" fill="' +
    mist +
    '"/><rect x="114" y="34" width="72" height="134" fill="' +
    ink +
    '"/><circle cx="150" cy="96" r="18" fill="' +
    red +
    '"/>',
  'C-003':
    '<rect x="0" y="164" width="300" height="36" fill="' +
    mist +
    '"/><path fill="' +
    ink +
    '" d="M24 28h104v136H94V62H58v102H24Zm148 0h104v136h-34V62h-36v102h-34Z"/><circle cx="150" cy="144" r="10" fill="' +
    red +
    '"/>',
  'C-004':
    '<path fill="' +
    ink +
    '" d="M0 0h118l14 200H0Z"/><rect x="122" y="106" width="178" height="4" fill="' +
    mist +
    '"/><circle cx="246" cy="116" r="14" fill="' +
    red +
    '"/>',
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

  // 2. Lines & Flow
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
  'C-007':
    radialSpokes +
    '<circle cx="150" cy="100" r="34" fill="' +
    paper +
    '"/><circle cx="150" cy="100" r="20" fill="' +
    red +
    '"/>',
  'C-008':
    '<path d="M-12 214 C196 172 256 128 136 104 C28 82 72 34 228 24" fill="none" stroke="' +
    ink +
    '" stroke-width="32" stroke-linecap="round"/><circle cx="232" cy="24" r="12" fill="' +
    red +
    '"/>',
  'C-009':
    '<path fill="' +
    ink +
    '" d="M0 0h52v148h248v52H0Z"/><rect x="52" y="124" width="248" height="24" fill="' +
    mist +
    '" opacity="0.65"/><circle cx="222" cy="56" r="18" fill="' +
    red +
    '"/>',
  'C-010':
    '<polygon points="0,200 186,84 214,84 300,200" fill="' +
    mist +
    '"/><polygon points="0,200 0,164 186,84 82,200" fill="' +
    ink +
    '"/><polygon points="300,200 228,200 214,84 300,164" fill="' +
    ink +
    '"/><circle cx="200" cy="68" r="13" fill="' +
    red +
    '"/>',
  'C-012':
    '<rect x="0" y="0" width="185" height="200" fill="' +
    mist +
    '" opacity="0.45"/><path d="M0 200 A185 185 0 0 1 185 15 A114 114 0 0 1 299 129 A70 70 0 0 1 229 199 A44 44 0 0 1 185 155 A28 28 0 0 1 213 127" fill="none" stroke="' +
    ink +
    '" stroke-width="18" stroke-linecap="round"/><circle cx="212" cy="128" r="12" fill="' +
    red +
    '"/>',

  // 3. Space & Rhythm
  'C-014':
    '<circle cx="236" cy="148" r="11" fill="' +
    red +
    '"/><rect x="252" y="153" width="6" height="6" fill="' +
    ink +
    '"/>',
  'C-017':
    '<rect x="0" y="164" width="300" height="36" fill="' +
    mist +
    '"/><rect x="18" y="0" width="234" height="164" fill="' +
    ink +
    '"/><circle cx="135" cy="176" r="6" fill="' +
    red +
    '"/>',
  'C-020':
    densityCluster +
    '<circle cx="232" cy="104" r="11" fill="' +
    red +
    '"/>',
  'C-021':
    '<rect x="0" y="72" width="300" height="12" fill="' +
    red +
    '"/>' +
    rhythmBars,
  'C-022':
    '<rect x="0" y="128" width="300" height="30" fill="' +
    mist +
    '" opacity="0.65"/>' +
    breakBlocks,
  'C-023':
    '<rect x="0" y="166" width="300" height="34" fill="' +
    mist +
    '"/><rect x="0" y="18" width="30" height="148" fill="' +
    ink +
    '"/><circle cx="38" cy="72" r="11" fill="' +
    red +
    '"/>',

  // 4. Grouping & Gestalt
  'C-013':
    '<rect x="0" y="164" width="300" height="36" fill="' +
    ink +
    '"/><rect x="34" y="24" width="84" height="140" fill="' +
    red +
    '"/><rect x="184" y="88" width="56" height="76" fill="' +
    mist +
    '"/><rect x="248" y="116" width="34" height="48" fill="' +
    graphite +
    '"/>',
  'C-025':
    '<path fill="' +
    ink +
    '" d="M0 0H108C108 38 78 56 78 88C78 118 112 134 112 164C112 180 102 192 92 200H0ZM300 0H192C192 38 222 56 222 88C222 118 188 134 188 164C188 180 198 192 208 200H300Z"/><circle cx="150" cy="88" r="24" fill="' +
    red +
    '"/>',
  'C-027':
    '<rect x="20" y="42" width="108" height="116" fill="' +
    mist +
    '"/><rect x="172" y="42" width="108" height="116" fill="' +
    mist +
    '"/><circle cx="56" cy="82" r="15" fill="' +
    ink +
    '"/><circle cx="92" cy="86" r="15" fill="' +
    ink +
    '"/><circle cx="74" cy="118" r="15" fill="' +
    ink +
    '"/><circle cx="234" cy="86" r="20" fill="' +
    red +
    '"/><circle cx="204" cy="126" r="12" fill="' +
    ink +
    '"/>',
  'C-028':
    '<rect x="0" y="166" width="300" height="34" fill="' +
    mist +
    '"/><rect x="24" y="24" width="252" height="8" fill="' +
    ink +
    '"/><rect x="36" y="32" width="8" height="134" fill="' +
    ink +
    '"/><rect x="146" y="32" width="8" height="134" fill="' +
    ink +
    '"/><rect x="256" y="32" width="8" height="134" fill="' +
    ink +
    '"/><rect x="74" y="46" width="36" height="36" fill="' +
    red +
    '"/><rect x="190" y="46" width="36" height="36" fill="' +
    red +
    '"/>',
  'C-029':
    '<rect x="0" y="160" width="300" height="40" fill="' +
    mist +
    '"/><circle cx="198" cy="100" r="52" fill="' +
    red +
    '"/><polygon points="0,36 112,72 198,92 198,164 0,164" fill="' +
    ink +
    '"/>',
  'C-088':
    '<rect x="0" y="168" width="300" height="32" fill="' +
    mist +
    '"/><rect x="44" y="48" width="22" height="120" fill="' +
    ink +
    '"/><polygon points="66,76 92,86 66,96" fill="' +
    ink +
    '"/><rect x="234" y="48" width="22" height="120" fill="' +
    ink +
    '"/><rect x="234" y="68" width="22" height="24" fill="' +
    red +
    '"/>',

  // 5. Depth & Camera
  'C-037':
    '<polygon points="0,0 132,76 132,126 0,200" fill="' +
    ink +
    '"/><polygon points="300,0 168,76 168,126 300,200" fill="' +
    ink +
    '"/><polygon points="0,200 132,126 168,126 300,200" fill="' +
    mist +
    '"/><rect x="142" y="92" width="16" height="18" fill="' +
    red +
    '"/>',
  'C-040':
    '<rect x="0" y="160" width="300" height="40" fill="' +
    ink +
    '"/><rect x="74" y="44" width="226" height="10" fill="' +
    mist +
    '"/><path d="M174 160 A28 28 0 0 1 230 160 Z" fill="' +
    red +
    '"/>',
  'C-041':
    '<polygon points="108,160 212,48 300,98 300,200 108,200" fill="' +
    mist +
    '" opacity="0.65"/><polygon points="54,200 214,104 300,152 300,200" fill="' +
    stone +
    '"/><rect x="196" y="76" width="34" height="32" fill="' +
    red +
    '"/><polygon points="0,0 112,0 92,118 140,200 0,200" fill="' +
    ink +
    '"/>',
  'C-049':
    '<polygon points="0,56 96,104 150,92 216,108 300,48 300,200 0,200" fill="' +
    mist +
    '"/><polygon points="0,68 84,132 134,200 0,200" fill="' +
    ink +
    '"/><polygon points="300,62 216,136 166,200 300,200" fill="' +
    ink +
    '"/><circle cx="150" cy="172" r="7" fill="' +
    red +
    '"/>',
  'C-054':
    '<rect x="0" y="176" width="300" height="24" fill="' +
    mist +
    '"/><polygon points="44,176 118,32 182,32 256,176" fill="' +
    ink +
    '"/><polygon points="118,32 182,32 192,50 108,50" fill="' +
    red +
    '"/>',
  'C-056':
    '<g transform="rotate(17 150 100)"><rect x="-40" y="-40" width="380" height="280" fill="' +
    ink +
    '"/><rect x="134" y="18" width="96" height="148" fill="' +
    paper +
    '"/><rect x="-40" y="156" width="380" height="44" fill="' +
    mist +
    '"/><rect x="158" y="114" width="18" height="42" fill="' +
    red +
    '"/></g>',

  // 6. Value & Contrast
  'C-061':
    '<path fill="' +
    ink +
    '" d="M0 78H78V34H154V138H236L252 200H0Z"/><rect x="86" y="88" width="38" height="58" fill="' +
    paper +
    '"/><circle cx="176" cy="136" r="10" fill="' +
    red +
    '"/>',
  'C-067':
    '<rect x="0" y="0" width="300" height="200" fill="' +
    mist +
    '"/><rect x="16" y="64" width="66" height="104" fill="' +
    stone +
    '"/><rect x="96" y="48" width="70" height="120" fill="' +
    stone +
    '" opacity="0.65"/><rect x="242" y="28" width="58" height="140" fill="' +
    stone +
    '" opacity="0.75"/><rect x="0" y="168" width="300" height="32" fill="' +
    stone +
    '"/><rect x="176" y="54" width="76" height="114" fill="' +
    ink +
    '"/><rect x="194" y="72" width="40" height="96" fill="' +
    paper +
    '"/><circle cx="218" cy="102" r="10" fill="' +
    red +
    '"/>',
  'C-065':
    '<rect x="0" y="0" width="300" height="200" fill="' +
    ink +
    '"/><rect x="0" y="152" width="300" height="48" fill="' +
    graphite +
    '" opacity="0.35"/><polygon points="94,42 114,52 212,152 162,152" fill="' +
    paper +
    '"/><ellipse cx="187" cy="152" rx="34" ry="11" fill="' +
    paper +
    '"/><rect x="174" y="143" width="26" height="12" fill="' +
    red +
    '"/>',
  'C-068':
    '<rect x="0" y="0" width="300" height="200" fill="' +
    ink +
    '"/><rect x="0" y="168" width="300" height="32" fill="' +
    graphite +
    '" opacity="0.45"/><path d="M138 168 L158 76 L190 48 L222 76 L236 168 Z" fill="' +
    ink +
    '" stroke="' +
    paper +
    '" stroke-width="6" stroke-linejoin="miter"/><path d="M148 54 L190 36 L232 54" fill="none" stroke="' +
    paper +
    '" stroke-width="4.5"/><rect x="160" y="58" width="7" height="24" fill="' +
    red +
    '"/>',
  'C-070':
    '<rect x="0" y="0" width="300" height="96" fill="' +
    ink +
    '"/><polygon points="94,0 206,0 184,74 116,74" fill="' +
    paper +
    '"/><rect x="0" y="96" width="300" height="104" fill="' +
    mist +
    '"/><rect x="34" y="116" width="232" height="66" fill="' +
    stone +
    '" opacity="0.55"/><circle cx="186" cy="108" r="13" fill="' +
    red +
    '"/>',
  'C-072':
    '<polygon points="88,76 184,58 300,72 300,200 88,200" fill="' +
    mist +
    '" opacity="0.5"/><polygon points="62,108 168,88 300,104 300,200 62,200" fill="' +
    mist +
    '"/><polygon points="44,142 192,118 300,132 300,200 44,200" fill="' +
    stone +
    '"/><polygon points="106,200 300,126 300,200" fill="' +
    ink +
    '"/><rect x="0" y="0" width="96" height="58" fill="' +
    ink +
    '"/><rect x="64" y="116" width="32" height="84" fill="' +
    red +
    '"/><rect x="0" y="138" width="64" height="16" fill="' +
    red +
    '"/>',
};

const abstractGuides = {
  // 1. Placement & Grid
  'C-001': 'M100 0v200M200 0v200M0 66.7h300M0 133.3h300M172 66.7a28 28 0 1 0 56 0a28 28 0 1 0-56 0',
  'C-002': 'M150 0v200M0 96h300M126 96a24 24 0 1 0 48 0a24 24 0 1 0-48 0',
  'C-003': 'M150 0v200M58 100h184',
  'C-004': 'M150 0v200M62 168h184M150 168l-6 12h12Z',
  'C-006': 'M150 38L68 158H234Z',
  'C-011': 'M52 28h196v144H52ZM78 44h144v112H78Z',
  // 2. Lines & Flow
  'C-005': 'M16 184L256 28M245 26L257 27L252 38',
  'C-007': 'M0 100h300M150 0v200M116 100a34 34 0 1 0 68 0a34 34 0 1 0-68 0',
  'C-008': 'M-12 214C196 172 256 128 136 104C28 82 72 34 228 24',
  'C-009': 'M52 0v148h248M68 16h216v116H68Z',
  'C-010': 'M0 184L200 68M300 184L200 68M182 68a18 18 0 1 0 36 0a18 18 0 1 0-36 0',
  'C-012': 'M185 0v200M185 124h115M0 200A185 185 0 0 1 185 15A114 114 0 0 1 299 129',
  // 3. Space & Rhythm
  'C-014': 'M18 18h194v156H18Z',
  'C-017': 'M18 0h234v164H18ZM123 176a12 12 0 1 0 24 0a12 12 0 1 0-24 0',
  'C-020': 'M144 0v200M162 20h120v160H162Z',
  'C-021': 'M36 16v168M74 16v168M112 16v168M150 16v168M188 16v168M226 16v168M264 16v168',
  'C-022': 'M20 100h260M204 48h36v104h-36Z',
  'C-023': 'M56 72h226M270 64l12 8l-12 8',
  // 4. Grouping & Gestalt
  'C-013': 'M34 24h84v140H34ZM184 88h56v76h-56ZM118 94L184 126',
  'C-025': 'M108 0C108 38 78 56 78 88C78 118 112 134 112 164C112 180 102 192 92 200M192 0C192 38 222 56 222 88C222 118 188 134 188 164C188 180 198 192 208 200M126 88a24 24 0 1 0 48 0a24 24 0 1 0-48 0',
  'C-027': 'M20 42h108v116H20ZM172 42h108v116H172Z',
  'C-028': 'M24 64h252M92 24v142M208 24v142',
  'C-029': 'M146 100a52 52 0 1 0 104 0a52 52 0 1 0-104 0',
  'C-088': 'M92 86h136M216 78l12 8l-12 8',
  // 5. Depth & Camera
  'C-037': 'M0 0L150 100M300 0L150 100M0 200L150 100M300 200L150 100',
  'C-040': 'M0 160h300M150 18v132',
  'C-041': 'M100 0v200M200 0v200',
  'C-049': 'M16 16h268v168H16ZM136 172a14 14 0 1 0 28 0a14 14 0 1 0-28 0',
  'C-054': 'M44 176L150 0M256 176L150 0M0 176h300',
  'C-056': 'M0 124L300 216M150 0L100 200',
  // 6. Value & Contrast
  'C-061': 'M0 78H78V34H154V138H236L252 200M162 136a14 14 0 1 0 28 0a14 14 0 1 0-28 0',
  'C-067': 'M170 48h88v126h-88ZM202 102a16 16 0 1 0 32 0a16 16 0 1 0-32 0',
  'C-065': 'M94 42L162 152M114 52L212 152M165 149a22 22 0 1 0 44 0a22 22 0 1 0-44 0',
  'C-068': 'M190 10v20M166 16l10 14M214 16l-10 14M138 168L158 76L190 48L222 76L236 168',
  'C-070': 'M0 96h300M166 108a20 20 0 1 0 40 0a20 20 0 1 0-40 0',
  'C-072': 'M102 0v200M116 74h168M116 106h168M116 138h168',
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
  'C-007': {
    src: '/art/composition/woodblock/C-007.jpg',
    caption: '天井ドームの黒い梁が画面外周から中央の円窓へ放射状に集まり、中心の朱の円へ強い求心力を生む。',
    overlay:
      '<line x1="0" y1="100" x2="300" y2="100" stroke-width="1.1" stroke-dasharray="4 3"/>' +
      '<line x1="150" y1="0" x2="150" y2="200" stroke-width="1.1" stroke-dasharray="4 3"/>' +
      '<circle cx="150" cy="100" r="26" stroke-width="1.6"/>',
  },
  'C-008': {
    src: '/art/composition/woodblock/C-008.jpg',
    caption: '手前から中央をゆったり蛇行するS字の川が視線を奥へ導き、遠景の朱の太鼓橋と鳥居へ穏やかに着地させる。',
    overlay:
      '<path d="M24 196 C230 164 268 126 146 102 C36 82 78 58 214 48" stroke-width="1.6" stroke-dasharray="5 3"/>' +
      '<circle cx="216" cy="44" r="16" stroke-width="1.4"/>',
  },
  'C-009': {
    src: '/art/composition/woodblock/C-009.jpg',
    caption: '左の黒い柱と下端の縁側がどっしりとしたL字の土台を築き、右上に開けた広い空の朱の三日月を際立たせる。',
    overlay:
      '<path d="M64 8V168H292" stroke-width="1.6" stroke-dasharray="5 3"/>' +
      '<rect x="78" y="16" width="206" height="140" stroke-width="1.1" stroke-dasharray="4 3"/>',
  },
  'C-010': {
    src: '/art/composition/woodblock/C-010.jpg',
    caption: '橋の手すりと板目の収束線が手前から奥の一点へ鋭く集まり、視線を自然に朱いコートの人物へ誘導する。',
    overlay:
      '<line x1="12" y1="196" x2="204" y2="78" stroke-width="1.5" stroke-dasharray="5 3"/>' +
      '<line x1="292" y1="196" x2="210" y2="78" stroke-width="1.5" stroke-dasharray="5 3"/>' +
      '<circle cx="207" cy="76" r="16" stroke-width="1.5"/>',
  },
  'C-011': {
    src: '/art/composition/woodblock/C-011.jpg',
    caption: '暗い建築の扉と柱が二重の額縁（フレーム）となり、奥の明るい紙面に浮かぶ朱の太陽と塔へ視線を集中させる。',
    overlay:
      '<rect x="46" y="24" width="208" height="154" stroke-width="1.2" stroke-dasharray="4 3"/>' +
      '<rect x="92" y="40" width="116" height="118" stroke-width="1.4" stroke-dasharray="4 3"/>' +
      '<circle cx="168" cy="84" r="16" stroke-width="1.4"/>',
  },
  'C-012': {
    src: '/art/composition/woodblock/C-012.jpg',
    caption: '左から大きくうねる墨の大波が黄金螺旋の曲線を描いて巻き込み、右下の焦点に収まった朱の球へ視線を導く。',
    overlay:
      '<path d="M18 188 A154 154 0 0 1 174 22 A104 104 0 0 1 280 124 A60 60 0 0 1 218 182 A36 36 0 0 1 184 146 A22 22 0 0 1 208 124" stroke-width="1.5" stroke-dasharray="5 3"/>' +
      '<circle cx="209" cy="128" r="16" stroke-width="1.4"/>',
  },
  'C-014': {
    src: '/art/composition/woodblock/C-014.jpg',
    caption: '画面の約9割を潔い紙の白として残し、細い地平線と右下の朱い傘の旅人だけに絞り込むことで、圧倒的な静けさと存在感を生む。',
    overlay:
      '<rect x="16" y="16" width="176" height="138" stroke-width="1.3" stroke-dasharray="4 3"/>' +
      '<circle cx="223" cy="154" r="24" stroke-width="1.4"/>',
  },
  'C-017': {
    src: '/art/composition/woodblock/C-017.jpg',
    caption: '画面の大部分を占める巨大な黒の建築群に対し、足元の人物を極小の朱の点に抑えることで圧倒的なスケール差を語る。',
    overlay:
      '<rect x="12" y="8" width="248" height="162" stroke-width="1.2" stroke-dasharray="4 3"/>' +
      '<circle cx="135" cy="172" r="15" stroke-width="1.5"/>',
  },
  'C-020': {
    src: '/art/composition/woodblock/C-020.jpg',
    caption: '左半分の超高密度な黒い家並みと群衆に対し、右半分を静かな無地の湾として対比させ、疎の空間に浮かぶ朱の小舟を際立たせる。',
    overlay:
      '<line x1="150" y1="8" x2="150" y2="192" stroke-width="1.2" stroke-dasharray="4 3"/>' +
      '<circle cx="238" cy="100" r="18" stroke-width="1.5"/>',
  },
  'C-021': {
    src: '/art/composition/woodblock/C-021.jpg',
    caption: '等間隔で連なる黒い柱と床の影が穏やかなリズムを刻み、背後を通る朱の水平帯が画面全体のテンポを束ねる。',
    overlay:
      '<line x1="50" y1="12" x2="50" y2="188" stroke-width="1.1" stroke-dasharray="4 3"/>' +
      '<line x1="100" y1="12" x2="100" y2="188" stroke-width="1.1" stroke-dasharray="4 3"/>' +
      '<line x1="154" y1="12" x2="154" y2="188" stroke-width="1.1" stroke-dasharray="4 3"/>' +
      '<line x1="202" y1="12" x2="202" y2="188" stroke-width="1.1" stroke-dasharray="4 3"/>' +
      '<line x1="246" y1="12" x2="246" y2="188" stroke-width="1.1" stroke-dasharray="4 3"/>',
  },
  'C-022': {
    src: '/art/composition/woodblock/C-022.jpg',
    caption: '整然と並ぶ6基の黒い石灯籠のうち、右から2番目だけを朱色かつわずかに傾けることで、一瞬で視線を奪う破調をつくる。',
    overlay:
      '<line x1="12" y1="104" x2="288" y2="104" stroke-width="1.1" stroke-dasharray="4 3"/>' +
      '<rect x="200" y="54" width="48" height="92" stroke-width="1.6" stroke-dasharray="4 3"/>',
  },
  'C-023': {
    src: '/art/composition/woodblock/C-023.jpg',
    caption: '左端ギリギリに配置した横顔シルエットが画面端の緊張を生み、視線の先に広がる右側の大きな余白へ意識を伸ばす。',
    overlay:
      '<line x1="56" y1="42" x2="278" y2="42" stroke-width="1.5" stroke-dasharray="5 3"/>' +
      '<polyline points="266,35 278,42 266,49" stroke-width="1.5"/>' +
      '<rect x="64" y="16" width="222" height="142" stroke-width="1.1" stroke-dasharray="4 3"/>',
  },
  'C-013': {
    src: '/art/composition/woodblock/C-013.jpg',
    caption: '左前景の大きく鮮やかな朱の五重塔（主）と、右奥の小さく淡い灰色の社殿（副）に明確な序列をつけ、1→2の読み順を固定する。',
    overlay:
      '<rect x="10" y="10" width="144" height="178" stroke-width="1.5" stroke-dasharray="4 3"/>' +
      '<rect x="160" y="92" width="84" height="74" stroke-width="1.2" stroke-dasharray="4 3"/>' +
      '<line x1="154" y1="100" x2="168" y2="112" stroke-width="1.4"/>',
  },
  'C-025': {
    src: '/art/composition/woodblock/C-025.jpg',
    caption: '明るい和紙の地に対して真っ黒な鷺のシルエットと朱の太陽を一切の背景ノイズなしで分離し、一瞬で外形を読ませる。',
    overlay:
      '<rect x="58" y="22" width="132" height="156" stroke-width="1.3" stroke-dasharray="4 3"/>' +
      '<circle cx="162" cy="46" r="24" stroke-width="1.4"/>',
  },
  'C-027': {
    src: '/art/composition/woodblock/C-027.jpg',
    caption: '2つの灰色の盆（共通領域）と広い間隔によって、左の湯呑み3つと右の急須＋湯呑みが迷わず別グループとして知覚される。',
    overlay:
      '<rect x="8" y="52" width="114" height="96" stroke-width="1.5" stroke-dasharray="4 3"/>' +
      '<rect x="180" y="52" width="112" height="96" stroke-width="1.5" stroke-dasharray="4 3"/>',
  },
  'C-028': {
    src: '/art/composition/woodblock/C-028.jpg',
    caption: '障子格子の厳密な水平・垂直アラインメント上に、同じ形・色の朱の角提灯2つを揃えることで離れた要素をひと組として関連づける。',
    overlay:
      '<line x1="12" y1="46" x2="288" y2="46" stroke-width="1.4" stroke-dasharray="5 3"/>' +
      '<rect x="74" y="28" width="32" height="36" stroke-width="1.4"/>' +
      '<rect x="198" y="28" width="32" height="36" stroke-width="1.4"/>',
  },
  'C-029': {
    src: '/art/composition/woodblock/C-029.jpg',
    caption: '黒い塀に一部を遮られながらも、見る人の脳が欠けた弧を自然に補完して完全な朱の円（閉合）として認識する。',
    overlay:
      '<circle cx="202" cy="94" r="46" stroke-width="1.6" stroke-dasharray="5 3"/>',
  },
  'C-088': {
    src: '/art/composition/woodblock/C-088.jpg',
    caption: '左の人物の視線と指差しが空間を横断する見えない導線となり、右の朱いマフラーの人物へ確実に注意を受け渡す。',
    overlay:
      '<line x1="88" y1="68" x2="236" y2="68" stroke-width="1.6" stroke-dasharray="5 3"/>' +
      '<polyline points="224,61 236,68 224,75" stroke-width="1.6"/>',
  },
  'C-037': {
    src: '/art/composition/woodblock/C-037.jpg',
    caption: '左右の町家の軒先と石畳の平行線が中央奥の消失点へ鋭く収束し、奥の朱い提灯へ深い奥行きと視線集中を生む。',
    overlay:
      '<line x1="8" y1="8" x2="152" y2="112" stroke-width="1.4" stroke-dasharray="5 3"/>' +
      '<line x1="292" y1="8" x2="152" y2="112" stroke-width="1.4" stroke-dasharray="5 3"/>' +
      '<line x1="42" y1="196" x2="152" y2="112" stroke-width="1.4" stroke-dasharray="5 3"/>' +
      '<line x1="258" y1="196" x2="152" y2="112" stroke-width="1.4" stroke-dasharray="5 3"/>' +
      '<circle cx="152" cy="112" r="14" stroke-width="1.5"/>',
  },
  'C-040': {
    src: '/art/composition/woodblock/C-040.jpg',
    caption: '地平線を画面下1/5まで低く下げることで、上4/5の広大な空の広がりと開放感を圧倒的に強調する。',
    overlay:
      '<line x1="0" y1="152" x2="300" y2="152" stroke-width="1.5" stroke-dasharray="5 3"/>' +
      '<line x1="24" y1="14" x2="24" y2="146" stroke-width="1.2"/>',
  },
  'C-041': {
    src: '/art/composition/woodblock/C-041.jpg',
    caption: '手前左の黒の松（前景）、中央の灰色の尾根と朱の鳥居（中景）、淡い遠山（背景）の3層を明度差で重ね、立体的な奥行きを作る。',
    overlay:
      '<rect x="8" y="10" width="124" height="180" stroke-width="1.2" stroke-dasharray="4 3"/>' +
      '<circle cx="216" cy="88" r="24" stroke-width="1.5"/>',
  },
  'C-049': {
    src: '/art/composition/woodblock/C-049.jpg',
    caption: '大きく引いたロングショットで山谷の全景を示し、下中央の極小の朱衣の旅人と環境との関係をひと目で伝える。',
    overlay:
      '<rect x="12" y="42" width="276" height="148" stroke-width="1.1" stroke-dasharray="4 3"/>' +
      '<circle cx="151" cy="170" r="16" stroke-width="1.6"/>',
  },
  'C-054': {
    src: '/art/composition/woodblock/C-054.jpg',
    caption: '地面すれすれから急角度で見上げるローアングルにより、黒い櫓の垂直線が上へすぼまり威圧感と高さを強調する。',
    overlay:
      '<line x1="42" y1="178" x2="150" y2="24" stroke-width="1.5" stroke-dasharray="5 3"/>' +
      '<line x1="256" y1="178" x2="150" y2="24" stroke-width="1.5" stroke-dasharray="5 3"/>' +
      '<line x1="0" y1="178" x2="300" y2="178" stroke-width="1.2" stroke-dasharray="4 3"/>',
  },
  'C-056': {
    src: '/art/composition/woodblock/C-056.jpg',
    caption: '水平線を約20度傾けたダッチアングルで回廊全体を斜めに揺らし、平常とは異なる不穏さや緊張感を画面に宿らせる。',
    overlay:
      '<line x1="10" y1="142" x2="290" y2="196" stroke-width="1.6" stroke-dasharray="5 3"/>' +
      '<line x1="220" y1="48" x2="180" y2="162" stroke-width="1.4" stroke-dasharray="4 3"/>',
  },
  'C-061': {
    src: '/art/composition/woodblock/C-061.jpg',
    caption: '左から手前に広がる連続した黒の面と、右上に抜ける明るい紙面を明確に二分割（ノタン）し、境界の小さな朱の椿へ視線を留める。',
    overlay:
      '<path d="M8 92H64L52 24L180 76L144 144L234 194" stroke-width="1.5" stroke-dasharray="5 3"/>' +
      '<circle cx="176" cy="136" r="14" stroke-width="1.5"/>',
  },
  'C-067': {
    src: '/art/composition/woodblock/C-067.jpg',
    caption: '周囲の町並みを穏やかな中間トーンの灰色に抑え、右寄りの門まわりだけに最暗の黒と最明の白＋朱の提灯を集中させて視線を一点へ奪う。',
    overlay:
      '<rect x="166" y="46" width="94" height="126" stroke-width="1.4" stroke-dasharray="4 3"/>' +
      '<circle cx="225" cy="103" r="16" stroke-width="1.6"/>',
  },
  'C-065': {
    src: '/art/composition/woodblock/C-065.jpg',
    caption: '画面の約8割を深い黒で沈めたローキー空間に、障子から差し込む一筋の白い月光と朱の炉だけを浮かび上がらせ、静謐な緊張を生む。',
    overlay:
      '<polygon points="102,48 112,56 214,146 164,144" stroke-width="1.3" stroke-dasharray="4 3"/>' +
      '<circle cx="184" cy="146" r="22" stroke-width="1.6"/>',
  },
  'C-068': {
    src: '/art/composition/woodblock/C-068.jpg',
    caption: '真っ黒な夜背景に沈む黒いシルエットを、背後からの強い逆光が作る鋭い白い縁取り（リムライト）と朱の房だけでくっきり浮かび上がらせる。',
    overlay:
      '<path d="M166 44 Q198 18 230 44" stroke-width="1.5" stroke-dasharray="4 3"/>' +
      '<path d="M180 58 L144 128 M222 58 L236 136" stroke-width="1.5" stroke-dasharray="4 3"/>' +
      '<circle cx="168" cy="60" r="14" stroke-width="1.5"/>',
  },
  'C-070': {
    src: '/art/composition/woodblock/C-070.jpg',
    caption: '黒の軒・灰の石畳・白の空という無彩色の大きな色面で画面の95%以上を静かに占め、朱い和傘1点だけに強い視線集中を生む。',
    overlay:
      '<line x1="12" y1="112" x2="288" y2="112" stroke-width="1.2" stroke-dasharray="4 3"/>' +
      '<circle cx="183" cy="109" r="18" stroke-width="1.6"/>',
  },
  'C-072': {
    src: '/art/composition/woodblock/C-072.jpg',
    caption: '手前の黒い松枝と朱の橋柱を鋭利な硬いエッジで刻み、奥へ連なる山並みほど淡い灰色へ溶かすことで豊かな大気遠近と距離感を作る。',
    overlay:
      '<rect x="8" y="8" width="106" height="184" stroke-width="1.5" stroke-dasharray="4 3"/>' +
      '<line x1="126" y1="74" x2="290" y2="66" stroke-width="1.1" stroke-dasharray="3 4"/>' +
      '<line x1="126" y1="102" x2="290" y2="94" stroke-width="1.1" stroke-dasharray="3 4"/>' +
      '<line x1="126" y1="130" x2="290" y2="118" stroke-width="1.1" stroke-dasharray="3 4"/>',
  },
};

const poster = {
  composition: svg(
    '<rect x="200" y="0" width="100" height="152" fill="' +
      mist +
      '" opacity="0.52"/>' +
      '<rect x="0" y="152" width="300" height="48" fill="' +
      mist +
      '" opacity="0.45"/>' +
      '<polygon points="0,200 132,138 244,138 300,200" fill="' +
      stone +
      '" opacity="0.34"/>' +
      '<polygon points="0,18 96,64 96,152 0,188" fill="' +
      ink +
      '"/>' +
      '<polygon points="96,64 134,82 134,138 96,152" fill="' +
      graphite +
      '"/>' +
      '<rect x="258" y="34" width="22" height="118" fill="' +
      graphite +
      '"/>' +
      '<g fill="none" stroke="' +
      stone +
      '" stroke-width="0.9" opacity="0.65">' +
      '<line x1="100" y1="0" x2="100" y2="200"/>' +
      '<line x1="200" y1="0" x2="200" y2="200"/>' +
      '<line x1="0" y1="66.7" x2="300" y2="66.7"/>' +
      '<line x1="0" y1="133.3" x2="300" y2="133.3"/>' +
      '</g>' +
      '<circle cx="200" cy="86" r="22" fill="' +
      red +
      '"/>' +
      '<g fill="none" stroke="' +
      cobalt +
      '" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.88">' +
      '<line x1="0" y1="18" x2="200" y2="86"/>' +
      '<line x1="0" y1="188" x2="200" y2="86"/>' +
      '<line x1="300" y1="24" x2="200" y2="86"/>' +
      '<line x1="300" y1="190" x2="200" y2="86"/>' +
      '</g>' +
      '<g fill="none" stroke="' +
      cobalt +
      '" stroke-width="1.8" stroke-linecap="square">' +
      '<path d="M24 32V18h14M276 32V18h-14M24 168v14h14M276 168v14h-14"/>' +
      '<circle cx="200" cy="86" r="30" stroke-width="1.2" stroke-dasharray="3 3"/>' +
      '<path d="M192 86h-6M214 86h-6M200 78v-6M200 100v-6" stroke-width="1.4"/>' +
      '</g>',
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
