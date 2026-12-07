import { canonicalLocation } from './paths.mjs';
import { results, selectRows } from './list.mjs';
import { escape as e, link, statuses } from './html.mjs';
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
      const extraCount = ['q', 'purpose', 'section', 'status'].filter((k) => params.get(k)).length +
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
    try {
      const [rows, meta] = await fetchData();
      if (version !== revision) return;
      const selected = selectRows(rows, params, meta.purposes);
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
      $('#result-count').textContent = '索引を読み込めませんでした。もう一度検索してください。';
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
      new URLSearchParams(location.search).get('page') ||
        location.pathname.match(/\/page\/(\d+)$/)?.[1] ||
        1,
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
      all('[data-compare-mode]').forEach((b) =>
        b.setAttribute('aria-pressed', String(b === btn)),
      );
      if (subbar) subbar.hidden = mode === 'side';
      if (toggleCtrls) toggleCtrls.hidden = mode !== 'toggle';
      if (sliderCtrls) sliderCtrls.hidden = mode !== 'slider';
    }),
  );
  all('[data-variant-btn]').forEach((btn) =>
    btn.addEventListener('click', () => {
      if (!pairEl) return;
      pairEl.dataset.activeVariant = btn.dataset.variantBtn;
      all('[data-variant-btn]').forEach((b) =>
        b.setAttribute('aria-pressed', String(b === btn)),
      );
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
      all('[data-inspect-mode]').forEach((b) =>
        b.setAttribute('aria-pressed', String(b === btn)),
      );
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
      '<p><strong>' +
      e(choice.title) +
      '</strong>　' +
      e(choice.reason) +
      ' ' +
      e(choice.caution) +
      '</p>';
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
    const i =
      track.scrollLeft + track.clientWidth >= track.scrollWidth - 2 ? slides.length - 1 : index();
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
const target = canonicalLocation(location.href);
if (target) location.replace(target);
else {
  keyboardNavigation();
  theme();
  searchDialog();
  gallery();
  detail();
  carousel();
  if ($('[data-widget]') || $('[data-inspection]')) import('./widgets.tsx').then((m) => m.hydrate());
  window.addEventListener('hashchange', () => {
    const url = canonicalLocation(location.href);
    if (url) location.replace(url);
  });
}
