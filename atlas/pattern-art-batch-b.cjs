const { svg, ink, paper, red } = require('./art.cjs');

const rect = (x, y, w, h, fill = ink, r = 0) =>
  '<rect x="' +
  x +
  '" y="' +
  y +
  '" width="' +
  w +
  '" height="' +
  h +
  '" rx="' +
  r +
  '" fill="' +
  fill +
  '"/>';
const circle = (x, y, r, color) =>
  '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + color + '"/>';
const line = (x, y, x2, y2, color = ink, sw = 2) =>
  '<path d="M' +
  x +
  ' ' +
  y +
  ' ' +
  x2 +
  ' ' +
  y2 +
  '" fill="none" stroke="' +
  color +
  '" stroke-width="' +
  sw +
  '"/>';
const text = (x, y, txt, size, color = ink) =>
  '<text x="' +
  x +
  '" y="' +
  y +
  '" fill="' +
  color +
  '" font-family="Georgia,serif" font-size="' +
  size +
  '">' +
  txt +
  '</text>';

const panel = rect(40, 27, 220, 147, '#f8f4e8');

// Crisp 3:2 (viewBox="0 0 300 200") architectural SVG cover shapes matching atlas/pattern-art.cjs.
const paths = {
  'before-after-slider':
    panel +
    rect(54, 42, 192, 112, ink, 6) +
    rect(56, 44, 94, 108, '#e6e2d8', 4) +
    rect(150, 44, 94, 108, paper, 4) +
    rect(66, 62, 62, 6, '#8c887e', 2) +
    rect(66, 76, 72, 4, '#b9b4a7', 2) +
    rect(66, 86, 54, 4, '#b9b4a7', 2) +
    rect(164, 60, 66, 8, ink, 2) +
    rect(164, 76, 68, 4, '#4c4f57', 2) +
    rect(164, 86, 56, 4, '#4c4f57', 2) +
    rect(164, 104, 54, 18, red, 4) +
    rect(149, 42, 2, 112, red) +
    circle(150, 98, 14, red) +
    circle(150, 98, 11, paper) +
    line(144, 98, 156, 98, red, 2) +
    rect(54, 160, 192, 4, '#d8d1c3', 2) +
    rect(54, 160, 96, 4, red, 2),

  'scroll-progress-reveal':
    panel +
    rect(54, 38, 192, 124, '#d8d1c3', 6) +
    rect(55.5, 39.5, 189, 121, paper, 5) +
    rect(56, 40, 188, 16, '#f8f4e8') +
    rect(56, 54, 188, 4, '#efeae0') +
    rect(56, 54, 114, 4, red) +
    rect(66, 66, 168, 28, '#efeae0', 4) +
    rect(74, 74, 86, 5, ink, 2) +
    rect(74, 83, 134, 4, '#4c4f57', 2) +
    rect(66, 100, 168, 28, '#efeae0', 4) +
    rect(74, 108, 96, 5, ink, 2) +
    rect(74, 117, 120, 4, '#4c4f57', 2) +
    rect(66, 134, 168, 22, '#f4f0e6', 4) +
    rect(74, 142, 74, 4, '#9b9890', 2),

  'aurora-gradient':
    panel +
    rect(50, 38, 200, 124, ink, 8) +
    circle(110, 82, 44, red) +
    '<circle cx="192" cy="116" r="46" fill="#2555FF" fill-opacity="0.72"/>' +
    '<circle cx="152" cy="74" r="34" fill="#14B8A6" fill-opacity="0.58"/>' +
    '<rect x="74" y="64" width="152" height="72" rx="6" fill="' +
    paper +
    '" fill-opacity="0.9"/>' +
    rect(86, 78, 92, 7, ink, 2) +
    rect(86, 92, 124, 4, '#4c4f57', 2) +
    rect(86, 102, 98, 4, '#4c4f57', 2) +
    rect(86, 116, 48, 12, red, 4),

  'kinetic-typography':
    panel +
    rect(54, 42, 192, 116, paper, 6) +
    rect(64, 56, 118, 12, ink, 2) +
    rect(76, 80, 144, 14, red, 2) +
    rect(88, 106, 128, 12, ink, 2) +
    line(64, 72, 236, 72, '#d8d1c3', 1) +
    line(64, 98, 236, 98, '#d8d1c3', 1) +
    line(64, 122, 236, 122, '#d8d1c3', 1) +
    rect(64, 134, 44, 14, red, 4) +
    rect(114, 134, 44, 14, '#d8d1c3', 4),

  'responsive-bento-grid':
    panel +
    rect(52, 40, 126, 62, red, 6) +
    rect(54, 42, 122, 58, '#f4e6e2', 4) +
    rect(64, 54, 74, 7, ink, 2) +
    rect(64, 67, 94, 4, '#4c4f57', 2) +
    rect(64, 76, 78, 4, '#4c4f57', 2) +
    rect(186, 40, 62, 62, '#d8d1c3', 6) +
    rect(187.5, 41.5, 59, 59, paper, 4) +
    text(197, 78, '99', 22, ink) +
    rect(52, 110, 62, 52, '#d8d1c3', 6) +
    rect(53.5, 111.5, 59, 49, paper, 4) +
    rect(62, 126, 36, 5, ink, 2) +
    rect(62, 137, 42, 4, '#9b9890', 2) +
    rect(122, 110, 126, 52, '#d8d1c3', 6) +
    rect(123.5, 111.5, 123, 49, paper, 4) +
    rect(134, 124, 82, 6, ink, 2) +
    rect(134, 136, 98, 4, '#4c4f57', 2),

  'file-upload-dropzone':
    panel +
    '<rect x="54" y="40" width="192" height="86" rx="8" fill="' +
    paper +
    '" stroke="' +
    ink +
    '" stroke-width="2" stroke-dasharray="6 4"/>' +
    circle(150, 68, 14, '#f4e6e2') +
    line(150, 75, 150, 61, red, 2.5) +
    '<path d="M144 67l6-6 6 6" fill="none" stroke="' +
    red +
    '" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>' +
    rect(108, 90, 84, 5, ink, 2) +
    rect(118, 102, 64, 14, red, 4) +
    rect(54, 134, 192, 28, '#efeae0', 5) +
    rect(64, 145, 96, 6, ink, 2) +
    rect(176, 141, 60, 14, ink, 4),
};

// Cobalt X-RAY structural guide paths matching atlas/pattern-art.cjs.
const guides = {
  'before-after-slider': 'M150 0v200M54 0v200M246 0v200M0 98h300M0 154h300',
  'scroll-progress-reveal': 'M56 0v200M244 0v200M0 54h300M0 100h300M0 134h300',
  'aurora-gradient': 'M50 0v200M250 0v200M74 64h152v72H74ZM0 100h300',
  'kinetic-typography': 'M64 0v200M76 0v200M88 0v200M0 72h300M0 98h300M0 122h300',
  'responsive-bento-grid': 'M52 0v200M114 0v200M186 0v200M248 0v200M0 102h300M0 110h300',
  'file-upload-dropzone': 'M150 0v200M54 0v200M246 0v200M0 126h300M0 134h300',
};

const patternArtBatchB = (id) => {
  if (!paths[id]) throw Error('Missing batch-b pattern cover: ' + id);
  return svg(paths[id]);
};

module.exports = { paths, guides, patternArtBatchB };
