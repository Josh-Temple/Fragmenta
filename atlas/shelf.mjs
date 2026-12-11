import { escape as e } from './html.mjs';

const key = 'fragmenta:shelf:1';
const validPath = /^\/(composition|angles|poses|styles|knowledge|p|tools|collections)\/(upcoming\/)?[\w-]+$/;
function valid(item) {
  if (
    typeof item?.path !== 'string' ||
    item.path.length > 8000 ||
    typeof item.title !== 'string' ||
    item.title.length > 180 ||
    typeof item.note !== 'string' ||
    item.note.length > 10000
  )
    return false;
  return validPath.test(item.path) || /^\/prompt-builder\?[a-zA-Z0-9&=%+_.~*-]+$/.test(item.path);
}
function read(raw) {
  const list = JSON.parse(raw);
  if (!Array.isArray(list) || list.length > 100 || !list.every(valid)) throw Error('形式が異なります。');
  return [...new Map(list.map((item) => [item.path, item])).values()];
}
export function shelf() {
  const button = document.querySelector('#shelf-open');
  if (!button) return;
  const dialog = document.createElement('dialog');
  dialog.id = 'shelf';
  dialog.setAttribute('aria-labelledby', 'shelf-title');
  dialog.innerHTML =
    '<div class="dialog-head"><h2 id="shelf-title">保存と比較</h2><form method="dialog"><button class="action">閉じる ×</button></form></div><p>このブラウザに最大100件。2件を選ぶと並べて比較できます。保存した設定には被写体も含まれます。</p><div class="shelf-controls"><button class="action" id="export">JSON出力</button><button class="action" id="import">JSONを追加</button><input type="file" accept=".json" hidden></div><p role="status"></p><section id="comparison"></section><div id="entries"></div><details id="recent"><summary>最近見た項目とコピーした設定</summary><label><input type="checkbox" id="remember">このタブで履歴を残す（被写体を含む・最新12件）</label><p>オフにすると履歴を消去します。保存一覧とJSON出力には含まれません。</p><ol></ol></details>';
  document.body.append(dialog);
  const get = (s) => dialog.querySelector(s);
  const status = get('[role=status]'),
    entries = get('#entries'),
    compare = get('#comparison');
  const save = document.querySelector('#save-item'),
    builder = document.querySelector('#pb-output');
  let list = [],
    selected = new Set(),
    available = true;
  function current() {
    if (builder)
      return {
        path: location.pathname + (location.search || '?c=C-001&a=A-008&p=P-001'),
        title: [
          document.querySelector('#pb-subject').value.trim().slice(0, 55) || 'プロンプト',
          ...Array.from(
            document.querySelectorAll('#pb-comp,#pb-angle,#pb-pose,#pb-style'),
            (el) => el.value,
          ).filter(Boolean),
        ].join(' · '),
        note: builder.textContent,
      };
    return {
      path: location.pathname,
      title: document.querySelector('h1').textContent,
      note: document.querySelector('meta[name=description]')?.content || '',
    };
  }
  // History is deliberately opt-in and separate from saved items.
  const historyKey = key + ':recent';
  const remember = get('#remember'),
    recent = get('#recent ol');
  function historyList(item) {
    try {
      const raw = sessionStorage.getItem(historyKey);
      remember.checked = raw !== null;
      let records = read(raw || '[]');
      if (remember.checked && item && valid(item)) {
        records = [item, ...records.filter((x) => x.path !== item.path)].slice(0, 12);
        sessionStorage.setItem(historyKey, JSON.stringify(records));
      }
      recent.innerHTML = records
        .map((x) => '<li><a href="' + e(x.path) + '">' + e(x.title) + '</a></li>')
        .join('');
    } catch {
      remember.disabled = true;
      recent.textContent = '履歴を利用できません。';
    }
  }
  remember.onchange = () => {
    try {
      if (remember.checked) sessionStorage.setItem(historyKey, '[]');
      else sessionStorage.removeItem(historyKey);
    } catch {
      status.textContent = '履歴の設定を変更できませんでした。';
    }
    historyList(save && !builder ? current() : null);
  };
  document.addEventListener('atlas-copied', () => historyList(current()));
  window.addEventListener('pageshow', () => historyList(save && !builder ? current() : null));
  historyList();
  function sync() {
    button.setAttribute('aria-label', '保存と比較 ' + list.length + '件');
    if (!save) return;
    const saved = list.some((x) => x.path === current().path);
    save.setAttribute('aria-pressed', String(saved));
    save.textContent = saved ? '✓ 保存済み' : '＋ 保存';
    save.disabled = !!builder && builder.dataset.empty === 'true';
  }
  function draw() {
    sync();
    entries.innerHTML =
      list
        .map(
          ({ title, path }, i) =>
            '<div class="shelf-row"><input type="checkbox" aria-label="' +
            e(title) +
            'を比較" ' +
            (selected.has(path) ? 'checked' : '') +
            ' data-index="' +
            i +
            '"><a href="' +
            e(path) +
            '">' +
            e(title) +
            '</a><button class="action" aria-label="' +
            e(title) +
            'を削除" data-remove="' +
            i +
            '">削除</button></div>',
        )
        .join('') || '<p>図鑑の詳細やビルダーで「＋ 保存」を押すと、ここから再び開けます。</p>';
    preview();
  }
  function preview() {
    compare.innerHTML = list
      .filter((x) => selected.has(x.path))
      .map((x) => {
        const [section, id] = x.path.split('/').slice(1);
        const art = ['composition', 'angles', 'poses', 'styles', 'p'].includes(section)
          ? '<img alt="" src="/art/' + (section === 'p' ? 'browse' : section) + '/' + id + '.svg">'
          : '';
        return '<article>' + art + '<strong>' + e(x.title) + '</strong><p>' + e(x.note) + '</p></article>';
      })
      .join('');
    for (const box of entries.querySelectorAll('input')) box.disabled = selected.size >= 2 && !box.checked;
  }
  function load() {
    try {
      list = read(localStorage.getItem(key) || '[]');
      available = true;
    } catch {
      available = false;
      status.textContent = '保存データを読めません。ブラウザの設定をご確認ください。';
    }
    selected.clear();
    draw();
  }
  function write(next) {
    if (!available || next.length > 100 || !next.every(valid)) {
      status.textContent = '保存できません。保存設定・件数・入力の長さをご確認ください。';
      return false;
    }
    try {
      localStorage.setItem(key, JSON.stringify(next));
      list = next;
      draw();
      return true;
    } catch {
      status.textContent = '保存できません。ブラウザの空き容量と設定をご確認ください。';
      return false;
    }
  }
  button.onclick = () => {
    status.textContent = '';
    load();
    historyList();
    dialog.showModal();
  };
  if (save)
    save.onclick = () => {
      if (builder) document.dispatchEvent(new Event('atlas-sync'));
      const item = current();
      load();
      if (list.some((x) => x.path === item.path)) {
        dialog.showModal();
        return;
      }
      if (!write([item, ...list])) dialog.showModal();
    };
  entries.onchange = (ev) => {
    const box = ev.target,
      path = list[box.dataset.index].path;
    if (box.checked) selected.add(path);
    else selected.delete(path);
    preview();
  };
  entries.onclick = (ev) => {
    const i = ev.target.dataset.remove;
    if (i === undefined) return;
    const path = list[i].path;
    selected.delete(path);
    if (write(list.filter((x) => x.path !== path))) {
      status.textContent = '削除しました。';
      (entries.querySelector('[data-remove="' + i + '"]') || get('form button')).focus();
    }
  };
  get('#export').onclick = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(list, null, 2)], { type: 'application/json' }));
    const a = document.createElement('a');
    a.download = 'fragmenta.json';
    a.href = url;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  };
  const file = get('[type=file]');
  get('#import').onclick = () => file.click();
  file.onchange = async () => {
    try {
      const f = file.files[0];
      if (!f) return;
      if (f.size > 8_000_000) throw Error();
      const added = read(await f.text()).filter((x) => !list.some((y) => x.path === y.path));
      if (write([...list, ...added])) status.textContent = added.length + '件を追加しました。';
    } catch {
      status.textContent = '形式または容量を確認してください。保存済みの内容は変更していません。';
    } finally {
      file.value = '';
    }
  };
  window.addEventListener('storage', (ev) => {
    if (ev.key === key || ev.key === null) load();
  });
  window.addEventListener('pageshow', load);
  document.addEventListener('atlas-combo', sync);
  load();
}
