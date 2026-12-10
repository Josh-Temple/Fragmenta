import { retiredCompositionRedirects } from './composition-redirects.mjs';

function resolveCompositionId(rawId) {
  const normalized = rawId.replace(/^c-(\d{3})$/i, 'C-$1');
  return retiredCompositionRedirects[normalized] || normalized;
}

export function canonicalLocation(input) {
  const u = new URL(input),
    legacy = u.hash.startsWith('#/'),
    route = legacy ? new URL(u.hash.slice(1), u.origin) : u;
  if (route.origin !== u.origin) return null;
  let path = route.pathname.replace(/\/+$/, '') || '/';
  const q = new URLSearchParams(route.search);
  if (path === '/composition') {
    const rawId = q.get('id'),
      id = rawId ? resolveCompositionId(rawId) : null,
      atlas = q.get('view') === 'atlas';
    if (id && !atlas) path += '/' + encodeURIComponent(id);
    q.delete('id');
    q.delete('view');
  }
  const compMatch = /^\/composition\/([cC]-\d{3})$/.exec(path);
  if (compMatch) path = '/composition/' + resolveCompositionId(compMatch[1]);
  if (path === '/prompt-builder') {
    if (q.has('c')) {
      const cVal = q.get('c');
      if (cVal) q.set('c', resolveCompositionId(cVal));
    }
    if (q.has('a')) {
      const aVal = q.get('a');
      if (aVal) q.set('a', aVal.replace(/^a-(\d{3})$/i, 'A-$1'));
    }
    if (q.has('p')) {
      const pVal = q.get('p');
      if (pVal) q.set('p', pVal.replace(/^p-(\d{3})$/i, 'P-$1'));
    }
  }
  if (path === '/styles' && q.has('style')) {
    const id = q.get('style');
    q.delete('style');
    if (id) path += '/' + encodeURIComponent(id);
  }
  if (path === '/ui') path = '/browse';
  if (path.startsWith('/ui/')) path = '/p/' + path.slice(4);
  if (path.startsWith('/a/')) path = '/p/' + path.slice(3);
  if (path === '/saved') path = '/collections';
  if (path === '/settings') path = '/';
  const dest = path + (q.size ? '?' + q.toString() : '') + route.hash;
  // Compare decoded query semantics so Japanese text and %20/+ do not trigger reload loops.
  if (!legacy && path === u.pathname && q.toString() === u.searchParams.toString()) return null;
  return dest;
}
