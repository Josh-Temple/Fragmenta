import { escape as e, link, mark, statuses } from './html.mjs';
import { suggestions } from './directions.mjs';
const synonyms = [
  ['余白', 'ホワイトスペース', 'ネガティブスペース', 'negative space'],
  ['フォント', '書体', 'タイポグラフィ', 'typography'],
  ['色合い', '配色', 'カラー', '色彩', 'color', 'colour'],
  ['見上げ', 'あおり', '煽り', 'ローアングル'],
  ['俯瞰', '見下ろし', 'ハイアングル'],
  ['読み込み', 'ローディング', 'loading', 'skeleton'],
  ['動き', 'アニメーション', 'モーション', 'animation'],
];
const isExceptionStatus = (status) => status === 'draft' || status === 'proposal';
export const pageSize = 24;
export const pageSizeFor = (section) => (section === 'composition' || section === 'browse' ? 36 : pageSize);
const norm = (s) =>
  String(s || '')
    .normalize('NFKC')
    .toLowerCase()
    .trim();
export function selectRows(rows, params, purposes = [], crossSection = false) {
  const q = norm(params.get('q')),
    terms = q.split(/\s+/).filter(Boolean);
  const purpose = params.get('purpose') || purposes.find((p) => norm(p.titleJa) === q)?.id;
  const picks =
    !crossSection && purposes.some((p) => norm(p.titleJa) === q)
      ? []
      : suggestions(q).flatMap((d) => d[2].split(' '));
  const groups = terms.map((t) => synonyms.find((g) => g.includes(t)) || [t]);
  const cat = params.get('category'),
    state = params.get('status'),
    section = params.get('section');
  const hits = rows.filter(
    (r) =>
      (!purpose || r.purposes.includes(purpose) || (!params.has('purpose') && picks.includes(r.id))) &&
      (!cat || cat === 'all' || r.category === cat) &&
      (!state || r.status === state) &&
      (!section || r.section === section) &&
      (!terms.length ||
        (purpose && purposes.some((p) => p.id === purpose && norm(p.titleJa) === q)) ||
        picks.includes(r.id) ||
        groups.every((group) =>
          group.some((t) =>
            norm([r.title, r.id, r.summary, r.keywords, statuses[r.status]].join(' ')).includes(t),
          ),
        )),
  );
  const rank = (r) => (picks.includes(r.id) ? picks.indexOf(r.id) : picks.length);
  return picks.length ? hits.sort((a, b) => rank(a) - rank(b)) : hits;
}
export function card(item, index, params = new URLSearchParams()) {
  const purpose = params.get('purpose'),
    href =
      item.path +
      (purpose && item.purposes.includes(purpose) ? '?purpose=' + encodeURIComponent(purpose) : '');
  return (
    '<a class="specimen" id="card-' +
    e(item.id) +
    '" href="' +
    e(href) +
    '"><span class="plate"><img width="300" height="200" src="' +
    e(item.artwork) +
    '" alt="" loading="' +
    (index < 4 ? 'eager' : 'lazy') +
    '">' +
    (item.xray
      ? '<img class="overlay" alt="" src="/art/guides/' +
        e(item.section) +
        '/' +
        e(item.id) +
        '.svg" width="300" height="200" loading="lazy">'
      : '') +
    '</span><span class="caption"><span class="caption-title">' +
    e(item.title) +
    '</span>' +
    (isExceptionStatus(item.status) ? mark(item.status, false) : '') +
    '</span></a>'
  );
}
export function pageUrl(section, p, query) {
  const qs = new URLSearchParams(query);
  qs.delete('page');
  const filtered = qs.size > 0 || section === 'search';
  const path = '/' + section + (!filtered && p > 1 ? '/page/' + p : '');
  if (filtered && p > 1) qs.set('page', String(p));
  return path + (qs.size ? '?' + qs : '');
}
export function results(rows, section, p, params, visual) {
  const limit = pageSizeFor(section),
    pageCount = Math.max(1, Math.ceil(rows.length / limit)),
    page = Math.min(pageCount, Math.max(1, Number(p) || 1));
  const visible = rows.slice((page - 1) * limit, page * limit);
  let content = visible.length
    ? visual
      ? '<div class="tiles">' + visible.map((r, i) => card(r, i, params)).join('') + '</div>'
      : '<ul class="ledger">' +
        visible
          .map(
            (r) =>
              '<li><a id="card-' +
              e(r.id) +
              '" href="' +
              e(
                r.path +
                  (params.get('purpose') && r.purposes.includes(params.get('purpose'))
                    ? '?purpose=' + encodeURIComponent(params.get('purpose'))
                    : ''),
              ) +
              '"><code class="ledger-id">' +
              e(r.id) +
              '</code><span class="ledger-main"><span class="ledger-head"><strong>' +
              e(r.title) +
              '</strong>' +
              (r.categoryLabel ? '<em class="ledger-cat">' + e(r.categoryLabel) + '</em>' : '') +
              '</span><small>' +
              e(r.summary) +
              '</small></span><span class="ledger-end">' +
              (r.linkedCount
                ? '<span class="linked-pill" title="公開済み標本と接続"><i class="mark verified" aria-hidden="true"></i>関連公開 ' +
                  r.linkedCount +
                  '</span>'
                : '') +
              (isExceptionStatus(r.status) ? mark(r.status) : '') +
              '</span></a></li>',
          )
          .join('') +
        '</ul>'
    : '<p class="empty">該当する項目がありません。検索語や分類を変更してください。</p>';
  if (pageCount > 1)
    content +=
      '<nav class="pager" aria-label="ページ送り">' +
      (page > 1 ? link(pageUrl(section, page - 1, params), '← 前のページ') : '<span></span>') +
      '<span>' +
      page +
      ' / ' +
      pageCount +
      '</span>' +
      (page < pageCount ? link(pageUrl(section, page + 1, params), '次のページ →') : '<span></span>') +
      '</nav>';
  return content;
}
