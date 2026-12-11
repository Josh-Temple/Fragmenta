const { escape: e, link, para, mark, crumbs, statuses } = require('./html.mjs');
const { sections, items, labels, compositionPurposes, byId, indexRow, promptBuilderPayload } = require('./catalog.cjs');
const { results } = require('./list.mjs');
const {directions,finishes}=require('./directions.mjs');
function trails(){
  return '<section class="trails" aria-label="表現から探す"><strong>表現から探す</strong>'+directions.map(([name,,ids,tip])=>link('/search?q='+encodeURIComponent(name),name,'title="'+e(tip)+'"')).join('')+link('/prompt-builder','組み合わせる →')+'</section>';
}
const names = Object.entries(sections);
const searchIcon =
  '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg>';
const themeIcon =
  '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="7.5"/><path d="M12 4.5a7.5 7.5 0 0 1 0 15Z" fill="currentColor"/></svg>';
function header(path) {
  const nav = [
    ['/', '展示室'],
    ['/composition', '構図'],
    ['/angles', 'アングル'],
    ['/poses', 'ポーズ'],
    ['/prompt-builder', 'ビルダー'],
    ['/styles', 'スタイル'],
    ['/browse', 'UI'],
    ['/tools', 'ツール'],
    ['/knowledge', '知識台帳'],
  ];
  return (
    '<a class="skip" href="#main">本文へ移動</a><header class="mast"><a class="wordmark" href="/" aria-label="Fragmenta ホーム">Fragmenta<span>.</span></a><nav aria-label="主なページ">' +
    nav
      .map(([url, label]) => {
        const exact = path === url;
        const inSection =
          !exact &&
          url !== '/' &&
          (path.startsWith(url + '/') || (url === '/browse' && path.startsWith('/p/')));
        return link(
          url,
          label,
          exact ? 'aria-current="page"' : inSection ? 'data-section-active="true"' : '',
        );
      })
      .join('') +
    '</nav><div class="utilities"><button id="shelf-open" type="button" aria-haspopup="dialog">保存</button><a class="search-trigger" href="/search" aria-label="検索" data-search>' +
    searchIcon +
    '<kbd aria-hidden="true">⌘K</kbd></a><button type="button" data-theme aria-label="明暗を切り替える">' +
    themeIcon +
    '</button></div></header>'
  );
}
const footer =
  '<footer class="quiet-footer"><a href="/">Fragmenta<span>.</span></a><nav aria-label="資料"><a href="/prompt-builder">3軸ビルダー</a><a href="/collections">コレクション</a><a href="/guide">使い方</a><a href="/licenses">権利・利用条件</a><a href="/llms.txt">AI向け索引</a></nav></footer><nav class="mobile-nav" aria-label="モバイル操作"><a href="/browse">UIパターン</a><a href="/">展示室</a><a href="/composition">構図</a><a href="/angles">アングル</a><a href="/poses">ポーズ</a><a href="/styles">スタイル</a><a href="/search" data-search>検索</a><a href="/tools">ツール</a></nav><dialog id="search-dialog" aria-labelledby="search-title"><div class="dialog-head"><h2 id="search-title">図鑑を横断検索</h2><form method="dialog"><button class="close" aria-label="検索を閉じる">Esc ×</button></form></div><form action="/search" role="search"><label for="dialog-q">名称・ID・用途・キーワード</label><div class="input-row"><input type="search" name="q" id="dialog-q" placeholder="三分割法、Swiss、文字の余白、C-001"><button>検索</button></div></form></dialog>';
function home() {
  const groups = [
    ['composition', '36件 · 比較模式図72点 ＋ 作例36点', 'draft'],
    ['angles', '24件 · 1変数比較 ＋ AI英語・動画語彙', 'draft'],
    ['poses', '24件 · アクションライン ＋ AI英語・動画語彙', 'draft'],
    ['styles', '24系統 · 比較と配合', 'live'],
    ['browse', items.filter(i=>i.section==='browse').length+'実演 · 動作とコード', 'live'],
  ];
  const collectionRows = items.filter((i) => i.section === 'collections');
  return (
    '<div class="home-heading"><div class="home-title-group"><p class="eyebrow" lang="en">Design Knowledge Atlas</p><h1>デザインの展示室</h1><p class="home-lead">図で見比べ、組み合わせて、プロンプトやコードに。</p></div><form class="home-search" action="/search" role="search"><label class="visually-hidden" for="home-q">名称・用途・IDで検索</label><span class="home-search-box">' +
    searchIcon +
    '<input id="home-q" name="q" type="search" placeholder="名称・用途・IDで探す"><kbd aria-hidden="true">⌘K /</kbd></span><button type="submit">検索</button></form></div>' + trails() + '<div class="exhibit exhibit-solo">' +
    '<section class="exhibit-section" aria-label="視覚図鑑を選ぶ"><div class="exhibit-track">' +
    groups
      .map(
        ([s, meta, st]) =>
          '<a class="exhibit-card" href="/' +
          s +
          '"><span class="exhibit-plate"><img width="300" height="200" alt="" src="/art/home/' +
          s +
          '.svg"></span><span class="exhibit-caption"><span><small lang="en">' +
          sections[s][1] +
          '</small><strong>' +
          sections[s][0] +
          '</strong><em class="exhibit-meta">' +
          e(meta) +
          '</em></span><span class="exhibit-end">' +
          mark(st, false) +
          '<span aria-hidden="true">↗</span></span></span></a>',
      )
      .join('') +
    '</div><div class="carousel-controls"><button type="button" data-slide="-1" aria-label="前の図鑑">←</button><span aria-live="polite" id="slide-count">1 / 5</span><button type="button" data-slide="1" aria-label="次の図鑑">→</button></div></section></div><section class="home-band" aria-labelledby="home-collections-heading"><div class="band-head"><h2 id="home-collections-heading">用途別コレクション</h2>' +
    link('/collections', '全4種を見る ↗') +
    '</div><div class="collection-strip">' +
    collectionRows
      .map(
        (c) =>
          '<a class="collection-cell" href="' +
          e(c.path) +
          '"><strong>' +
          e(c.title) +
          '</strong><span>' +
          c.record.patternIds.length +
          ' パターン</span></a>',
      )
      .join('') +
    '</div></section><nav class="home-index" aria-label="ツールと知識台帳">' +
    '<a class="index-cell" href="/prompt-builder"><span><small lang="en">3-Axis Prompt Builder</small><strong>3軸プロンプトビルダー</strong><em>構図36 × アングル24 × ポーズ24</em></span>' +
    mark('tool', false) +
    '</a>' +
    '<a class="index-cell" href="/tools"><span><small lang="en">Tools</small><strong>実用ツール</strong><em>公開2件 ＋ 企画10件</em></span>' +
    mark('tool', false) +
    '</a>' +
    '<a class="index-cell" href="/knowledge"><span><small lang="en">Knowledge Index</small><strong>知識台帳</strong><em>180件 · 15分類マトリクス</em></span>' +
    mark('draft', false) +
    '</a>' +
    '<a class="index-cell" href="/guide"><span><small lang="en">Guide &amp; Rights</small><strong>使い方と利用条件</strong><em>比較・検証・ライセンス基準</em></span><span aria-hidden="true">↗</span></a>' +
    '</nav>'
  );
}
function options(values) {
  return values.map(([v, t]) => '<option value="' + e(v) + '">' + e(t) + '</option>').join('');
}
function listing(section, page = 1) {
  const search = section === 'search',
    rows = items.filter((i) => search || i.section === section).map(indexRow);
  const visual = ['composition', 'angles', 'poses', 'styles', 'browse'].includes(section),
    s = sections[section] || ['横断検索', 'Search'];
  const categories = [...new Set(rows.map((x) => x.category).filter(Boolean))];
  const label = search ? '名称・ID・用途' : s[0] + 'を検索';
  const filters =
    '<div class="filter-panel"><form class="filter-form" role="search" action="/' +
    section +
    '"><label>' +
    label +
    '<span class="input-row"><input name="q" type="search" placeholder="名称・用途で探す"><button>検索</button></span></label>' +
    (!search && categories.length
      ? '<label>分類<select name="category"><option value="">すべての分類</option>' +
        options(categories.map((id) => [id, labels[id] || id])) +
        '</select></label>'
      : '') +
    (search
      ? '<label>図鑑<select name="section"><option value="">すべての図鑑</option>' +
        options(names.map(([id, n]) => [id, n[0]])) +
        '</select></label><label>掲載状態<select name="status"><option value="">すべての状態</option>' +
        options(Object.entries(statuses)) +
        '</select></label>'
      : '') +
    (section === 'composition'
      ? '<label>目的<select name="purpose"><option value="">すべての目的</option>' +
        options(compositionPurposes.map((p) => [p.id, p.titleJa])) +
        '</select></label>'
      : '') +
    '</form></div>';
  const addons = {
    composition: [
      ['/prompt-builder', '3軸プロンプト・コンボビルダーで組み合わせる'],
      ['/angles', 'カメラ・アングル図鑑（24件）'],
      ['/poses', 'ポーズ・所作図鑑（24件）'],
    ],
    angles: [
      ['/prompt-builder', '3軸プロンプト・コンボビルダーで組み合わせる'],
      ['/composition', '構図図鑑（36件）'],
      ['/poses', 'ポーズ・所作図鑑（24件）'],
    ],
    poses: [
      ['/prompt-builder', '3軸プロンプト・コンボビルダーで組み合わせる'],
      ['/composition', '構図図鑑（36件）'],
      ['/angles', 'カメラ・アングル図鑑（24件）'],
    ],
    browse: [
      ['/collections', '用途別コレクション（4種）'],
    ],
    tools: [['/prompt-builder', '3軸プロンプト・コンボビルダー（構図 × アングル × ポーズ）'], ['/tools/upcoming', 'ツールの企画一覧（10件）']],
    knowledge: [['/composition', '構図の比較図鑑（36件）']],
  };
  const catStrip =
    visual && categories.length
      ? '<nav class="cat-strip" aria-label="分類で絞り込む"><a href="/' +
        section +
        '" data-cat="" aria-current="true">すべて</a>' +
        categories
          .map((id) => '<a href="/' + section + '?category=' + e(id) + '" data-cat="' + e(id) + '">' + e(labels[id] || id) + '</a>')
          .join('') +
        '</nav>'
      : '';
  const statusStatement =
    section === 'composition'
      ? '<p class="catalog-note">1要素を変えた比較設計図と版画調の実戦作例で、視線の流れと空間の力学を確かめる構図図鑑。</p>'
      : section === 'angles'
        ? '<p class="catalog-note">ショットサイズ・垂直アングル・水平位置・レンズ特性の全24項目を、1変数比較とAI英語／動画プロンプト語彙で体系化した図鑑。</p>'
        : section === 'poses'
          ? '<p class="catalog-note">立ち姿と重心・体の向きとシルエット・動勢とアクション・手と視線の全24項目を、アクションラインX-RAYとAI英語／動画プロンプト語彙で体系化した図鑑。</p>'
      : section === 'knowledge'
        ? '<p class="catalog-note">15分類・180件の編集下書き。各項目に実例と確認事項があります。● は公開中の作例へのリンクを示します。</p>'
        : section === 'tools'
          ? '<p class="catalog-note">公開中の実用ワークベンチ2件（● 検証済・公開中）と、共通フレームで拡張予定の企画10件（○ 企画段階）です。</p>'
          : '';
  const knowledgeMatrix =
    section === 'knowledge'
      ? '<section class="knowledge-matrix" aria-labelledby="matrix-heading"><div class="matrix-head"><h2 id="matrix-heading">15分類インデックス・マトリクス</h2><a class="matrix-reset" href="/knowledge" data-cat="" aria-current="true">すべて表示（180件）</a></div><div class="matrix-grid" role="navigation" aria-label="知識の分類">' +
        categories
          .map((id, idx) => {
            const catRows = rows.filter((r) => r.category === id);
            const linkedInCat = catRows.filter((r) => r.linkedCount > 0).length;
            return (
              '<a class="matrix-cell" href="/knowledge?category=' +
              e(id) +
              '" data-cat="' +
              e(id) +
              '"><span class="matrix-top"><code class="matrix-idx">' +
              String(idx + 1).padStart(2, '0') +
              '</code><span class="matrix-count">' +
              catRows.length +
              '件</span></span><strong class="matrix-name">' +
              e(labels[id] || id) +
              '</strong><span class="matrix-meta">' +
              (linkedInCat
                ? '<span class="matrix-live"><i class="mark verified" aria-hidden="true"></i>公開接続 ' +
                  linkedInCat +
                  '</span>'
                : '<span class="matrix-plan"><i class="mark proposal" aria-hidden="true"></i>下書き</span>') +
              '</span></a>'
            );
          })
          .join('') +
        '</div></section>'
      : '';
  const toolsRoadmap =
    section === 'tools'
      ? (() => {
          const planned = items.filter((i) => i.section === 'tools/upcoming').map(indexRow);
          return (
            '<section class="tools-roadmap" aria-labelledby="tools-roadmap-heading"><div class="band-head"><h2 id="tools-roadmap-heading">拡張企画インデックス（10件・4分類）</h2>' +
            link('/tools/upcoming', '企画台帳を開く →') +
            '</div><div class="tools-plan-grid">' +
            planned
              .map(
                (p) =>
                  '<a class="tool-plan-cell" href="' +
                  e(p.path) +
                  '"><span class="tool-plan-top"><em class="ledger-cat">' +
                  e(p.categoryLabel || p.category) +
                  '</em>' +
                  mark('proposal') +
                  '</span><strong>' +
                  e(p.title) +
                  '</strong><small>' +
                  e(p.summary) +
                  '</small></a>',
              )
              .join('') +
            '</div></section>'
          );
        })()
      : '';
  return (
    '<div data-list="' +
    section +
    '" data-page="' +
    page +
    '" data-visual="' +
    visual +
    '">' +
    crumbs([['展示室', '/'], [s[0]]]) +
    '<div class="title-row"><div class="title-main"><p class="eyebrow" lang="en">' +
    s[1] +
    '</p><h1>' +
    s[0] +
    '</h1></div><div class="title-meta"><span class="count" role="status" id="result-count">' +
    rows.length +
    ' 件</span><div class="legend" aria-label="検証ステータス凡例">' +
    [...new Set(rows.map((r) => r.status))].map((st) => mark(st)).join('') +
    '</div></div></div>' +
    statusStatement + (search ? trails()+'<div id="direction"></div>' : '') +
    '<div class="catalog-bar">' +
    catStrip +
    '<div class="bar-end"><details class="filter"' +
    (search ? ' open' : '') +
    '><summary>' +
    searchIcon +
    ' <span>' +
    '検索・絞り込み' +
    '</span><b class="filter-badge" id="filter-badge" hidden>0</b></summary>' +
    filters +
    '</details>' +
    (visual
      ? '<button id="xray" type="button" data-xray-mode="subtle" aria-pressed="false"><span lang="en">X-RAY</span> <span class="xray-state">繊細</span></button>'
      : '') +
    '</div></div>' +
    knowledgeMatrix +
    '<noscript><p class="noscript-note">一覧と詳細はこのまま読めます。検索と絞り込みはJavaScriptを使います。</p></noscript><div id="active-filters"></div><div id="results">' +
    results(rows, section, page, new URLSearchParams(), visual) +
    '</div>' +
    toolsRoadmap +
    (addons[section]
      ? '<nav class="article-links">' +
        addons[section].map(([url, t]) => link(url, t + ' →')).join('') +
        '</nav>'
      : '') +
    '</div>'
  );
}

const PROMPT_BUILDER_PRESETS = [
  {
    id: 'dramatic-low',
    label: 'ドラマチック見上げポートレート',
    c: 'C-006',
    a: 'A-008',
    p: 'P-003',
    s: 'a lone hero standing on a windswept rooftop at dusk',
  },
  {
    id: 'quiet-back',
    label: '静謐な余白と後ろ姿',
    c: 'C-014',
    a: 'A-016',
    p: 'P-007',
    s: 'a lone traveler in a rain-soaked neon alley',
  },
  {
    id: 'dynamic-aerial',
    label: '躍動アクション俯瞰',
    c: 'C-005',
    a: 'A-010',
    p: 'P-015',
    s: 'a rooftop runner vaulting across city skylights',
  },
  {
    id: 'cinematic-thirds',
    label: '三分割シネマティックポートレート',
    c: 'C-001',
    a: 'A-022',
    p: 'P-001',
    s: 'a designer pausing beside a sunlit studio window',
  },
  {
    id: 'wide-reach',
    label: '迫力の広角リーチ',
    c: 'C-056',
    a: 'A-019',
    p: 'P-016',
    s: 'a street dancer reaching toward the camera under subway lights',
  },
];
function axisSelectOptions(axis) {
  const byCat = new Map(axis.categories.map((cat) => [cat.id, []]));
  for (const item of axis.items) {
    if (!byCat.has(item.categoryId)) byCat.set(item.categoryId, []);
    byCat.get(item.categoryId).push(item);
  }
  return (
    '<option value="">指定なし</option>' +
    axis.categories
      .map((cat) => {
        const list = byCat.get(cat.id) || [];
        if (!list.length) return '';
        return (
          '<optgroup label="' +
          e(cat.label) +
          '">' +
          list
            .map(
              (item) =>
                '<option value="' +
                e(item.id) +
                '">' +
                e(item.id + ' ' + item.titleJa + '（' + item.titleEn + '）') +
                '</option>',
            )
            .join('') +
          '</optgroup>'
        );
      })
      .join('')
  );
}
function promptBuilder() {
  const payload = promptBuilderPayload();
  const safeJson = JSON.stringify(payload).replace(/</g, '\\u003c');
  const presetsHtml = PROMPT_BUILDER_PRESETS.map(
    (pr) =>
      '<button type="button" class="pb-preset-btn" data-pb-preset="' +
      e(pr.id) +
      '" data-c="' +
      e(pr.c) +
      '" data-a="' +
      e(pr.a) +
      '" data-p="' +
      e(pr.p) +
      '" data-s="' +
      e(pr.s) +
      '">' +
      e(pr.label) +
      '</button>',
  ).join('');
  return (
    '<div class="pb-page" data-prompt-builder>' +
    crumbs([['展示室', '/'], ['3軸プロンプト・コンボビルダー']]) +
    '<div class="title-row"><div class="title-main"><p class="eyebrow" lang="en">3-Axis AI Prompt Combo Builder</p><h1>3軸プロンプト・コンボビルダー</h1></div><div class="title-meta"><span class="count">構図 36 × アングル 24 × ポーズ 24</span></div></div>' +
    '<p class="catalog-note">構図・カメラアングル・ポーズの3軸を組み合わせて、重複語彙を整理した静止画／動画生成AI向けプロンプトと破綻防止ガードを即座に合成できます。</p>' +
    '<nav class="pb-shortcuts" aria-label="ビルダー内の移動"><a href="#pb-output-heading">出力へ ↓</a><a href="#pb-review">画像で確かめる ↓</a></nav><section class="pb-presets" aria-label="おすすめプリセット"><span class="pb-presets-label">1タップ・プリセット</span><div class="pb-preset-list">' +
    presetsHtml +
    '<button type="button" class="pb-preset-btn pb-reset-btn" data-pb-reset>リセット</button>' +
    '</div></section>' +
    '<noscript><p class="noscript-note">コンボビルダーのリアルタイム合成にはJavaScriptが必要です。各図鑑ページから個別のプロンプト語彙を参照できます。</p></noscript>' +
    '<div class="pb-layout">' +
    '<div class="pb-controls">' +
    '<section class="pb-card pb-subject-box" aria-labelledby="pb-subject-label"><div class="pb-card-head"><label id="pb-subject-label" for="pb-subject">被写体・シーン（任意）</label><span class="pb-card-sub">英語推奨・空欄でも生成可</span></div><div class="pb-input-wrap"><input id="pb-subject" type="text" placeholder="例: a lone traveler in a rain-soaked neon alley" autocomplete="off"><button type="button" class="pb-clear-input" id="pb-subject-clear" aria-label="被写体をクリア" hidden>×</button></div></section>' +
    '<label class="finish">画風のヒント（任意）<select id="pb-style"><option value="">指定なし</option>'+ options(Object.entries(finishes).map(([id,v])=>[id,v[0]]))+'</select></label><p class="finish-note" id="finish-note"></p>' +
    '<section class="pb-card pb-axis-card" data-pb-axis="composition" aria-labelledby="pb-comp-label"><div class="pb-card-head"><label id="pb-comp-label" for="pb-comp"><span class="pb-axis-tag" lang="en">AXIS 1</span> 構図</label><span class="pb-card-sub">C-001〜 · 36件</span></div><select id="pb-comp" class="pb-select">' +
    axisSelectOptions(payload.axes.composition) +
    '</select><div class="pb-axis-meta" id="pb-comp-meta"></div><div class="pb-pairings" id="pb-comp-pairings" hidden></div></section>' +
    '<section class="pb-card pb-axis-card" data-pb-axis="angles" aria-labelledby="pb-angle-label"><div class="pb-card-head"><label id="pb-angle-label" for="pb-angle"><span class="pb-axis-tag" lang="en">AXIS 2</span> カメラ・アングル</label><span class="pb-card-sub">A-001〜 · 24件</span></div><select id="pb-angle" class="pb-select">' +
    axisSelectOptions(payload.axes.angles) +
    '</select><div class="pb-axis-meta" id="pb-angle-meta"></div><div class="pb-pairings" id="pb-angle-pairings" hidden></div></section>' +
    '<section class="pb-card pb-axis-card" data-pb-axis="poses" aria-labelledby="pb-pose-label"><div class="pb-card-head"><label id="pb-pose-label" for="pb-pose"><span class="pb-axis-tag" lang="en">AXIS 3</span> ポーズ・所作</label><span class="pb-card-sub">P-001〜 · 24件</span></div><select id="pb-pose" class="pb-select">' +
    axisSelectOptions(payload.axes.poses) +
    '</select><div class="pb-axis-meta" id="pb-pose-meta"></div><div class="pb-pairings" id="pb-pose-pairings" hidden></div></section>' +
    '</div>' +
    '<div class="pb-output-col">' +
    '<section class="pb-card pb-output-card" aria-labelledby="pb-output-heading"><div class="pb-output-head"><h2 id="pb-output-heading" tabindex="-1">統合プロンプト出力</h2><div class="seg-group pb-mode-group" role="group" aria-label="出力モード"><button type="button" data-pb-mode="still" aria-pressed="true">静止画EN</button><button type="button" data-pb-mode="video" aria-pressed="false">動画EN</button><button type="button" data-pb-mode="tokens" aria-pressed="false">英語語彙のみ</button><button type="button" data-pb-mode="ja" aria-pressed="false">日本語構成メモ</button></div></div>' +
    '<div class="pb-summary-pills" id="pb-summary-pills"></div>' +
    '<pre class="ai-preview pb-preview" id="pb-output" lang="en">上のプリセット、または構図・アングル・ポーズを選択すると、統合プロンプトがここに表示されます。</pre>' +
    '<div class="pb-actions"><button class="action pb-primary-btn" type="button" id="pb-copy-btn">プロンプトをコピー</button><button class="action" type="button" id="pb-copy-url-btn">URLをコピー</button><button class="action" type="button" id="save-item">＋ 保存</button><span class="copy-status" id="pb-copy-status" role="status" aria-live="polite"></span></div>' +
    '<label id="pb-fallback" hidden>長押しまたは選択してコピー<textarea readonly rows="4"></textarea></label><p class="finish-note">被写体も共有URLに含まれます。個人情報や非公開の内容は入力しないでください。</p><p id="pb-fit" role="status"></p></section>' +
    '<section class="pb-card pb-warnings-card" id="pb-warnings" aria-labelledby="pb-warnings-heading"><h2 id="pb-warnings-heading">品質チェック・破綻防止</h2><div class="pb-warning-block"><h3>避けるべき曖昧語（Avoid）</h3><div class="prompt-chips" id="pb-avoid-chips"><span class="pb-empty-note">項目を選択すると表示されます。</span></div></div><div class="pb-warning-block"><div class="pb-warning-head"><h3>破綻防止ガード（Guard / Negative Hints）</h3><button type="button" class="pb-mini-btn" id="pb-copy-guard-btn" hidden>ガード語彙をコピー</button></div><div class="prompt-chips" id="pb-guard-chips"><span class="pb-empty-note">項目を選択すると表示されます。</span></div></div></section>' +
    '</div>' +
    '</div>' +
    '<details id="pb-review" class="pb-card"><summary>生成した画像を見比べる</summary><p>画像はこの画面だけで表示します。送信も保存もしません。構図、カメラの位置、姿勢のうち一つだけ変えた2枚を比べてください。</p><div class="review-grid">'+
    ['A','B'].map(letter=>'<div><label>画像 '+letter+'<input type="file" accept="image/png,image/jpeg,image/webp"></label><img hidden alt="比較用の画像 '+letter+'"><span role="status"></span><button type="button" class="action" hidden>取り除く</button></div>').join('')+
    '</div><ul><li>主役の位置と周囲の余白は図の通りですか。</li><li>視点の高さ、水平線、画面に入る範囲を比べてください。</li><li>肩や腰の傾き、足にかかる体重が読み取れますか。</li></ul></details>' +
    '<nav class="article-links" aria-label="3軸図鑑へ戻る">' +
    link('/composition', '構図図鑑（36件） →') +
    link('/angles', 'カメラ・アングル図鑑（24件） →') +
    link('/poses', 'ポーズ・所作図鑑（24件） →') +
    link('/tools', '実用ツール一覧 →') +
    '</nav>' +
    '<script type="application/json" id="prompt-builder-data">' +
    safeJson +
    '</script>' +
    '</div>'
  );
}

module.exports = { header, footer, home, listing, promptBuilder };
