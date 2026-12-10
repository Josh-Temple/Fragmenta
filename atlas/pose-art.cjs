'use strict';

/**
 * Pure-geometric high-contrast SVG artwork (300x200) and X-RAY guide paths
 * for all 24 Pose & Gesture Atlas entries (P-001..P-024).
 *
 * X-RAY guides visualize:
 * - Line of Action (spine arc / C-curve / S-curve)
 * - Contrapposto shoulder & hip opposing tilt lines
 * - Center of Gravity plumb line
 * - Gaze vector
 */

const PAPER = '#F6F5F1';
const INK = '#111315';
const MID = '#C8C4BA';
const SOFT = '#E2DFD7';
const RED = '#D63B27';
const XRAY = '#2555FF';

function wrap(body, guides = '', title = '') {
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200" width="300" height="200"' +
    (title ? ' role="img" aria-label="' + title.replaceAll('"', '&quot;') + '"' : '') +
    '>' +
    '<rect width="300" height="200" fill="' + PAPER + '"/>' +
    body +
    (guides
      ? '<g data-layer="guides" fill="none" stroke="' +
        XRAY +
        '" stroke-width="1.6" stroke-dasharray="4 3" opacity="0.9"><path d="' +
        guides +
        '"/></g>'
      : '') +
    '<rect x="0.5" y="0.5" width="299" height="199" fill="none" stroke="#D5D2CA" stroke-width="1"/>' +
    '</svg>'
  );
}

// Helper: draw bold articulated mannequin from joint coordinates
function poseFig(p, color = RED) {
  const sw = p.sw || 10;
  const lw = p.lw || 12;
  const line = (a, b, w) =>
    '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"/>';
  const torso =
    '<polygon points="' +
    p.ls[0] + ',' + p.ls[1] + ' ' +
    p.rs[0] + ',' + p.rs[1] + ' ' +
    p.rh[0] + ',' + p.rh[1] + ' ' +
    p.lh[0] + ',' + p.lh[1] +
    '" fill="' + color + '"/>';
  return (
    '<circle cx="' + p.head[0] + '" cy="' + p.head[1] + '" r="' + (p.hr || 14) + '" fill="' + color + '"/>' +
    torso +
    (p.la ? line(p.ls, p.la[0], sw) + (p.la[1] ? line(p.la[0], p.la[1], sw * 0.85) : '') : '') +
    (p.ra ? line(p.rs, p.ra[0], sw) + (p.ra[1] ? line(p.ra[0], p.ra[1], sw * 0.85) : '') : '') +
    (p.ll ? line(p.lh, p.ll[0], lw) + (p.ll[1] ? line(p.ll[0], p.ll[1], lw * 0.85) : '') : '') +
    (p.rl ? line(p.rh, p.rl[0], lw) + (p.rl[1] ? line(p.rl[0], p.rl[1], lw * 0.85) : '') : '')
  );
}

const ground = '<rect x="0" y="172" width="300" height="28" fill="' + SOFT + '"/>';

// Baseline stiff straight standing figure for Before comparisons
const stiffStand =
  ground +
  poseFig({
    head: [150, 38],
    ls: [130, 60], rs: [170, 60],
    lh: [136, 110], rh: [164, 110],
    la: [[124, 92], [124, 122]],
    ra: [[176, 92], [176, 122]],
    ll: [[138, 142], [138, 174]],
    rl: [[162, 142], [162, 174]],
  }, INK);

const scenes = {
  // === 1. Stance, Seated & Weight ===
  'P-001': {
    example:
      ground +
      poseFig({
        head: [152, 38],
        ls: [128, 64], rs: [170, 56],
        lh: [134, 108], rh: [166, 116],
        la: [[118, 92], [126, 116]],
        ra: [[178, 90], [174, 122]],
        ll: [[138, 142], [142, 174]],
        rl: [[170, 144], [176, 172]],
      }, RED),
    comparison: stiffStand,
    guide: 'M122,66 L176,54 M128,106 L172,118 M150,38 V176',
  },
  'P-002': {
    example:
      ground +
      poseFig({
        head: [138, 36],
        ls: [124, 60], rs: [162, 54],
        lh: [148, 106], rh: [178, 112],
        la: [[102, 78], [88, 106]],
        ra: [[188, 72], [208, 52]],
        ll: [[138, 140], [126, 174]],
        rl: [[168, 144], [156, 174]],
      }, RED),
    comparison: stiffStand,
    guide: 'M138,24 C118,68 184,96 130,176',
  },
  'P-003': {
    example:
      ground +
      poseFig({
        head: [150, 36],
        ls: [122, 60], rs: [178, 60],
        lh: [132, 110], rh: [168, 110],
        la: [[106, 92], [122, 112]],
        ra: [[194, 92], [178, 112]],
        ll: [[124, 144], [112, 174]],
        rl: [[176, 144], [188, 174]],
      }, RED),
    comparison: stiffStand,
    guide: 'M150,36 L112,174 H188 Z M150,36 V174',
  },
  'P-004': {
    example:
      ground +
      '<rect x="206" y="16" width="44" height="156" fill="' + INK + '"/>' +
      poseFig({
        head: [184, 44],
        ls: [172, 68], rs: [204, 62],
        lh: [162, 112], rh: [194, 116],
        la: [[154, 98], [164, 116]],
        ra: [[202, 96], [192, 116]],
        ll: [[136, 142], [126, 174]],
        rl: [[182, 146], [178, 174]],
      }, RED),
    comparison: stiffStand,
    guide: 'M206,16 V172 M194,44 L126,174',
  },
  'P-005': {
    example:
      ground +
      '<rect x="76" y="138" width="148" height="34" fill="' + INK + '"/>' +
      poseFig({
        head: [142, 54],
        ls: [122, 76], rs: [160, 78],
        lh: [124, 126], rh: [158, 128],
        la: [[104, 108], [118, 134]],
        ra: [[176, 100], [194, 98]],
        ll: [[112, 152], [108, 174]],
        rl: [[192, 98], [198, 138]],
      }, RED),
    comparison:
      ground +
      '<rect x="96" y="128" width="108" height="44" fill="' + INK + '"/>' +
      poseFig({
        head: [150, 50],
        ls: [132, 72], rs: [168, 72],
        lh: [134, 122], rh: [166, 122],
        la: [[124, 102], [128, 124]],
        ra: [[176, 102], [172, 124]],
        ll: [[138, 148], [138, 174]],
        rl: [[162, 148], [162, 174]],
      }, INK),
    guide: 'M142,46 L108,174 H202 Z',
  },
  'P-006': {
    example:
      ground +
      '<path d="M84,64 L96,132 H164 V172 M96,132 L88,172" stroke="' + INK + '" stroke-width="8" fill="none" stroke-linecap="round"/>' +
      poseFig({
        head: [118, 52],
        ls: [106, 76], rs: [142, 74],
        lh: [118, 120], rh: [152, 122],
        la: [[98, 102], [116, 114]],
        ra: [[160, 98], [148, 116]],
        ll: [[178, 128], [162, 174]],
        rl: [[192, 118], [214, 166]],
      }, RED),
    comparison:
      ground +
      '<path d="M104,64 V132 H174 V172 M104,132 V172" stroke="' + INK + '" stroke-width="8" fill="none"/>' +
      poseFig({
        head: [134, 48],
        ls: [118, 70], rs: [150, 70],
        lh: [120, 122], rh: [150, 122],
        la: [[112, 100], [116, 120]],
        ra: [[158, 100], [154, 120]],
        ll: [[156, 126], [156, 174]],
        rl: [[166, 126], [166, 174]],
      }, INK),
    guide: 'M118,52 L134,122 L214,166',
  },

  // === 2. Torso Twist & Silhouette ===
  'P-007': {
    example:
      ground +
      poseFig({
        head: [158, 40],
        ls: [124, 62], rs: [168, 66],
        lh: [128, 112], rh: [162, 114],
        la: [[116, 94], [112, 124]],
        ra: [[176, 96], [174, 126]],
        ll: [[132, 144], [128, 174]],
        rl: [[158, 144], [164, 174]],
      }, RED) +
      '<circle cx="164" cy="39" r="3" fill="' + PAPER + '"/>',
    comparison:
      ground +
      poseFig({
        head: [150, 40],
        ls: [126, 62], rs: [174, 62],
        lh: [132, 112], rh: [168, 112],
        la: [[120, 94], [118, 124]],
        ra: [[180, 94], [182, 124]],
        ll: [[136, 144], [136, 174]],
        rl: [[164, 144], [164, 174]],
      }, INK),
    guide: 'M124,62 L168,66 M164,39 L246,39',
  },
  'P-008': {
    example:
      ground +
      poseFig({
        head: [148, 40],
        ls: [124, 64], rs: [166, 58],
        lh: [132, 114], rh: [162, 110],
        la: [[116, 96], [124, 122]],
        ra: [[174, 92], [170, 120]],
        ll: [[136, 146], [132, 174]],
        rl: [[158, 144], [166, 174]],
      }, RED) +
      '<circle cx="143" cy="39" r="2.6" fill="' + PAPER + '"/><circle cx="153" cy="39" r="2.6" fill="' + PAPER + '"/>',
    comparison: stiffStand,
    guide: 'M120,66 L172,56 M148,39 V92',
  },
  'P-009': {
    example:
      ground +
      poseFig({
        head: [150, 38],
        ls: [128, 60], rs: [172, 60],
        lh: [136, 108], rh: [164, 108],
        la: [[92, 74], [76, 108]],
        ra: [[208, 70], [228, 46]],
        ll: [[126, 142], [114, 174]],
        rl: [[174, 142], [186, 174]],
      }, INK),
    comparison: stiffStand,
    guide: 'M98,64 H126 V108 H98 Z M174,64 H204 V108 H174 Z',
  },
  'P-010': {
    example:
      ground +
      poseFig({
        head: [150, 42],
        ls: [130, 64], rs: [170, 64],
        lh: [136, 112], rh: [164, 112],
        la: [[124, 92], [166, 86]],
        ra: [[176, 92], [134, 88]],
        ll: [[140, 144], [142, 174]],
        rl: [[160, 144], [158, 174]],
      }, RED),
    comparison:
      ground +
      poseFig({
        head: [150, 38],
        ls: [126, 60], rs: [174, 60],
        lh: [134, 110], rh: [166, 110],
        la: [[94, 78], [82, 110]],
        ra: [[206, 78], [218, 110]],
        ll: [[130, 144], [122, 174]],
        rl: [[170, 144], [178, 174]],
      }, INK),
    guide: 'M122,60 H178 V120 H122 Z',
  },
  'P-011': {
    example:
      ground +
      '<circle cx="222" cy="32" r="18" fill="' + MID + '"/>' +
      poseFig({
        head: [136, 36],
        ls: [130, 62], rs: [164, 58],
        lh: [144, 110], rh: [174, 110],
        la: [[116, 94], [108, 124]],
        ra: [[182, 88], [198, 112]],
        ll: [[142, 144], [134, 174]],
        rl: [[168, 144], [176, 174]],
      }, RED),
    comparison: stiffStand,
    guide: 'M136,36 L222,32 M136,36 Q160,86 150,174',
  },
  'P-012': {
    example:
      ground +
      '<rect x="166" y="130" width="96" height="42" fill="' + MID + '"/>' +
      poseFig({
        head: [184, 52],
        ls: [146, 72], rs: [176, 78],
        lh: [116, 118], rh: [146, 120],
        la: [[162, 108], [196, 128]],
        ra: [[186, 106], [212, 128]],
        ll: [[112, 146], [104, 174]],
        rl: [[142, 148], [146, 174]],
      }, RED),
    comparison: stiffStand,
    guide: 'M116,120 L184,52 M184,52 L268,66',
  },

  // === 3. Motion, Action & Follow-Through ===
  'P-013': {
    example:
      ground +
      poseFig({
        head: [152, 38],
        ls: [136, 62], rs: [168, 62],
        lh: [140, 108], rh: [166, 108],
        la: [[116, 86], [102, 112]],
        ra: [[188, 84], [206, 98]],
        ll: [[126, 142], [104, 172]],
        rl: [[180, 140], [198, 174]],
      }, RED),
    comparison: stiffStand,
    guide: 'M152,38 L152,174 M104,172 L152,108 L198,174',
  },
  'P-014': {
    example:
      ground +
      poseFig({
        head: [194, 46],
        ls: [154, 66], rs: [180, 72],
        lh: [122, 106], rh: [148, 112],
        la: [[124, 88], [104, 78]],
        ra: [[196, 96], [220, 82]],
        ll: [[92, 134], [58, 150]],
        rl: [[176, 134], [196, 172]],
      }, RED),
    comparison:
      ground +
      poseFig({
        head: [150, 38],
        ls: [134, 62], rs: [166, 62],
        lh: [138, 108], rh: [162, 108],
        la: [[120, 84], [114, 104]],
        ra: [[180, 84], [188, 104]],
        ll: [[130, 142], [122, 172]],
        rl: [[170, 142], [176, 172]],
      }, INK),
    guide: 'M122,110 L194,46 M194,46 V174',
  },
  'P-015': {
    example:
      ground +
      '<ellipse cx="150" cy="182" rx="34" ry="6" fill="' + INK + '" opacity="0.22"/>' +
      '<path d="M124,48 Q84,56 64,86 Q96,86 128,74 Z" fill="' + INK + '"/>' +
      poseFig({
        head: [154, 34],
        ls: [136, 56], rs: [170, 52],
        lh: [134, 96], rh: [166, 94],
        la: [[110, 68], [92, 50]],
        ra: [[196, 58], [218, 36]],
        ll: [[122, 126], [96, 128]],
        rl: [[182, 118], [166, 142]],
      }, RED),
    comparison: stiffStand,
    guide: 'M0,172 H300 M150,142 V172 M154,34 Q120,76 96,128',
  },
  'P-016': {
    example:
      ground +
      poseFig({
        head: [116, 54],
        ls: [96, 76], rs: [136, 76],
        lh: [102, 124], rh: [134, 124],
        la: [[80, 106], [72, 134]],
        ra: [[164, 92], [210, 104]],
        ll: [[96, 152], [86, 174]],
        rl: [[138, 152], [150, 174]],
      }, RED) +
      '<circle cx="218" cy="106" r="24" fill="' + INK + '"/>' +
      '<circle cx="218" cy="106" r="14" fill="' + RED + '"/>',
    comparison:
      ground +
      poseFig({
        head: [130, 44],
        ls: [112, 66], rs: [148, 66],
        lh: [116, 116], rh: [144, 116],
        la: [[96, 96], [88, 124]],
        ra: [[184, 72], [220, 72]],
        ll: [[118, 146], [116, 174]],
        rl: [[144, 146], [148, 174]],
      }, INK),
    guide: 'M116,54 L218,106 M194,82 H242 V130 H194 Z',
  },
  'P-017': {
    example:
      ground +
      poseFig({
        head: [168, 68],
        ls: [136, 86], rs: [168, 92],
        lh: [116, 126], rh: [146, 128],
        la: [[104, 104], [84, 112]],
        ra: [[188, 112], [216, 104]],
        ll: [[98, 148], [86, 174]],
        rl: [[172, 144], [186, 174]],
      }, RED),
    comparison: stiffStand,
    guide: 'M86,174 L136,126 L168,68 M0,126 H300',
  },
  'P-018': {
    example:
      ground +
      '<path d="M126,104 Q76,126 62,158 L178,150 Q168,120 158,104 Z" fill="' + INK + '"/>' +
      '<path d="M138,34 Q102,28 84,54 Q112,56 138,48 Z" fill="' + INK + '"/>' +
      poseFig({
        head: [152, 40],
        ls: [132, 64], rs: [172, 60],
        lh: [134, 110], rh: [166, 110],
        la: [[102, 84], [86, 104]],
        ra: [[196, 78], [214, 96]],
        ll: [[132, 144], [122, 174]],
        rl: [[164, 144], [174, 174]],
      }, RED),
    comparison: stiffStand,
    guide: 'M72,152 A84,32 0 0 0 214,96',
  },

  // === 4. Hands, Gaze & Micro-Gestures ===
  'P-019': {
    example:
      '<circle cx="116" cy="86" r="44" fill="' + RED + '"/>' +
      '<path d="M62,200 L80,144 Q116,132 152,144 L170,200 Z" fill="' + RED + '"/>' +
      '<circle cx="132" cy="80" r="5" fill="' + PAPER + '"/><circle cx="148" cy="80" r="4" fill="' + PAPER + '"/>',
    comparison:
      '<circle cx="150" cy="86" r="44" fill="' + INK + '"/>' +
      '<path d="M96,200 L114,144 Q150,132 186,144 L204,200 Z" fill="' + INK + '"/>' +
      '<circle cx="136" cy="80" r="5" fill="' + PAPER + '"/><circle cx="164" cy="80" r="5" fill="' + PAPER + '"/>',
    guide: 'M148,80 L286,80 M116,24 V188',
  },
  'P-020': {
    example:
      '<circle cx="150" cy="76" r="40" fill="' + RED + '"/>' +
      '<path d="M92,200 L110,132 Q150,120 190,132 L208,200 Z" fill="' + RED + '"/>' +
      '<path d="M188,200 L176,136 L160,114" stroke="' + INK + '" stroke-width="14" stroke-linecap="round" fill="none"/>',
    comparison:
      '<circle cx="150" cy="76" r="40" fill="' + INK + '"/>' +
      '<path d="M92,200 L110,132 Q150,120 190,132 L208,200 Z" fill="' + INK + '"/>',
    guide: 'M110,36 H190 V120 H110 Z M176,136 L160,114',
  },
  'P-021': {
    example:
      ground +
      poseFig({
        head: [158, 42],
        ls: [134, 64], rs: [172, 66],
        lh: [128, 114], rh: [162, 114],
        la: [[124, 94], [136, 112]],
        ra: [[176, 94], [160, 112]],
        ll: [[132, 144], [128, 174]],
        rl: [[158, 144], [166, 174]],
      }, RED),
    comparison: stiffStand,
    guide: 'M158,42 L145,114 L145,174',
  },
  'P-022': {
    example:
      ground +
      poseFig({
        head: [150, 38],
        ls: [126, 62], rs: [174, 58],
        lh: [132, 110], rh: [166, 114],
        la: [[96, 86], [130, 110]],
        ra: [[190, 92], [166, 116]],
        ll: [[134, 144], [130, 174]],
        rl: [[166, 144], [174, 174]],
      }, RED),
    comparison: stiffStand,
    guide: 'M126,62 L96,86 L130,110 Z M174,58 L190,92 L166,116 Z',
  },
  'P-023': {
    example:
      '<circle cx="144" cy="78" r="38" fill="' + RED + '"/>' +
      '<path d="M88,200 L108,132 Q144,122 182,132 L202,200 Z" fill="' + RED + '"/>' +
      '<path d="M196,196 L212,120 L182,82" stroke="' + INK + '" stroke-width="13" stroke-linecap="round" fill="none"/>',
    comparison:
      '<circle cx="150" cy="78" r="38" fill="' + INK + '"/>' +
      '<path d="M94,200 L114,132 Q150,122 188,132 L208,200 Z" fill="' + INK + '"/>',
    guide: 'M212,120 L182,82 M144,78 L210,78',
  },
  'P-024': {
    example:
      ground +
      poseFig({
        head: [150, 52],
        ls: [130, 74], rs: [170, 74],
        lh: [136, 120], rh: [164, 120],
        la: [[112, 46], [122, 16]],
        ra: [[188, 46], [178, 16]],
        ll: [[138, 148], [134, 174]],
        rl: [[162, 148], [166, 174]],
      }, RED),
    comparison: stiffStand,
    guide: 'M150,14 V174 M112,16 H188',
  },
};

function poseArt(guide, variant = 'example') {
  const s = scenes[guide.id];
  if (!s) return wrap('', '', guide.titleJa);
  const body = variant === 'comparison' ? s.comparison : s.example;
  return wrap(body, variant === 'example' ? s.guide : '', guide.titleJa);
}

function poseThumb(guide) {
  const s = scenes[guide.id];
  if (!s) return wrap('', '', guide.titleJa);
  return wrap(s.example, '', guide.titleJa);
}

function poseGuide(guide) {
  return scenes[guide.id]?.guide || '';
}

const posesPosterSvg = wrap(
  scenes['P-002'].example,
  scenes['P-002'].guide + ' M122,60 L166,52 M144,104 L182,114',
  'ポーズ・所作図鑑',
);

module.exports = { poseArt, poseThumb, poseGuide, posesPosterSvg };
