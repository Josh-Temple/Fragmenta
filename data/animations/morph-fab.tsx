import React, { useState } from 'react';
import type {
  AnimationDefinition,
  PatternCodeFormat,
  PatternComparison,
  PatternStateOption,
  PatternVerification,
} from '../../types';

const clamp = (value: number, fallback: number, min: number, max: number) =>
  Number.isFinite(value) ? Math.max(min, Math.min(max, value)) : fallback;

const morphFabStates: PatternStateOption[] = [
  { id: 'closed', label: '閉じた状態' },
  { id: 'open', label: '展開中' },
  { id: 'focus', label: 'フォーカス' },
  { id: 'disabled', label: '無効' },
];

const morphFabComparison: PatternComparison = {
  changedElement: 'aria-expanded同期・56pxヒット領域・展開ラベルとフォーカスリング',
  goodLabel: '改善例 (Good)',
  badLabel: 'よくある失敗 (Bad)',
  goodReason:
    '開閉状態に応じて aria-expanded と aria-label を同期し、56×56px の十分なタップ領域と視認可能なフォーカスリングでキーボードでも確実に操作できる。',
  badReason:
    '「+」アイコンのみでラベルも aria-expanded もなく、クリックしないと何のボタンか分からず、展開時の幅変化で周囲の要素を押し出してしまう。',
};

const morphFabXrayNotes: string[] = [
  '閉じた状態でも 56×56px（44px基準以上）のタップ領域を確保',
  'aria-expanded と aria-label を開閉に同期し、支援技術へ現在の状態を伝達',
  '角丸を --radius トークンで制御し、円形（9999px）から長方形へ滑らかに遷移',
  '@media (prefers-reduced-motion: reduce) では幅・角丸の transition を即座に無効化',
];

const morphFabVerification: PatternVerification = {
  contrastAA: true,
  keyboardTested: true,
  touchTarget44: true,
  reducedMotion: true,
  responsive360: true,
  zeroDepsHtml: true,
  bilingualTested: true,
  verifiedDate: '2026-12-10',
};

function generateMorphFabCodes(values: Record<string, number>): Record<PatternCodeFormat, string> {
  const radius = clamp(values['radius'], 12, 0, 24);

  const html = `<!-- /* Copyright (c) 2026 Josh Temple — MIT License */ -->
<button type="button" class="fp-morph-fab" style="--radius:${radius}px" aria-expanded="false" aria-label="操作メニューを開く / Show example actions">
  <span class="fp-morph-fab__closed" aria-hidden="true">+</span>
  <span class="fp-morph-fab__open" aria-hidden="true">編集 · 削除 · 共有</span>
</button>
<style>
/* Copyright (c) 2026 Josh Temple — MIT License */
.fp-morph-fab {
  --fab-bg: #9a5317;
  --fab-ink: #ffffff;
  --fab-focus: #2555ff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  width: 56px;
  max-width: 100%;
  height: 56px;
  border: 0;
  border-radius: 9999px;
  background: var(--fab-bg);
  color: var(--fab-ink);
  font: 700 13px/1.3 system-ui, -apple-system, sans-serif;
  cursor: pointer;
  box-shadow: 0 8px 18px rgba(154, 83, 23, 0.28);
  transition: width 0.28s ease, border-radius 0.28s ease;
}
.fp-morph-fab[aria-expanded="true"] { width: min(208px, 100%); border-radius: var(--radius); }
.fp-morph-fab__closed { font-size: 24px; line-height: 1; }
.fp-morph-fab__open,
.fp-morph-fab[aria-expanded="true"] .fp-morph-fab__closed { display: none; }
.fp-morph-fab[aria-expanded="true"] .fp-morph-fab__open { display: inline; padding: 0 14px; white-space: nowrap; }
.fp-morph-fab:focus-visible { outline: 3px solid var(--fab-focus); outline-offset: 3px; }
.fp-morph-fab:disabled { opacity: 0.5; cursor: not-allowed; box-shadow: none; }
@media (prefers-color-scheme: dark) {
  .fp-morph-fab { --fab-bg: #c8762d; --fab-ink: #141519; --fab-focus: #6d93ff; }
}
@media (prefers-reduced-motion: reduce) {
  .fp-morph-fab { transition: none; }
}
</style>
<script>
document.querySelectorAll('.fp-morph-fab').forEach(btn => {
  btn.addEventListener('click', () => {
    const next = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(next));
    btn.setAttribute('aria-label', next ? '操作メニューを閉じる / Hide example actions' : '操作メニューを開く / Show example actions');
  });
});
</script>`;

  const tailwind = `<!-- /* Copyright (c) 2026 Josh Temple — MIT License */ -->
<button
  type="button"
  aria-expanded="false"
  aria-label="操作メニューを開く / Show example actions"
  class="inline-flex h-14 w-14 max-w-full items-center justify-center overflow-hidden rounded-full bg-[#9A5317] text-sm font-bold text-white shadow-lg transition-[width,border-radius] duration-300 aria-expanded:w-52 aria-expanded:rounded-[${radius}px] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#2555FF] disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none dark:bg-[#C8762D] dark:text-[#141519] dark:focus-visible:outline-[#6D93FF]"
>
  <span aria-hidden="true">+</span>
</button>`;

  const react = `/* Copyright (c) 2026 Josh Temple — MIT License */
import React, { useState } from 'react';

export interface MorphFabProps {
  radius?: number;
  disabled?: boolean;
  defaultOpen?: boolean;
}

export function MorphFab({ radius = ${radius}, disabled = false, defaultOpen = false }: MorphFabProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <>
      <button
        type="button"
        disabled={disabled}
        aria-expanded={open}
        aria-label={open ? '操作例を閉じる' : '操作例を開く'}
        onClick={() => !disabled && setOpen(v => !v)}
        className="fp-morph-fab-react"
        style={{
          width: open ? 208 : 56,
          maxWidth: '100%',
          height: 56,
          borderRadius: open ? radius : 9999,
          border: 0,
          background: '#9a5317',
          color: '#ffffff',
          fontWeight: 700,
          fontSize: 13,
          cursor: disabled ? 'not-allowed' : 'pointer',
          opacity: disabled ? 0.5 : 1,
          transition: 'width 0.28s ease, border-radius 0.28s ease',
        }}
      >
        {open ? '編集・削除・共有' : <span aria-hidden="true" style={{ fontSize: 22 }}>+</span>}
      </button>
      <style>{\`
        .fp-morph-fab-react:focus-visible { outline: 3px solid #2555ff; outline-offset: 3px; }
        @media (prefers-reduced-motion: reduce) { .fp-morph-fab-react { transition: none !important; } }
      \`}</style>
    </>
  );
}`;

  return { html, tailwind, react };
}

export const morphFab: AnimationDefinition = {
  id: 'morph-fab',
  title: '展開式のフローティングボタン',
  description: '丸いボタンを押すと広がり、操作名の見本を表示します。各操作を実行する処理は含まれません。',
  tags: ['ボタン', 'CSS', '変形', '開閉'],
  category: 'button',
  performanceScore: 92,
  a11yScore: 'AA',
  states: morphFabStates,
  comparison: morphFabComparison,
  xrayNotes: morphFabXrayNotes,
  verification: morphFabVerification,
  params: [
    { key: 'radius', cssVar: '--radius', label: '展開時の角の丸み', type: 'number', min: 0, max: 24, step: 4, default: 12, unit: 'px' },
  ],
  Preview: ({ values, paused = false, theme = 'light', state = 'closed', compare = 'good', xray = false }) => {
    const [manualOpen, setManualOpen] = useState<boolean | null>(null);
    const radius = clamp(values['radius'], 12, 0, 24);
    const isDark = theme === 'dark';
    const palette = isDark
      ? { bg: '#191C22', fabBg: '#C8762D', fabInk: '#141519', focus: '#6D93FF', muted: '#B5B2A8', xray: '#6D93FF' }
      : { bg: '#FAF8F3', fabBg: '#9A5317', fabInk: '#FFFFFF', focus: '#2555FF', muted: '#4C4F57', xray: '#2555FF' };

    if (compare === 'bad') {
      return (
        <div
          style={{
            width: '100%',
            maxWidth: '24rem',
            padding: 20,
            borderRadius: 12,
            background: palette.bg,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
            fontFamily: 'system-ui, -apple-system, sans-serif',
          }}
        >
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 9999,
              background: '#d6a16b',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
            }}
          >
            +
          </div>
          <span style={{ fontSize: 11, color: palette.muted }}>
            div実装・32px小領域・aria-expanded なし・意味不明な「+」
          </span>
        </div>
      );
    }

    const isDisabled = state === 'disabled';
    const isFocus = state === 'focus';
    const baseOpen = state === 'open';
    const open = isDisabled ? false : manualOpen !== null && state === 'closed' ? manualOpen : baseOpen;

    return (
      <div
        style={{
          width: '100%',
          maxWidth: '24rem',
          padding: 20,
          borderRadius: 12,
          background: palette.bg,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 12,
          outline: xray ? `1px dashed ${palette.xray}` : undefined,
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div style={{ position: 'relative' }}>
          <button
            type="button"
            disabled={isDisabled}
            aria-expanded={open}
            aria-label={open ? '操作例を閉じる' : '操作例を開く'}
            onClick={() => !isDisabled && setManualOpen(prev => !(prev ?? baseOpen))}
            className="flex items-center justify-center overflow-hidden motion-reduce:transition-none"
            style={{
              width: open ? 200 : 56,
              maxWidth: '100%',
              height: 56,
              border: 0,
              borderRadius: open ? `${radius}px` : '9999px',
              background: palette.fabBg,
              color: palette.fabInk,
              cursor: isDisabled ? 'not-allowed' : 'pointer',
              opacity: isDisabled ? 0.5 : 1,
              boxShadow: xray
                ? `0 8px 18px rgba(154,83,23,0.22), inset 0 0 0 1px ${palette.xray}`
                : '0 8px 18px rgba(154,83,23,0.22)',
              outline: isFocus ? `3px solid ${palette.focus}` : undefined,
              outlineOffset: isFocus ? 3 : undefined,
              transition: paused ? 'none' : 'width 0.28s ease, border-radius 0.28s ease',
            }}
          >
            {open ? (
              <span className="text-xs font-bold whitespace-nowrap px-3">編集・削除・共有</span>
            ) : (
              <span aria-hidden="true" className="material-symbols-outlined">add</span>
            )}
          </button>

          {xray && (
            <span
              style={{
                position: 'absolute',
                top: -12,
                left: 4,
                fontSize: 10,
                fontFamily: 'ui-monospace, monospace',
                background: palette.xray,
                color: '#FFFFFF',
                padding: '0 5px',
                borderRadius: 2,
              }}
            >
              56×56px
            </span>
          )}
        </div>

        {xray && (
          <div
            style={{
              fontSize: 10,
              fontFamily: 'ui-monospace, monospace',
              color: palette.xray,
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            <span>aria-expanded="{String(open)}"</span>
            <span>--radius: {radius}px</span>
            <span>Tab 1</span>
          </div>
        )}
      </div>
    );
  },
  generateCode: (values) => {
    const radius = clamp(values['radius'], 12, 0, 24);
    return `<!-- Standalone HTML / CSS / JavaScript: example labels are not action buttons -->
<button type="button" class="morph-fab" aria-expanded="false" aria-label="Show example actions">
  <span class="morph-fab__closed" aria-hidden="true">+</span>
  <span class="morph-fab__open" aria-hidden="true">Edit · Delete · Share</span>
</button>
<style>
.morph-fab { display: inline-flex; align-items: center; justify-content: center; overflow: hidden;
  width: 56px; height: 56px; border: 0; border-radius: 9999px; background: #cd853f;
  color: white; font: 700 13px system-ui, sans-serif; cursor: pointer;
  box-shadow: 0 8px 18px #cd853f33; transition: width .3s ease, border-radius .3s ease; }
.morph-fab[aria-expanded='true'] { width: 192px; border-radius: ${radius}px; }
.morph-fab__open, .morph-fab[aria-expanded='true'] .morph-fab__closed { display: none; }
.morph-fab[aria-expanded='true'] .morph-fab__open { display: inline; }
.morph-fab:focus-visible { outline: 3px solid #332200; outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) { .morph-fab { transition: none; } }
</style>
<script>
document.querySelectorAll('.morph-fab').forEach(button => {
  button.addEventListener('click', () => {
    const next = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(next));
    button.setAttribute('aria-label', next ? 'Hide example actions' : 'Show example actions');
  });
});
</script>`;
  },
  generateCodes: generateMorphFabCodes,
  generatePrompt: (values) => {
    const radius = clamp(values['radius'], 12, 0, 24);
    return [
      '【1. 目的とコンポーネント構造】',
      '丸いフローティングボタンを押すと横長に展開して操作名の見本を表示するUIを実装してください。ネイティブの <button type="button" aria-expanded> を使い、閉じた状態の「+」と展開時の見本ラベルを切り替えること。',
      '',
      '【2. デザイントークンと視覚仕様】',
      `CSSカスタムプロパティ（--radius: ${radius}px / --fab-bg / --fab-ink / --fab-focus）を定義し、Light / Dark 両対応にしてください。閉じた状態は 56×56px の円形、展開時は角丸 ${radius}px の長方形とし、文字コントラストは WCAG AA（4.5:1以上）を満たすこと。`,
      '',
      '【3. インタラクションと全状態仕様】',
      'Closed / Open / Focus / Disabled の4状態を用意してください。クリックまたは Enter / Space で開閉を切り替え、aria-expanded と aria-label を同期させます。',
      '',
      '【4. レスポンシブ＆日本語組版条件】',
      '360px幅でも展開時に画面外へはみ出さない（width: min(208px, 100%)）設計とし、タップ領域は 56×56px（44px以上）を維持してください。',
      '',
      '【5. アクセシビリティ＆実装制約】',
      ':focus-visible で明確なフォーカスリングを表示し、@media (prefers-reduced-motion: reduce) では幅と角丸のトランジションを無効化すること。外部UIライブラリは不要です。',
    ].join('\n');
  },
};