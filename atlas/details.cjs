const { lesson } = require('./lessons.cjs');
const React = require('react');
const { renderToString } = require('react-dom/server');
const { StaticRouter, Routes, Route } = require('react-router-dom');
const { load } = require('../scripts/load-data.cjs');
const { escape: e, link, para, list, block, mark, crumbs } = require('./html.mjs');
const {
  sections,
  items,
  byId,
  labels,
  exportPath,
  getReview,
  compositionBrief,
} = require('./catalog.cjs');
const { woodblockExamples } = require('./art.cjs');
const { angleArt } = require('./angle-art.cjs');
const { poseArt } = require('./pose-art.cjs');
const Diagram = load('components/CompositionDiagram').default;
const { createStyleTokenBundle, getDesignStyleAiPrompt } = load('data/design-style-export');
const h = React.createElement;
const pageComponents = {
  styles: ['DesignStyles', '/styles/:id'],
  browse: ['AnimationDetail', '/p/:id'],
  contrast: ['ContrastTool', '/tools/contrast'],
  typography: ['TypographyTool', '/tools/typography'],
  licenses: ['Licenses', '/licenses'],
  guide: ['BestPractices', '/guide'],
};
const json = (x) => JSON.stringify(x).replaceAll('<', '\\u003c');
function island(key, path, props = {}) {
  const [file, route] = pageComponents[key],
    Page = load('pages/' + file).default;
  const markup = renderToString(
    h(
      StaticRouter,
      { location: path },
      h(Routes, null, h(Route, { path: route, element: h(Page, props) })),
    ),
  );
  return (
    '<div class="widget" data-widget="' +
    key +
    '">' +
    markup +
    '</div><script type="application/json" id="widget-props">' +
    json(props) +
    '</script>'
  );
}
const itemLink = (id, reason = '') => {
  const r = byId.get(id);
  return r ? '<li>' + link(r.path, r.title) + ' ' + e(reason) + '</li>' : '';
};
function promptToolkit(g) {
  const spec = g.aiPromptSpec;
  if (!spec) return '';
  const tokensText = spec.primaryTokens.join(', ');
  const modes = [
    ['tokens', '英語トークン', tokensText],
    ['still', '静止画EN', spec.templates.stillEn],
    ...(spec.templates.videoEn ? [['video', '動画EN', spec.templates.videoEn]] : []),
    ['ja', '日本語', g.aiInstruction],
  ];
  const buttons = modes
    .map(
      ([key, label, val], i) =>
        '<button type="button" data-prompt-tab="' +
        key +
        '" data-prompt-target="ai-prompt-en" data-prompt-value="' +
        e(val) +
        '" aria-pressed="' +
        (i === 0 ? 'true' : 'false') +
        '">' +
        e(label) +
        '</button>',
    )
    .join('');
  const chips = (arr, cls) =>
    arr && arr.length
      ? '<div class="prompt-chips">' +
        arr.map((t) => '<span class="prompt-chip ' + cls + '">' + e(t) + '</span>').join('') +
        '</div>'
      : '';
  const mods = [
    ...(spec.modifiers?.lens || []),
    ...(spec.modifiers?.lighting || []),
    ...(spec.modifiers?.motion || []),
  ];
  return (
    '<div class="prompt-toolkit" data-prompt-group>' +
    '<div class="seg-group prompt-tabs" role="group" aria-label="AIプロンプト形式の切替">' +
    buttons +
    '</div>' +
    '<pre class="ai-preview" id="ai-prompt-en" lang="en">' +
    e(tokensText) +
    '</pre>' +
    '<div class="sheet-actions"><button class="action" type="button" data-copy-prompt="ai-prompt-en">英語プロンプトをコピー</button><span class="copy-status" role="status"></span></div>' +
    '<div class="prompt-meta">' +
    '<div><h3>避けるべき曖昧語 (Avoid)</h3>' +
    chips(spec.avoidTokens, 'prompt-chip-avoid') +
    '</div>' +
    (spec.negativeHints?.length
      ? '<div><h3>崩れ防止ヒント (Guard)</h3>' + chips(spec.negativeHints, 'prompt-chip-guard') + '</div>'
      : '') +
    (mods.length
      ? '<div><h3>相性の良い修飾語 (Lens / Light / Motion)</h3>' + chips(mods, 'prompt-chip-mod') + '</div>'
      : '') +
    '</div></div>'
  );
}

function copy(text, id = 'brief') {
  return (
    '<details class="copy-text"><summary>判断材料の全文</summary><pre id="' +
    id +
    '">' +
    e(text) +
    '</pre></details><button class="action" type="button" data-copy="' +
    id +
    '">指示文をコピー</button><span class="copy-status" role="status"></span>'
  );
}
function sources(data) {
  const rows = data.sources || [];
  return (
    (data.sourceNote ? para(data.sourceNote) : '') +
    (rows.length
      ? '<ul class="sources">' +
        rows
          .map(
            (s) =>
              '<li>' +
              link(s.url, s.publisher + ' · ' + s.title) +
              para(s.scope) +
              para(s.rights) +
              '</li>',
          )
          .join('') +
        '</ul>'
      : para('外部出典の登録は未完了です。'))
  );
}
const saveButton='<button type="button" class="action" id="save-item">＋ 保存</button>';
function heading(item, withTabs = false) {
  const catCrumb =
    item.category && ['composition', 'angles', 'poses', 'styles', 'browse', 'knowledge'].includes(item.section)
      ? [[labels[item.category] || item.category, '/' + item.section + '?category=' + encodeURIComponent(item.category)]]
      : [];
  return (
    crumbs([
      ['展示室', '/'],
      [sections[item.section][0], '/' + item.section],
      ...catCrumb,
      [item.title],
    ]) +
    '<div class="detail-bar"><header class="detail-title"><p class="eyebrow">' +
    e(item.id) +
    (item.category ? ' · ' + e(labels[item.category] || item.category) : '') +
    '</p><div class="detail-headline"><h1 tabindex="-1">' +
    e(item.title) +
    '</h1>' + saveButton +
    mark(item.status) +
    '</div></header>' +
    (withTabs ? tabs() : '') +
    '</div>'
  );
}
function tabs() {
  return (
    '<nav class="view-tabs" aria-label="詳細の表示切替">' +
    [
      ['visual', '視覚'],
      ['structure', '構造 (X-Ray)'],
      ['ai-code', 'AI・コード'],
    ]
      .map(([id, t]) => link('#' + id, t, 'data-view="' + id + '"'))
      .join('') +
    '<a href="#sources">出典・権利 ↗</a></nav>'
  );
}
const panel = (id, title, body) =>
  '<section class="view" id="' + id + '" aria-label="' + title + '">' + body + '</section>';
function diagram(g, variant) {
  return renderToString(h(Diagram, { guide: g, variant }), { identifierPrefix: variant + '-' });
}
function composition(item) {
  const g = item.record,
    d = item.data.discovery;
  const compList = items.filter((x) => x.section === 'composition'),
    compIdx = compList.indexOf(item);
  const a = g.id === 'C-025' ? '朱色の円' : '配置例',
    b = g.id === 'C-025' ? '黒い円' : '対照例';
  const wb = woodblockExamples[g.id];
  const woodblockStage = wb
    ? '<div class="woodblock-stage" data-woodblock="' +
      e(g.id) +
      '"><div class="woodblock-head"><span class="woodblock-kicker"><i class="wb-dot" aria-hidden="true"></i>実戦作例（版画調）＋ <span lang="en">X-RAY</span> 構造線</span><button class="action xray-btn" type="button" data-wb-xray aria-pressed="false"><span lang="en">X-RAY</span> 強調</button></div><div class="woodblock-frame"><div class="woodblock-scaler"><img src="' +
      e(wb.src) +
      '" alt="' +
      e(wb.alt || g.titleJa + 'の版画調実戦作例') +
      '" width="954" height="640"><svg class="woodblock-overlay" viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><g fill="none" stroke="var(--cobalt)">' +
      wb.overlay +
      '</g></svg></div></div><p class="woodblock-caption"><strong>作例のポイント</strong>' +
      e(wb.caption) +
      '</p></div>'
    : '';
  const isSpecial = false;
  const toolbar =
    '<div class="diagram-bar"><span class="diagram-caption">比較模式図（' +
    a +
    ' ／ ' +
    b +
    '）' +
    (g.changed ? '　<span class="changed-chip">変えた1要素：' + e(g.changed) + '</span>' : '') +
    '</span><div class="diagram-tools">' +
    (!isSpecial
      ? '<div class="seg-group" role="group" aria-label="比較表示モード"><button type="button" data-compare-mode="side" aria-pressed="true">並列</button><button type="button" data-compare-mode="toggle" aria-pressed="false">切替</button><button type="button" data-compare-mode="slider" aria-pressed="false">スライダー</button></div>'
      : '') +
    '<div class="seg-group" role="group" aria-label="構図検査モード"><button type="button" data-inspect-mode="normal" aria-pressed="true">通常</button><button type="button" data-inspect-mode="gray" aria-pressed="false">白黒</button><button type="button" data-inspect-mode="silhouette" aria-pressed="false">シルエット</button><button type="button" data-inspect-mode="quarter" aria-pressed="false">縮小25%</button></div>' +
    '<button class="action xray-btn" type="button" data-thirds-toggle aria-pressed="false"><span lang="en">X-RAY</span> 構造補助線を強調</button></div></div>' +
    (!isSpecial
      ? '<div class="compare-subbar" data-compare-subbar hidden><div class="seg-group" data-toggle-controls role="group" aria-label="表示する例の切替"><button type="button" data-variant-btn="example" aria-pressed="true">' +
        a +
        'を見る</button><button type="button" data-variant-btn="comparison" aria-pressed="false">' +
        b +
        'を見る</button></div><label class="slider-control" data-slider-controls hidden><span>' +
        a +
        ' ↔ ' +
        b +
        '</span><input type="range" min="0" max="100" value="50" data-split-range aria-label="配置例と対照例の比較スライダー"></label></div>'
      : '');
  const pair =
    '<div class="pair' +
    (isSpecial ? ' stacked' : '') +
    '" data-thirds="' +
    e(g.id) +
    '" data-mode="side" data-active-variant="example" style="--split:50%">' +
    [
      [a, 'example', g.example],
      [b, 'comparison', g.contrast],
    ]
      .map(
        ([name, v, desc]) =>
          '<figure><div class="drawing">' +
          diagram(g, v) +
          '</div><figcaption><strong>' +
          name +
          '</strong>' +
          e(desc) +
          '</figcaption></figure>',
      )
      .join('') +
    '</div>';
  const purpose = d.choices
    .map((c) => {
      const r = getReview(g.id, c);
      return (
        '<article class="purpose-note" data-for-purpose="' +
        e(c.purposeId) +
        '"><h3>' +
        link('/composition?purpose=' + c.purposeId, c.titleJa) +
        '</h3>' +
        para('適した理由：' + c.reasonJa) +
        para('避けたい設計・注意点：' + c.cautionJa) +
        para('確認ポイント：' + r.checkJa) +
        '<ul>' +
        itemLink(r.alternativeId, r.alternativeReasonJa) +
        '</ul>' +
        (c.sourceSupport ? para(c.sourceSupport.section + '　' + c.sourceSupport.scopeJa) : '') +
        '</article>'
      );
    })
    .join('');
  const review = d.review;
  const primaryCaution = d.choices[0]?.cautionJa;
  const bulletList = (rows) =>
    rows && rows.length ? '<ul class="sheet-list">' + rows.map((x) => '<li>' + e(x) + '</li>').join('') + '</ul>' : '';
  const summarySheet =
    '<div class="detail-sheet"><div class="sheet-col"><section class="sheet-block"><h2>原理と効く理由</h2>' +
    para(g.definition) +
    (g.whyItWorks ? para(g.whyItWorks) : '') +
    para(g.comparisonPoint) +
    (g.diagramNote ? para(g.diagramNote) : '') +
    '</section>' +
    (g.useCases?.length ? '<section class="sheet-block"><h2>使いどころ</h2>' + bulletList(g.useCases) + '</section>' : '') +
    '<section class="sheet-block"><h2>よくある失敗・確認点</h2>' +
    (g.pitfalls?.length ? bulletList(g.pitfalls) : primaryCaution ? para(primaryCaution) : '') +
    para(review.checkJa) +
    '</section></div><div class="sheet-col sheet-ai" data-prompt-group><div class="sheet-ai-head"><h2>AIへの配置指示</h2><a class="sheet-jump" href="#ai-code" data-jump-view="ai-code">全文・英語語彙へ →</a></div>' +
    (g.aiPromptSpec
      ? '<div class="seg-group prompt-tabs" role="group" aria-label="表示形式の切替">' +
        '<button type="button" data-prompt-tab="ja" data-prompt-target="ai-visual-preview" data-prompt-value="' +
        e(g.aiInstruction) +
        '" aria-pressed="true">日本語</button>' +
        '<button type="button" data-prompt-tab="tokens" data-prompt-target="ai-visual-preview" data-prompt-value="' +
        e(g.aiPromptSpec.primaryTokens.join(', ')) +
        '" aria-pressed="false">英語語彙</button>' +
        '<button type="button" data-prompt-tab="still" data-prompt-target="ai-visual-preview" data-prompt-value="' +
        e(g.aiPromptSpec.templates.stillEn) +
        '" aria-pressed="false">静止画EN</button>' +
        (g.aiPromptSpec.templates.videoEn
          ? '<button type="button" data-prompt-tab="video" data-prompt-target="ai-visual-preview" data-prompt-value="' +
            e(g.aiPromptSpec.templates.videoEn) +
            '" aria-pressed="false">動画EN</button>'
          : '') +
        '</div>'
      : '') +
    '<pre class="ai-preview" id="ai-visual-preview">' +
    e(g.aiInstruction) +
    '</pre><div class="sheet-actions"><button class="action" type="button" data-copy="ai-visual-preview">指示文をコピー</button><span class="copy-status" role="status"></span><a class="action" href="#structure" data-jump-view="structure">構造・用途別条件を見る</a></div></div></div>';
  const structure =
    block(
      'principle',
      '比較設計の着目点と代案',
      (g.changed ? para('比較で変えた1要素：' + g.changed) : '') +
        para(g.comparisonPoint) +
        (g.diagramNote ? para(g.diagramNote) : '') +
        para('確認ポイント：' + review.checkJa) +
        (g.mergedIds?.length ? para('この項目に統合した関連構図ID：' + g.mergedIds.join(' / ')) : '') +
        '<h3>近い場面の代案</h3><ul>' +
        itemLink(review.alternativeId, review.alternativeReasonJa) +
        '</ul>',
    ) +
    block('use', '用途別の適用条件・避けたい設計', '<div class="purpose-grid">' + (purpose || para('個別の用途候補は編集中です。')) + '</div>') +
    (d.relatedComposition.length
      ? block(
          'related',
          '関連する構図',
          '<ul>' + d.relatedComposition.map((r) => itemLink(r.targetId, r.reasonJa)).join('') + '</ul>',
        )
      : '') +
    (g.aiPromptSpec?.pairings?.angleIds?.length
      ? block(
          'related-angles',
          '相性の良いカメラ・アングル',
          '<ul>' + g.aiPromptSpec.pairings.angleIds.map((id) => itemLink(id)).join('') + '</ul>',
        )
      : '') +
    (g.aiPromptSpec?.pairings?.poseIds?.length
      ? block(
          'related-poses',
          '相性の良いポーズ・所作',
          '<ul>' + g.aiPromptSpec.pairings.poseIds.map((id) => itemLink(id)).join('') + '</ul>',
        )
      : '') +
    (g.relatedLegacyIds.length
      ? block(
          'related-ideas',
          '関連する企画（企画段階）',
          '<ul>' + g.relatedLegacyIds.map((id) => itemLink(id)).join('') + '</ul>',
        )
      : '');
  const briefs = Object.fromEntries(
    d.choices.map((c) => [
      c.purposeId,
      {
        brief: compositionBrief(g, c.purposeId),
        instruction: c.aiInstruction || g.aiInstruction,
        reason: c.reasonJa,
        caution: c.cautionJa,
        title: c.titleJa,
      },
    ]),
  );
  const visual = woodblockStage + toolbar + pair + summarySheet;
  return (
    heading(item, true) +
    '<div id="purpose-context"></div>' +
    panel('visual', '視覚', visual) +
    panel('structure', '構造 (X-Ray)', structure) +
    panel(
      'ai-code',
      'AI・コード',
      block(
        'ai',
        'AIへの指示例と判断材料',
        '<p class="ai-lead" id="ai-instruction">' +
          e(g.aiInstruction) +
          '</p>' +
          copy(item.data.aiBrief) +
          para('この項目では配置の指示と模式図を提供しています。目的・媒体・提示画像に合わせて条件を補ってください。'),
      ) +
        (g.aiPromptSpec ? block('ai-prompt-vocab', 'AIプロンプト語彙（英語・静止画／動画）', promptToolkit(g)) : ''),
    ) +
    block(
      'sources',
      '出典・権利と検証状況',
      para('説明・図・AI指示は編集下書きです。項目全体の根拠は未確認です。') +
        sources(item.data) +
        para(item.data.rights) +
        '<div class="source-meta-links">' +
        link('/licenses', '権利・利用条件') +
        link(exportPath(item), '項目のJSON') +
        '</div>',
    ) +
    '<nav class="article-links" aria-label="前後の構図">' +
    (compList[compIdx - 1]
      ? link(compList[compIdx - 1].path, '← ' + compList[compIdx - 1].id + ' ' + compList[compIdx - 1].title)
      : '<span></span>') +
    (compList[compIdx + 1]
      ? link(compList[compIdx + 1].path, compList[compIdx + 1].id + ' ' + compList[compIdx + 1].title + ' →')
      : '<span></span>') +
    '</nav>' +
    '<script type="application/json" id="purpose-briefs">' +
    json(briefs) +
    '</script>'
  );
}
function knowledge(item) {
  const k = item.record,
    d = k.editorial || {},
    data = item.data;
  const related = k.relations || [];
  const siblings = items.filter((x) => x.section === 'knowledge' && x.category === k.categoryId),
    i = siblings.indexOf(item);
  return (
    heading(item) +
    block(
      'status',
      '現在の内容',
      para('編集下書きです。参考資料が裏付ける範囲は「出典・権利と検証状況」で確認してください。独立レビューは未完了です。') + para(d.summary),
    ) +
    lesson(item.id) +
    block(
      'use',
      '用途と注意点',
      list(d.appropriateUses) +
        list(d.pitfalls) +
        para(d.practicalExample) +
        para(d.implementationNotes) +
        para(d.accessibilityNotes),
    ) +
    block('review', '制作時の確認', list(d.reviewChecks) + para(d.aiInstruction) + copy(data.aiBrief)) +
    block(
      'sources',
      '出典・権利と検証状況',
      sources(data) +
        para(data.rights) +
        '<div class="source-meta-links">' +
        link('/licenses', '権利・利用条件') +
        link(exportPath(item), '項目のJSON') +
        '</div>',
    ) +
    block(
      'related',
      '関連項目',
      '<ul>' +
        k.relatedIdeaIds
          .map((id) => itemLink(id, related.find((r) => r.targetId === id)?.reasonJa))
          .join('') +
        k.relatedExisting.map((r) => itemLink(r.id)).join('') +
        '</ul>',
    ) +
    '<nav class="article-links">' +
    (siblings[i - 1] ? link(siblings[i - 1].path, '← ' + siblings[i - 1].title) : '<span></span>') +
    (siblings[i + 1] ? link(siblings[i + 1].path, siblings[i + 1].title + ' →') : '<span></span>') +
    '</nav>'
  );
}
function angle(item) {
  const g = item.record;
  const list = items.filter((x) => x.section === 'angles');
  const idx = list.indexOf(item);
  const a = 'アングル例',
    b = '対照例';
  const toolbar =
    '<div class="diagram-bar"><span class="diagram-caption">画面の比較図（左：' +
    a +
    ' ／ 右：' +
    b +
    '）　<span class="changed-chip">比較の条件：' +
    e(g.changed) +
    '</span></span><div class="diagram-tools">' +
    '<div class="seg-group" role="group" aria-label="比較表示モード"><button type="button" data-compare-mode="side" aria-pressed="true">並列</button><button type="button" data-compare-mode="toggle" aria-pressed="false">切替</button><button type="button" data-compare-mode="slider" aria-pressed="false">スライダー</button></div>' +
    '<button class="action xray-btn" type="button" data-thirds-toggle aria-pressed="false"><span lang="en">X-RAY</span> ガイド線を強調</button></div></div>' +
    '<div class="compare-subbar" data-compare-subbar hidden><div class="seg-group" data-toggle-controls role="group" aria-label="表示する例の切替"><button type="button" data-variant-btn="example" aria-pressed="true">' +
    a +
    'を見る</button><button type="button" data-variant-btn="comparison" aria-pressed="false">' +
    b +
    'を見る</button></div><label class="slider-control" data-slider-controls hidden><span>' +
    a +
    ' ↔ ' +
    b +
    '</span><input type="range" min="0" max="100" value="50" data-split-range aria-label="アングル例と対照例の比較スライダー"></label></div>';
  const pair =
    '<div class="pair" data-thirds="' +
    e(g.id) +
    '" data-mode="side" data-active-variant="example" style="--split:50%">' +
    [
      [a, 'example', g.example],
      [b, 'comparison', g.contrast],
    ]
      .map(
        ([name, v, desc]) =>
          '<figure><div class="drawing">' +
          angleArt(g, v) +
          '</div><figcaption><strong>' +
          name +
          '</strong>' +
          e(desc) +
          '</figcaption></figure>',
      )
      .join('') +
    '</div>';
  const bulletList = (rows) =>
    rows && rows.length ? '<ul class="sheet-list">' + rows.map((x) => '<li>' + e(x) + '</li>').join('') + '</ul>' : '';
  const summarySheet =
    '<div class="detail-sheet"><div class="sheet-col"><section class="sheet-block"><h2>定義と効く理由</h2>' +
    para(g.definition) +
    para(g.whyItWorks) +
    '</section><section class="sheet-block"><h2>使いどころ</h2>' +
    bulletList(g.useCases) +
    '</section><section class="sheet-block"><h2>よくある失敗</h2>' +
    bulletList(g.pitfalls) +
    '</section></div><div class="sheet-col sheet-ai" data-prompt-group><div class="sheet-ai-head"><h2>AIプロンプト語彙（英語／日本語）</h2><a class="sheet-jump" href="#ai-code" data-jump-view="ai-code">詳細・Avoid語へ →</a></div>' +
    '<div class="seg-group prompt-tabs" role="group" aria-label="表示形式の切替">' +
    '<button type="button" data-prompt-tab="tokens" data-prompt-target="ai-visual-preview" data-prompt-value="' +
    e(g.aiPromptSpec.primaryTokens.join(', ')) +
    '" aria-pressed="true">英語語彙</button>' +
    '<button type="button" data-prompt-tab="still" data-prompt-target="ai-visual-preview" data-prompt-value="' +
    e(g.aiPromptSpec.templates.stillEn) +
    '" aria-pressed="false">静止画EN</button>' +
    (g.aiPromptSpec.templates.videoEn
      ? '<button type="button" data-prompt-tab="video" data-prompt-target="ai-visual-preview" data-prompt-value="' +
        e(g.aiPromptSpec.templates.videoEn) +
        '" aria-pressed="false">動画EN</button>'
      : '') +
    '<button type="button" data-prompt-tab="ja" data-prompt-target="ai-visual-preview" data-prompt-value="' +
    e(g.aiInstruction) +
    '" aria-pressed="false">日本語</button>' +
    '</div><pre class="ai-preview" id="ai-visual-preview" lang="en">' +
    e(g.aiPromptSpec.primaryTokens.join(', ')) +
    '</pre><div class="sheet-actions"><button class="action" type="button" data-copy="ai-visual-preview">指示文をコピー</button><span class="copy-status" role="status"></span><a class="action" href="#structure" data-jump-view="structure">関連する構図を見る</a></div></div></div>';
  const structure =
    block(
      'principle',
      '画面の比較のポイント',
      para('比較の条件：' + g.changed) + para('英語名：' + g.titleEn) + para('別名・検索語：' + g.aliases.join(' / ')),
    ) +
    (g.relatedCompositionIds?.length
      ? block(
          'related-comp',
          '関連する構図図鑑',
          '<ul>' + g.relatedCompositionIds.map((id) => itemLink(id)).join('') + '</ul>',
        )
      : '') +
    (g.aiPromptSpec?.pairings?.poseIds?.length
      ? block(
          'related-poses',
          '相性の良いポーズ・所作',
          '<ul>' + g.aiPromptSpec.pairings.poseIds.map((id) => itemLink(id)).join('') + '</ul>',
        )
      : '');
  return (
    heading(item, true) +
    panel('visual', '視覚', toolbar + pair + summarySheet) +
    panel('structure', '構造 (X-Ray)', structure) +
    panel(
      'ai-code',
      'AI・コード',
      block(
        'ai',
        'AIへの指示例と判断材料',
        '<p class="ai-lead" id="ai-instruction">' + e(g.aiInstruction) + '</p>' + copy(item.data.aiBrief),
      ) + block('ai-prompt-vocab', 'AIプロンプト語彙（英語・静止画／動画）', promptToolkit(g)),
    ) +
    block(
      'sources',
      '出典・権利と検証状況',
      para('カメラ・アングル図鑑は編集下書きです。図解とプロンプト語彙はFragmenta独自設計（MIT準拠）です。') +
        sources(item.data) +
        para(item.data.rights) +
        '<div class="source-meta-links">' +
        link('/licenses', '権利・利用条件') +
        link(exportPath(item), '項目のJSON') +
        '</div>',
    ) +
    '<nav class="article-links" aria-label="前後のアングル">' +
    (list[idx - 1] ? link(list[idx - 1].path, '← ' + list[idx - 1].id + ' ' + list[idx - 1].title) : '<span></span>') +
    (list[idx + 1] ? link(list[idx + 1].path, list[idx + 1].id + ' ' + list[idx + 1].title + ' →') : '<span></span>') +
    '</nav>'
  );
}

function pose(item) {
  const g = item.record;
  const list = items.filter((x) => x.section === 'poses');
  const idx = list.indexOf(item);
  const a = 'ポーズ例',
    b = '対照例';
  const toolbar =
    '<div class="diagram-bar"><span class="diagram-caption">ポーズ比較（' +
    a +
    ' ／ ' +
    b +
    '）　<span class="changed-chip">見比べる点：' +
    e(g.changed) +
    '</span></span><div class="diagram-tools">' +
    '<div class="seg-group" role="group" aria-label="比較表示モード"><button type="button" data-compare-mode="side" aria-pressed="true">並列</button><button type="button" data-compare-mode="toggle" aria-pressed="false">切替</button><button type="button" data-compare-mode="slider" aria-pressed="false">スライダー</button></div>' +
    '<button class="action xray-btn" type="button" data-thirds-toggle aria-pressed="false"><span lang="en">X-RAY</span> 肩・腰と体軸を強調</button></div></div>' +
    '<div class="compare-subbar" data-compare-subbar hidden><div class="seg-group" data-toggle-controls role="group" aria-label="表示する例の切替"><button type="button" data-variant-btn="example" aria-pressed="true">' +
    a +
    'を見る</button><button type="button" data-variant-btn="comparison" aria-pressed="false">' +
    b +
    'を見る</button></div><label class="slider-control" data-slider-controls hidden><span>' +
    a +
    ' ↔ ' +
    b +
    '</span><input type="range" min="0" max="100" value="50" data-split-range aria-label="ポーズ例と対照例の比較スライダー"></label></div>';
  const pair =
    '<div class="pair" data-thirds="' +
    e(g.id) +
    '" data-mode="side" data-active-variant="example" style="--split:50%">' +
    [
      [a, 'example', g.example],
      [b, 'comparison', g.contrast],
    ]
      .map(
        ([name, v, desc]) =>
          '<figure><div class="drawing">' +
          poseArt(g, v) +
          '</div><figcaption><strong>' +
          name +
          '</strong>' +
          e(desc) +
          '</figcaption></figure>',
      )
      .join('') +
    '</div>';
  const bulletList = (rows) =>
    rows && rows.length ? '<ul class="sheet-list">' + rows.map((x) => '<li>' + e(x) + '</li>').join('') + '</ul>' : '';
  const summarySheet =
    '<div class="detail-sheet"><div class="sheet-col"><section class="sheet-block"><h2>定義と効く理由</h2>' +
    para(g.definition) +
    para(g.whyItWorks) +
    '</section><section class="sheet-block"><h2>使いどころ</h2>' +
    bulletList(g.useCases) +
    '</section><section class="sheet-block"><h2>よくある失敗</h2>' +
    bulletList(g.pitfalls) +
    '</section></div><div class="sheet-col sheet-ai" data-prompt-group><div class="sheet-ai-head"><h2>AIプロンプト語彙（英語／日本語）</h2><a class="sheet-jump" href="#ai-code" data-jump-view="ai-code">詳細・Avoid語へ →</a></div>' +
    '<div class="seg-group prompt-tabs" role="group" aria-label="表示形式の切替">' +
    '<button type="button" data-prompt-tab="tokens" data-prompt-target="ai-visual-preview" data-prompt-value="' +
    e(g.aiPromptSpec.primaryTokens.join(', ')) +
    '" aria-pressed="true">英語語彙</button>' +
    '<button type="button" data-prompt-tab="still" data-prompt-target="ai-visual-preview" data-prompt-value="' +
    e(g.aiPromptSpec.templates.stillEn) +
    '" aria-pressed="false">静止画EN</button>' +
    (g.aiPromptSpec.templates.videoEn
      ? '<button type="button" data-prompt-tab="video" data-prompt-target="ai-visual-preview" data-prompt-value="' +
        e(g.aiPromptSpec.templates.videoEn) +
        '" aria-pressed="false">動画EN</button>'
      : '') +
    '<button type="button" data-prompt-tab="ja" data-prompt-target="ai-visual-preview" data-prompt-value="' +
    e(g.aiInstruction) +
    '" aria-pressed="false">日本語</button>' +
    '</div><pre class="ai-preview" id="ai-visual-preview" lang="en">' +
    e(g.aiPromptSpec.primaryTokens.join(', ')) +
    '</pre><div class="sheet-actions"><button class="action" type="button" data-copy="ai-visual-preview">指示文をコピー</button><span class="copy-status" role="status"></span><a class="action" href="#structure" data-jump-view="structure">関連する構図・アングルを見る</a></div></div></div>';
  const structure =
    block(
      'principle',
      '1変数比較のポイント',
      para('変えた1要素：' + g.changed) + para('英語名：' + g.titleEn) + para('別名・検索語：' + g.aliases.join(' / ')),
    ) +
    (g.relatedCompositionIds?.length
      ? block(
          'related-comp',
          '相性の良い構図図鑑',
          '<ul>' + g.relatedCompositionIds.map((id) => itemLink(id)).join('') + '</ul>',
        )
      : '') +
    (g.relatedAngleIds?.length
      ? block(
          'related-angles',
          '相性の良いカメラ・アングル',
          '<ul>' + g.relatedAngleIds.map((id) => itemLink(id)).join('') + '</ul>',
        )
      : '');
  return (
    heading(item, true) +
    panel('visual', '視覚', toolbar + pair + summarySheet) +
    panel('structure', '構造 (X-Ray)', structure) +
    panel(
      'ai-code',
      'AI・コード',
      block(
        'ai',
        'AIへの指示例と判断材料',
        '<p class="ai-lead" id="ai-instruction">' + e(g.aiInstruction) + '</p>' + copy(item.data.aiBrief),
      ) + block('ai-prompt-vocab', 'AIプロンプト語彙（英語・静止画／動画）', promptToolkit(g)),
    ) +
    block(
      'sources',
      '出典・権利と検証状況',
      link('https://boytchev.github.io/mannequin.js/docs/licence.html', 'Mannequin.js の利用条件（英語）') +
        sources(item.data) +
        para(item.data.rights) +
        '<div class="source-meta-links">' +
        link('/licenses', '権利・利用条件') +
        link(exportPath(item), '項目のJSON') +
        '</div>',
    ) +
    '<nav class="article-links" aria-label="前後のポーズ">' +
    (list[idx - 1] ? link(list[idx - 1].path, '← ' + list[idx - 1].id + ' ' + list[idx - 1].title) : '<span></span>') +
    (list[idx + 1] ? link(list[idx + 1].path, list[idx + 1].id + ' ' + list[idx + 1].title + ' →') : '<span></span>') +
    '</nav>'
  );
}

function styleTokensToolkit(style) {
  const tokens = createStyleTokenBundle(style);
  const modes = [
    ['css', 'CSS Variables', tokens.css],
    ['tailwind', 'Tailwind v4 @theme', tokens.tailwind],
    ['json', 'W3C JSON', tokens.json],
  ];
  const buttons = modes
    .map(
      ([key, label, val], i) =>
        '<button type="button" data-prompt-tab="' +
        key +
        '" data-prompt-target="style-tokens-code" data-prompt-value="' +
        e(val) +
        '" aria-pressed="' +
        (i === 0 ? 'true' : 'false') +
        '">' +
        e(label) +
        '</button>',
    )
    .join('');
  return (
    '<div class="prompt-toolkit" data-prompt-group>' +
    '<div class="seg-group prompt-tabs" role="group" aria-label="デザイントークン形式の切替">' +
    buttons +
    '</div>' +
    '<pre class="ai-preview" id="style-tokens-code" lang="en">' +
    e(tokens.css) +
    '</pre>' +
    '<div class="sheet-actions"><button class="action" type="button" data-copy-prompt="style-tokens-code">トークンをコピー</button><span class="copy-status" role="status"></span></div>' +
    '</div>'
  );
}

function stylePromptToolkit(style) {
  const spec = getDesignStyleAiPrompt(style);
  const tokensText = spec.primaryTokens.join(', ');
  const modes = [
    ['tokens', '英語キーワード', tokensText],
    ['ja', 'Web UI実装 (JA)', spec.uiPromptJa],
    ['image', '画像生成 (EN)', spec.imagePromptEn],
  ];
  const buttons = modes
    .map(
      ([key, label, val], i) =>
        '<button type="button" data-prompt-tab="' +
        key +
        '" data-prompt-target="style-ai-prompt" data-prompt-value="' +
        e(val) +
        '" aria-pressed="' +
        (i === 0 ? 'true' : 'false') +
        '">' +
        e(label) +
        '</button>',
    )
    .join('');
  const chips = (arr, cls) =>
    arr && arr.length
      ? '<div class="prompt-chips">' +
        arr.map((t) => '<span class="prompt-chip ' + cls + '">' + e(t) + '</span>').join('') +
        '</div>'
      : '';
  return (
    '<div class="prompt-toolkit" data-prompt-group>' +
    '<div class="seg-group prompt-tabs" role="group" aria-label="スタイルAIプロンプト形式の切替">' +
    buttons +
    '</div>' +
    '<pre class="ai-preview" id="style-ai-prompt" lang="en">' +
    e(tokensText) +
    '</pre>' +
    '<div class="sheet-actions"><button class="action" type="button" data-copy-prompt="style-ai-prompt">プロンプトをコピー</button><span class="copy-status" role="status"></span></div>' +
    '<div class="prompt-meta">' +
    '<div><h3>避けるべき表現・AI定型 (Avoid)</h3>' +
    chips(spec.avoidTokens, 'prompt-chip-avoid') +
    '</div>' +
    '<div><h3>可読性・コントラスト指針 (Guard)</h3>' +
    chips(spec.guardHints, 'prompt-chip-guard') +
    '</div>' +
    '</div></div>'
  );
}

function detail(item) {
  if (item.section === 'composition') return composition(item);
  if (item.section === 'angles') return angle(item);
  if (item.section === 'poses') return pose(item);
  if (item.section === 'knowledge') return knowledge(item);
  if (item.section === 'styles' || item.section === 'browse' || item.section === 'tools') {
    const key = item.section === 'tools' ? item.path.split('/').pop() : item.section;
    const related = items
      .filter((i) => i.section === 'knowledge' && i.record.relatedExisting.some((r) => r.id === item.id))
      .map((i) => ({ id: i.id, titleJa: i.title }));
    const props =
      key === 'styles'
        ? { styleId: item.id, relatedEntries: related }
        : key === 'browse'
          ? { relatedEntries: related }
          : undefined;
    const intro = crumbs([
      ['展示室', '/'],
      [sections[item.section][0], '/' + item.section],
      [item.title],
    ]);
    return (
      intro +
      '<div class="widget-meta">' + saveButton +
      mark(item.status) +
      '　' +
      link('#sources', '出典・利用条件') +
      '</div>' +
      island(key, item.path, props) +
      (key === 'styles'
        ? block(
            'style-tokens',
            '3形式デザイントークン（CSS / Tailwind v4 / W3C JSON）',
            styleTokensToolkit(item.record),
          ) +
          block(
            'style-ai-prompts',
            'AIプロンプト語彙（英語キーワード・Avoid・Guard）',
            stylePromptToolkit(item.record),
          )
        : '') +
      block(
        'sources',
        '出典・権利と検証状況',
        para(
          key === 'browse'
            ? item.data.selection
                .split('\n')
                .filter((x) => /出典|再利用条件/.test(x))
                .join('　')
            : key === 'styles'
              ? item.data.selection.sourceScope
              : '計算方法・確認範囲はツール内の説明を参照してください。',
        ) +
          (item.data.source?.url ? link(item.data.source.url, item.data.source.label) : '') +
          ' ' +
          link('/licenses', '権利・利用条件') +
          '　' +
          link(exportPath(item), '項目のJSON'),
      ) +
      (key === 'browse'
        ? '<noscript><details><summary>初期設定のコードとAI指示</summary><pre>' +
          e(item.data.defaultCode) +
          '</pre>' +
          para(item.data.defaultPrompt) +
          '</details></noscript>'
        : '')
    );
  }
  if (item.section === 'collections')
    return (
      heading(item) +
      para(item.summary) +
      block(
        'members',
        '収録したUIパターン',
        '<ul>' + item.record.patternIds.map((id) => itemLink(id)).join('') + '</ul>',
      ) +
      block(
        'sources',
        '出典・権利と検証状況',
        para(
          'Fragmentaの実演から編集したコレクションです。検証記録と利用条件は各項目に掲載しています。',
        ) +
          link('/licenses', '権利・利用条件') +
          '　' +
          link(exportPath(item), '項目のJSON'),
      )
    );
  const p = item.record;
  return (
    heading(item) +
    para(item.summary) +
    block(
      'planned',
      '予定している操作と確認項目',
      Array.isArray(p.acceptance) ? list(p.acceptance) : para(p.acceptance),
    ) +
    block(
      'sources',
      '実装・出典・権利',
      para('制作前の企画です。実演、生成コード、個別の出典確認は今後の作業です。') +
        para(item.data.rights) +
        link('/licenses', '権利・利用条件') +
        '　' +
        link(exportPath(item), '項目のJSON'),
    )
  );
}
module.exports = { detail, diagram, island, json };
