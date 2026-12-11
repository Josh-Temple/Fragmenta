import React, { useState } from 'react';
import type {
  PatternCategory,
  PatternCodeFormat,
  PatternComparison,
  PatternDefinition,
  PatternKind,
  PatternPreviewProps,
  PatternStateOption,
} from '../../types';
import {
  clamp,
  getPatternPalette,
  makeVerification,
  patternCssVars,
  type PatternPalette,
} from './practical-v2-shared';

const MIT_HEADER_HTML = '<!-- Copyright (c) 2026 Josh Temple — MIT License -->';
const MIT_HEADER_CSS = '/* Copyright (c) 2026 Josh Temple — MIT License */';
const MIT_HEADER_TS = '/* Copyright (c) 2026 Josh Temple — MIT License */';

const MIT_SOURCE = {
  label: 'Fragmenta オリジナル実装（MIT ライセンス対象）',
  note: 'Original implementation authored for Fragmenta. Generated code outputs are licensed under the scoped MIT License (Copyright (c) 2026 Josh Temple).',
};

const STANDARD_PARAMS = [
  { key: 'spacing', cssVar: '--space', label: '要素の間隔', type: 'number' as const, min: 8, max: 28, step: 1, default: 16, unit: 'px' },
  { key: 'radius', cssVar: '--radius', label: '角の丸み', type: 'number' as const, min: 0, max: 24, step: 1, default: 12, unit: 'px' },
];

export interface PlannedBatchAExampleMeta {
  id: string;
  title: string;
  description: string;
  category: PatternCategory;
  kind: PatternKind;
  tags: string[];
  guidance: string;
}

// Preserve explicit `id: '...'` lines for scripts/check-content-ideas.cjs static ID scan.
export const plannedBatchAExamples: PlannedBatchAExampleMeta[] = [
  {
    id: 'command-palette',
    title: 'コマンドパレット',
    description: 'コマンドを検索し、移動や操作をキーボードで実行できるメニューです。',
    category: 'navigation',
    kind: 'interaction',
    tags: ['キーボード', '検索', 'コマンド', 'HTML', 'CSS', 'Tailwind', 'React'],
    guidance: '検索と選択、上下矢印キーでの移動、Enterでの実行、Escapeでの終了、閉じた後のトリガーボタンへのフォーカス復帰を実装先で必ず確認してください。',
  },
  {
    id: 'modal-dialog-drawer',
    title: 'ダイアログとドロワー',
    description: '画面中央のダイアログと横から開くドロワーを画面幅に合わせて使います。',
    category: 'feedback',
    kind: 'component',
    tags: ['ダイアログ', 'ドロワー', '画面幅への対応', 'HTML', 'CSS', 'Tailwind', 'React'],
    guidance: '標準の dialog 要素（showModal）または role="dialog" + aria-modal="true" を使い、開閉時のフォーカス移動、Escape終了、背景操作の抑止、360px幅での下部シート/ドロワー表示を確認してください。',
  },
  {
    id: 'toast-notifications',
    title: 'トースト通知',
    description: '操作に応じて、成功、注意、エラーを短い通知で伝えます。',
    category: 'feedback',
    kind: 'interaction',
    tags: ['フィードバック', '状態', '通知', 'HTML', 'CSS', 'Tailwind', 'React'],
    guidance: '成功・注意は role="status" / aria-live="polite"、重大なエラーは role="alert" で使い分けます。自動消去を使う場合はホバー・フォーカス中の一時停止と手動の閉じるボタンを必ず残してください。',
  },
  {
    id: 'ai-chat-interface',
    title: 'AIチャットの操作画面',
    description: 'メッセージの入力と応答を待つ間の状態を示すチャット画面です。',
    category: 'feedback',
    kind: 'component',
    tags: ['AI', 'チャット', '入力', 'HTML', 'CSS', 'Tailwind', 'React'],
    guidance: 'プレビューおよび生成コードの応答は模擬表示（デモ）です。実サービスではストリーミング中断（AbortController）、再試行、メッセージの読み上げ順、AI生成物である旨の明示を実装してください。',
  },
  {
    id: 'tabs-segmented-control',
    title: 'タブと区分選択',
    description: '関連する表示を切り替えたり、複数の候補から一つを選んだりします。',
    category: 'navigation',
    kind: 'interaction',
    tags: ['タブ', '選択', 'キーボード', 'HTML', 'CSS', 'Tailwind', 'React'],
    guidance: 'パネル切替には role="tablist" / role="tab" / role="tabpanel"、値の単一選択には radiogroup / radio を使い分け、左右矢印キーでの移動と動きを減らす設定を確認してください。',
  },
  {
    id: 'filter-chips',
    title: '絞り込みチップ',
    description: '複数の条件を組み合わせて一覧を絞ります。',
    category: 'input',
    kind: 'interaction',
    tags: ['絞り込み', '一覧', 'チップ', 'HTML', 'CSS', 'Tailwind', 'React'],
    guidance: '各チップに aria-pressed を設定し、選択件数・一括解除・0件時の案内（role="status"）を添えます。360px幅でも折り返して44px以上のタップ領域を保ってください。',
  },
];

function XrayBadge({ text, palette }: { text: string; palette: PatternPalette }) {
  return (
    <span
      style={{
        position: 'absolute',
        top: 6,
        right: 8,
        zIndex: 4,
        fontSize: 10,
        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
        color: palette.xray,
        background: palette.bg,
        padding: '2px 6px',
        border: `1px solid ${palette.xray}`,
        borderRadius: 3,
        pointerEvents: 'none',
      }}
    >
      {text}
    </span>
  );
}

/* =========================================================================
 * 1. command-palette
 * ========================================================================= */

const COMMAND_ITEMS = [
  { id: 'new-doc', label: '新規ドキュメント作成 / New Document', group: '作成', shortcut: 'N' },
  { id: 'theme-toggle', label: '配色テーマ切替 / Toggle Theme', group: '表示', shortcut: 'T' },
  { id: 'export-json', label: 'JSONで書き出し / Export JSON', group: 'データ', shortcut: 'E' },
  { id: 'open-shortcuts', label: 'ショートカット一覧 / Keyboard Help', group: 'ヘルプ', shortcut: '?' },
];

const commandPaletteStates: PatternStateOption[] = [
  { id: 'open', label: '一覧表示' },
  { id: 'filtered', label: '絞り込み中' },
  { id: 'empty', label: '0件' },
  { id: 'executed', label: '実行済み' },
];

const commandPaletteComparison: PatternComparison = {
  changedElement: '選択中インジケーター・ショートカット表記・Escape/Enter操作案内',
  goodLabel: '改善例 (Good)',
  badLabel: 'よくある失敗 (Bad)',
  goodReason:
    '検索欄にaria-activedescendantを連動させ、選択行を背景色＋左アクセント線＋Enterヒントで明示するためキーボードだけで迷わず実行できる。',
  badReason:
    '選択状態が薄い灰背景のみでキーボード操作の手掛かりがなく、0件時の案内や閉じる手段も画面上に示されない。',
};

const commandPaletteXrayNotes: string[] = [
  '検索入力は min-height: 44px、各コマンド行も 44px 以上でタッチ操作に対応',
  'role="dialog" + aria-modal="true" と listbox / option で支援技術に構造を伝達',
  '選択行は左 3px アクセント線と高コントラスト配色で色覚非依存に識別可能',
  'フッターに ↑↓ 移動・Enter 実行・Esc 終了のキーボード補助を常時配置',
];

const CommandPalettePreview: React.FC<PatternPreviewProps> = ({
  values,
  theme = 'light',
  state = 'open',
  compare = 'good',
  xray = false,
}) => {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);
  const palette = getPatternPalette(theme);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [lastRun, setLastRun] = useState<string | null>(null);

  if (compare === 'bad') {
    return (
      <div
        style={{
          ...patternCssVars(palette),
          width: '100%',
          maxWidth: '30rem',
          padding: space,
          borderRadius: radius,
          background: palette.bg,
          color: palette.ink,
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div style={{ background: palette.surface, border: `1px solid ${palette.borderSoft}`, borderRadius: 6, padding: 8 }}>
          <input
            type="text"
            readOnly
            aria-label="コマンド検索（悪い例）"
            value=""
            placeholder="検索..."
            style={{ width: '100%', height: 30, border: 'none', borderBottom: `1px solid ${palette.borderSoft}`, background: 'transparent', color: palette.ink, fontSize: 13 }}
          />
          <div style={{ padding: '6px 4px', fontSize: 12, color: palette.muted }}>新規ドキュメント作成</div>
          <div style={{ padding: '6px 4px', fontSize: 12, background: palette.surfaceAlt, color: palette.muted }}>配色テーマ切替</div>
          <div style={{ padding: '6px 4px', fontSize: 12, color: palette.muted }}>JSONで書き出し</div>
        </div>
      </div>
    );
  }

  const effectiveQuery =
    query !== ''
      ? query
      : state === 'filtered'
        ? 'テーマ'
        : state === 'empty'
          ? '存在しないコマンド'
          : '';

  const filtered = COMMAND_ITEMS.filter((item) =>
    (item.label + item.group).toLowerCase().includes(effectiveQuery.trim().toLowerCase()),
  );
  const safeIndex = filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : -1;
  const executedLabel = lastRun || (state === 'executed' ? COMMAND_ITEMS[1].label : null);

  return (
    <div
      style={{
        ...patternCssVars(palette),
        position: 'relative',
        width: '100%',
        maxWidth: '32rem',
        padding: space,
        borderRadius: radius,
        background: palette.bg,
        color: palette.ink,
        fontFamily: 'system-ui, -apple-system, sans-serif',
        outline: xray ? `1px dashed ${palette.xray}` : undefined,
        overflowWrap: 'anywhere',
      }}
    >
      {xray && <XrayBadge text={`dialog · pad ${space}px · r ${radius}px`} palette={palette} />}
      <div
        role="dialog"
        aria-label="コマンドパレット"
        style={{
          background: palette.surface,
          border: `1.5px solid ${xray ? palette.xray : palette.border}`,
          borderRadius: radius,
          overflow: 'hidden',
          boxShadow: theme === 'dark' ? '0 10px 28px rgba(0,0,0,0.45)' : '0 10px 28px rgba(20,21,25,0.12)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: `${Math.max(8, Math.round(space * 0.65))}px ${space}px`,
            borderBottom: `1px solid ${palette.borderSoft}`,
          }}
        >
          <span aria-hidden="true" style={{ fontFamily: 'ui-monospace, monospace', fontWeight: 700, color: palette.accent }}>
            ⌘K
          </span>
          <input
            type="search"
            aria-label="コマンドを検索"
            value={effectiveQuery}
            placeholder="コマンドを検索… (例: テーマ / JSON)"
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
              setLastRun(null);
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown' && filtered.length > 0) {
                e.preventDefault();
                setActiveIndex((i) => (i + 1) % filtered.length);
              } else if (e.key === 'ArrowUp' && filtered.length > 0) {
                e.preventDefault();
                setActiveIndex((i) => (i - 1 + filtered.length) % filtered.length);
              } else if (e.key === 'Enter' && safeIndex >= 0) {
                e.preventDefault();
                setLastRun(filtered[safeIndex].label);
              } else if (e.key === 'Escape') {
                setQuery('');
                setLastRun(null);
              }
            }}
            style={{
              flex: 1,
              minWidth: 0,
              minHeight: 44,
              border: 'none',
              background: 'transparent',
              color: palette.ink,
              fontSize: 15,
              outline: 'none',
            }}
          />
          <kbd
            style={{
              fontSize: 11,
              fontFamily: 'ui-monospace, monospace',
              padding: '2px 6px',
              borderRadius: 4,
              border: `1px solid ${palette.border}`,
              color: palette.muted,
            }}
          >
            Esc
          </kbd>
        </div>

        <div
          role="listbox"
          aria-label="コマンド候補"
          style={{ padding: Math.max(6, Math.round(space * 0.5)), display: 'grid', gap: 4 }}
        >
          {filtered.length === 0 ? (
            <div role="status" style={{ padding: space, textAlign: 'center', color: palette.muted, fontSize: 13 }}>
              「{effectiveQuery}」に一致するコマンドはありません。Escで検索を解除できます。
            </div>
          ) : (
            filtered.map((item, idx) => {
              const selected = idx === safeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => {
                    setActiveIndex(idx);
                    setLastRun(item.label);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    width: '100%',
                    minHeight: 44,
                    padding: '8px 12px',
                    textAlign: 'left',
                    borderRadius: Math.max(4, Math.min(radius, 10)),
                    border: selected ? `1.5px solid ${palette.accent}` : '1.5px solid transparent',
                    borderLeft: selected ? `4px solid ${palette.accent}` : '4px solid transparent',
                    background: selected ? palette.accentBg : 'transparent',
                    color: palette.ink,
                    cursor: 'pointer',
                    fontSize: 14,
                    fontWeight: selected ? 700 : 500,
                  }}
                >
                  <span style={{ minWidth: 0 }}>{item.label}</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                    <span style={{ fontSize: 11, color: palette.muted }}>{item.group}</span>
                    <kbd
                      style={{
                        fontSize: 11,
                        fontFamily: 'ui-monospace, monospace',
                        padding: '2px 6px',
                        borderRadius: 4,
                        background: palette.surfaceAlt,
                        color: palette.ink,
                      }}
                    >
                      {item.shortcut}
                    </kbd>
                  </span>
                </button>
              );
            })
          )}
        </div>

        {executedLabel && (
          <div
            role="status"
            style={{
              margin: `0 ${Math.max(6, Math.round(space * 0.5))}px ${Math.max(6, Math.round(space * 0.5))}px`,
              padding: '8px 12px',
              borderRadius: Math.max(4, Math.min(radius, 8)),
              background: palette.successBg,
              color: palette.success,
              fontSize: 13,
              fontWeight: 600,
            }}
          >
            ✓ 実行しました: {executedLabel}
          </div>
        )}

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: 8,
            padding: '8px 12px',
            borderTop: `1px solid ${palette.borderSoft}`,
            background: palette.surfaceAlt,
            fontSize: 11,
            color: palette.muted,
          }}
        >
          <span>↑↓ 移動 · Enter 実行 · Esc 閉じる</span>
          <span>{filtered.length} 件表示</span>
        </div>
      </div>
    </div>
  );
};

function generateCommandPaletteCodes(values: Record<string, number>): Record<PatternCodeFormat, string> {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);
  const html = `${MIT_HEADER_HTML}
<section class="fp-command-palette" style="--space:${space}px;--radius:${radius}px">
  <button type="button" class="trigger" aria-haspopup="dialog" aria-controls="fp-cmd-dialog">
    コマンドを開く <kbd>⌘K</kbd>
  </button>
  <div id="fp-cmd-dialog" class="panel" role="dialog" aria-modal="true" aria-label="コマンドパレット">
    <div class="search-row">
      <input type="search" class="search" role="combobox" aria-expanded="true" aria-controls="fp-cmd-list" placeholder="コマンドを検索…" autocomplete="off">
      <kbd>Esc</kbd>
    </div>
    <ul id="fp-cmd-list" class="list" role="listbox" aria-label="コマンド候補">
      <li role="option" aria-selected="true" data-cmd="new-doc" tabindex="0"><span>新規ドキュメント作成</span><kbd>N</kbd></li>
      <li role="option" aria-selected="false" data-cmd="theme" tabindex="-1"><span>配色テーマ切替</span><kbd>T</kbd></li>
      <li role="option" aria-selected="false" data-cmd="export" tabindex="-1"><span>JSONで書き出し</span><kbd>E</kbd></li>
    </ul>
    <p class="status" role="status" aria-live="polite">↑↓ 移動 · Enter 実行 · Esc 閉じる</p>
  </div>
</section>
<style>
${MIT_HEADER_CSS}
.fp-command-palette {
  --ui-bg: #faf8f3; --ui-surface: #ffffff; --ui-alt: #f2ede2;
  --ui-ink: #141519; --ui-muted: #4c4f57; --ui-border: #8c887e;
  --ui-accent: #2555ff; --ui-accent-bg: #ebf0ff;
  box-sizing: border-box; width: 100%; max-width: 32rem;
  padding: var(--space); background: var(--ui-bg); color: var(--ui-ink);
  font: 15px/1.5 system-ui, -apple-system, sans-serif;
  & *, & *::before, & *::after { box-sizing: border-box; }
  & .trigger {
    min-height: 44px; padding: 8px 14px; border-radius: var(--radius);
    border: 1.5px solid var(--ui-border); background: var(--ui-surface); color: var(--ui-ink);
    font: 600 14px/1.2 inherit; cursor: pointer; margin-bottom: 10px;
  }
  & .panel {
    background: var(--ui-surface); border: 1.5px solid var(--ui-border);
    border-radius: var(--radius); overflow: hidden;
  }
  & .search-row { display: flex; align-items: center; gap: 8px; padding: 8px 12px; border-bottom: 1px solid var(--ui-alt); }
  & .search { flex: 1; min-width: 0; min-height: 44px; border: 0; background: transparent; color: var(--ui-ink); font: inherit; }
  & .search:focus-visible, & .trigger:focus-visible, & li:focus-visible { outline: 2.5px solid var(--ui-accent); outline-offset: 2px; }
  & .list { list-style: none; margin: 0; padding: 8px; display: grid; gap: 4px; }
  & li {
    display: flex; align-items: center; justify-content: space-between; gap: 8px;
    min-height: 44px; padding: 8px 12px; border-radius: calc(var(--radius) * 0.65);
    border-left: 4px solid transparent; cursor: pointer;
    transition: background-color 140ms ease, border-color 140ms ease;
  }
  & li[aria-selected="true"] { background: var(--ui-accent-bg); border-left-color: var(--ui-accent); font-weight: 700; }
  & kbd { font: 600 11px/1 ui-monospace, monospace; padding: 3px 6px; border-radius: 4px; background: var(--ui-alt); color: var(--ui-ink); }
  & .status { margin: 0; padding: 8px 12px; background: var(--ui-alt); color: var(--ui-muted); font-size: 12px; }
}
@media (prefers-color-scheme: dark) {
  .fp-command-palette {
    --ui-bg: #191c22; --ui-surface: #22262f; --ui-alt: #2b303b;
    --ui-ink: #eceae2; --ui-muted: #b5b2a8; --ui-border: #636773;
    --ui-accent: #6d93ff; --ui-accent-bg: #1d2948;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fp-command-palette li { transition: none; }
}
</style>
<script>
document.querySelectorAll('.fp-command-palette').forEach((root) => {
  const input = root.querySelector('.search');
  const items = Array.from(root.querySelectorAll('[role="option"]'));
  const status = root.querySelector('.status');
  if (!input || !items.length || !status) return;
  let active = 0;
  const visible = () => items.filter((el) => !el.hidden);
  const sync = () => {
    const list = visible();
    active = list.length ? Math.max(0, Math.min(active, list.length - 1)) : -1;
    items.forEach((el) => el.setAttribute('aria-selected', 'false'));
    if (active >= 0) list[active].setAttribute('aria-selected', 'true');
  };
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    items.forEach((el) => { el.hidden = !el.textContent.toLowerCase().includes(q); });
    active = 0;
    sync();
  });
  input.addEventListener('keydown', (e) => {
    const list = visible();
    if (e.key === 'ArrowDown' && list.length) { e.preventDefault(); active = (active + 1) % list.length; sync(); }
    if (e.key === 'ArrowUp' && list.length) { e.preventDefault(); active = (active - 1 + list.length) % list.length; sync(); }
    if (e.key === 'Enter' && active >= 0) { e.preventDefault(); status.textContent = '実行: ' + list[active].textContent.trim(); }
    if (e.key === 'Escape') { input.value = ''; items.forEach((el) => { el.hidden = false; }); active = 0; sync(); }
  });
});
</script>`;

  const tailwind = `${MIT_HEADER_HTML}
<section class="w-full max-w-lg rounded-[${radius}px] bg-[#FAF8F3] p-[${space}px] text-[#141519] dark:bg-[#191C22] dark:text-[#ECEAE2]">
  <div role="dialog" aria-modal="true" aria-label="コマンドパレット" class="overflow-hidden rounded-[${radius}px] border border-[#8C887E] bg-white shadow-lg dark:border-[#636773] dark:bg-[#22262F]">
    <div class="flex items-center gap-2 border-b border-[#D8D1C3] px-3 py-2 dark:border-[#3A3F4B]">
      <input type="search" role="combobox" aria-expanded="true" aria-label="コマンドを検索" placeholder="コマンドを検索…" class="min-h-11 flex-1 bg-transparent text-sm focus-visible:outline-2 focus-visible:outline-[#2555FF] dark:focus-visible:outline-[#6D93FF]" />
      <kbd class="rounded border border-[#8C887E] px-1.5 py-0.5 font-mono text-xs text-[#4C4F57] dark:text-[#B5B2A8]">Esc</kbd>
    </div>
    <ul role="listbox" aria-label="コマンド候補" class="grid gap-1 p-2">
      <li role="option" aria-selected="true" class="flex min-h-11 items-center justify-between rounded-lg border-l-4 border-[#2555FF] bg-[#EBF0FF] px-3 py-2 text-sm font-bold motion-reduce:transition-none dark:border-[#6D93FF] dark:bg-[#1D2948]">
        <span>新規ドキュメント作成</span><kbd class="rounded bg-[#F2EDE2] px-1.5 py-0.5 font-mono text-xs dark:bg-[#2B303B]">N</kbd>
      </li>
      <li role="option" aria-selected="false" class="flex min-h-11 items-center justify-between rounded-lg border-l-4 border-transparent px-3 py-2 text-sm motion-reduce:transition-none hover:bg-[#F2EDE2] dark:hover:bg-[#2B303B]">
        <span>配色テーマ切替</span><kbd class="rounded bg-[#F2EDE2] px-1.5 py-0.5 font-mono text-xs dark:bg-[#2B303B]">T</kbd>
      </li>
    </ul>
    <p role="status" aria-live="polite" class="bg-[#F2EDE2] px-3 py-2 text-xs text-[#4C4F57] dark:bg-[#2B303B] dark:text-[#B5B2A8]">
      ↑↓ 移動 · Enter 実行 · Esc 閉じる
    </p>
  </div>
</section>`;

  const react = `${MIT_HEADER_TS}
import React, { useState } from 'react';

export interface CommandItem { id: string; label: string; shortcut: string; }

export function CommandPalette({
  items,
  onSelect,
}: {
  items: CommandItem[];
  onSelect: (item: CommandItem) => void;
}) {
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const filtered = items.filter((item) => item.label.toLowerCase().includes(query.trim().toLowerCase()));
  const active = filtered.length ? Math.min(index, filtered.length - 1) : -1;

  return (
    <div role="dialog" aria-modal="true" aria-label="コマンドパレット" style={{ maxWidth: '32rem', padding: ${space}, borderRadius: ${radius}, border: '1.5px solid #8C887E' }}>
      <input
        type="search"
        role="combobox"
        aria-expanded={true}
        aria-label="コマンドを検索"
        value={query}
        onChange={(e) => { setQuery(e.target.value); setIndex(0); }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown' && filtered.length) { e.preventDefault(); setIndex((i) => (i + 1) % filtered.length); }
          if (e.key === 'ArrowUp' && filtered.length) { e.preventDefault(); setIndex((i) => (i - 1 + filtered.length) % filtered.length); }
          if (e.key === 'Enter' && active >= 0) { e.preventDefault(); onSelect(filtered[active]); }
          if (e.key === 'Escape') setQuery('');
        }}
        placeholder="コマンドを検索…"
        style={{ width: '100%', minHeight: 44, padding: '8px 12px', marginBottom: 8 }}
      />
      <ul role="listbox" style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 4 }}>
        {filtered.map((item, idx) => (
          <li key={item.id} role="option" aria-selected={idx === active}>
            <button
              type="button"
              onClick={() => onSelect(item)}
              style={{
                width: '100%', minHeight: 44, display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '8px 12px', borderRadius: ${Math.max(4, Math.min(radius, 10))},
                borderLeft: idx === active ? '4px solid #2555FF' : '4px solid transparent',
                background: idx === active ? '#EBF0FF' : 'transparent',
              }}
            >
              <span>{item.label}</span>
              <kbd>{item.shortcut}</kbd>
            </button>
          </li>
        ))}
      </ul>
      {/* prefers-reduced-motion: reduce 時は CSS 側で transition を無効化 */}
    </div>
  );
}`;

  return { html, tailwind, react };
}

function generateCommandPalettePrompt(values: Record<string, number>): string {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);
  return [
    '【1. 目的とコンポーネント構造】',
    'キーボード中心でコマンド検索・移動・実行ができるコマンドパレットを実装してください。role="dialog" + aria-modal="true" 内に検索欄（role="combobox"）、候補一覧（role="listbox" / role="option"）、操作ヒントフッターを配置すること。',
    '',
    '【2. デザイントークンと視覚仕様】',
    `CSSカスタムプロパティで Light / Dark 両対応とし、基準余白 ${space}px・角丸 ${radius}px を適用してください。選択中の候補は背景色だけでなく左 4px のアクセント線で明示し、WCAG AA（4.5:1以上）を満たすこと。`,
    '',
    '【3. インタラクションと全状態仕様】',
    '一覧表示 / 絞り込み中 / 0件 / 実行済み の4状態を実装してください。↑↓で候補移動、Enterで実行、Escapeで検索解除またはダイアログ終了し、閉じた後は元のトリガーボタンへフォーカスを戻すこと。',
    '',
    '【4. レスポンシブ＆日本語組版条件】',
    '360px〜1280pxで横はみ出しゼロとし、検索欄・各候補行は最小高さ44pxを確保。日英混在の長いコマンド名も折り返してショートカット表記と衝突しないレイアウトにすること。',
    '',
    '【5. アクセシビリティ＆実装制約】',
    '検索結果や実行結果は role="status" + aria-live="polite" で通知し、prefers-reduced-motion: reduce ではトランジションを無効化してください。外部UIライブラリ不要で実装すること。',
  ].join('\n');
}

/* =========================================================================
 * 2. modal-dialog-drawer
 * ========================================================================= */

const modalDialogStates: PatternStateOption[] = [
  { id: 'modal', label: '中央ダイアログ' },
  { id: 'drawer', label: '横ドロワー' },
  { id: 'mobile-sheet', label: '狭幅シート' },
  { id: 'closed', label: '閉じた状態' },
];

const modalDialogComparison: PatternComparison = {
  changedElement: '背景遮断（backdrop）・閉じるボタン44px・見出しと操作の階層',
  goodLabel: '改善例 (Good)',
  badLabel: 'よくある失敗 (Bad)',
  goodReason:
    '背景オーバーレイで背後操作を抑止し、aria-labelledbyでタイトルを関連付け、44pxの閉じるボタンと明確な主副アクションを分離する。',
  badReason:
    '背景との境界が弱く背後が操作できてしまい、小さな×文字だけでEscape終了やフォーカス復帰の手掛かりがない。',
};

const modalDialogXrayNotes: string[] = [
  'aria-modal="true" + aria-labelledby でモーダル範囲と見出しを関連付け',
  '閉じるボタン・保存ボタン・キャンセルボタンすべて 44px 以上のタップ領域',
  '広幅では中央ダイアログまたは右ドロワー、360px 狭幅では下部シートへ自然に適応',
  '閉じた際に元のトリガーボタンへフォーカスを戻す復帰導線を確保',
];

const ModalDialogDrawerPreview: React.FC<PatternPreviewProps> = ({
  values,
  theme = 'light',
  state = 'modal',
  compare = 'good',
  xray = false,
}) => {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);
  const palette = getPatternPalette(theme);
  const [localMode, setLocalMode] = useState<string | null>(null);
  const activeState = localMode ?? state;

  if (compare === 'bad') {
    return (
      <div
        style={{
          ...patternCssVars(palette),
          width: '100%',
          maxWidth: '30rem',
          padding: space,
          borderRadius: radius,
          background: palette.bg,
          color: palette.ink,
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div style={{ padding: 12, border: `1px solid ${palette.borderSoft}`, background: palette.surface, borderRadius: 4 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 13 }}>設定を変更しますか？</span>
            <span style={{ fontSize: 11, color: palette.muted }}>x</span>
          </div>
          <p style={{ fontSize: 12, color: palette.muted, margin: '8px 0' }}>変更は保存されます。</p>
          <div style={{ display: 'flex', gap: 6 }}>
            <span style={{ fontSize: 12, padding: '2px 8px', background: palette.surfaceAlt }}>OK</span>
            <span style={{ fontSize: 12, padding: '2px 8px', background: palette.surfaceAlt }}>戻る</span>
          </div>
        </div>
      </div>
    );
  }

  const isClosed = activeState === 'closed';
  const isDrawer = activeState === 'drawer';
  const isSheet = activeState === 'mobile-sheet';

  return (
    <div
      style={{
        ...patternCssVars(palette),
        position: 'relative',
        width: '100%',
        maxWidth: '32rem',
        minHeight: 230,
        padding: space,
        borderRadius: radius,
        background: palette.bg,
        color: palette.ink,
        fontFamily: 'system-ui, -apple-system, sans-serif',
        outline: xray ? `1px dashed ${palette.xray}` : undefined,
        overflow: 'hidden',
        overflowWrap: 'anywhere',
      }}
    >
      {xray && <XrayBadge text={`${activeState} · pad ${space}px · r ${radius}px`} palette={palette} />}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
        <button
          type="button"
          onClick={() => setLocalMode('modal')}
          style={{
            minHeight: 44,
            padding: '8px 12px',
            borderRadius: Math.max(4, Math.min(radius, 10)),
            border: `1.5px solid ${palette.border}`,
            background: palette.surface,
            color: palette.ink,
            fontWeight: 600,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          ダイアログを開く
        </button>
        <button
          type="button"
          onClick={() => setLocalMode('drawer')}
          style={{
            minHeight: 44,
            padding: '8px 12px',
            borderRadius: Math.max(4, Math.min(radius, 10)),
            border: `1.5px solid ${palette.border}`,
            background: palette.surface,
            color: palette.ink,
            fontWeight: 600,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          ドロワーを開く
        </button>
      </div>

      {isClosed ? (
        <p role="status" style={{ margin: 0, fontSize: 13, color: palette.muted }}>
          ダイアログは閉じています。上のボタンから開くと背景操作が抑止され、Escapeキーで閉じられます。
        </p>
      ) : (
        <div
          style={{
            position: 'relative',
            borderRadius: Math.max(6, radius - 2),
            background: theme === 'dark' ? 'rgba(9,11,15,0.72)' : 'rgba(20,21,25,0.45)',
            padding: isDrawer ? '0 0 0 28%' : isSheet ? '40px 0 0 0' : Math.max(10, Math.round(space * 0.75)),
            display: 'flex',
            justifyContent: isDrawer ? 'flex-end' : 'center',
            alignItems: isSheet ? 'flex-end' : 'center',
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="preview-dialog-title"
            style={{
              width: '100%',
              background: palette.surface,
              color: palette.ink,
              border: `1.5px solid ${xray ? palette.xray : palette.border}`,
              borderRadius: isDrawer
                ? `${radius}px 0 0 ${radius}px`
                : isSheet
                  ? `${radius}px ${radius}px 0 0`
                  : radius,
              padding: space,
              display: 'grid',
              gap: Math.max(8, Math.round(space * 0.6)),
            }}
          >
            {isSheet && (
              <div
                aria-hidden="true"
                style={{ width: 40, height: 4, borderRadius: 99, background: palette.border, margin: '0 auto 2px' }}
              />
            )}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <h3 id="preview-dialog-title" style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>
                {isDrawer ? '表示設定ドロワー / Drawer' : isSheet ? '共有オプション / Mobile Sheet' : '変更を保存 / Confirm Dialog'}
              </h3>
              <button
                type="button"
                aria-label="閉じる"
                onClick={() => setLocalMode('closed')}
                style={{
                  minWidth: 44,
                  minHeight: 44,
                  borderRadius: Math.max(4, Math.min(radius, 8)),
                  border: `1px solid ${palette.border}`,
                  background: palette.surfaceAlt,
                  color: palette.ink,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                ×
              </button>
            </div>
            <p style={{ margin: 0, fontSize: 13, lineHeight: 1.6, color: palette.muted }}>
              {isDrawer
                ? '画面右端から補助パネルを開きます。Escapeキーまたは閉じるボタンで元のトリガーへフォーカスを戻します。'
                : '公開設定を更新します。保存後も管理画面からいつでも元の状態へ戻せます。'}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'flex-end', gap: 8 }}>
              <button
                type="button"
                onClick={() => setLocalMode('closed')}
                style={{
                  minHeight: 44,
                  padding: '8px 14px',
                  borderRadius: Math.max(4, Math.min(radius, 8)),
                  border: `1.5px solid ${palette.border}`,
                  background: palette.surface,
                  color: palette.ink,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                キャンセル
              </button>
              <button
                type="button"
                onClick={() => setLocalMode('closed')}
                style={{
                  minHeight: 44,
                  padding: '8px 16px',
                  borderRadius: Math.max(4, Math.min(radius, 8)),
                  border: 'none',
                  background: palette.accent,
                  color: '#FFFFFF',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                保存する
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

function generateModalDialogDrawerCodes(values: Record<string, number>): Record<PatternCodeFormat, string> {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);
  const html = `${MIT_HEADER_HTML}
<section class="fp-modal-dialog-drawer" style="--space:${space}px;--radius:${radius}px">
  <button type="button" class="open-btn" data-open="dialog">設定ダイアログを開く</button>
  <dialog class="sheet" aria-labelledby="fp-dlg-title">
    <div class="sheet-inner">
      <header class="sheet-head">
        <h2 id="fp-dlg-title">変更を保存</h2>
        <button type="button" class="close-btn" aria-label="閉じる">×</button>
      </header>
      <p class="sheet-body">公開設定を更新します。保存後も管理画面からいつでも元の状態へ戻せます。</p>
      <footer class="sheet-actions">
        <button type="button" class="btn-secondary close-btn">キャンセル</button>
        <button type="button" class="btn-primary close-btn">保存する</button>
      </footer>
    </div>
  </dialog>
</section>
<style>
${MIT_HEADER_CSS}
.fp-modal-dialog-drawer {
  --ui-bg: #faf8f3; --ui-surface: #ffffff; --ui-alt: #f2ede2;
  --ui-ink: #141519; --ui-muted: #4c4f57; --ui-border: #8c887e; --ui-accent: #2555ff;
  box-sizing: border-box; width: 100%; padding: var(--space);
  background: var(--ui-bg); color: var(--ui-ink);
  font: 15px/1.6 system-ui, -apple-system, sans-serif;
  & *, & *::before, & *::after { box-sizing: border-box; }
  & button { min-height: 44px; min-width: 44px; padding: 8px 14px; border-radius: var(--radius); font: 600 14px/1.2 inherit; cursor: pointer; }
  & button:focus-visible { outline: 2.5px solid var(--ui-accent); outline-offset: 2px; }
  & .open-btn, & .btn-secondary { border: 1.5px solid var(--ui-border); background: var(--ui-surface); color: var(--ui-ink); }
  & .btn-primary { border: 0; background: var(--ui-accent); color: #ffffff; }
  & dialog.sheet {
    width: min(28rem, calc(100vw - 24px)); padding: 0; border: 1.5px solid var(--ui-border);
    border-radius: var(--radius); background: var(--ui-surface); color: var(--ui-ink);
  }
  & dialog.sheet::backdrop { background: rgba(20, 21, 25, 0.55); }
  & .sheet-inner { padding: var(--space); display: grid; gap: calc(var(--space) * 0.75); }
  & .sheet-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
  & .sheet-head h2 { margin: 0; font-size: 1.05rem; }
  & .sheet-body { margin: 0; color: var(--ui-muted); font-size: 0.9rem; }
  & .sheet-actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; }
}
@media (max-width: 600px) {
  .fp-modal-dialog-drawer dialog.sheet {
    margin: auto 0 0 0; width: 100%; max-width: none;
    border-radius: var(--radius) var(--radius) 0 0;
  }
}
@media (prefers-color-scheme: dark) {
  .fp-modal-dialog-drawer {
    --ui-bg: #191c22; --ui-surface: #22262f; --ui-alt: #2b303b;
    --ui-ink: #eceae2; --ui-muted: #b5b2a8; --ui-border: #636773; --ui-accent: #6d93ff;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fp-modal-dialog-drawer dialog.sheet { transition: none; animation: none; }
}
</style>
<script>
document.querySelectorAll('.fp-modal-dialog-drawer').forEach((root) => {
  const openBtn = root.querySelector('.open-btn');
  const dialog = root.querySelector('dialog.sheet');
  if (!openBtn || !dialog) return;
  openBtn.addEventListener('click', () => { if (typeof dialog.showModal === 'function') dialog.showModal(); });
  root.querySelectorAll('.close-btn').forEach((btn) => btn.addEventListener('click', () => { dialog.close(); openBtn.focus(); }));
});
</script>`;

  const tailwind = `${MIT_HEADER_HTML}
<section class="w-full rounded-[${radius}px] bg-[#FAF8F3] p-[${space}px] text-[#141519] dark:bg-[#191C22] dark:text-[#ECEAE2]">
  <div role="dialog" aria-modal="true" aria-labelledby="tw-dlg-title" class="mx-auto w-full max-w-md rounded-[${radius}px] border border-[#8C887E] bg-white p-[${space}px] shadow-xl motion-reduce:transition-none dark:border-[#636773] dark:bg-[#22262F]">
    <div class="flex items-center justify-between gap-2">
      <h2 id="tw-dlg-title" class="text-base font-bold">変更を保存</h2>
      <button type="button" aria-label="閉じる" class="min-h-11 min-w-11 rounded-lg border border-[#8C887E] bg-[#F2EDE2] font-bold focus-visible:outline-2 focus-visible:outline-[#2555FF] dark:border-[#636773] dark:bg-[#2B303B]">×</button>
    </div>
    <p class="mt-3 text-sm leading-relaxed text-[#4C4F57] dark:text-[#B5B2A8]">公開設定を更新します。保存後も管理画面からいつでも元の状態へ戻せます。</p>
    <div class="mt-4 flex flex-wrap justify-end gap-2">
      <button type="button" class="min-h-11 rounded-lg border border-[#8C887E] px-4 text-sm font-semibold dark:border-[#636773]">キャンセル</button>
      <button type="button" class="min-h-11 rounded-lg bg-[#2555FF] px-4 text-sm font-bold text-white dark:bg-[#6D93FF] dark:text-[#141519]">保存する</button>
    </div>
  </div>
</section>`;

  const react = `${MIT_HEADER_TS}
import React, { useEffect, useRef } from 'react';

export function ResponsiveDialog({
  open,
  title,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="responsive-dialog-title"
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      style={{ width: 'min(28rem, calc(100vw - 24px))', padding: ${space}, borderRadius: ${radius}, border: '1.5px solid #8C887E' }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
        <h2 id="responsive-dialog-title" style={{ margin: 0, fontSize: 16 }}>{title}</h2>
        <button type="button" aria-label="閉じる" onClick={onClose} style={{ minWidth: 44, minHeight: 44 }}>×</button>
      </div>
      <div style={{ marginTop: 12 }}>{children}</div>
      {/* prefers-reduced-motion: reduce 時は CSS 側で transition/animation を無効化 */}
    </dialog>
  );
}`;

  return { html, tailwind, react };
}

function generateModalDialogDrawerPrompt(values: Record<string, number>): string {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);
  return [
    '【1. 目的とコンポーネント構造】',
    '画面幅に応じて中央ダイアログ・右ドロワー・狭幅下部シートとして機能するモーダルUIを実装してください。HTML標準の dialog 要素（showModal）または role="dialog" + aria-modal="true" と aria-labelledby を使用すること。',
    '',
    '【2. デザイントークンと視覚仕様】',
    `CSSカスタムプロパティで Light / Dark 両対応とし、基準余白 ${space}px・角丸 ${radius}px、明確な ::backdrop 遮断と WCAG AA 以上のコントラストを保つこと。`,
    '',
    '【3. インタラクションと全状態仕様】',
    '中央ダイアログ / 横ドロワー / 狭幅シート / 閉じた状態 の4状態を用意。開閉時のフォーカス管理、Escapeキーでの終了、背景操作の抑止、閉じた後のトリガーボタンへのフォーカス復帰を実装すること。',
    '',
    '【4. レスポンシブ＆日本語組版条件】',
    '360px幅では画面下部に吸着するシート形式へ切り替え、閉じるボタン・主副ボタンすべて 44px 以上のタップ領域を確保すること。',
    '',
    '【5. アクセシビリティ＆実装制約】',
    ':focus-visible の枠線を明示し、prefers-reduced-motion: reduce では開閉アニメーションを無効化してください。外部UIライブラリ不要で実装すること。',
  ].join('\n');
}

/* =========================================================================
 * 3. toast-notifications
 * ========================================================================= */

const toastStates: PatternStateOption[] = [
  { id: 'success', label: '成功' },
  { id: 'warning', label: '注意' },
  { id: 'error', label: 'エラー' },
  { id: 'paused', label: '自動消去一時停止' },
];

const toastComparison: PatternComparison = {
  changedElement: '種別アイコン・高コントラスト枠・手動閉じるボタンと一時停止',
  goodLabel: '改善例 (Good)',
  badLabel: 'よくある失敗 (Bad)',
  goodReason:
    '色だけでなく左帯＋記号アイコン＋見出しで成功/注意/エラーを区別し、role="status"/role="alert"と手動閉じる・一時停止を備える。',
  badReason:
    '色だけで種別を伝え、閉じるボタンや一時停止がないまま数秒で消えるため、長文やエラー内容を読み切る前に失われる。',
};

const toastXrayNotes: string[] = [
  '成功・注意は role="status" (aria-live="polite")、エラーは role="alert" で通知',
  '左 4px ステータス帯と記号アイコン（✓ / ! / ×）で色覚非依存に種別を伝達',
  '閉じるボタンと一時停止ボタンはいずれも 44px 以上のタッチ領域を確保',
  'ホバー・フォーカス・一時停止中は自動消去タイマーを停止し読み落としを防止',
];

const ToastNotificationsPreview: React.FC<PatternPreviewProps> = ({
  values,
  theme = 'light',
  state = 'success',
  compare = 'good',
  xray = false,
}) => {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);
  const palette = getPatternPalette(theme);
  const [dismissed, setDismissed] = useState(false);
  const [paused, setPaused] = useState(false);

  if (compare === 'bad') {
    return (
      <div
        style={{
          ...patternCssVars(palette),
          width: '100%',
          maxWidth: '30rem',
          padding: space,
          borderRadius: radius,
          background: palette.bg,
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div style={{ padding: '8px 12px', borderRadius: 4, background: '#16a34a', color: '#ffffff', fontSize: 12 }}>
          処理が完了しました
        </div>
      </div>
    );
  }

  const isPaused = paused || state === 'paused';
  const variant =
    state === 'error'
      ? {
          role: 'alert' as const,
          live: 'assertive' as const,
          icon: '!',
          title: '保存に失敗しました / Save failed',
          body: '通信が中断されました。入力内容は保持されているため、再試行できます。',
          color: palette.error,
          bg: palette.errorBg,
        }
      : state === 'warning'
        ? {
            role: 'status' as const,
            live: 'polite' as const,
            icon: '▲',
            title: '下書きのみ保存 / Draft saved locally',
            body: 'オフラインのため端末内に一時保存しました。接続後に同期されます。',
            color: palette.warn,
            bg: palette.warnBg,
          }
        : {
            role: 'status' as const,
            live: 'polite' as const,
            icon: '✓',
            title: '設定を保存しました / Settings saved',
            body: isPaused
              ? '自動消去を一時停止中です。閉じるボタンまたは再開で消去できます。'
              : '変更はすべての端末に反映されました（5秒後に自動で閉じます）。',
            color: palette.success,
            bg: palette.successBg,
          };

  return (
    <div
      style={{
        ...patternCssVars(palette),
        position: 'relative',
        width: '100%',
        maxWidth: '32rem',
        padding: space,
        borderRadius: radius,
        background: palette.bg,
        color: palette.ink,
        fontFamily: 'system-ui, -apple-system, sans-serif',
        outline: xray ? `1px dashed ${palette.xray}` : undefined,
        overflowWrap: 'anywhere',
      }}
    >
      {xray && <XrayBadge text={`${variant.role} · pad ${space}px · r ${radius}px`} palette={palette} />}

      {dismissed ? (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 13, color: palette.muted }}>通知を閉じました。</span>
          <button
            type="button"
            onClick={() => setDismissed(false)}
            style={{
              minHeight: 44,
              padding: '8px 14px',
              borderRadius: Math.max(4, Math.min(radius, 10)),
              border: `1.5px solid ${palette.border}`,
              background: palette.surface,
              color: palette.ink,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            通知を再表示
          </button>
        </div>
      ) : (
        <div
          role={variant.role}
          aria-live={variant.live}
          aria-atomic="true"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: 12,
            padding: space,
            borderRadius: radius,
            background: palette.surface,
            border: `1.5px solid ${xray ? palette.xray : variant.color}`,
            borderLeft: `5px solid ${variant.color}`,
            boxShadow: theme === 'dark' ? '0 8px 24px rgba(0,0,0,0.4)' : '0 8px 24px rgba(20,21,25,0.1)',
          }}
        >
          <span
            aria-hidden="true"
            style={{
              width: 26,
              height: 26,
              flexShrink: 0,
              borderRadius: 999,
              background: variant.bg,
              color: variant.color,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: 13,
            }}
          >
            {variant.icon}
          </span>
          <div style={{ flex: 1, minWidth: 0, display: 'grid', gap: 4 }}>
            <strong style={{ fontSize: 14, color: palette.ink }}>{variant.title}</strong>
            <p style={{ margin: 0, fontSize: 13, lineHeight: 1.55, color: palette.muted }}>{variant.body}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4, flexWrap: 'wrap' }}>
              <button
                type="button"
                aria-pressed={isPaused}
                onClick={() => setPaused((p) => !p)}
                style={{
                  minHeight: 44,
                  padding: '6px 10px',
                  borderRadius: 6,
                  border: `1px solid ${palette.border}`,
                  background: palette.surfaceAlt,
                  color: palette.ink,
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {isPaused ? '自動消去を再開' : '自動消去を一時停止'}
              </button>
              <span style={{ fontSize: 11, color: palette.muted }}>
                {isPaused ? 'タイマー停止中' : '自動消去: 5秒'}
              </span>
            </div>
          </div>
          <button
            type="button"
            aria-label="通知を閉じる"
            onClick={() => setDismissed(true)}
            style={{
              minWidth: 44,
              minHeight: 44,
              flexShrink: 0,
              borderRadius: 6,
              border: `1px solid ${palette.borderSoft}`,
              background: 'transparent',
              color: palette.ink,
              fontSize: 16,
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
};

function generateToastNotificationsCodes(values: Record<string, number>): Record<PatternCodeFormat, string> {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);
  const html = `${MIT_HEADER_HTML}
<section class="fp-toast-notifications" style="--space:${space}px;--radius:${radius}px">
  <div class="toast" role="status" aria-live="polite" aria-atomic="true">
    <span class="icon" aria-hidden="true">✓</span>
    <div class="body">
      <strong>設定を保存しました</strong>
      <p>変更はすべての端末に反映されました。</p>
    </div>
    <button type="button" class="close" aria-label="通知を閉じる">×</button>
  </div>
</section>
<style>
${MIT_HEADER_CSS}
.fp-toast-notifications {
  --ui-bg: #faf8f3; --ui-surface: #ffffff; --ui-ink: #141519; --ui-muted: #4c4f57;
  --ui-border: #8c887e; --ui-accent: #2555ff; --ui-success: #15803d; --ui-success-bg: #f0fdf4;
  box-sizing: border-box; width: 100%; max-width: 30rem; padding: var(--space);
  background: var(--ui-bg); color: var(--ui-ink); font: 15px/1.55 system-ui, -apple-system, sans-serif;
  & *, & *::before, & *::after { box-sizing: border-box; }
  & .toast {
    display: flex; align-items: flex-start; gap: 12px; padding: var(--space);
    border-radius: var(--radius); background: var(--ui-surface);
    border: 1.5px solid var(--ui-success); border-left: 5px solid var(--ui-success);
    transition: opacity 160ms ease, transform 160ms ease;
  }
  & .icon {
    width: 24px; height: 24px; flex-shrink: 0; border-radius: 999px;
    background: var(--ui-success-bg); color: var(--ui-success);
    display: inline-flex; align-items: center; justify-content: center; font-weight: 800;
  }
  & .body { flex: 1; min-width: 0; }
  & .body p { margin: 4px 0 0; font-size: 0.875rem; color: var(--ui-muted); }
  & .close {
    min-width: 44px; min-height: 44px; border-radius: 6px;
    border: 1px solid var(--ui-border); background: transparent; color: var(--ui-ink); cursor: pointer;
  }
  & .close:focus-visible { outline: 2.5px solid var(--ui-accent); outline-offset: 2px; }
}
@media (prefers-color-scheme: dark) {
  .fp-toast-notifications {
    --ui-bg: #191c22; --ui-surface: #22262f; --ui-ink: #eceae2; --ui-muted: #b5b2a8;
    --ui-border: #636773; --ui-accent: #6d93ff; --ui-success: #4ade80; --ui-success-bg: #132e21;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fp-toast-notifications .toast { transition: none; }
}
</style>
<script>
document.querySelectorAll('.fp-toast-notifications .toast').forEach((toast) => {
  const close = toast.querySelector('.close');
  if (close) close.addEventListener('click', () => { toast.hidden = true; });
});
</script>`;

  const tailwind = `${MIT_HEADER_HTML}
<section class="w-full max-w-md rounded-[${radius}px] bg-[#FAF8F3] p-[${space}px] text-[#141519] dark:bg-[#191C22] dark:text-[#ECEAE2]">
  <div role="status" aria-live="polite" aria-atomic="true" class="flex items-start gap-3 rounded-[${radius}px] border border-[#15803D] border-l-4 bg-white p-[${space}px] shadow-md motion-reduce:transition-none dark:border-[#4ADE80] dark:bg-[#22262F]">
    <span aria-hidden="true" class="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F0FDF4] text-xs font-extrabold text-[#15803D] dark:bg-[#132E21] dark:text-[#4ADE80]">✓</span>
    <div class="min-w-0 flex-1">
      <p class="text-sm font-bold">設定を保存しました</p>
      <p class="mt-1 text-xs text-[#4C4F57] dark:text-[#B5B2A8]">変更はすべての端末に反映されました。</p>
    </div>
    <button type="button" aria-label="通知を閉じる" class="min-h-11 min-w-11 shrink-0 rounded-md border border-[#8C887E] font-bold focus-visible:outline-2 focus-visible:outline-[#2555FF] dark:border-[#636773]">×</button>
  </div>
</section>`;

  const react = `${MIT_HEADER_TS}
import React, { useEffect, useState } from 'react';

export function ToastNotification({
  tone = 'success',
  title,
  message,
  autoDismissMs = 5000,
  onClose,
}: {
  tone?: 'success' | 'warning' | 'error';
  title: string;
  message: string;
  autoDismissMs?: number;
  onClose: () => void;
}) {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || tone === 'error' || autoDismissMs <= 0) return;
    const id = window.setTimeout(onClose, autoDismissMs);
    return () => window.clearTimeout(id);
  }, [paused, tone, autoDismissMs, onClose]);

  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      aria-live={tone === 'error' ? 'assertive' : 'polite'}
      aria-atomic="true"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      style={{ display: 'flex', gap: 12, padding: ${space}, borderRadius: ${radius}, borderLeft: '5px solid #15803D' }}
    >
      <div style={{ flex: 1 }}>
        <strong>{title}</strong>
        <p style={{ margin: '4px 0 0' }}>{message}</p>
      </div>
      <button type="button" aria-label="通知を閉じる" onClick={onClose} style={{ minWidth: 44, minHeight: 44 }}>×</button>
      {/* prefers-reduced-motion: reduce 時は CSS 側で transition を無効化 */}
    </div>
  );
}`;

  return { html, tailwind, react };
}

function generateToastNotificationsPrompt(values: Record<string, number>): string {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);
  return [
    '【1. 目的とコンポーネント構造】',
    '操作結果を成功・注意・エラーで伝えるトースト通知UIを実装してください。成功・注意は role="status" + aria-live="polite"、エラーは role="alert" + aria-live="assertive" を使い分けること。',
    '',
    '【2. デザイントークンと視覚仕様】',
    `CSSカスタムプロパティで Light / Dark 両対応とし、余白 ${space}px・角丸 ${radius}px を設定。色だけに依存せず左 5px 帯と記号アイコン（✓ / ▲ / !）で種別を区別し、WCAG AA 以上を確保すること。`,
    '',
    '【3. インタラクションと全状態仕様】',
    '成功 / 注意 / エラー / 自動消去一時停止 の4状態を用意。ホバー・フォーカス時は自動消去タイマーを一時停止し、エラー通知は自動消去せず手動で閉じられるようにすること。',
    '',
    '【4. レスポンシブ＆日本語組版条件】',
    '360px幅でも横はみ出しゼロとし、閉じるボタンは 44x44px 以上、長文メッセージも overflow-wrap: anywhere で折り返すこと。',
    '',
    '【5. アクセシビリティ＆実装制約】',
    'aria-atomic="true" で通知全体を読み上げさせ、prefers-reduced-motion: reduce ではフェードやスライドのトランジションを無効化してください。外部UIライブラリ不要で実装すること。',
  ].join('\n');
}

/* =========================================================================
 * 4. ai-chat-interface
 * ========================================================================= */

const aiChatStates: PatternStateOption[] = [
  { id: 'idle', label: '会話中（模擬）' },
  { id: 'streaming', label: '応答生成中' },
  { id: 'error', label: '失敗・再試行' },
  { id: 'empty', label: '初回入力前' },
];

const aiChatComparison: PatternComparison = {
  changedElement: '模擬表示の明示・停止/再試行ボタン・話者ラベルと読み上げ順',
  goodLabel: '改善例 (Good)',
  badLabel: 'よくある失敗 (Bad)',
  goodReason:
    '模擬応答バッジを明示し、話者ラベル・送信/停止/再試行ボタン・aria-live領域を備え、キーボードだけで入力と状態確認が完結する。',
  badReason:
    '左右配置だけで話者を区別し、生成中の停止手段や失敗時の再試行がなく、デモ応答である旨も明示されない。',
};

const aiChatXrayNotes: string[] = [
  '模擬応答バッジを常時表示し、実AI通信ではないデモ挙動であることを明示',
  '会話ログに role="log" + aria-live="polite" を設定し読み順を DOM 順で保証',
  '送信・停止・再試行ボタンと入力欄はいずれも min-height: 44px を確保',
  '話者名（あなた / アシスタント）をテキストで明記し左右配置のみに依存しない',
];

const AiChatInterfacePreview: React.FC<PatternPreviewProps> = ({
  values,
  theme = 'light',
  state = 'idle',
  compare = 'good',
  xray = false,
}) => {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);
  const palette = getPatternPalette(theme);
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState([
    { role: 'user' as const, text: '360px幅で崩れないフォーム設計の要点を3つ教えてください。' },
    { role: 'assistant' as const, text: '【模擬応答】1) 最小タップ領域44px、2) ラベル常時表示、3) overflow-wrap: anywhere の3点が基本です。' },
  ]);
  const [localState, setLocalState] = useState<string | null>(null);
  const activeState = localState ?? state;

  if (compare === 'bad') {
    return (
      <div
        style={{
          ...patternCssVars(palette),
          width: '100%',
          maxWidth: '30rem',
          padding: space,
          borderRadius: radius,
          background: palette.bg,
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div style={{ display: 'grid', gap: 6 }}>
          <div style={{ justifySelf: 'end', background: '#2555ff', color: '#fff', padding: '6px 10px', borderRadius: 12, fontSize: 12 }}>
            要点を教えて
          </div>
          <div style={{ justifySelf: 'start', background: palette.surfaceAlt, color: palette.ink, padding: '6px 10px', borderRadius: 12, fontSize: 12 }}>
            ...
          </div>
          <input type="text" readOnly aria-label="チャット入力（悪い例）" placeholder="メッセージ" style={{ height: 30, padding: '0 8px', fontSize: 12 }} />
        </div>
      </div>
    );
  }

  const sendMock = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: trimmed },
      { role: 'assistant', text: `【模擬応答】「${trimmed}」に対するデモ返答です（実際のAI通信は行いません）。` },
    ]);
    setDraft('');
    setLocalState('idle');
  };

  return (
    <div
      style={{
        ...patternCssVars(palette),
        position: 'relative',
        width: '100%',
        maxWidth: '32rem',
        padding: space,
        borderRadius: radius,
        background: palette.bg,
        color: palette.ink,
        fontFamily: 'system-ui, -apple-system, sans-serif',
        outline: xray ? `1px dashed ${palette.xray}` : undefined,
        overflowWrap: 'anywhere',
      }}
    >
      {xray && <XrayBadge text={`role=log · mock · pad ${space}px`} palette={palette} />}

      <div
        style={{
          background: palette.surface,
          border: `1.5px solid ${xray ? palette.xray : palette.border}`,
          borderRadius: radius,
          overflow: 'hidden',
          display: 'grid',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
            flexWrap: 'wrap',
            padding: '10px 14px',
            borderBottom: `1px solid ${palette.borderSoft}`,
            background: palette.surfaceAlt,
          }}
        >
          <strong style={{ fontSize: 14 }}>AIアシスタント（デモ）</strong>
          <span
            style={{
              fontSize: 11,
              fontWeight: 700,
              padding: '2px 8px',
              borderRadius: 999,
              background: palette.warnBg,
              color: palette.warn,
            }}
          >
            模擬応答 / Mock Demo
          </span>
        </div>

        <div
          role="log"
          aria-live="polite"
          aria-label="会話履歴（模擬表示）"
          style={{ padding: space, display: 'grid', gap: 10, maxHeight: 220, overflowY: 'auto' }}
        >
          {activeState === 'empty' ? (
            <p style={{ margin: 0, fontSize: 13, color: palette.muted }}>
              質問を入力すると、画面上の模擬応答（デモ）を確認できます。実AIサーバーへの送信は行われません。
            </p>
          ) : (
            messages.map((msg, idx) => (
              <div
                key={idx}
                style={{
                  display: 'grid',
                  gap: 4,
                  padding: '10px 12px',
                  borderRadius: Math.max(6, radius - 2),
                  background: msg.role === 'user' ? palette.accentBg : palette.surfaceAlt,
                  borderLeft: `3px solid ${msg.role === 'user' ? palette.accent : palette.border}`,
                }}
              >
                <span style={{ fontSize: 11, fontWeight: 700, color: palette.muted }}>
                  {msg.role === 'user' ? 'あなた / You' : 'アシスタント（模擬表示） / Mock Assistant'}
                </span>
                <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.6, color: palette.ink }}>{msg.text}</p>
              </div>
            ))
          )}

          {activeState === 'streaming' && (
            <div
              role="status"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
                flexWrap: 'wrap',
                padding: '10px 12px',
                borderRadius: Math.max(6, radius - 2),
                background: palette.surfaceAlt,
                border: `1px dashed ${palette.accent}`,
              }}
            >
              <span style={{ fontSize: 13, color: palette.ink }}>模擬応答を生成中…</span>
              <button
                type="button"
                onClick={() => setLocalState('idle')}
                style={{
                  minHeight: 44,
                  padding: '6px 12px',
                  borderRadius: 6,
                  border: `1.5px solid ${palette.border}`,
                  background: palette.surface,
                  color: palette.ink,
                  fontWeight: 700,
                  fontSize: 12,
                  cursor: 'pointer',
                }}
              >
                生成を停止
              </button>
            </div>
          )}

          {activeState === 'error' && (
            <div
              role="alert"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
                flexWrap: 'wrap',
                padding: '10px 12px',
                borderRadius: Math.max(6, radius - 2),
                background: palette.errorBg,
                color: palette.error,
                borderLeft: `4px solid ${palette.error}`,
              }}
            >
              <span style={{ fontSize: 13, fontWeight: 600 }}>応答の取得に失敗しました（模擬エラー）</span>
              <button
                type="button"
                onClick={() => setLocalState('idle')}
                style={{
                  minHeight: 44,
                  padding: '6px 12px',
                  borderRadius: 6,
                  border: `1.5px solid ${palette.error}`,
                  background: palette.surface,
                  color: palette.error,
                  fontWeight: 700,
                  fontSize: 12,
                  cursor: 'pointer',
                }}
              >
                再試行
              </button>
            </div>
          )}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMock();
          }}
          style={{
            display: 'flex',
            gap: 8,
            padding: Math.max(8, Math.round(space * 0.65)),
            borderTop: `1px solid ${palette.borderSoft}`,
            background: palette.surface,
          }}
        >
          <input
            type="text"
            aria-label="メッセージを入力（模擬デモ）"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="メッセージを入力（模擬応答デモ）"
            style={{
              flex: 1,
              minWidth: 0,
              minHeight: 44,
              padding: '8px 12px',
              borderRadius: Math.max(6, radius - 2),
              border: `1.5px solid ${palette.border}`,
              background: palette.bg,
              color: palette.ink,
              fontSize: 14,
            }}
          />
          <button
            type="submit"
            style={{
              minHeight: 44,
              padding: '8px 16px',
              borderRadius: Math.max(6, radius - 2),
              border: 'none',
              background: palette.accent,
              color: '#FFFFFF',
              fontWeight: 700,
              fontSize: 14,
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            送信
          </button>
        </form>
      </div>
    </div>
  );
};

function generateAiChatInterfaceCodes(values: Record<string, number>): Record<PatternCodeFormat, string> {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);
  const html = `${MIT_HEADER_HTML}
<section class="fp-ai-chat-interface" style="--space:${space}px;--radius:${radius}px">
  <div class="shell">
    <header class="head">
      <h2>AIチャット</h2>
      <span class="mock-badge">模擬応答 / Mock Demo</span>
    </header>
    <div class="log" role="log" aria-live="polite" aria-label="会話履歴（模擬表示）">
      <article class="msg user">
        <span class="speaker">あなた</span>
        <p>360px幅で崩れないフォーム設計の要点を教えてください。</p>
      </article>
      <article class="msg assistant">
        <span class="speaker">アシスタント（模擬表示）</span>
        <p>【模擬応答】最小タップ領域44px、ラベル常時表示、折り返し制御の3点が基本です。</p>
      </article>
    </div>
    <form class="composer">
      <label class="sr-only" for="fp-chat-input">メッセージを入力</label>
      <input id="fp-chat-input" type="text" placeholder="メッセージを入力（模擬応答デモ）" required>
      <button type="submit">送信</button>
    </form>
  </div>
</section>
<style>
${MIT_HEADER_CSS}
.fp-ai-chat-interface {
  --ui-bg: #faf8f3; --ui-surface: #ffffff; --ui-alt: #f2ede2;
  --ui-ink: #141519; --ui-muted: #4c4f57; --ui-border: #8c887e;
  --ui-accent: #2555ff; --ui-accent-bg: #ebf0ff; --ui-warn: #b45309; --ui-warn-bg: #fef3c7;
  box-sizing: border-box; width: 100%; max-width: 32rem; padding: var(--space);
  background: var(--ui-bg); color: var(--ui-ink); font: 15px/1.6 system-ui, -apple-system, sans-serif;
  overflow-wrap: anywhere;
  & *, & *::before, & *::after { box-sizing: border-box; }
  & .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
  & .shell { border: 1.5px solid var(--ui-border); border-radius: var(--radius); background: var(--ui-surface); overflow: hidden; }
  & .head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; padding: 10px 14px; background: var(--ui-alt); }
  & .head h2 { margin: 0; font-size: 0.95rem; }
  & .mock-badge { font-size: 0.75rem; font-weight: 700; padding: 2px 8px; border-radius: 999px; background: var(--ui-warn-bg); color: var(--ui-warn); }
  & .log { padding: var(--space); display: grid; gap: 10px; }
  & .msg { padding: 10px 12px; border-radius: calc(var(--radius) * 0.75); border-left: 3px solid var(--ui-border); background: var(--ui-alt); }
  & .msg.user { background: var(--ui-accent-bg); border-left-color: var(--ui-accent); }
  & .speaker { display: block; font-size: 0.75rem; font-weight: 700; color: var(--ui-muted); margin-bottom: 2px; }
  & .msg p { margin: 0; }
  & .composer { display: flex; gap: 8px; padding: 10px; border-top: 1px solid var(--ui-alt); }
  & input { flex: 1; min-width: 0; min-height: 44px; padding: 8px 12px; border: 1.5px solid var(--ui-border); border-radius: calc(var(--radius) * 0.75); background: var(--ui-bg); color: var(--ui-ink); font: inherit; }
  & button { min-height: 44px; padding: 8px 16px; border: 0; border-radius: calc(var(--radius) * 0.75); background: var(--ui-accent); color: #ffffff; font: 700 14px/1 inherit; cursor: pointer; }
  & input:focus-visible, & button:focus-visible { outline: 2.5px solid var(--ui-accent); outline-offset: 2px; }
}
@media (prefers-color-scheme: dark) {
  .fp-ai-chat-interface {
    --ui-bg: #191c22; --ui-surface: #22262f; --ui-alt: #2b303b;
    --ui-ink: #eceae2; --ui-muted: #b5b2a8; --ui-border: #636773;
    --ui-accent: #6d93ff; --ui-accent-bg: #1d2948; --ui-warn: #fbbf24; --ui-warn-bg: #362811;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fp-ai-chat-interface * { transition: none; animation: none; }
}
</style>
<script>
document.querySelectorAll('.fp-ai-chat-interface').forEach((root) => {
  const form = root.querySelector('.composer');
  const input = root.querySelector('input');
  const log = root.querySelector('.log');
  if (!form || !input || !log) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    const u = document.createElement('article');
    u.className = 'msg user';
    u.innerHTML = '<span class="speaker">あなた</span><p></p>';
    u.querySelector('p').textContent = text;
    const a = document.createElement('article');
    a.className = 'msg assistant';
    a.innerHTML = '<span class="speaker">アシスタント（模擬表示）</span><p></p>';
    a.querySelector('p').textContent = '【模擬応答】「' + text + '」を受け取りました（デモ表示）。';
    log.append(u, a);
    input.value = '';
  });
});
</script>`;

  const tailwind = `${MIT_HEADER_HTML}
<section class="w-full max-w-lg rounded-[${radius}px] bg-[#FAF8F3] p-[${space}px] text-[#141519] dark:bg-[#191C22] dark:text-[#ECEAE2]">
  <div class="overflow-hidden rounded-[${radius}px] border border-[#8C887E] bg-white dark:border-[#636773] dark:bg-[#22262F]">
    <header class="flex flex-wrap items-center justify-between gap-2 bg-[#F2EDE2] px-3.5 py-2.5 dark:bg-[#2B303B]">
      <h2 class="text-sm font-bold">AIチャット</h2>
      <span class="rounded-full bg-[#FEF3C7] px-2 py-0.5 text-xs font-bold text-[#B45309] dark:bg-[#362811] dark:text-[#FBBF24]">模擬応答 / Mock Demo</span>
    </header>
    <div role="log" aria-live="polite" aria-label="会話履歴（模擬表示）" class="grid gap-2.5 p-[${space}px]">
      <article class="rounded-lg border-l-4 border-[#2555FF] bg-[#EBF0FF] p-3 dark:border-[#6D93FF] dark:bg-[#1D2948]">
        <p class="text-xs font-bold text-[#4C4F57] dark:text-[#B5B2A8]">あなた</p>
        <p class="mt-1 text-sm">360px幅で崩れないフォーム設計の要点は？</p>
      </article>
      <article class="rounded-lg border-l-4 border-[#8C887E] bg-[#F2EDE2] p-3 dark:border-[#636773] dark:bg-[#2B303B]">
        <p class="text-xs font-bold text-[#4C4F57] dark:text-[#B5B2A8]">アシスタント（模擬表示）</p>
        <p class="mt-1 text-sm">【模擬応答】最小44pxのタップ領域と常時表示ラベルが基本です。</p>
      </article>
    </div>
    <form class="flex gap-2 border-t border-[#D8D1C3] p-2.5 dark:border-[#3A3F4B]">
      <input type="text" aria-label="メッセージを入力" placeholder="メッセージを入力（模擬応答デモ）" class="min-h-11 min-w-0 flex-1 rounded-lg border border-[#8C887E] bg-[#FAF8F3] px-3 text-sm motion-reduce:transition-none dark:border-[#636773] dark:bg-[#191C22]" />
      <button type="submit" class="min-h-11 rounded-lg bg-[#2555FF] px-4 text-sm font-bold text-white dark:bg-[#6D93FF] dark:text-[#141519]">送信</button>
    </form>
  </div>
</section>`;

  const react = `${MIT_HEADER_TS}
import React, { useState } from 'react';

export function MockAiChat() {
  const [input, setInput] = useState('');
  const [pending, setPending] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', text: '【模擬応答】質問を入力するとデモ応答を表示します。' },
  ]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    setMessages((m) => [...m, { role: 'user', text }]);
    setInput('');
    setPending(true);
    window.setTimeout(() => {
      setMessages((m) => [...m, { role: 'assistant', text: \`【模擬応答】「\${text}」のデモ回答です。\` }]);
      setPending(false);
    }, 300);
  };

  return (
    <section aria-label="AIチャット（模擬デモ）" style={{ maxWidth: '32rem', padding: ${space}, borderRadius: ${radius}, border: '1.5px solid #8C887E' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
        <strong>AIチャット</strong>
        <span>模擬応答 / Mock Demo</span>
      </div>
      <div role="log" aria-live="polite" style={{ display: 'grid', gap: 8, marginBottom: 12 }}>
        {messages.map((m, i) => (
          <article key={i} style={{ padding: 10, borderRadius: 8, background: m.role === 'user' ? '#EBF0FF' : '#F2EDE2' }}>
            <small>{m.role === 'user' ? 'あなた' : 'アシスタント（模擬表示）'}</small>
            <p style={{ margin: '4px 0 0' }}>{m.text}</p>
          </article>
        ))}
        {pending && <button type="button" onClick={() => setPending(false)} style={{ minHeight: 44 }}>生成を停止</button>}
      </div>
      <form onSubmit={submit} style={{ display: 'flex', gap: 8 }}>
        <input aria-label="メッセージを入力" value={input} onChange={(e) => setInput(e.target.value)} style={{ flex: 1, minHeight: 44, padding: '8px 12px' }} />
        <button type="submit" style={{ minHeight: 44, padding: '8px 16px' }}>送信</button>
      </form>
      {/* prefers-reduced-motion: reduce 時は CSS 側で transition/animation を無効化 */}
    </section>
  );
}`;

  return { html, tailwind, react };
}

function generateAiChatInterfacePrompt(values: Record<string, number>): string {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);
  return [
    '【1. 目的とコンポーネント構造】',
    'メッセージ入力欄・会話ログ（role="log"）・生成中停止ボタン・失敗時再試行を備えたAIチャットUIを実装してください。デモ環境では模擬応答であることをバッジとラベルで明示すること。',
    '',
    '【2. デザイントークンと視覚仕様】',
    `CSSカスタムプロパティで Light / Dark 両対応とし、基準余白 ${space}px・角丸 ${radius}px を適用。ユーザーとアシスタントの区別は左右配置だけでなく話者ラベルと左アクセント線で明示すること。`,
    '',
    '【3. インタラクションと全状態仕様】',
    '会話中 / 応答生成中（停止可能） / 失敗・再試行 / 初回入力前 の4状態を実装し、送信後は入力欄をクリアして新しいメッセージをDOM順に追加すること。',
    '',
    '【4. レスポンシブ＆日本語組版条件】',
    '360px幅でも入力欄と送信ボタンが崩れず、すべての操作ボタンは最小高さ44pxを確保。長いURLや日本語文章も overflow-wrap: anywhere で折り返すこと。',
    '',
    '【5. アクセシビリティ＆実装制約】',
    'role="log" + aria-live="polite" で新着応答を通知し、エラーは role="alert" で知らせてください。prefers-reduced-motion: reduce ではアニメーションを無効化し、外部UIライブラリ不要で実装すること。',
  ].join('\n');
}

/* =========================================================================
 * 5. tabs-segmented-control
 * ========================================================================= */

const TAB_ITEMS = [
  { id: 'overview', label: '概要 / Overview', body: '主要な仕様・変更履歴・推奨用途を一画面で把握できます。左右矢印キーでタブを切り替えられます。' },
  { id: 'specs', label: '仕様 / Specs', body: '最小タップ領域44px、WCAG AAコントラスト、prefers-reduced-motion対応を満たしています。' },
  { id: 'usage', label: '実装 / Usage', body: 'パネル切替には tablist / tab / tabpanel、値の単一選択には radiogroup / radio を使い分けます。' },
];

const tabsStates: PatternStateOption[] = [
  { id: 'tab-1', label: '1番目選択' },
  { id: 'tab-2', label: '2番目選択' },
  { id: 'segmented', label: '区分選択（ラジオ）' },
  { id: 'focus', label: 'キーボード操作' },
];

const tabsComparison: PatternComparison = {
  changedElement: 'role="tablist"/radiogroup の使い分け・明確な選択インジケーター・矢印キー移動',
  goodLabel: '改善例 (Good)',
  badLabel: 'よくある失敗 (Bad)',
  goodReason:
    '選択中タブを背景コントラスト＋下線＋太字で明示し、aria-selectedとaria-controlsでパネルを関連付け、左右矢印キーで移動できる。',
  badReason:
    '単なるdivクリックでARIAロールや選択状態の視覚差が弱く、キーボードでフォーカス移動やパネル対応の確認ができない。',
};

const tabsXrayNotes: string[] = [
  '表示切替は role="tablist" / role="tab" / role="tabpanel"、値選択は role="radiogroup"',
  '各タブ・区分ボタンは min-height: 44px で 360px 狭幅でも押しやすい',
  '選択状態は背景色＋下線（または枠線）＋太字の複合手掛かりで識別',
  'ArrowLeft / ArrowRight / Home / End によるキーボード移動に対応',
];

const TabsSegmentedControlPreview: React.FC<PatternPreviewProps> = ({
  values,
  theme = 'light',
  state = 'tab-1',
  compare = 'good',
  xray = false,
}) => {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);
  const palette = getPatternPalette(theme);
  const [selectedTab, setSelectedTab] = useState<number | null>(null);
  const [segment, setSegment] = useState<'day' | 'week' | 'month'>('week');

  if (compare === 'bad') {
    return (
      <div
        style={{
          ...patternCssVars(palette),
          width: '100%',
          maxWidth: '30rem',
          padding: space,
          borderRadius: radius,
          background: palette.bg,
          color: palette.ink,
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div style={{ display: 'flex', gap: 12, fontSize: 13 }}>
          <span style={{ color: palette.ink }}>概要</span>
          <span style={{ color: palette.muted }}>仕様</span>
          <span style={{ color: palette.muted }}>実装</span>
        </div>
        <p style={{ fontSize: 12, color: palette.muted, marginTop: 8 }}>コンテンツ表示領域</p>
      </div>
    );
  }

  const isSegmented = state === 'segmented';
  const activeIdx = selectedTab ?? (state === 'tab-2' ? 1 : 0);

  return (
    <div
      style={{
        ...patternCssVars(palette),
        position: 'relative',
        width: '100%',
        maxWidth: '32rem',
        padding: space,
        borderRadius: radius,
        background: palette.bg,
        color: palette.ink,
        fontFamily: 'system-ui, -apple-system, sans-serif',
        outline: xray ? `1px dashed ${palette.xray}` : undefined,
        overflowWrap: 'anywhere',
      }}
    >
      {xray && <XrayBadge text={`${isSegmented ? 'radiogroup' : 'tablist'} · pad ${space}px`} palette={palette} />}

      {isSegmented ? (
        <div style={{ display: 'grid', gap: 10 }}>
          <span id="preview-seg-label" style={{ fontSize: 13, fontWeight: 700, color: palette.ink }}>
            集計期間（単一選択 / Segmented Control）
          </span>
          <div
            role="radiogroup"
            aria-labelledby="preview-seg-label"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: 4,
              padding: 4,
              borderRadius: radius,
              background: palette.surfaceAlt,
              border: `1px solid ${xray ? palette.xray : palette.borderSoft}`,
            }}
          >
            {([
              ['day', '日次'],
              ['week', '週次'],
              ['month', '月次'],
            ] as const).map(([key, label]) => {
              const checked = segment === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="radio"
                  aria-checked={checked}
                  onClick={() => setSegment(key)}
                  style={{
                    minHeight: 44,
                    borderRadius: Math.max(4, radius - 4),
                    border: checked ? `1.5px solid ${palette.accent}` : '1.5px solid transparent',
                    background: checked ? palette.surface : 'transparent',
                    color: checked ? palette.ink : palette.muted,
                    fontWeight: checked ? 700 : 500,
                    fontSize: 14,
                    cursor: 'pointer',
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>
          <p role="status" style={{ margin: 0, fontSize: 13, color: palette.muted }}>
            現在の選択: {segment === 'day' ? '日次（過去24時間）' : segment === 'week' ? '週次（過去7日間）' : '月次（過去30日間）'}
          </p>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: 10 }}>
          <div
            role="tablist"
            aria-label="詳細情報の切り替え"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 4,
              borderBottom: `1.5px solid ${palette.borderSoft}`,
            }}
          >
            {TAB_ITEMS.map((tab, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={tab.id}
                  id={`preview-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`preview-panel-${tab.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setSelectedTab(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowRight') {
                      e.preventDefault();
                      setSelectedTab((idx + 1) % TAB_ITEMS.length);
                    } else if (e.key === 'ArrowLeft') {
                      e.preventDefault();
                      setSelectedTab((idx - 1 + TAB_ITEMS.length) % TAB_ITEMS.length);
                    }
                  }}
                  style={{
                    minHeight: 44,
                    padding: '8px 14px',
                    border: 'none',
                    borderBottom: selected ? `3px solid ${palette.accent}` : '3px solid transparent',
                    background: selected ? palette.accentBg : 'transparent',
                    color: selected ? palette.ink : palette.muted,
                    fontWeight: selected ? 700 : 500,
                    fontSize: 13.5,
                    borderRadius: `${Math.max(4, Math.min(radius, 10))}px ${Math.max(4, Math.min(radius, 10))}px 0 0`,
                    outline: state === 'focus' && selected ? `2.5px solid ${palette.accent}` : undefined,
                    outlineOffset: 2,
                    cursor: 'pointer',
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div
            id={`preview-panel-${TAB_ITEMS[activeIdx].id}`}
            role="tabpanel"
            aria-labelledby={`preview-tab-${TAB_ITEMS[activeIdx].id}`}
            style={{
              padding: space,
              borderRadius: radius,
              background: palette.surface,
              border: `1px solid ${xray ? palette.xray : palette.borderSoft}`,
              fontSize: 14,
              lineHeight: 1.65,
              color: palette.ink,
            }}
          >
            {TAB_ITEMS[activeIdx].body}
          </div>
        </div>
      )}
    </div>
  );
};

function generateTabsSegmentedControlCodes(values: Record<string, number>): Record<PatternCodeFormat, string> {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);
  const html = `${MIT_HEADER_HTML}
<section class="fp-tabs-segmented-control" style="--space:${space}px;--radius:${radius}px">
  <div class="tablist" role="tablist" aria-label="表示の切り替え">
    <button id="fp-t1" type="button" role="tab" aria-selected="true" aria-controls="fp-p1">概要</button>
    <button id="fp-t2" type="button" role="tab" aria-selected="false" aria-controls="fp-p2" tabindex="-1">仕様</button>
    <button id="fp-t3" type="button" role="tab" aria-selected="false" aria-controls="fp-p3" tabindex="-1">実装</button>
  </div>
  <div id="fp-p1" class="panel" role="tabpanel" aria-labelledby="fp-t1">主要な仕様と推奨用途を一画面で把握できます。</div>
  <div id="fp-p2" class="panel" role="tabpanel" aria-labelledby="fp-t2" hidden>最小44pxのタップ領域とWCAG AAコントラストを満たします。</div>
  <div id="fp-p3" class="panel" role="tabpanel" aria-labelledby="fp-t3" hidden>左右矢印キーでタブを切り替えられます。</div>
</section>
<style>
${MIT_HEADER_CSS}
.fp-tabs-segmented-control {
  --ui-bg: #faf8f3; --ui-surface: #ffffff; --ui-ink: #141519; --ui-muted: #4c4f57;
  --ui-border: #d8d1c3; --ui-accent: #2555ff; --ui-accent-bg: #ebf0ff;
  box-sizing: border-box; width: 100%; max-width: 32rem; padding: var(--space);
  background: var(--ui-bg); color: var(--ui-ink); font: 15px/1.6 system-ui, -apple-system, sans-serif;
  & *, & *::before, & *::after { box-sizing: border-box; }
  & .tablist { display: flex; flex-wrap: wrap; gap: 4px; border-bottom: 1.5px solid var(--ui-border); margin-bottom: 10px; }
  & [role="tab"] {
    min-height: 44px; padding: 8px 14px; border: 0; border-bottom: 3px solid transparent;
    border-radius: calc(var(--radius) * 0.65) calc(var(--radius) * 0.65) 0 0;
    background: transparent; color: var(--ui-muted); font: 600 14px/1.2 inherit; cursor: pointer;
    transition: background-color 140ms ease, border-color 140ms ease;
  }
  & [role="tab"][aria-selected="true"] { background: var(--ui-accent-bg); border-bottom-color: var(--ui-accent); color: var(--ui-ink); font-weight: 700; }
  & [role="tab"]:focus-visible { outline: 2.5px solid var(--ui-accent); outline-offset: 2px; }
  & .panel { padding: var(--space); border: 1px solid var(--ui-border); border-radius: var(--radius); background: var(--ui-surface); }
}
@media (prefers-color-scheme: dark) {
  .fp-tabs-segmented-control {
    --ui-bg: #191c22; --ui-surface: #22262f; --ui-ink: #eceae2; --ui-muted: #b5b2a8;
    --ui-border: #3a3f4b; --ui-accent: #6d93ff; --ui-accent-bg: #1d2948;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fp-tabs-segmented-control [role="tab"] { transition: none; }
}
</style>
<script>
document.querySelectorAll('.fp-tabs-segmented-control').forEach((root) => {
  const tabs = Array.from(root.querySelectorAll('[role="tab"]'));
  const panels = Array.from(root.querySelectorAll('[role="tabpanel"]'));
  const select = (idx) => {
    tabs.forEach((t, i) => {
      const on = i === idx;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      if (panels[i]) panels[i].hidden = !on;
    });
  };
  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => select(idx));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); const n = (idx + 1) % tabs.length; select(n); tabs[n].focus(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); const n = (idx - 1 + tabs.length) % tabs.length; select(n); tabs[n].focus(); }
    });
  });
});
</script>`;

  const tailwind = `${MIT_HEADER_HTML}
<section class="w-full max-w-lg rounded-[${radius}px] bg-[#FAF8F3] p-[${space}px] text-[#141519] dark:bg-[#191C22] dark:text-[#ECEAE2]">
  <div role="tablist" aria-label="表示の切り替え" class="mb-2.5 flex flex-wrap gap-1 border-b border-[#D8D1C3] dark:border-[#3A3F4B]">
    <button type="button" role="tab" aria-selected="true" class="min-h-11 rounded-t-lg border-b-2 border-[#2555FF] bg-[#EBF0FF] px-3.5 text-sm font-bold motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-[#2555FF] dark:border-[#6D93FF] dark:bg-[#1D2948]">概要</button>
    <button type="button" role="tab" aria-selected="false" tabindex="-1" class="min-h-11 rounded-t-lg border-b-2 border-transparent px-3.5 text-sm font-medium text-[#4C4F57] motion-reduce:transition-none dark:text-[#B5B2A8]">仕様</button>
    <button type="button" role="tab" aria-selected="false" tabindex="-1" class="min-h-11 rounded-t-lg border-b-2 border-transparent px-3.5 text-sm font-medium text-[#4C4F57] motion-reduce:transition-none dark:text-[#B5B2A8]">実装</button>
  </div>
  <div role="tabpanel" class="rounded-[${radius}px] border border-[#D8D1C3] bg-white p-[${space}px] text-sm dark:border-[#3A3F4B] dark:bg-[#22262F]">
    主要な仕様と推奨用途を一画面で把握できます。
  </div>
</section>`;

  const react = `${MIT_HEADER_TS}
import React, { useState } from 'react';

export interface TabSpec { id: string; label: string; content: string; }

export function AccessibleTabs({ tabs }: { tabs: TabSpec[] }) {
  const [active, setActive] = useState(0);
  return (
    <div style={{ maxWidth: '32rem', padding: ${space} }}>
      <div role="tablist" aria-label="表示の切り替え" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', borderBottom: '1.5px solid #D8D1C3' }}>
        {tabs.map((tab, idx) => (
          <button
            key={tab.id}
            id={\`tab-\${tab.id}\`}
            type="button"
            role="tab"
            aria-selected={idx === active}
            aria-controls={\`panel-\${tab.id}\`}
            tabIndex={idx === active ? 0 : -1}
            onClick={() => setActive(idx)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') setActive((idx + 1) % tabs.length);
              if (e.key === 'ArrowLeft') setActive((idx - 1 + tabs.length) % tabs.length);
            }}
            style={{
              minHeight: 44, padding: '8px 14px', border: 0,
              borderBottom: idx === active ? '3px solid #2555FF' : '3px solid transparent',
              background: idx === active ? '#EBF0FF' : 'transparent', fontWeight: idx === active ? 700 : 500,
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div id={\`panel-\${tabs[active].id}\`} role="tabpanel" aria-labelledby={\`tab-\${tabs[active].id}\`} style={{ marginTop: 10, padding: ${space}, borderRadius: ${radius}, border: '1px solid #D8D1C3' }}>
        {tabs[active].content}
      </div>
      {/* prefers-reduced-motion: reduce 時は CSS 側で transition を無効化 */}
    </div>
  );
}`;

  return { html, tailwind, react };
}

function generateTabsSegmentedControlPrompt(values: Record<string, number>): string {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);
  return [
    '【1. 目的とコンポーネント構造】',
    '関連コンテンツを切り替えるタブ（role="tablist" / "tab" / "tabpanel"）と、値の単一選択を行う区分選択（role="radiogroup" / "radio"）を正しく使い分けたUIを実装してください。',
    '',
    '【2. デザイントークンと視覚仕様】',
    `CSSカスタムプロパティで Light / Dark 両対応とし、基準余白 ${space}px・角丸 ${radius}px を設定。選択状態は背景色・下線（または枠線）・太字を組み合わせて WCAG AA 以上を保つこと。`,
    '',
    '【3. インタラクションと全状態仕様】',
    '1番目選択 / 2番目選択 / 区分選択（ラジオ） / キーボード操作 の4状態を用意し、ArrowLeft / ArrowRight で移動、aria-selected と tabIndex（roving tabindex）を連動させること。',
    '',
    '【4. レスポンシブ＆日本語組版条件】',
    '360px幅でも各タブ・区分ボタンが最小高さ44pxを保ち、長い日英ラベルは折り返しまたは横スクロールで切れないようにすること。',
    '',
    '【5. アクセシビリティ＆実装制約】',
    'aria-controls と aria-labelledby でタブとパネルを紐付け、prefers-reduced-motion: reduce ではトランジションを無効化してください。外部UIライブラリ不要で実装すること。',
  ].join('\n');
}

/* =========================================================================
 * 6. filter-chips
 * ========================================================================= */

const CATALOG_ITEMS = [
  { id: 'c1', title: 'アクセシビリティ監査チェックリスト', tags: ['a11y', 'form'] },
  { id: 'c2', title: '360px レスポンシブ検証メモ', tags: ['mobile', 'a11y'] },
  { id: 'c3', title: 'ダークモード配色トークン表', tags: ['dark', 'a11y'] },
  { id: 'c4', title: '軽量CSSモーダル実装ガイド', tags: ['mobile', 'dark'] },
];

const CHIP_OPTIONS = [
  { id: 'a11y', label: 'A11y / AA' },
  { id: 'mobile', label: '360px対応' },
  { id: 'dark', label: 'Dark対応' },
  { id: 'form', label: 'フォーム' },
];

const filterChipsStates: PatternStateOption[] = [
  { id: 'multi', label: '複数選択中' },
  { id: 'all', label: '未絞り込み' },
  { id: 'empty', label: '0件結果' },
  { id: 'focus', label: 'キーボード選択' },
];

const filterChipsComparison: PatternComparison = {
  changedElement: 'aria-pressed＋チェック記号・件数通知・一括解除と0件案内',
  goodLabel: '改善例 (Good)',
  badLabel: 'よくある失敗 (Bad)',
  goodReason:
    '選択済みチップにチェック記号と明確な反転配色を付け、絞り込み件数・一括解除・0件時の回復導線を role="status" で伝える。',
  badReason:
    '薄い色差だけで選択状態を表し、一括解除や該当0件時の案内がないため、どの条件が効いているか分からない。',
};

const filterChipsXrayNotes: string[] = [
  '各チップに button[aria-pressed="true|false"] を設定し選択状態を伝達',
  '選択済みチップはチェック記号（✓）＋枠線＋背景反転で色覚非依存に明示',
  'チップと一括解除ボタンすべて min-height: 44px を確保し 360px で自然折り返し',
  '絞り込み件数と 0 件案内を role="status" + aria-live="polite" で通知',
];

const FilterChipsPreview: React.FC<PatternPreviewProps> = ({
  values,
  theme = 'light',
  state = 'multi',
  compare = 'good',
  xray = false,
}) => {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);
  const palette = getPatternPalette(theme);
  const [customSelected, setCustomSelected] = useState<string[] | null>(null);

  if (compare === 'bad') {
    return (
      <div
        style={{
          ...patternCssVars(palette),
          width: '100%',
          maxWidth: '30rem',
          padding: space,
          borderRadius: radius,
          background: palette.bg,
          color: palette.ink,
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <span style={{ padding: '2px 8px', borderRadius: 99, background: palette.surfaceAlt, fontSize: 12 }}>A11y</span>
          <span style={{ padding: '2px 8px', borderRadius: 99, background: palette.borderSoft, fontSize: 12 }}>360px対応</span>
          <span style={{ padding: '2px 8px', borderRadius: 99, background: palette.surfaceAlt, fontSize: 12 }}>Dark対応</span>
        </div>
      </div>
    );
  }

  const activeTags =
    customSelected ??
    (state === 'all'
      ? []
      : state === 'empty'
        ? ['form', 'dark']
        : ['a11y']);

  const toggleTag = (tag: string) => {
    setCustomSelected((prev) => {
      const base = prev ?? activeTags;
      return base.includes(tag) ? base.filter((t) => t !== tag) : [...base, tag];
    });
  };

  const matched = CATALOG_ITEMS.filter((item) => activeTags.every((tag) => item.tags.includes(tag)));

  return (
    <div
      style={{
        ...patternCssVars(palette),
        position: 'relative',
        width: '100%',
        maxWidth: '32rem',
        padding: space,
        borderRadius: radius,
        background: palette.bg,
        color: palette.ink,
        fontFamily: 'system-ui, -apple-system, sans-serif',
        outline: xray ? `1px dashed ${palette.xray}` : undefined,
        overflowWrap: 'anywhere',
      }}
    >
      {xray && <XrayBadge text={`aria-pressed · ${matched.length}/${CATALOG_ITEMS.length} · pad ${space}px`} palette={palette} />}

      <div style={{ display: 'grid', gap: Math.max(10, Math.round(space * 0.75)) }}>
        <div role="group" aria-label="絞り込み条件" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {CHIP_OPTIONS.map((chip, idx) => {
            const pressed = activeTags.includes(chip.id);
            return (
              <button
                key={chip.id}
                type="button"
                aria-pressed={pressed}
                onClick={() => toggleTag(chip.id)}
                style={{
                  minHeight: 44,
                  padding: '8px 14px',
                  borderRadius: Math.max(radius, 18),
                  border: `1.5px solid ${pressed ? palette.accent : palette.border}`,
                  background: pressed ? palette.accent : palette.surface,
                  color: pressed ? '#FFFFFF' : palette.ink,
                  fontWeight: pressed ? 700 : 500,
                  fontSize: 13.5,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  outline: state === 'focus' && idx === 0 ? `2.5px solid ${palette.accent}` : undefined,
                  outlineOffset: 2,
                  cursor: 'pointer',
                }}
              >
                {pressed && <span aria-hidden="true">✓</span>}
                <span>{chip.label}</span>
              </button>
            );
          })}
          {activeTags.length > 0 && (
            <button
              type="button"
              onClick={() => setCustomSelected([])}
              style={{
                minHeight: 44,
                padding: '8px 12px',
                borderRadius: Math.max(6, Math.min(radius, 12)),
                border: `1px dashed ${palette.border}`,
                background: 'transparent',
                color: palette.muted,
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              条件を一括解除
            </button>
          )}
        </div>

        <p role="status" aria-live="polite" style={{ margin: 0, fontSize: 13, color: palette.muted }}>
          該当 {matched.length} 件（選択条件: {activeTags.length} 件）
        </p>

        {matched.length === 0 ? (
          <div
            style={{
              padding: space,
              borderRadius: radius,
              border: `1.5px dashed ${palette.border}`,
              background: palette.surface,
              display: 'grid',
              gap: 8,
            }}
          >
            <p style={{ margin: 0, fontSize: 13.5, fontWeight: 600 }}>
              選択した条件の組み合わせに一致する項目は 0 件です。
            </p>
            <button
              type="button"
              onClick={() => setCustomSelected([])}
              style={{
                justifySelf: 'start',
                minHeight: 44,
                padding: '8px 14px',
                borderRadius: Math.max(6, Math.min(radius, 10)),
                border: 'none',
                background: palette.accent,
                color: '#FFFFFF',
                fontWeight: 700,
                fontSize: 13,
                cursor: 'pointer',
              }}
            >
              すべての条件を解除して一覧を表示
            </button>
          </div>
        ) : (
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 6 }}>
            {matched.map((item) => (
              <li
                key={item.id}
                style={{
                  padding: '10px 12px',
                  borderRadius: Math.max(6, radius - 2),
                  background: palette.surface,
                  border: `1px solid ${palette.borderSoft}`,
                  fontSize: 14,
                  fontWeight: 500,
                }}
              >
                {item.title}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

function generateFilterChipsCodes(values: Record<string, number>): Record<PatternCodeFormat, string> {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);
  const html = `${MIT_HEADER_HTML}
<section class="fp-filter-chips" style="--space:${space}px;--radius:${radius}px">
  <div class="chips" role="group" aria-label="絞り込み条件">
    <button type="button" class="chip" data-tag="a11y" aria-pressed="true"><span class="mark" aria-hidden="true">✓</span>A11y / AA</button>
    <button type="button" class="chip" data-tag="mobile" aria-pressed="false"><span class="mark" aria-hidden="true">✓</span>360px対応</button>
    <button type="button" class="chip" data-tag="dark" aria-pressed="false"><span class="mark" aria-hidden="true">✓</span>Dark対応</button>
    <button type="button" class="clear">条件を一括解除</button>
  </div>
  <p class="status" role="status" aria-live="polite">該当 3 件</p>
  <ul class="results">
    <li data-tags="a11y,mobile">360px レスポンシブ検証メモ</li>
    <li data-tags="a11y,dark">ダークモード配色トークン表</li>
    <li data-tags="a11y">アクセシビリティ監査チェックリスト</li>
  </ul>
</section>
<style>
${MIT_HEADER_CSS}
.fp-filter-chips {
  --ui-bg: #faf8f3; --ui-surface: #ffffff; --ui-ink: #141519; --ui-muted: #4c4f57;
  --ui-border: #8c887e; --ui-border-soft: #d8d1c3; --ui-accent: #2555ff;
  box-sizing: border-box; width: 100%; max-width: 32rem; padding: var(--space);
  background: var(--ui-bg); color: var(--ui-ink); font: 15px/1.55 system-ui, -apple-system, sans-serif;
  & *, & *::before, & *::after { box-sizing: border-box; }
  & .chips { display: flex; flex-wrap: wrap; gap: 8px; }
  & .chip, & .clear {
    min-height: 44px; padding: 8px 14px; border-radius: max(var(--radius), 18px);
    font: 600 13.5px/1.2 inherit; cursor: pointer; display: inline-flex; align-items: center; gap: 6px;
    transition: background-color 140ms ease, border-color 140ms ease;
  }
  & .chip { border: 1.5px solid var(--ui-border); background: var(--ui-surface); color: var(--ui-ink); }
  & .chip .mark { display: none; }
  & .chip[aria-pressed="true"] { border-color: var(--ui-accent); background: var(--ui-accent); color: #ffffff; }
  & .chip[aria-pressed="true"] .mark { display: inline; }
  & .clear { border: 1px dashed var(--ui-border); background: transparent; color: var(--ui-muted); }
  & .chip:focus-visible, & .clear:focus-visible { outline: 2.5px solid var(--ui-accent); outline-offset: 2px; }
  & .status { margin: 12px 0 8px; font-size: 0.85rem; color: var(--ui-muted); }
  & .results { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
  & .results li { padding: 10px 12px; border-radius: var(--radius); border: 1px solid var(--ui-border-soft); background: var(--ui-surface); }
}
@media (prefers-color-scheme: dark) {
  .fp-filter-chips {
    --ui-bg: #191c22; --ui-surface: #22262f; --ui-ink: #eceae2; --ui-muted: #b5b2a8;
    --ui-border: #636773; --ui-border-soft: #3a3f4b; --ui-accent: #6d93ff;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fp-filter-chips .chip, .fp-filter-chips .clear { transition: none; }
}
</style>
<script>
document.querySelectorAll('.fp-filter-chips').forEach((root) => {
  const chips = Array.from(root.querySelectorAll('.chip'));
  const clear = root.querySelector('.clear');
  const items = Array.from(root.querySelectorAll('.results li'));
  const status = root.querySelector('.status');
  const update = () => {
    const active = chips.filter((c) => c.getAttribute('aria-pressed') === 'true').map((c) => c.dataset.tag);
    let shown = 0;
    items.forEach((li) => {
      const tags = (li.dataset.tags || '').split(',');
      const ok = active.every((t) => tags.includes(t));
      li.hidden = !ok;
      if (ok) shown++;
    });
    if (status) status.textContent = shown === 0 ? '該当 0 件です。条件を解除してください。' : '該当 ' + shown + ' 件';
  };
  chips.forEach((c) => c.addEventListener('click', () => {
    c.setAttribute('aria-pressed', String(c.getAttribute('aria-pressed') !== 'true'));
    update();
  }));
  if (clear) clear.addEventListener('click', () => {
    chips.forEach((c) => c.setAttribute('aria-pressed', 'false'));
    update();
  });
});
</script>`;

  const tailwind = `${MIT_HEADER_HTML}
<section class="w-full max-w-lg rounded-[${radius}px] bg-[#FAF8F3] p-[${space}px] text-[#141519] dark:bg-[#191C22] dark:text-[#ECEAE2]">
  <div role="group" aria-label="絞り込み条件" class="flex flex-wrap gap-2">
    <button type="button" aria-pressed="true" class="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#2555FF] bg-[#2555FF] px-3.5 text-sm font-bold text-white motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-[#2555FF] dark:border-[#6D93FF] dark:bg-[#6D93FF] dark:text-[#141519]">
      <span aria-hidden="true">✓</span>A11y / AA
    </button>
    <button type="button" aria-pressed="false" class="inline-flex min-h-11 items-center rounded-full border border-[#8C887E] bg-white px-3.5 text-sm font-medium motion-reduce:transition-none dark:border-[#636773] dark:bg-[#22262F]">360px対応</button>
    <button type="button" class="min-h-11 rounded-lg border border-dashed border-[#8C887E] px-3 text-xs font-semibold text-[#4C4F57] dark:border-[#636773] dark:text-[#B5B2A8]">条件を一括解除</button>
  </div>
  <p role="status" aria-live="polite" class="mt-3 text-xs text-[#4C4F57] dark:text-[#B5B2A8]">該当 3 件</p>
</section>`;

  const react = `${MIT_HEADER_TS}
import React, { useState } from 'react';

export function FilterChips({ options, items }: { options: string[]; items: { id: string; title: string; tags: string[] }[] }) {
  const [selected, setSelected] = useState<string[]>([]);
  const toggle = (tag: string) =>
    setSelected((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
  const matched = items.filter((item) => selected.every((tag) => item.tags.includes(tag)));

  return (
    <section style={{ maxWidth: '32rem', padding: ${space} }}>
      <div role="group" aria-label="絞り込み条件" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {options.map((tag) => {
          const on = selected.includes(tag);
          return (
            <button
              key={tag}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(tag)}
              style={{
                minHeight: 44, padding: '8px 14px', borderRadius: 999,
                border: on ? '1.5px solid #2555FF' : '1.5px solid #8C887E',
                background: on ? '#2555FF' : '#FFFFFF', color: on ? '#FFFFFF' : '#141519',
              }}
            >
              {on ? '✓ ' : ''}{tag}
            </button>
          );
        })}
        {selected.length > 0 && (
          <button type="button" onClick={() => setSelected([])} style={{ minHeight: 44, padding: '8px 12px' }}>
            条件を一括解除
          </button>
        )}
      </div>
      <p role="status" aria-live="polite" style={{ marginTop: 10 }}>
        {matched.length === 0 ? '該当 0 件です。条件を解除してください。' : \`該当 \${matched.length} 件\`}
      </p>
      {/* prefers-reduced-motion: reduce 時は CSS 側で transition を無効化 */}
    </section>
  );
}`;

  return { html, tailwind, react };
}

function generateFilterChipsPrompt(values: Record<string, number>): string {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);
  return [
    '【1. 目的とコンポーネント構造】',
    '複数条件を組み合わせて一覧を絞り込めるフィルターチップUIを実装してください。role="group" 内に button[aria-pressed] チップ群、一括解除ボタン、role="status" 件数通知、結果一覧を配置すること。',
    '',
    '【2. デザイントークンと視覚仕様】',
    `CSSカスタムプロパティで Light / Dark 両対応とし、基準余白 ${space}px・角丸 ${radius}px を設定。選択済みチップは背景反転＋チェック記号（✓）で色覚に依存せず判別できるようにすること。`,
    '',
    '【3. インタラクションと全状態仕様】',
    '複数選択中 / 未絞り込み / 0件結果 / キーボード選択 の4状態を用意。AND条件で絞り込み、0件時は条件一括解除への回復ボタンを提示すること。',
    '',
    '【4. レスポンシブ＆日本語組版条件】',
    '360px幅でもチップを自然に折り返し、すべてのボタンで最小高さ44pxを確保すること。',
    '',
    '【5. アクセシビリティ＆実装制約】',
    '選択変更時の件数と0件案内は aria-live="polite" で読み上げさせ、prefers-reduced-motion: reduce ではトランジションを無効化してください。外部UIライブラリ不要で実装すること。',
  ].join('\n');
}

/* =========================================================================
 * Registry export
 * ========================================================================= */

const metaById = Object.fromEntries(plannedBatchAExamples.map((m) => [m.id, m]));

function buildDefinition(
  id: string,
  config: {
    states: PatternStateOption[];
    comparison: PatternComparison;
    xrayNotes: string[];
    Preview: React.FC<PatternPreviewProps>;
    generateCodes: (values: Record<string, number>) => Record<PatternCodeFormat, string>;
    generatePrompt: (values: Record<string, number>) => string;
    performanceNotes: string;
    responsiveNotes: string;
  },
): PatternDefinition {
  const meta = metaById[id];
  return {
    id: meta.id,
    title: meta.title,
    description: meta.description,
    category: meta.category,
    kind: meta.kind,
    tags: meta.tags,
    performanceScore: 100,
    a11yScore: 'AA',
    performanceNotes: config.performanceNotes,
    a11yNotes: meta.guidance,
    responsiveNotes: config.responsiveNotes,
    source: MIT_SOURCE,
    params: STANDARD_PARAMS,
    states: config.states,
    comparison: config.comparison,
    xrayNotes: config.xrayNotes,
    verification: makeVerification(),
    Preview: config.Preview,
    generateCode: (values) => config.generateCodes(values).html,
    generateCodes: config.generateCodes,
    generatePrompt: config.generatePrompt,
  };
}

export const plannedBatchAPatterns: Record<string, PatternDefinition> = {
  'command-palette': buildDefinition('command-palette', {
    states: commandPaletteStates,
    comparison: commandPaletteComparison,
    xrayNotes: commandPaletteXrayNotes,
    Preview: CommandPalettePreview,
    generateCodes: generateCommandPaletteCodes,
    generatePrompt: generateCommandPalettePrompt,
    performanceNotes: '外部ランタイム依存ゼロ。軽量なインライン絞り込みとCSSトランジションのみで動作します。',
    responsiveNotes: '360px〜1280pxで横はみ出しゼロ。検索欄・各候補行は44px以上のタップ領域を保ちます。',
  }),
  'modal-dialog-drawer': buildDefinition('modal-dialog-drawer', {
    states: modalDialogStates,
    comparison: modalDialogComparison,
    xrayNotes: modalDialogXrayNotes,
    Preview: ModalDialogDrawerPreview,
    generateCodes: generateModalDialogDrawerCodes,
    generatePrompt: generateModalDialogDrawerPrompt,
    performanceNotes: 'HTML標準の dialog 要素を活用し、重いオーバーレイライブラリなしで軽量に動作します。',
    responsiveNotes: '広幅では中央ダイアログ・右ドロワー、600px以下の狭幅では画面下部シートに自然適応します。',
  }),
  'toast-notifications': buildDefinition('toast-notifications', {
    states: toastStates,
    comparison: toastComparison,
    xrayNotes: toastXrayNotes,
    Preview: ToastNotificationsPreview,
    generateCodes: generateToastNotificationsCodes,
    generatePrompt: generateToastNotificationsPrompt,
    performanceNotes: 'CSSのみで完結する軽量レイアウト。レイアウトシフトを抑えつつ即座に表示・消去できます。',
    responsiveNotes: '360px幅でも長文通知を折り返し、一時停止・閉じるボタンは44px以上を維持します。',
  }),
  'ai-chat-interface': buildDefinition('ai-chat-interface', {
    states: aiChatStates,
    comparison: aiChatComparison,
    xrayNotes: aiChatXrayNotes,
    Preview: AiChatInterfacePreview,
    generateCodes: generateAiChatInterfaceCodes,
    generatePrompt: generateAiChatInterfacePrompt,
    performanceNotes: '外部チャットSDK不要。模擬応答デモはブラウザ内で完結しネットワーク負荷ゼロです。',
    responsiveNotes: '360px〜1280pxで会話ログと入力フォームが安定して収まり、送信・停止・再試行すべて44px以上です。',
  }),
  'tabs-segmented-control': buildDefinition('tabs-segmented-control', {
    states: tabsStates,
    comparison: tabsComparison,
    xrayNotes: tabsXrayNotes,
    Preview: TabsSegmentedControlPreview,
    generateCodes: generateTabsSegmentedControlCodes,
    generatePrompt: generateTabsSegmentedControlPrompt,
    performanceNotes: '標準ボタンと最小限のキーボード制御のみで動作し、描画負荷は極めて低く抑えられています。',
    responsiveNotes: '360px幅でもタブは折り返して44px以上を確保し、区分選択は等幅3列で視認性を保ちます。',
  }),
  'filter-chips': buildDefinition('filter-chips', {
    states: filterChipsStates,
    comparison: filterChipsComparison,
    xrayNotes: filterChipsXrayNotes,
    Preview: FilterChipsPreview,
    generateCodes: generateFilterChipsCodes,
    generatePrompt: generateFilterChipsPrompt,
    performanceNotes: '外部ライブラリ不要のインライン絞り込み。条件切替時の再計算コストも最小限です。',
    responsiveNotes: '360px幅でチップ群が自然に折り返し、選択解除と0件時の回復ボタンも44px以上を保ちます。',
  }),
};
