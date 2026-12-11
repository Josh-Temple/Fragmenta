import { normalizeToken, buildCombined } from './prompt.mjs';
import { shelf } from './shelf.mjs';
import './studio.css';
import { canonicalLocation } from './paths.mjs';
import { results, selectRows } from './list.mjs';
import { escape as e, link, statuses } from './html.mjs';
import { finishes, suggestions, combo } from './directions.mjs';
const $ = (sel, base = document) => base.querySelector(sel),
  all = (s, base = document) => Array.from(base.querySelectorAll(s));
const data = (id) => JSON.parse($(id)?.textContent || 'null');
function theme() {
  const button = $('button[data-theme]');
  if (!button) return;
  function sync() {
    button.setAttribute(
      'aria-label',
      getComputedStyle(document.documentElement).colorScheme === 'dark'
        ? 'ライト表示に切り替える'
        : 'ダーク表示に切り替える',
    );
  }
  sync();
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', sync);
  button.addEventListener('click', () => {
    const t = getComputedStyle(document.documentElement).colorScheme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = t;
    try {
      localStorage.setItem('fragmenta-theme', t);
    } catch {}
    sync();
  });
}
function searchDialog() {
  const dialog = $('#search-dialog');
  let opener = null;
  function open(el) {
    if (dialog.open) return;
    opener = el;
    dialog.showModal();
    $('#dialog-q').focus();
  }
  all('[data-search]').forEach((a) =>
    a.addEventListener('click', (ev) => {
      if (ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey) return;
      ev.preventDefault();
      open(a);
    }),
  );
  document.addEventListener('keydown', (ev) => {
    if (
      ev.isComposing ||
      ev.keyCode === 229 ||
      ev.defaultPrevented ||
      ev.target.closest('input,textarea,select,[contenteditable="true"]')
    )
      return;
    if (
      (ev.key === '/' && !ev.ctrlKey && !ev.metaKey) ||
      ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'k')
    ) {
      ev.preventDefault();
      open(document.activeElement);
    }
  });
  dialog.addEventListener('close', () => opener?.focus());
  dialog.addEventListener('click', (ev) => {
    if (ev.target === dialog) {
      const r = dialog.getBoundingClientRect();
      if (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom)
        dialog.close();
    }
  });
}
function gallery() {
  const root = $('[data-list]');
  if (!root) return;
  const section = root.dataset.list,
    form = $('.filter-form'),
    q = new URLSearchParams(location.search),
    visual = root.dataset.visual === 'true';
  if (section === 'search') $('.filter').open = true;
  for (const control of form.elements) if (control.name) control.value = q.get(control.name) || '';
  const filters = $('.filter'),
    summary = $('summary', filters),
    catLinks = all('[data-cat]', root),
    badge = $('#filter-badge');
  function syncChrome(params) {
    const activeCat = params.get('category') || '';
    for (const a of catLinks) {
      if (a.dataset.cat === activeCat) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    }
    if (badge) {
      const extraCount =
        ['q', 'purpose', 'section', 'status'].filter((k) => params.get(k)).length +
        (catLinks.length === 0 && activeCat ? 1 : 0);
      badge.hidden = extraCount === 0;
      badge.textContent = String(extraCount);
    }
  }
  syncChrome(q);
  filters.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') {
      filters.open = false;
      summary.focus();
    }
  });
  if (section !== 'search') {
    document.addEventListener('click', (ev) => {
      if (filters.open && !filters.contains(ev.target)) filters.open = false;
    });
  }
  let cache,
    revision = 0;
  function fetchData() {
    return (cache ??= Promise.all(
      ['/catalog/index/' + section + '.json', '/catalog/filters.json'].map(async (url) => {
        const res = await fetch(url);
        if (!res.ok) throw Error('index');
        return res.json();
      }),
    ).catch((error) => {
      cache = undefined;
      throw error;
    }));
  }
  async function apply(params, p, focus = false) {
    const version = ++revision;
    syncChrome(params);
    const resultsBox = $('#results');
    resultsBox.setAttribute('aria-busy', 'true');
    resultsBox.replaceChildren();
    $('#active-filters').replaceChildren();
    $('#result-count').textContent = '検索中…';
    const tip = $('#direction');
    if (tip) tip.replaceChildren();
    try {
      const [rows, meta] = await fetchData();
      if (version !== revision) return;
      const pick = suggestions((params.get('q') || '').normalize('NFKC').trim().toLowerCase())[0];
      if (tip && pick)
        tip.innerHTML = '<p>' + e(pick[3]) + ' ' + link(combo(pick[2]), 'この組み合わせを試す →') + '</p>';
      const selected = selectRows(rows, params, meta.purposes, section === 'search');
      const links = new URLSearchParams(params);
      const matched = meta.purposes.find((v) => v.titleJa === params.get('q')?.trim());
      if (matched && !links.has('purpose')) links.set('purpose', matched.id);
      $('#results').innerHTML = results(selected, section, p, links, visual);
      document.dispatchEvent(new Event('atlas-results'));
      $('#result-count').textContent = selected.length + ' 件 / ' + rows.length + ' 件';
      const tags = ['q', 'category', 'purpose', 'section', 'status']
        .filter((k) => params.get(k))
        .map((k) => {
          const v = params.get(k);
          return k === 'purpose'
            ? meta.purposes.find((p) => p.id === v)?.titleJa || v
            : meta.labels[v] || statuses[v] || v;
        });
      $('#active-filters').innerHTML = tags.length
        ? '<p>' + tags.map(e).join(' · ') + '　' + link('/' + section, '条件を解除') + '</p>'
        : '';
      if (focus) {
        $('#result-count').tabIndex = -1;
        $('#result-count').focus();
      }
    } catch {
      if (version !== revision) return;
      $('#result-count').textContent = '索引を読み込めませんでした。';
      const retry = document.createElement('button');
      retry.className = 'action';
      retry.textContent = '再試行';
      retry.onclick = () => apply(params, p, true);
      resultsBox.replaceChildren(retry);
      if (focus) retry.focus();
    } finally {
      if (version === revision) resultsBox.removeAttribute('aria-busy');
    }
  }
  function formSubmit(closePopover = true) {
    const params = new URLSearchParams();
    for (const [k, v] of new FormData(form)) if (String(v).trim()) params.set(k, String(v).trim());
    const url = '/' + section + (params.size ? '?' + params : '');
    history.pushState({}, '', url);
    apply(params, 1, true);
    if (closePopover && section !== 'search') filters.open = false;
  }
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    formSubmit(true);
  });
  form.addEventListener('change', (ev) => {
    if (ev.target.tagName === 'SELECT') formSubmit(innerWidth < 700);
  });
  catLinks.forEach((a) =>
    a.addEventListener('click', (ev) => {
      if (ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey) return;
      ev.preventDefault();
      if (form.elements.category) form.elements.category.value = a.dataset.cat || '';
      const params = new URLSearchParams();
      for (const [k, v] of new FormData(form)) if (String(v).trim()) params.set(k, String(v).trim());
      const url = '/' + section + (params.size ? '?' + params : '');
      history.pushState({}, '', url);
      apply(params, 1, false);
    }),
  );
  const current = () =>
    Number(
      new URLSearchParams(location.search).get('page') || location.pathname.match(/\/page\/(\d+)$/)?.[1] || 1,
    );
  const initial = new URLSearchParams(location.search);
  if (initial.size) apply(initial, current());
  window.addEventListener('popstate', () => {
    const p = new URLSearchParams(location.search);
    for (const c of form.elements) if (c.name) c.value = p.get(c.name) || '';
    apply(p, current());
  });
  root.addEventListener('click', (ev) => {
    const a = ev.target.closest('.pager a');
    if (!a || ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
    const u = new URL(a.href);
    if (!u.search && !location.search && section !== 'search') return;
    ev.preventDefault();
    history.pushState({}, '', u);
    apply(u.searchParams, current(), true);
  });
  const xray = $('#xray');
  const xrayModes = ['subtle', 'strong', 'off'];
  const xrayLabels = { subtle: '繊細', strong: '強調', off: 'OFF' };
  function toggleXray() {
    if (!xray) return;
    const cur = xray.dataset.xrayMode || 'subtle';
    const next = xrayModes[(xrayModes.indexOf(cur) + 1) % xrayModes.length];
    xray.dataset.xrayMode = next;
    xray.setAttribute('aria-pressed', String(next === 'strong'));
    const labelEl = xray.querySelector('.xray-state');
    if (labelEl) labelEl.textContent = xrayLabels[next];
    root.classList.toggle('show-guides', next === 'strong');
    root.classList.toggle('hide-guides', next === 'off');
  }
  xray?.addEventListener('click', toggleXray);
  document.addEventListener('keydown', (ev) => {
    if (
      !xray ||
      ev.isComposing ||
      ev.keyCode === 229 ||
      ev.defaultPrevented ||
      ev.ctrlKey ||
      ev.metaKey ||
      ev.altKey ||
      $('#search-dialog')?.open ||
      ev.target.closest('input,textarea,select,[contenteditable="true"]')
    )
      return;
    if (ev.key.toLowerCase() === 'x') {
      ev.preventDefault();
      toggleXray();
    }
  });
}
function detail() {
  const tabNav = $('.view-tabs:not(.anchor-views)');
  if (tabNav) {
    const tabs = all('[data-view]', tabNav);
    function select() {
      const id = location.hash.slice(1);
      if (id === 'sources') {
        document.getElementById('sources')?.scrollIntoView();
      }
      const active = tabs.find((a) => a.dataset.view === id) || tabs[0];
      for (const tab of tabs) {
        const on = tab === active;
        tab.setAttribute('aria-current', on ? 'location' : 'false');
        document.getElementById(tab.dataset.view).hidden = !on;
      }
    }
    select();
    window.addEventListener('hashchange', select);
    tabs.forEach((tab, i) =>
      tab.addEventListener('keydown', (ev) => {
        const delta = ev.key === 'ArrowRight' ? 1 : ev.key === 'ArrowLeft' ? -1 : 0;
        if (delta) {
          ev.preventDefault();
          const next = tabs[(i + delta + tabs.length) % tabs.length];
          next.focus();
          next.click();
        }
      }),
    );
  }
  const toggle = $('[data-thirds-toggle]');
  const wbToggle = $('[data-wb-xray]');
  function setDetailXray(on) {
    if (toggle) toggle.setAttribute('aria-pressed', String(on));
    if (wbToggle) wbToggle.setAttribute('aria-pressed', String(on));
    $('[data-thirds]')?.classList.toggle('accent-guides', on);
    $('[data-woodblock]')?.classList.toggle('accent-guides', on);
  }
  function toggleDetailXray() {
    const src = toggle || wbToggle;
    if (!src) return;
    setDetailXray(src.getAttribute('aria-pressed') !== 'true');
  }
  toggle?.addEventListener('click', toggleDetailXray);
  wbToggle?.addEventListener('click', toggleDetailXray);

  const pairEl = $('[data-thirds]');
  const wbEl = $('[data-woodblock]');
  const subbar = $('[data-compare-subbar]');
  const toggleCtrls = $('[data-toggle-controls]');
  const sliderCtrls = $('[data-slider-controls]');
  const splitRange = $('[data-split-range]');
  all('[data-compare-mode]').forEach((btn) =>
    btn.addEventListener('click', () => {
      if (!pairEl) return;
      const mode = btn.dataset.compareMode;
      pairEl.dataset.mode = mode;
      all('[data-compare-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      if (subbar) subbar.hidden = mode === 'side';
      if (toggleCtrls) toggleCtrls.hidden = mode !== 'toggle';
      if (sliderCtrls) sliderCtrls.hidden = mode !== 'slider';
    }),
  );
  all('[data-variant-btn]').forEach((btn) =>
    btn.addEventListener('click', () => {
      if (!pairEl) return;
      pairEl.dataset.activeVariant = btn.dataset.variantBtn;
      all('[data-variant-btn]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    }),
  );
  function setSplit(pct) {
    const v = Math.max(2, Math.min(98, Math.round(pct)));
    if (pairEl) pairEl.style.setProperty('--split', v + '%');
    if (splitRange) splitRange.value = String(v);
  }
  splitRange?.addEventListener('input', () => setSplit(Number(splitRange.value)));
  if (pairEl) {
    let dragging = false;
    const updateFromPointer = (ev) => {
      const rect = pairEl.getBoundingClientRect();
      if (rect.width > 0) setSplit(((ev.clientX - rect.left) / rect.width) * 100);
    };
    pairEl.addEventListener('pointerdown', (ev) => {
      if (pairEl.dataset.mode !== 'slider') return;
      dragging = true;
      pairEl.setPointerCapture?.(ev.pointerId);
      updateFromPointer(ev);
    });
    pairEl.addEventListener('pointermove', (ev) => {
      if (!dragging || pairEl.dataset.mode !== 'slider') return;
      updateFromPointer(ev);
    });
    const endDrag = () => {
      dragging = false;
    };
    pairEl.addEventListener('pointerup', endDrag);
    pairEl.addEventListener('pointercancel', endDrag);
  }
  all('[data-inspect-mode]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const mode = btn.dataset.inspectMode;
      all('[data-inspect-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      for (const el of [pairEl, wbEl].filter(Boolean)) {
        el.classList.remove('inspect-gray', 'inspect-silhouette', 'inspect-quarter');
        if (mode === 'gray') el.classList.add('inspect-gray');
        else if (mode === 'silhouette' && el === pairEl) el.classList.add('inspect-silhouette');
        else if (mode === 'quarter') el.classList.add('inspect-quarter');
      }
    }),
  );
  if (toggle) {
    document.addEventListener('keydown', (ev) => {
      if (
        ev.isComposing ||
        ev.keyCode === 229 ||
        ev.defaultPrevented ||
        ev.ctrlKey ||
        ev.metaKey ||
        ev.altKey ||
        $('#search-dialog')?.open ||
        ev.target.closest('input,textarea,select,[contenteditable="true"]')
      )
        return;
      if (ev.key.toLowerCase() === 'x') {
        ev.preventDefault();
        toggleDetailXray();
      }
    });
  }
  const purpose = new URLSearchParams(location.search).get('purpose'),
    choice = data('#purpose-briefs')?.[purpose];
  if (choice) {
    $('#purpose-context').innerHTML =
      '<p><strong>' + e(choice.title) + '</strong>　' + e(choice.reason) + ' ' + e(choice.caution) + '</p>';
    $('#brief').textContent = choice.brief;
    $('#ai-instruction').textContent = choice.instruction;
    if ($('#ai-visual-preview')) $('#ai-visual-preview').textContent = choice.instruction;
  }
  all('[data-prompt-group]').forEach((group) => {
    const tabs = all('[data-prompt-tab]', group);
    tabs.forEach((btn) =>
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.dataset.promptTarget);
        if (!target) return;
        target.textContent = btn.dataset.promptValue || '';
        target.lang = btn.dataset.promptTab === 'ja' ? 'ja' : 'en';
        tabs.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      }),
    );
  });
  all('[data-copy], [data-copy-prompt]').forEach((button) =>
    button.addEventListener('click', async () => {
      const el = document.getElementById(button.dataset.copy || button.dataset.copyPrompt);
      try {
        await navigator.clipboard.writeText(el.textContent);
        button.nextElementSibling.textContent = 'コピーしました。';
      } catch {
        const d = el.closest('details');
        if (d) d.open = true;
        const r = document.createRange();
        r.selectNodeContents(el);
        const s = getSelection();
        s.removeAllRanges();
        s.addRange(r);
        button.nextElementSibling.textContent = '文章を選択しました。手動でコピーできます。';
      }
    }),
  );
}
function carousel() {
  const track = $('.exhibit-track');
  if (!track) return;
  const slides = all('.exhibit-card', track),
    buttons = all('[data-slide]');
  function index() {
    return slides.reduce(
      (best, s, i) =>
        Math.abs(s.getBoundingClientRect().left - track.getBoundingClientRect().left) <
        Math.abs(slides[best].getBoundingClientRect().left - track.getBoundingClientRect().left)
          ? i
          : best,
      0,
    );
  }
  function sync() {
    const i = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2 ? slides.length - 1 : index();
    $('#slide-count').textContent = i + 1 + ' / ' + slides.length;
    buttons[0].disabled = i === 0;
    buttons[1].disabled = i === slides.length - 1;
  }
  buttons.forEach((b) =>
    b.addEventListener('click', () => {
      const n = Math.max(0, Math.min(slides.length - 1, index() + Number(b.dataset.slide)));
      track.scrollTo({
        left: slides[n].offsetLeft - slides[0].offsetLeft,
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      });
    }),
  );
  track.addEventListener('scroll', sync, { passive: true });
  window.addEventListener('resize', sync);
  sync();
}
function keyboardNavigation() {
  const key = 'fragmenta-link-focus';
  document.addEventListener('click', (event) => {
    const a = event.target.closest('a[href]');
    if (!a || a.origin !== location.origin || a.pathname === location.pathname) return;
    try {
      sessionStorage.setItem(
        key,
        JSON.stringify({
          from: location.pathname + location.search,
          card: a.id,
          to: a.pathname,
          keyboard: event.detail === 0,
        }),
      );
    } catch {}
  });
  function restore() {
    let previous;
    try {
      previous = JSON.parse(sessionStorage.getItem(key) || 'null');
    } catch {}
    if (!previous?.keyboard || location.hash) return;
    if (previous.from === location.pathname + location.search && previous.card) {
      const focus = () => document.getElementById(previous.card)?.focus({ preventScroll: true });
      focus();
      document.addEventListener('atlas-results', focus, { once: true });
    } else if (previous.to === location.pathname) {
      const h = $('main h1');
      if (h) {
        h.tabIndex = -1;
        h.focus({ preventScroll: true });
      }
    }
  }
  window.addEventListener('pageshow', restore);
  restore();
}

function injectComboBuilderLink() {
  const m = /^\/(composition|angles|poses)\/([CAP]-\d{3})$/.exec(location.pathname);
  if (!m) return;
  const actions = $('.sheet-actions');
  if (!actions || $('.pb-jump-btn', actions)) return;
  const param = m[1] === 'composition' ? 'c' : m[1] === 'angles' ? 'a' : 'p';
  const a = document.createElement('a');
  a.className = 'action pb-jump-btn';
  a.href = '/prompt-builder?' + param + '=' + encodeURIComponent(m[2]);
  a.textContent = 'コンボビルダーで開く →';
  actions.appendChild(a);
}
function promptBuilder() {
  const root = $('[data-prompt-builder]');
  if (!root) return;
  all('.review-grid > div', root).forEach((slot) => {
    const input = $('input', slot),
      img = $('img', slot),
      remove = $('button', slot),
      message = $('span', slot);
    function clear() {
      if (img.src) URL.revokeObjectURL(img.src);
      img.removeAttribute('src');
      img.hidden = remove.hidden = true;
      input.value = '';
      message.textContent = '';
    }
    remove.onclick = () => {
      clear();
      input.focus();
    };
    img.onerror = () => {
      clear();
      message.textContent = '画像を表示できませんでした。';
    };
    input.onchange = () => {
      const file = input.files[0];
      if (!file) return;
      clear();
      if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 20000000) {
        message.textContent = '20 MB以下のPNG・JPEG・WebPを選んでください。';
        return;
      }
      img.src = URL.createObjectURL(file);
      img.hidden = remove.hidden = false;
    };
  });
  const payload = data('#prompt-builder-data');
  if (!payload?.axes) return;
  const maps = {
    composition: new Map(payload.axes.composition.items.map((x) => [x.id, x])),
    angles: new Map(payload.axes.angles.items.map((x) => [x.id, x])),
    poses: new Map(payload.axes.poses.items.map((x) => [x.id, x])),
  };
  const els = {
    subject: $('#pb-subject', root),
    subjectClear: $('#pb-subject-clear', root),
    comp: $('#pb-comp', root),
    angle: $('#pb-angle', root),
    pose: $('#pb-pose', root),
    compMeta: $('#pb-comp-meta', root),
    angleMeta: $('#pb-angle-meta', root),
    poseMeta: $('#pb-pose-meta', root),
    compPairings: $('#pb-comp-pairings', root),
    anglePairings: $('#pb-angle-pairings', root),
    posePairings: $('#pb-pose-pairings', root),
    summaryPills: $('#pb-summary-pills', root),
    output: $('#pb-output', root),
    copyBtn: $('#pb-copy-btn', root),
    copyUrlBtn: $('#pb-copy-url-btn', root),
    copyGuardBtn: $('#pb-copy-guard-btn', root),
    copyStatus: $('#pb-copy-status', root),
    avoidChips: $('#pb-avoid-chips', root),
    guardChips: $('#pb-guard-chips', root),
    modeBtns: all('[data-pb-mode]', root),
    presetBtns: all('[data-pb-preset]', root),
    resetBtn: $('[data-pb-reset]', root),
  };
  const style = $('#pb-style'),
    fallback = $('#pb-fallback');
  const validModes = new Set(['still', 'video', 'tokens', 'ja']);
  const state = { c: '', a: '', p: '', s: '', mode: 'still' };

  function renderAxisMeta(container, item) {
    if (!container) return;
    if (container.dataset.current === (item?.id || '')) return;
    container.dataset.current = item?.id || '';
    if (!item) {
      container.innerHTML = '';
      return;
    }
    container.innerHTML =
      '<a class="axis-thumb" href="' +
      e(item.path) +
      '" aria-label="' +
      e(item.titleJa) +
      'の図解"><img width="300" height="200" alt="" src="/art' +
      e(item.path) +
      '.svg"></a><p class="pb-axis-def">' +
      e(item.definition) +
      '</p><a class="sheet-jump" href="' +
      e(item.path) +
      '">' +
      e(item.id + ' ' + item.titleJa) +
      ' の図鑑を見る ↗</a>';
  }

  function renderPairings(container, axisKey, candidateIds, selectedId, headingText) {
    if (!container) return;
    const map = maps[axisKey];
    const unique = [...new Set(candidateIds)].filter((id) => map.has(id)).slice(0, 6);
    if (!unique.length) {
      container.hidden = true;
      container.innerHTML = '';
      return;
    }
    container.hidden = false;
    container.innerHTML =
      '<span class="pb-pair-label">' +
      e(headingText) +
      '</span><div class="pb-pair-chips">' +
      unique
        .map((id) => {
          const item = map.get(id);
          const active = id === selectedId;
          return (
            '<button type="button" class="pb-pair-chip" data-pb-pick-axis="' +
            e(axisKey) +
            '" data-pb-pick-id="' +
            e(id) +
            '" aria-pressed="' +
            String(active) +
            '">' +
            e(id + ' ' + item.titleJa) +
            '</button>'
          );
        })
        .join('') +
      '</div>';
  }

  document.addEventListener('atlas-sync', syncUrl);
  function syncUrl() {
    const params = new URLSearchParams();
    if (state.c) params.set('c', state.c);
    if (state.a) params.set('a', state.a);
    if (state.p) params.set('p', state.p);
    if (state.mode && state.mode !== 'still') params.set('mode', state.mode);
    if (normalizeToken(state.s)) params.set('s', normalizeToken(state.s));
    if (style.value) params.set('style', style.value);
    if (!params.size) params.set('empty', '1');
    const url = '/prompt-builder' + (params.size ? '?' + params.toString() : '');
    history.replaceState({}, '', url);
  }

  function render(shouldSyncUrl = false) {
    if (els.comp) els.comp.value = state.c;
    if (els.angle) els.angle.value = state.a;
    if (els.pose) els.pose.value = state.p;
    if (els.subject && els.subject.value !== state.s) els.subject.value = state.s;
    if (els.subjectClear) els.subjectClear.hidden = !state.s;

    els.modeBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.pbMode === state.mode)));
    els.presetBtns.forEach((b) => {
      const matches = b.dataset.c === state.c && b.dataset.a === state.a && b.dataset.p === state.p;
      b.setAttribute('aria-pressed', String(matches));
    });

    const comp = maps.composition.get(state.c) || null;
    const angle = maps.angles.get(state.a) || null;
    const pose = maps.poses.get(state.p) || null;

    renderAxisMeta(els.compMeta, comp);
    renderAxisMeta(els.angleMeta, angle);
    renderAxisMeta(els.poseMeta, pose);

    const recComp = [
      ...(angle?.aiPromptSpec?.pairings?.compositionIds || []),
      ...(angle?.relatedCompositionIds || []),
      ...(pose?.aiPromptSpec?.pairings?.compositionIds || []),
      ...(pose?.relatedCompositionIds || []),
    ];
    const recAngle = [
      ...(comp?.aiPromptSpec?.pairings?.angleIds || []),
      ...(pose?.aiPromptSpec?.pairings?.angleIds || []),
      ...(pose?.relatedAngleIds || []),
    ];
    const recPose = [
      ...(comp?.aiPromptSpec?.pairings?.poseIds || []),
      ...(angle?.aiPromptSpec?.pairings?.poseIds || []),
    ];

    renderPairings(els.compPairings, 'composition', recComp, state.c, '相性の良い構図');
    renderPairings(els.anglePairings, 'angles', recAngle, state.a, '相性の良いアングル');
    renderPairings(els.posePairings, 'poses', recPose, state.p, '相性の良いポーズ');

    if (els.summaryPills) {
      const pills = [
        comp ? '<span class="pb-pill"><b>構図</b> ' + e(comp.id + ' ' + comp.titleJa) + '</span>' : '',
        angle ? '<span class="pb-pill"><b>アングル</b> ' + e(angle.id + ' ' + angle.titleJa) + '</span>' : '',
        pose ? '<span class="pb-pill"><b>ポーズ</b> ' + e(pose.id + ' ' + pose.titleJa) + '</span>' : '',
      ].filter(Boolean);
      els.summaryPills.innerHTML = pills.join('');
    }

    copyRevision++;
    fallback.hidden = true;
    const res = buildCombined(state, maps);
    const finish = finishes[style.value];
    $('#finish-note').innerHTML = finish
      ? link('/styles/' + style.value, finish[0] + 'を詳しく見る ↗') + '　' + e(finish[2])
      : '';
    if (finish && !res.empty)
      res.text +=
        state.mode === 'ja' ? '\n【画風】' + finish[2] : (state.mode === 'tokens' ? ', ' : '\n') + finish[1];
    $('#pb-fit').textContent =
      ['A-005', 'A-006'].includes(state.a) &&
      ['P-001', 'P-003', 'P-005', 'P-013', 'P-014', 'P-015'].includes(state.p)
        ? '顔の寄りでは足元が写りません。姿勢を見せたい場合は全身（A-002）を試してください。'
        : state.a === 'A-001' && ['P-019', 'P-020', 'P-023'].includes(state.p)
          ? '遠景では表情や指先が小さくなります。腰上（A-004）でも比較してみましょう。'
          : '';
    if (els.output) {
      els.output.textContent = res.text;
      els.output.lang = res.lang;
      els.output.dataset.empty = String(res.empty);
    }
    if (els.copyBtn) els.copyBtn.disabled = res.empty;
    if (els.avoidChips) {
      els.avoidChips.innerHTML = res.avoid.length
        ? res.avoid
            .map((t) => '<span class="prompt-chip prompt-chip-avoid" lang="en">' + e(t) + '</span>')
            .join('')
        : '<span class="pb-empty-note">項目を選択すると表示されます。</span>';
    }
    if (els.guardChips) {
      els.guardChips.innerHTML = res.guard.length
        ? res.guard
            .map((t) => '<span class="prompt-chip prompt-chip-guard" lang="en">' + e(t) + '</span>')
            .join('')
        : '<span class="pb-empty-note">項目を選択すると表示されます。</span>';
    }
    if (els.copyGuardBtn) {
      els.copyGuardBtn.hidden = !res.guard.length;
      els.copyGuardBtn.dataset.guardText = res.guard.join(', ');
    }
    if (shouldSyncUrl) syncUrl();
    document.dispatchEvent(new Event('atlas-combo'));
  }

  style.onchange = () => {
    els.copyStatus.textContent = '';
    render(true);
  };
  let copyRevision = 0;
  async function copyText(text, successMsg, remember = false) {
    const request = ++copyRevision;
    fallback.hidden = true;
    try {
      await navigator.clipboard.writeText(text);
      if (remember && request === copyRevision) document.dispatchEvent(new Event('atlas-copied'));
      if (request === copyRevision && els.copyStatus) els.copyStatus.textContent = successMsg;
    } catch {
      if (request !== copyRevision) return;
      const field = $('textarea', fallback);
      fallback.hidden = false;
      field.value = text;
      field.focus();
      field.select();
      els.copyStatus.textContent = '自動コピーできませんでした。下の欄からコピーしてください。';
    }
  }

  els.comp?.addEventListener('change', () => {
    state.c = els.comp.value;
    if (els.copyStatus) els.copyStatus.textContent = '';
    render(true);
  });
  els.angle?.addEventListener('change', () => {
    state.a = els.angle.value;
    if (els.copyStatus) els.copyStatus.textContent = '';
    render(true);
  });
  els.pose?.addEventListener('change', () => {
    state.p = els.pose.value;
    if (els.copyStatus) els.copyStatus.textContent = '';
    render(true);
  });
  els.subject?.addEventListener('input', () => {
    state.s = els.subject.value;
    if (els.copyStatus) els.copyStatus.textContent = '';
    render(true);
  });
  els.subjectClear?.addEventListener('click', () => {
    state.s = '';
    if (els.subject) els.subject.focus();
    render(true);
  });
  els.modeBtns.forEach((btn) =>
    btn.addEventListener('click', () => {
      const m = btn.dataset.pbMode;
      if (validModes.has(m)) {
        state.mode = m;
        if (els.copyStatus) els.copyStatus.textContent = '';
        render(true);
      }
    }),
  );
  els.presetBtns.forEach((btn) =>
    btn.addEventListener('click', () => {
      state.c = maps.composition.has(btn.dataset.c) ? btn.dataset.c : '';
      state.a = maps.angles.has(btn.dataset.a) ? btn.dataset.a : '';
      state.p = maps.poses.has(btn.dataset.p) ? btn.dataset.p : '';
      style.value = '';
      state.s = btn.dataset.s || '';
      if (els.copyStatus) els.copyStatus.textContent = '';
      render(true);
    }),
  );
  els.resetBtn?.addEventListener('click', () => {
    style.value = '';
    state.c = '';
    state.a = '';
    state.p = '';
    state.s = '';
    state.mode = 'still';
    if (els.copyStatus) els.copyStatus.textContent = '';
    render(true);
  });
  root.addEventListener('click', (ev) => {
    const chip = ev.target.closest('[data-pb-pick-axis]');
    if (!chip) return;
    const axis = chip.dataset.pbPickAxis;
    const id = chip.dataset.pbPickId;
    if (axis === 'composition' && maps.composition.has(id)) state.c = id;
    else if (axis === 'angles' && maps.angles.has(id)) state.a = id;
    else if (axis === 'poses' && maps.poses.has(id)) state.p = id;
    if (els.copyStatus) els.copyStatus.textContent = '';
    render(true);
  });
  els.copyBtn?.addEventListener('click', () => {
    if (!els.output || els.output.dataset.empty === 'true') return;
    copyText(els.output.textContent, 'プロンプトをコピーしました。', true);
  });
  els.copyUrlBtn?.addEventListener('click', () => {
    syncUrl();
    copyText(location.href, '共有URLをコピーしました。');
  });
  els.copyGuardBtn?.addEventListener('click', () => {
    const txt = els.copyGuardBtn.dataset.guardText;
    if (txt) copyText(txt, '破綻防止ガード語彙をコピーしました。');
  });

  // Hydrate initial state from query params (or default showcase combo)
  const q = new URLSearchParams(location.search);
  const rawC = (q.get('c') || '').toUpperCase();
  const rawA = (q.get('a') || '').toUpperCase();
  const rawP = (q.get('p') || '').toUpperCase();
  const rawM = q.get('mode') || '';
  const rawS = q.get('s') || '';
  if (Object.hasOwn(finishes, q.get('style'))) style.value = q.get('style');
  const hasParams =
    q.has('empty') || !!style.value || q.has('c') || q.has('a') || q.has('p') || q.has('s') || q.has('mode');
  if (hasParams) {
    state.c = maps.composition.has(rawC) ? rawC : '';
    state.a = maps.angles.has(rawA) ? rawA : '';
    state.p = maps.poses.has(rawP) ? rawP : '';
    state.s = rawS;
    state.mode = validModes.has(rawM) ? rawM : 'still';
  } else {
    state.c = maps.composition.has('C-001') ? 'C-001' : '';
    state.a = maps.angles.has('A-008') ? 'A-008' : '';
    state.p = maps.poses.has('P-001') ? 'P-001' : '';
    state.mode = 'still';
  }
  render(false);
}

const target = canonicalLocation(location.href);
if (target) location.replace(target);
else {
  keyboardNavigation();
  theme();
  searchDialog();
  gallery();
  detail();
  injectComboBuilderLink();
  promptBuilder();
  carousel();
  shelf();
  if ($('[data-widget]') || $('[data-inspection]')) import('./widgets.tsx').then((m) => m.hydrate());
  window.addEventListener('hashchange', () => {
    const url = canonicalLocation(location.href);
    if (url) location.replace(url);
  });
}
