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
const line = (x, y, x2, y2, color = ink) =>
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
  '" stroke-width="2"/>';
const lines = (x, y, n, width) =>
  Array.from({ length: n }, (_, i) =>
    rect(x, y + i * 11, width - (i === n - 1 ? width * 0.28 : 0), 3),
  ).join('');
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
const shapes = {
  'inline-validation':
    panel +
    rect(56, 44, 78, 7, ink, 2) +
    rect(142, 44, 24, 7, red, 2) +
    rect(56, 58, 124, 4, '#9b9890', 2) +
    rect(56, 72, 188, 42, red, 6) +
    rect(58, 74, 184, 38, paper, 4) +
    rect(70, 90, 114, 6, ink, 2) +
    circle(226, 93, 9, red) +
    rect(224.5, 88, 3, 6, paper, 1) +
    circle(226, 97.5, 1.5, paper) +
    rect(56, 124, 188, 28, '#f4e6e2', 4) +
    rect(56, 124, 4, 28, red, 2) +
    rect(68, 134, 146, 5, red, 2) +
    rect(68, 143, 92, 4, '#4c4f57', 2),
  'article-table-of-contents':
    panel +
    rect(52, 42, 74, 116, '#efeae0', 5) +
    rect(60, 51, 44, 4, '#9b9890', 2) +
    rect(58, 64, 62, 20, '#f4e6e2', 3) +
    rect(58, 64, 3, 20, red, 1) +
    rect(67, 71, 44, 5, red, 2) +
    rect(67, 94, 48, 4, '#4c4f57', 2) +
    rect(67, 112, 40, 4, '#4c4f57', 2) +
    rect(67, 130, 46, 4, '#9b9890', 2) +
    rect(138, 44, 82, 7, ink, 2) +
    rect(138, 58, 106, 4, '#4c4f57', 2) +
    rect(138, 68, 98, 4, '#9b9890', 2) +
    rect(138, 78, 76, 4, '#9b9890', 2) +
    rect(138, 102, 72, 7, ink, 2) +
    rect(138, 116, 104, 4, '#4c4f57', 2) +
    rect(138, 126, 94, 4, '#9b9890', 2) +
    rect(138, 136, 68, 4, '#9b9890', 2),
  'readable-article':
    panel +
    rect(62, 40, 54, 4, '#9b9890', 2) +
    text(60, 76, 'Aa', 34) +
    rect(114, 52, 122, 7, ink, 2) +
    rect(114, 65, 94, 5, '#4c4f57', 2) +
    rect(62, 88, 174, 4, '#4c4f57', 2) +
    rect(62, 98, 156, 4, '#9b9890', 2) +
    rect(62, 114, 176, 30, '#efeae0', 4) +
    rect(62, 114, 4, 30, red, 2) +
    rect(74, 123, 146, 4, ink, 2) +
    rect(74, 133, 110, 4, '#4c4f57', 2) +
    rect(62, 154, 176, 1.5, '#d8d1c3') +
    rect(62, 161, 98, 4, '#9b9890', 2),
  'native-faq':
    panel +
    rect(54, 40, 192, 56, red, 5) +
    rect(55.5, 41.5, 189, 53, paper, 4) +
    rect(64, 51, 130, 6, ink, 2) +
    circle(232, 54, 8, '#f4e6e2') +
    rect(228, 53, 8, 2, red, 1) +
    rect(62, 66, 176, 1, '#d8d1c3') +
    rect(64, 73, 156, 4, '#4c4f57', 2) +
    rect(64, 83, 114, 4, '#9b9890', 2) +
    rect(54, 104, 192, 26, '#d8d1c3', 5) +
    rect(55, 105, 190, 24, paper, 4) +
    rect(64, 114, 118, 5, ink, 2) +
    circle(232, 117, 7, '#efeae0') +
    rect(228.5, 116, 7, 2, ink, 1) +
    rect(231, 113.5, 2, 7, ink, 1) +
    rect(54, 136, 192, 26, '#d8d1c3', 5) +
    rect(55, 137, 190, 24, paper, 4) +
    rect(64, 146, 136, 5, ink, 2) +
    circle(232, 149, 7, '#efeae0') +
    rect(228.5, 148, 7, 2, ink, 1) +
    rect(231, 145.5, 2, 7, ink, 1),
  'pricing-comparison':
    panel +
    rect(54, 38, 98, 4, '#9b9890', 2) +
    rect(54, 49, 90, 110, '#d8d1c3', 5) +
    rect(55, 50, 88, 108, paper, 4) +
    rect(64, 60, 48, 5, ink, 2) +
    rect(64, 73, 38, 11, ink, 2) +
    rect(64, 93, 66, 4, '#4c4f57', 2) +
    rect(64, 103, 54, 4, '#9b9890', 2) +
    rect(64, 113, 60, 4, '#9b9890', 2) +
    rect(64, 132, 70, 18, ink, 4) +
    rect(65.5, 133.5, 67, 15, paper, 3) +
    rect(82, 139, 34, 4, ink, 2) +
    rect(156, 49, 90, 110, red, 5) +
    rect(158, 51, 86, 106, paper, 4) +
    rect(166, 60, 42, 5, ink, 2) +
    rect(214, 59, 22, 7, '#f4e6e2', 3) +
    rect(166, 73, 44, 11, ink, 2) +
    rect(166, 93, 68, 4, '#4c4f57', 2) +
    rect(166, 103, 58, 4, '#9b9890', 2) +
    rect(166, 113, 62, 4, '#9b9890', 2) +
    rect(166, 132, 70, 18, red, 4) +
    rect(182, 139, 38, 4, paper, 2),
  'release-timeline':
    panel +
    line(76, 40, 76, 162, '#8c887e') +
    circle(76, 56, 6, red) +
    rect(92, 42, 152, 34, red, 5) +
    rect(93.5, 43.5, 149, 31, paper, 4) +
    rect(102, 50, 42, 4, '#9b9890', 2) +
    rect(150, 49, 28, 6, '#f4e6e2', 2) +
    rect(102, 60, 118, 5, ink, 2) +
    circle(76, 98, 5, ink) +
    rect(92, 84, 152, 34, '#d8d1c3', 5) +
    rect(93, 85, 150, 32, paper, 4) +
    rect(102, 92, 42, 4, '#9b9890', 2) +
    rect(150, 91, 26, 6, '#efeae0', 2) +
    rect(102, 102, 108, 5, ink, 2) +
    circle(76, 140, 5, ink) +
    rect(92, 126, 152, 34, '#d8d1c3', 5) +
    rect(93, 127, 150, 32, paper, 4) +
    rect(102, 134, 42, 4, '#9b9890', 2) +
    rect(150, 133, 24, 6, '#efeae0', 2) +
    rect(102, 144, 96, 5, ink, 2),
  'metric-summary':
    panel +
    rect(52, 40, 84, 6, ink, 2) +
    rect(176, 41, 71, 4, '#9b9890', 2) +
    [
      { x: 52, val: '128', featured: true, pill: '#f4e6e2', pillInk: red },
      { x: 119, val: '4.2', featured: false, pill: '#efeae0', pillInk: ink },
      { x: 186, val: '16', featured: false, pill: '#efeae0', pillInk: '#4c4f57' },
    ]
      .map(
        (m) =>
          rect(m.x, 56, 61, 102, m.featured ? red : '#d8d1c3', 5) +
          rect(m.x + 1.5, 57.5, 58, 99, paper, 4) +
          rect(m.x + 9, 68, 38, 4, '#9b9890', 2) +
          text(m.x + 9, 104, m.val, 22, ink) +
          rect(m.x + 9, 114, 30, 4, '#9b9890', 2) +
          rect(m.x + 9, 130, 38, 12, m.pill, 3) +
          rect(m.x + 15, 134, 26, 4, m.pillInk, 2),
      )
      .join(''),
  'breadcrumb-trail':
    panel +
    rect(52, 56, 196, 36, '#efeae0', 6) +
    rect(60, 67, 40, 14, paper, 3) +
    rect(66, 72, 28, 4, ink, 1) +
    text(106, 78, '/', 13, '#8c887e') +
    rect(116, 67, 46, 14, paper, 3) +
    rect(122, 72, 34, 4, ink, 1) +
    text(168, 78, '/', 13, '#8c887e') +
    rect(178, 66, 62, 16, red, 4) +
    rect(185, 72, 48, 4, paper, 2) +
    rect(52, 104, 196, 52, '#d8d1c3', 5) +
    rect(53, 105, 194, 50, paper, 4) +
    rect(64, 116, 86, 6, ink, 2) +
    rect(64, 129, 158, 4, '#4c4f57', 2) +
    rect(64, 139, 122, 4, '#9b9890', 2),
  'empty-state':
    panel +
    '<rect x="54" y="40" width="192" height="120" rx="6" fill="' +
    paper +
    '" stroke="#8c887e" stroke-width="1.5" stroke-dasharray="5 4"/>' +
    circle(150, 68, 16, '#efeae0') +
    '<circle cx="148" cy="66" r="6" fill="none" stroke="' +
    ink +
    '" stroke-width="2"/>' +
    line(153, 71, 158, 76, ink) +
    rect(104, 92, 92, 6, ink, 2) +
    rect(86, 104, 128, 4, '#9b9890', 2) +
    rect(102, 112, 96, 4, '#9b9890', 2) +
    rect(82, 126, 66, 20, red, 4) +
    rect(94, 134, 42, 4, paper, 2) +
    rect(154, 126, 64, 20, '#8c887e', 4) +
    rect(155.5, 127.5, 61, 17, paper, 3) +
    rect(166, 134, 40, 4, ink, 2),
  'responsive-data-table':
    panel +
    rect(54, 38, 138, 4, '#9b9890', 2) +
    rect(54, 48, 192, 104, ink, 5) +
    rect(55.5, 49.5, 189, 101, paper, 4) +
    rect(56, 50, 188, 16, '#f8f4e8') +
    rect(64, 56, 86, 4, ink, 2) +
    rect(56, 66, 188, 18, ink) +
    rect(64, 73, 36, 4, paper, 2) +
    rect(122, 73, 46, 4, paper, 2) +
    rect(198, 73, 36, 4, paper, 2) +
    [84, 106, 128]
      .map(
        (y, i) =>
          (i > 0 ? rect(56, y, 188, 1, '#d8d1c3') : '') +
          rect(64, y + 9, 34, 4, ink, 2) +
          rect(122, y + 9, 50, 4, '#4c4f57', 2) +
          rect(206, y + 9, 28, 4, i === 0 ? red : '#4c4f57', 2),
      )
      .join('') +
    rect(114, 66, 1, 84, '#d8d1c3') +
    rect(184, 66, 1, 84, '#d8d1c3') +
    rect(54, 158, 192, 4, '#d8d1c3', 2) +
    rect(64, 158, 86, 4, red, 2),
  'elastic-button':
    rect(83, 81, 147, 61, ink, 30) + rect(75, 70, 147, 61, red, 30) + line(116, 100, 182, 100, paper),
  'smart-skeleton':
    panel +
    circle(87, 76, 19, '#b9b4a7') +
    rect(120, 64, 95, 8, '#aaa598', 4) +
    rect(120, 84, 66, 7, '#ccc6b9', 3) +
    rect(66, 121, 151, 9, '#ccc6b9', 3),
  'fluid-toggle': rect(67, 61, 166, 79, ink, 40) + circle(191, 100, 30, red),
  'glass-tilt':
    '<path d="m78 62 125-32 25 107-126 32Z" fill="' +
    ink +
    '"/><path d="m94 77 125-32 25 107-126 32Z" fill="' +
    red +
    '" fill-opacity=".78"/>',
  'glitch-text':
    text(44, 111, 'GLITCH', 47, red) + text(41, 107, 'GLITCH', 47) + rect(42, 91, 209, 3, paper),
  'morph-fab': circle(150, 100, 43, red) + rect(126, 97, 48, 6, paper) + rect(147, 76, 6, 48, paper),
  'warm-neo-brutalist-editorial':
    rect(55, 38, 195, 135, ink) +
    rect(49, 32, 195, 135, red) +
    text(62, 103, 'Aa', 72, paper) +
    rect(65, 128, 149, 6, ink),
  'editorial-split-layout':
    panel + rect(40, 27, 104, 147, ink) + circle(93, 86, 24, red) + lines(158, 62, 6, 87),
};
const patternArt = (id) => {
  if (!shapes[id]) throw Error('Missing pattern cover: ' + id);
  return svg(shapes[id]);
};

// Structural guides follow the edges, axes or baselines of the specific cover.
const guides = {
  'inline-validation': 'M56 0v200M244 0v200M0 72h300M0 114h300M0 124h300',
  'article-table-of-contents': 'M52 0v200M126 0v200M138 0v200M0 64h300M0 102h300',
  'readable-article': 'M62 0v200M238 0v200M0 76h300M0 114h300M0 144h300',
  'native-faq': 'M54 0v200M246 0v200M0 66h300M0 104h300M0 136h300',
  'pricing-comparison': 'M54 0v200M144 0v200M156 0v200M246 0v200M0 132h300M0 150h300',
  'release-timeline': 'M76 0v200M92 0v200M244 0v200M0 56h300M0 98h300M0 140h300',
  'metric-summary': 'M52 0v200M119 0v200M186 0v200M247 0v200M0 56h300M0 158h300',
  'breadcrumb-trail': 'M52 0v200M248 0v200M0 56h300M0 92h300M0 104h300',
  'empty-state': 'M150 0v200M54 0v200M246 0v200M0 68h300M0 126h300',
  'responsive-data-table': 'M54 0v200M114 0v200M184 0v200M246 0v200M0 66h300M0 84h300',
  'elastic-button': 'M0 100h300M150 0v200',
  'smart-skeleton': 'M66 0v200M120 0v200',
  'fluid-toggle': 'M0 100h300M191 0v200',
  'glass-tilt': 'M78 62 203 30 228 137 102 169Z',
  'glitch-text': 'M0 107h300M41 0v200',
  'morph-fab': 'M0 100h300M150 0v200',
  'warm-neo-brutalist-editorial': 'M49 0v200M0 103h300',
  'editorial-split-layout': 'M144 0v200M158 0v200',
};
module.exports = { patternArt, guides };
