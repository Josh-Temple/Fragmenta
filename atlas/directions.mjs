// Curated suggestions, not claims about viewers' emotional responses.
export const directions = [
  [
    '静けさ',
    '静寂 静かな 穏やか 静謐 quiet calm',
    'C-014 A-016 P-001 wabi-sabi',
    '人物を端に寄せ、背中の先に広い空を残す。',
  ],
  [
    '孤独',
    '孤独感 寂しさ ひとり 一人 solitude lonely',
    'C-017 A-001 P-010 minimalism',
    '建物に比べて人物を小さくし、周囲に人を置かない。',
  ],
  [
    '迫力',
    '威圧感 力強さ 力強い dramatic power',
    'C-002 A-008 P-003 brutalism',
    '足元から見上げ、両脚と肩で大きな台形をつくる。',
  ],
  [
    '不安',
    '不安感 不穏 違和感 緊張感 tension uneasy',
    'C-023 A-024 P-007 constructivism',
    '振り返る視線の先を画面端で切り、水平線を傾ける。',
  ],
  [
    '疾走感',
    'スピード感 速さ 躍動感 加速 speed motion',
    'C-005 A-015 P-014 retro-futurism',
    '走る姿を横から捉え、体の傾きに背景の斜線を合わせる。',
  ],
  [
    '逆光',
    'シルエット 影 silhouette backlight',
    'C-025 A-002 P-009 minimalism',
    '明るい背景の前に全身を置き、腕と胴の間に隙間を残す。',
  ],
];
export const finishes = {
  minimalism: ['ミニマリズム', 'few large shapes, restrained palette', '大きな形と少数の色'],
  'wabi-sabi': ['侘び寂び', 'weathered surfaces, muted earth tones', '風化した質感と淡い土色'],
  brutalism: [
    'ブルータリズム',
    'raw concrete textures, bold geometric masses',
    '粗いコンクリートの質感と重い幾何形態',
  ],
  constructivism: ['構成主義', 'diagonal planes, black and red blocks', '斜めの面と黒・赤の色面'],
  'retro-futurism': [
    'レトロフューチャー',
    'streamlined forms, vintage chrome and saturated accents',
    '流線形、クローム、鮮やかな差し色',
  ],
  cyberpunk: [
    'サイバーパンク',
    'dark urban silhouettes, sparse neon reflections',
    '暗い都市の輪郭と点在するネオンの反射',
  ],
  'pixel-art': [
    'ピクセルアート',
    'crisp pixel clusters, limited indexed colors',
    '輪郭の明確なドットと限定色',
  ],
  bauhaus: ['バウハウス', 'primary colors, circles and rectangular planes', '原色、円と矩形の面'],
};
export function suggestions(q) {
  return directions.filter(([name, aliases]) => [name, ...aliases.split(' ')].includes(q));
}
export function combo(ids) {
  const [c, a, p, style] = ids.split(' ');
  return '/prompt-builder?' + new URLSearchParams({ c, a, p, style });
}
