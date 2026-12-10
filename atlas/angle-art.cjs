'use strict';

/**
 * Pure-geometric high-contrast SVG artwork (300x200) and X-RAY guide paths
 * for all 24 Camera & Angle Atlas entries (A-001..A-024).
 *
 * Palette matches Fragmenta's woodblock / geometric identity:
 * - Paper: #F6F5F1
 * - Ink:   #111315
 * - Mid:   #C8C4BA
 * - Dark:  #2B2E33
 * - Red:   #D63B27 (focal subject / accent)
 * - X-RAY: #2555FF (horizon, camera height, perspective grid, DoF band)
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
        '" stroke-width="1.5" stroke-dasharray="4 3" opacity="0.88"><path d="' +
        guides +
        '"/></g>'
      : '') +
    '<rect x="0.5" y="0.5" width="299" height="199" fill="none" stroke="#D5D2CA" stroke-width="1"/>' +
    '</svg>'
  );
}

// Reusable bold geometric human silhouette centered at (cx, bottomY) with total height h
function figure(cx, bottomY, h, color = RED) {
  const headR = h * 0.11;
  const headY = bottomY - h + headR;
  const shoulderY = headY + headR * 1.45;
  const waistY = bottomY - h * 0.44;
  const wTop = h * 0.24;
  const wBot = h * 0.16;
  return (
    '<circle cx="' + cx + '" cy="' + headY.toFixed(1) + '" r="' + headR.toFixed(1) + '" fill="' + color + '"/>' +
    '<polygon points="' +
    (cx - wTop / 2).toFixed(1) + ',' + shoulderY.toFixed(1) + ' ' +
    (cx + wTop / 2).toFixed(1) + ',' + shoulderY.toFixed(1) + ' ' +
    (cx + wBot / 2).toFixed(1) + ',' + waistY.toFixed(1) + ' ' +
    (cx - wBot / 2).toFixed(1) + ',' + waistY.toFixed(1) +
    '" fill="' + color + '"/>' +
    '<polygon points="' +
    (cx - wBot / 2).toFixed(1) + ',' + waistY.toFixed(1) + ' ' +
    (cx + wBot / 2).toFixed(1) + ',' + waistY.toFixed(1) + ' ' +
    (cx + wBot * 0.72).toFixed(1) + ',' + bottomY.toFixed(1) + ' ' +
    (cx + wBot * 0.14).toFixed(1) + ',' + bottomY.toFixed(1) + ' ' +
    cx.toFixed(1) + ',' + (waistY + (bottomY - waistY) * 0.35).toFixed(1) + ' ' +
    (cx - wBot * 0.14).toFixed(1) + ',' + bottomY.toFixed(1) + ' ' +
    (cx - wBot * 0.72).toFixed(1) + ',' + bottomY.toFixed(1) +
    '" fill="' + color + '"/>'
  );
}

// Bust/Head silhouette for closer shots
function bust(cx, topY, scale = 1, color = RED) {
  const r = 24 * scale;
  const cy = topY + r;
  const shY = cy + r * 1.25;
  const w = 78 * scale;
  return (
    '<circle cx="' + cx + '" cy="' + cy.toFixed(1) + '" r="' + r.toFixed(1) + '" fill="' + color + '"/>' +
    '<path d="M' + (cx - w).toFixed(1) + ',205 L' + (cx - w * 0.72).toFixed(1) + ',' + shY.toFixed(1) +
    ' Q' + cx + ',' + (shY - 12 * scale).toFixed(1) + ' ' + (cx + w * 0.72).toFixed(1) + ',' + shY.toFixed(1) +
    ' L' + (cx + w).toFixed(1) + ',205 Z" fill="' + color + '"/>'
  );
}

const scenes = {
  // === 1. Shot Scale ===
  'A-001': {
    example:
      '<polygon points="0,132 70,86 142,118 222,72 300,112 300,200 0,200" fill="' + INK + '"/>' +
      '<rect x="0" y="148" width="300" height="52" fill="' + MID + '"/>' +
      figure(195, 166, 20, RED),
    comparison:
      '<rect x="0" y="145" width="300" height="55" fill="' + MID + '"/>' +
      '<rect x="20" y="45" width="60" height="100" fill="' + SOFT + '"/>' +
      figure(150, 176, 132, RED),
    guide: 'M0,148 H300 M182,140 H208 V170 H182 Z',
  },
  'A-002': {
    example:
      '<rect x="0" y="164" width="300" height="36" fill="' + SOFT + '"/>' +
      '<rect x="24" y="54" width="56" height="110" fill="' + MID + '"/>' +
      '<rect x="220" y="70" width="54" height="94" fill="' + MID + '"/>' +
      '<ellipse cx="150" cy="174" rx="28" ry="5" fill="' + INK + '" opacity="0.3"/>' +
      figure(150, 174, 140, RED),
    comparison:
      '<rect x="0" y="164" width="300" height="36" fill="' + SOFT + '"/>' +
      figure(150, 232, 185, RED),
    guide: 'M0,164 H300 M108,26 H192 V180 H108 Z',
  },
  'A-003': {
    example:
      '<rect x="0" y="150" width="300" height="50" fill="' + SOFT + '"/>' +
      figure(150, 248, 224, RED) +
      '<line x1="88" y1="142" x2="212" y2="142" stroke="' + INK + '" stroke-width="2"/>',
    comparison:
      '<rect x="0" y="150" width="300" height="50" fill="' + SOFT + '"/>' +
      figure(150, 310, 286, RED),
    guide: 'M0,142 H300 M92,20 H208 V196 H92 Z',
  },
  'A-004': {
    example:
      '<rect x="20" y="34" width="76" height="166" fill="' + SOFT + '"/>' +
      '<rect x="206" y="56" width="72" height="144" fill="' + SOFT + '"/>' +
      bust(150, 28, 1.05, RED),
    comparison:
      bust(150, 16, 1.55, RED),
    guide: 'M0,120 H300 M80,22 H220 V196 H80 Z',
  },
  'A-005': {
    example:
      '<rect x="0" y="0" width="300" height="200" fill="' + SOFT + '"/>' +
      bust(150, 18, 1.65, RED) +
      '<circle cx="136" cy="56" r="4" fill="' + PAPER + '"/><circle cx="164" cy="56" r="4" fill="' + PAPER + '"/>',
    comparison:
      '<rect x="18" y="34" width="68" height="166" fill="' + MID + '"/>' +
      '<rect x="218" y="42" width="64" height="158" fill="' + MID + '"/>' +
      figure(150, 232, 200, RED),
    guide: 'M0,56 H300 M100,14 H200 V184 H100 Z',
  },
  'A-006': {
    example:
      '<rect x="0" y="0" width="300" height="200" fill="' + INK + '"/>' +
      '<path d="M22,100 Q150,24 278,100 Q150,176 22,100 Z" fill="' + PAPER + '"/>' +
      '<circle cx="150" cy="100" r="42" fill="' + RED + '"/>' +
      '<circle cx="150" cy="100" r="18" fill="' + INK + '"/>' +
      '<circle cx="163" cy="86" r="7" fill="' + PAPER + '"/>',
    comparison:
      bust(150, 20, 1.55, RED),
    guide: 'M150,20 V180 M20,100 H280 M108,58 H192 V142 H108 Z',
  },

  // === 2. Vertical Angle ===
  'A-007': {
    example:
      '<rect x="0" y="100" width="300" height="100" fill="' + SOFT + '"/>' +
      '<rect x="28" y="36" width="52" height="114" fill="' + MID + '"/>' +
      '<rect x="220" y="36" width="52" height="114" fill="' + MID + '"/>' +
      figure(150, 182, 134, RED),
    comparison:
      '<rect x="0" y="164" width="300" height="36" fill="' + SOFT + '"/>' +
      '<polygon points="10,164 46,16 94,16 74,164" fill="' + INK + '"/>' +
      '<polygon points="226,164 206,16 254,16 290,164" fill="' + INK + '"/>' +
      figure(150, 190, 162, RED),
    guide: 'M0,100 H300 M16,66 H40 M28,54 V78',
  },
  'A-008': {
    example:
      '<rect x="0" y="164" width="300" height="36" fill="' + MID + '"/>' +
      '<polygon points="18,164 56,18 104,18 82,164" fill="' + INK + '"/>' +
      '<polygon points="218,164 196,18 244,18 282,164" fill="' + INK + '"/>' +
      figure(150, 188, 162, RED),
    comparison:
      '<rect x="0" y="96" width="300" height="104" fill="' + SOFT + '"/>' +
      '<rect x="34" y="42" width="50" height="108" fill="' + MID + '"/>' +
      '<rect x="216" y="42" width="50" height="108" fill="' + MID + '"/>' +
      figure(150, 178, 124, RED),
    guide: 'M0,164 H300 M150,10 L18,164 M150,10 L282,164',
  },
  'A-009': {
    example:
      '<polygon points="0,200 0,80 124,22 140,200" fill="' + INK + '"/>' +
      '<polygon points="300,200 300,80 176,22 160,200" fill="' + INK + '"/>' +
      '<polygon points="88,200 132,36 168,36 212,200" fill="' + RED + '"/>' +
      '<circle cx="150" cy="30" r="11" fill="' + RED + '"/>',
    comparison:
      '<rect x="0" y="160" width="300" height="40" fill="' + SOFT + '"/>' +
      '<rect x="26" y="34" width="56" height="126" fill="' + MID + '"/>' +
      '<rect x="218" y="34" width="56" height="126" fill="' + MID + '"/>' +
      figure(150, 186, 146, RED),
    guide: 'M150,10 L0,200 M150,10 L300,200 M150,10 L95,200 M150,10 L205,200',
  },
  'A-010': {
    example:
      '<rect x="0" y="32" width="300" height="168" fill="' + SOFT + '"/>' +
      '<polygon points="0,32 300,32 250,200 50,200" fill="' + MID + '"/>' +
      '<ellipse cx="150" cy="148" rx="34" ry="12" fill="' + INK + '" opacity="0.22"/>' +
      figure(150, 152, 82, RED),
    comparison:
      '<rect x="0" y="100" width="300" height="100" fill="' + SOFT + '"/>' +
      figure(150, 180, 136, RED),
    guide: 'M0,32 H300 M50,200 L150,32 L250,200',
  },
  'A-011': {
    example:
      '<rect x="0" y="0" width="300" height="200" fill="' + SOFT + '"/>' +
      '<rect x="20" y="20" width="260" height="24" fill="' + INK + '"/>' +
      '<rect x="20" y="68" width="260" height="24" fill="' + INK + '"/>' +
      '<rect x="20" y="116" width="260" height="24" fill="' + INK + '"/>' +
      '<rect x="20" y="164" width="260" height="24" fill="' + INK + '"/>' +
      '<polygon points="150,100 228,132 214,154 136,118" fill="' + INK + '" opacity="0.45"/>' +
      '<circle cx="150" cy="100" r="18" fill="' + RED + '"/>',
    comparison:
      '<rect x="0" y="42" width="300" height="158" fill="' + SOFT + '"/>' +
      figure(150, 158, 92, RED),
    guide: 'M150,0 V200 M0,100 H300 M122,72 H178 V128 H122 Z',
  },
  'A-012': {
    example:
      '<rect x="0" y="138" width="300" height="62" fill="' + INK + '"/>' +
      '<polygon points="0,200 132,138 168,138 300,200" fill="' + MID + '"/>' +
      '<rect x="44" y="142" width="68" height="36" rx="4" fill="' + RED + '"/>' +
      figure(214, 154, 72, INK),
    comparison:
      '<rect x="0" y="164" width="300" height="36" fill="' + SOFT + '"/>' +
      '<polygon points="10,164 56,12 100,12 78,164" fill="' + INK + '"/>' +
      figure(150, 188, 156, RED),
    guide: 'M0,138 H300 M0,200 L150,138 L300,200',
  },

  // === 3. Horizontal Position & POV ===
  'A-013': {
    example:
      '<rect x="22" y="24" width="44" height="176" fill="' + INK + '"/>' +
      '<rect x="234" y="24" width="44" height="176" fill="' + INK + '"/>' +
      bust(150, 26, 1.35, RED) +
      '<circle cx="138" cy="58" r="3.5" fill="' + PAPER + '"/><circle cx="162" cy="58" r="3.5" fill="' + PAPER + '"/>',
    comparison:
      bust(138, 28, 1.3, RED) +
      '<circle cx="154" cy="58" r="3.5" fill="' + PAPER + '"/>',
    guide: 'M150,0 V200 M22,100 H278',
  },
  'A-014': {
    example:
      '<polygon points="196,26 276,48 276,196 196,196" fill="' + MID + '"/>' +
      '<polygon points="130,26 196,26 196,196 130,196" fill="' + SOFT + '"/>' +
      '<circle cx="132" cy="64" r="28" fill="' + RED + '"/>' +
      '<polygon points="94,104 162,98 184,200 76,200" fill="' + RED + '"/>' +
      '<circle cx="144" cy="60" r="3.5" fill="' + PAPER + '"/><circle cx="156" cy="61" r="2.8" fill="' + PAPER + '"/>',
    comparison:
      bust(150, 28, 1.35, RED) +
      '<circle cx="138" cy="58" r="3.5" fill="' + PAPER + '"/><circle cx="162" cy="58" r="3.5" fill="' + PAPER + '"/>',
    guide: 'M132,30 V190 M132,62 L245,62',
  },
  'A-015': {
    example:
      '<rect x="0" y="158" width="300" height="42" fill="' + SOFT + '"/>' +
      '<circle cx="104" cy="64" r="26" fill="' + RED + '"/>' +
      '<polygon points="128,58 142,68 128,74" fill="' + RED + '"/>' +
      '<polygon points="80,96 122,96 128,200 72,200" fill="' + RED + '"/>',
    comparison:
      '<rect x="0" y="158" width="300" height="42" fill="' + SOFT + '"/>' +
      bust(150, 28, 1.3, RED),
    guide: 'M138,66 H280 M104,24 V196',
  },
  'A-016': {
    example:
      '<rect x="0" y="112" width="300" height="88" fill="' + SOFT + '"/>' +
      '<circle cx="196" cy="66" r="24" fill="' + RED + '" opacity="0.28"/>' +
      '<polygon points="118,112 196,62 274,112" fill="' + MID + '"/>' +
      bust(112, 42, 1.15, INK),
    comparison:
      '<rect x="0" y="112" width="300" height="88" fill="' + SOFT + '"/>' +
      bust(150, 32, 1.25, RED) +
      '<circle cx="138" cy="60" r="3.5" fill="' + PAPER + '"/><circle cx="162" cy="60" r="3.5" fill="' + PAPER + '"/>',
    guide: 'M0,112 H300 M112,72 L196,66',
  },
  'A-017': {
    example:
      '<rect x="0" y="128" width="300" height="72" fill="' + SOFT + '"/>' +
      bust(198, 36, 1.1, RED) +
      '<circle cx="62" cy="116" r="44" fill="' + INK + '"/>' +
      '<path d="M0,200 L0,136 Q66,118 128,200 Z" fill="' + INK + '"/>',
    comparison:
      '<rect x="0" y="128" width="300" height="72" fill="' + SOFT + '"/>' +
      bust(150, 34, 1.15, RED),
    guide: 'M128,0 V200 M150,24 H246 V176 H150 Z',
  },
  'A-018': {
    example:
      '<rect x="0" y="112" width="300" height="88" fill="' + SOFT + '"/>' +
      '<rect x="112" y="42" width="76" height="106" fill="' + MID + '"/>' +
      '<circle cx="150" cy="96" r="18" fill="' + RED + '"/>' +
      '<path d="M24,200 L64,132 L92,146 L72,200 Z" fill="' + INK + '"/>' +
      '<path d="M276,200 L236,132 L208,146 L228,200 Z" fill="' + INK + '"/>',
    comparison:
      '<rect x="0" y="112" width="300" height="88" fill="' + SOFT + '"/>' +
      figure(150, 176, 118, RED),
    guide: 'M46,196 L150,96 L254,196 M112,42 H188 V148 H112 Z',
  },

  // === 4. Lens, Tilt & Depth ===
  'A-019': {
    example:
      '<polygon points="0,0 120,74 120,126 0,200" fill="' + INK + '"/>' +
      '<polygon points="300,0 180,74 180,126 300,200" fill="' + INK + '"/>' +
      '<rect x="120" y="74" width="60" height="52" fill="' + SOFT + '"/>' +
      '<circle cx="96" cy="126" r="38" fill="' + RED + '"/>' +
      figure(150, 124, 34, INK),
    comparison:
      '<rect x="34" y="34" width="232" height="132" fill="' + SOFT + '"/>' +
      figure(150, 166, 108, RED),
    guide: 'M0,0 L150,100 L300,0 M0,200 L150,100 L300,200',
  },
  'A-020': {
    example:
      '<rect x="0" y="138" width="300" height="62" fill="' + SOFT + '"/>' +
      '<rect x="36" y="42" width="46" height="96" fill="' + MID + '"/>' +
      '<rect x="218" y="42" width="46" height="96" fill="' + MID + '"/>' +
      figure(150, 174, 120, RED),
    comparison:
      '<polygon points="0,12 110,76 110,132 0,192" fill="' + MID + '"/>' +
      '<polygon points="300,12 190,76 190,132 300,192" fill="' + MID + '"/>' +
      figure(150, 174, 120, RED),
    guide: 'M0,138 H300 M82,42 V138 M218,42 V138',
  },
  'A-021': {
    example:
      '<circle cx="150" cy="86" r="72" fill="' + MID + '"/>' +
      '<rect x="20" y="54" width="54" height="146" fill="' + INK + '" opacity="0.28"/>' +
      '<rect x="226" y="40" width="54" height="160" fill="' + INK + '" opacity="0.28"/>' +
      figure(150, 186, 118, RED),
    comparison:
      '<circle cx="150" cy="56" r="16" fill="' + MID + '"/>' +
      '<rect x="0" y="142" width="300" height="58" fill="' + SOFT + '"/>' +
      figure(150, 186, 118, RED),
    guide: 'M78,14 H222 V158 H78 Z M0,142 H300',
  },
  'A-022': {
    example:
      '<circle cx="52" cy="56" r="24" fill="' + MID + '" opacity="0.45"/>' +
      '<circle cx="244" cy="48" r="30" fill="' + MID + '" opacity="0.4"/>' +
      '<circle cx="236" cy="140" r="22" fill="' + MID + '" opacity="0.35"/>' +
      '<circle cx="64" cy="152" r="26" fill="' + MID + '" opacity="0.35"/>' +
      bust(150, 26, 1.4, RED),
    comparison:
      '<rect x="22" y="26" width="52" height="174" fill="' + INK + '"/>' +
      '<rect x="226" y="26" width="52" height="174" fill="' + INK + '"/>' +
      '<line x1="0" y1="90" x2="300" y2="90" stroke="' + INK + '" stroke-width="2"/>' +
      bust(150, 26, 1.4, RED),
    guide: 'M102,16 H198 V188 H102 Z',
  },
  'A-023': {
    example:
      '<rect x="0" y="128" width="300" height="72" fill="' + SOFT + '"/>' +
      '<rect x="218" y="34" width="60" height="94" fill="' + INK + '"/>' +
      '<rect x="232" y="50" width="12" height="16" fill="' + PAPER + '"/>' +
      '<rect x="254" y="50" width="12" height="16" fill="' + PAPER + '"/>' +
      figure(148, 166, 98, RED) +
      '<rect x="24" y="114" width="44" height="72" fill="' + INK + '"/>',
    comparison:
      '<circle cx="246" cy="72" r="34" fill="' + MID + '" opacity="0.4"/>' +
      '<circle cx="46" cy="148" r="32" fill="' + MID + '" opacity="0.4"/>' +
      figure(148, 166, 98, RED),
    guide: 'M24,114 H68 V186 H24 Z M120,68 H176 V166 H120 Z M218,34 H278 V128 H218 Z',
  },
  'A-024': {
    example:
      '<g transform="rotate(-18 150 100)">' +
      '<rect x="-40" y="136" width="380" height="110" fill="' + SOFT + '"/>' +
      '<rect x="20" y="12" width="44" height="124" fill="' + INK + '"/>' +
      '<rect x="236" y="12" width="44" height="124" fill="' + INK + '"/>' +
      figure(150, 170, 122, RED) +
      '</g>',
    comparison:
      '<rect x="0" y="136" width="300" height="64" fill="' + SOFT + '"/>' +
      '<rect x="20" y="12" width="44" height="124" fill="' + INK + '"/>' +
      '<rect x="236" y="12" width="44" height="124" fill="' + INK + '"/>' +
      figure(150, 170, 122, RED),
    guide: 'M0,185 L300,87 M114,0 L178,200',
  },
};

function angleArt(guide, variant = 'example') {
  const s = scenes[guide.id];
  if (!s) return wrap('', '', guide.titleJa);
  const body = variant === 'comparison' ? s.comparison : s.example;
  return wrap(body, variant === 'example' ? s.guide : '', guide.titleJa);
}

function angleThumb(guide) {
  const s = scenes[guide.id];
  if (!s) return wrap('', '', guide.titleJa);
  return wrap(s.example, '', guide.titleJa);
}

function angleGuide(guide) {
  return scenes[guide.id]?.guide || '';
}

const anglesPosterSvg = wrap(
  '<polygon points="18,164 56,18 104,18 82,164" fill="' + INK + '"/>' +
    '<polygon points="218,164 196,18 244,18 282,164" fill="' + INK + '"/>' +
    '<rect x="0" y="164" width="300" height="36" fill="' + MID + '"/>' +
    figure(150, 188, 152, RED),
  'M0,164 H300 M150,12 L18,164 M150,12 L282,164 M98,32 H202 V188 H98 Z',
  'カメラ・アングル図鑑',
);

module.exports = { angleArt, angleThumb, angleGuide, anglesPosterSvg };
