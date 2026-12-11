const fs = require('node:fs'),
  path = require('node:path');
const { escape: e, link, statuses, crumbs } = require('./html.mjs');
const {
  items,
  sections,
  labels,
  compositionPurposes,
  indexRow,
  itemJson,
  exportPath,
  promptBuilderPayload,
} = require('./catalog.cjs');
const { header, footer, home, listing, promptBuilder } = require('./views.cjs');
const { detail, diagram, island, json } = require('./details.cjs');
const { poster, covers, woodblockExamples } = require('./art.cjs');
const { toSvg } = require('../scripts/composition/render.cjs');
const { retiredRedirects } = require('../scripts/composition/curated36.cjs');
const { styleArt } = require('./style-art.cjs');
const { patternArt } = require('./pattern-art.cjs');
const { angleThumb, anglesPosterSvg } = require('./angle-art.cjs');
const { poseThumb, posesPosterSvg } = require('./pose-art.cjs');
const {pageSizeFor} = require('./list.mjs');
const origin = 'https://fragmenta-6ke.pages.dev';
function materialize(template, emit) {
  const paths = [];
  function page(url, title, description, content, opt = {}) {
    const canonical = opt.noindex ? '' : '<link rel="canonical" href="' + origin + url + '">';
    const full = title + ' — Fragmenta';
    const hierarchy = [
      ['展示室', '/'],
      ...(opt.item
        ? [
            [sections[opt.item.section][0], '/' + opt.item.section],
            [opt.item.title, url],
          ]
        : url === '/'
          ? []
          : [[title, url]]),
    ];
    const metadata =
      '<title>' +
      e(full) +
      '</title><meta name="description" content="' +
      e(description) +
      '">' +
      canonical +
      (opt.noindex ? '<meta name="robots" content="noindex,follow">' : '') +
      '<meta property="og:site_name" content="Fragmenta"><meta property="og:type" content="' +
      (opt.item ? 'article' : 'website') +
      '"><meta property="og:locale" content="ja_JP"><meta property="og:url" content="' +
      origin +
      url +
      '"><meta property="og:title" content="' +
      e(full) +
      '"><meta property="og:description" content="' +
      e(description) +
      '">' +
      (opt.item?.section === 'composition' && woodblockExamples[opt.item.id]
        ? '<meta property="og:image" content="' +
          origin +
          woodblockExamples[opt.item.id].src +
          '"><meta property="og:image:width" content="954"><meta property="og:image:height" content="640"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="' +
          origin +
          woodblockExamples[opt.item.id].src +
          '">'
        : '<meta name="twitter:card" content="summary">') +
      (opt.item
        ? '<link rel="alternate" type="application/json" href="' + exportPath(opt.item) + '">'
        : '') +
      (url !== '/' && !opt.noindex
        ? '<script type="application/ld+json">' +
          json(
            opt.item
              ? {
                  '@context': 'https://schema.org',
                  '@graph': [
                    {
                      '@type': 'BreadcrumbList',
                      itemListElement: hierarchy.map(([name, p], i) => ({
                        '@type': 'ListItem',
                        position: i + 1,
                        name,
                        item: origin + p,
                      })),
                    },
                    {
                      '@type': 'TechArticle',
                      headline: opt.item.title,
                      identifier: opt.item.id,
                      description,
                      inLanguage: 'ja',
                      url: origin + url,
                      creativeWorkStatus: statuses[opt.item.status],
                      license: origin + '/licenses',
                      encoding: {
                        '@type': 'MediaObject',
                        contentUrl: origin + exportPath(opt.item),
                        encodingFormat: 'application/json',
                      },
                    },
                  ],
                }
              : {
                  '@context': 'https://schema.org',
                  '@type': 'BreadcrumbList',
                  itemListElement: hierarchy.map(([name, p], i) => ({
                    '@type': 'ListItem',
                    position: i + 1,
                    name,
                    item: origin + p,
                  })),
                },
          ) +
          '</script>'
        : '');
    const shell =
      header(url) +
      '<main id="main" tabindex="-1" class="' +
      (url === '/' ? 'home' : '') +
      '">' +
      content +
      '</main>' +
      footer;
    const html = template
      .replace('<!--atlas-head-->', () => metadata)
      .replace('<!--atlas-body-->', () => shell);
    emit(url === '/' ? 'index.html' : url.slice(1) + '.html', html);
    if (!opt.noindex) paths.push(url);
  }
  page(
    '/',
    'デザインの展示室',
    '構図の比較図、24のスタイル、UIの実演から、作りたい画面に合う例を探せるデザイン図鑑。',
    home(),
  );
  for (const [s, [title]] of Object.entries(sections)) {
    const rows = items.filter((r) => r.section === s);
    const pages = Math.ceil(rows.length / pageSizeFor(s));
    for (let p = 1; p <= pages; p++)
      page(
        '/' + s + (p > 1 ? '/page/' + p : ''),
        title + (p > 1 ? ' · ' + p : ''),
        title + 'の一覧。' + rows.length + '件を分類・名称・用途から選べます。',
        listing(s, p),
      );
    emit('catalog/index/' + s + '.json', JSON.stringify(rows.map(indexRow)));
  }
  for (const item of items) {
    page(item.path, item.title + '（' + statuses[item.status] + '）', item.summary, detail(item), {
      item,
    });
    emit(exportPath(item).slice(1), JSON.stringify(itemJson(item)));
    if (item.artwork) {
      let svg;
      if (item.section === 'composition')
        svg =
          covers[item.id] ||
          toSvg(item.record.diagram.cover || item.record.diagram.example, {
            width: 300,
            height: 200,
          });
      if (item.section === 'angles') svg = angleThumb(item.record);
      if (item.section === 'poses') svg = poseThumb(item.record);
      if (item.section === 'styles') svg = styleArt(item.record);
      if (item.section === 'browse') svg = patternArt(item.id);
      emit(item.artwork.slice(1), svg);
    }
    if (item.guide)
      emit(
        'art/guides/' + item.section + '/' + item.id + '.svg',
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200"><path d="' +
          item.guide +
          '" stroke="#2555FF" stroke-width="1.6" fill="none" stroke-dasharray="4 3"/></svg>',
      );
  }
  for (const [id, svg] of Object.entries(poster)) emit('art/home/' + id + '.svg', svg);
  emit('art/home/angles.svg', anglesPosterSvg);
  emit('art/home/poses.svg', posesPosterSvg);
  emit('catalog/index/search.json', JSON.stringify(items.map(indexRow)));
  emit(
    'catalog/filters.json',
    JSON.stringify({
      purposes: compositionPurposes.map(({ id, titleJa, description }) => ({
        id,
        titleJa,
        description,
      })),
      labels,
    }),
  );
  emit('catalog/prompt-builder.json', JSON.stringify(promptBuilderPayload()));
  page(
    '/prompt-builder',
    '3軸プロンプト・コンボビルダー',
    '構図（36件）× カメラ・アングル（24件）× ポーズ・所作（24件）を組み合わせて静止画・動画生成AI向けプロンプトを合成するインタラクティブ・ビルダー。',
    promptBuilder(),
  );
  page('/search', '横断検索', '図鑑・ツール・企画を、名前や用途で横断検索。', listing('search'), {
    noindex: true,
  });
  page('/guide', '使い方', '作例の選び方と確認方法。', island('guide', '/guide'));
  page(
    '/licenses',
    '権利・利用条件',
    '個別パターンの権利台帳と利用条件。',
    island('licenses', '/licenses'),
  );
  page(
    '/404',
    'ページが見つかりません',
    '指定された項目は見つかりません。',
    '<h1>ページが見つかりません</h1><p>URLを確認するか、図鑑から項目を探せます。</p>' +
      link('/search', '図鑑を検索'),
    { noindex: true },
  );
  emit(
    'sitemap.xml',
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      paths.map((p) => '<url><loc>' + origin + p + '</loc></url>').join('') +
      '</urlset>',
  );
  const llms = fs.readFileSync(path.join(__dirname, '../public/llms.txt'), 'utf8');
  emit(
    'llms.txt',
    llms.replaceAll('/#/', '/') +
      '\n## 正規URLと項目単位の配布\n- 全項目の索引: /catalog/index/search.json\n- 3軸プロンプト・コンボビルダー: /prompt-builder （3軸JSON: /catalog/prompt-builder.json）\n- サイトマップ: /sitemap.xml\n- UIパターン一覧の別名: /ui （正規URL /browse へ転送）\n- 各項目のHTMLにJSONのalternateリンクがあります。publicationStatusは掲載状態、reviewStatus・evidenceStatusは編集上の検証状況です。利用条件は各項目と /licenses を参照してください。\n',
  );
  const compositionCaseRedirects = items
    .filter((i) => i.section === 'composition')
    .map((i) => '/composition/' + i.id.toLowerCase() + ' ' + i.path + ' 301')
    .join('\n');
  const retiredCompositionRedirects = Object.entries(retiredRedirects)
    .sort(([a], [b]) => a.localeCompare(b))
    .flatMap(([oldId, newId]) => [
      '/composition/' + oldId + ' /composition/' + newId + ' 301',
      '/composition/' + oldId.toLowerCase() + ' /composition/' + newId + ' 301',
    ])
    .join('\n');
  emit(
    '_redirects',
    [
      '/ui /browse 301',
      '/saved /collections 301',
      '/settings / 301',
      compositionCaseRedirects,
      retiredCompositionRedirects,
      '/ui/:id /p/:id 301',
      '/a/:id /p/:id 301',
      '',
    ].join('\n'),
  );
  emit(
    '_headers',
    [
      '/*',
      '  X-Content-Type-Options: nosniff',
      '  Referrer-Policy: strict-origin-when-cross-origin',
      '/catalog/*',
      '  Access-Control-Allow-Origin: *',
      '  Cache-Control: public, max-age=0, must-revalidate',
      '/llms.txt',
      '  Access-Control-Allow-Origin: *',
      '  Content-Type: text/plain; charset=utf-8',
      '',
    ].join('\n'),
  );
  return paths.length;
}
function build(dir) {
  const template = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
  if (!template.includes('<!--atlas-body-->')) throw Error('Missing atlas template');
  const count = materialize(template, (file, body) => {
    const target = path.join(dir, file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, body);
  });
  console.log('Atlas: ' + count + ' canonical HTML pages and ' + items.length + ' item records.');
}
if (require.main === module) build(path.resolve('dist'));
module.exports = { materialize, build };
