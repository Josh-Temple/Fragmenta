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

const elasticButtonStates: PatternStateOption[] = [
  { id: 'default', label: '初期' },
  { id: 'hover', label: 'ホバー' },
  { id: 'active', label: '押下' },
  { id: 'focus', label: 'フォーカス' },
  { id: 'disabled', label: '無効' },
];

const elasticButtonComparison: PatternComparison = {
  changedElement: '44px以上のタップ領域・明確なフォーカスリング・動きを減らす設定への対応',
  goodLabel: '改善例 (Good)',
  badLabel: 'よくある失敗 (Bad)',
  goodReason:
    'min-height: 44px と視認性の高い :focus-visible 輪郭、transform のみで沈み込む設計と prefers-reduced-motion 制御により、操作感とアクセシビリティを両立する。',
  badReason:
    'padding で上下位置を変えてレイアウトシフトを起こし、outline: none でキーボードフォーカスが消失、タップ領域も小さく誤操作を招く。',
};

const elasticButtonXrayNotes: string[] = [
  'min-height: 44px を確保し、タッチ操作でも押しやすいタップ領域を維持',
  'top / margin ではなく transform のみで上下移動し、周囲のレイアウトシフトを防止',
  ':focus-visible でコントラスト比 3:1 以上のフォーカスリングを常時視認可能に保持',
  '@media (prefers-reduced-motion: reduce) でトランジションと変形を安全に無効化',
];

const elasticButtonVerification: PatternVerification = {
  contrastAA: true,
  keyboardTested: true,
  touchTarget44: true,
  reducedMotion: true,
  responsive360: true,
  zeroDepsHtml: true,
  bilingualTested: true,
  verifiedDate: '2026-12-10',
};

function generateElasticButtonCodes(values: Record<string, number>): Record<PatternCodeFormat, string> {
  const duration = clamp(values['duration'], 0.2, 0.1, 1);
  const lift = clamp(values['lift'], 4, 0, 20);
  const scale = clamp(values['scale'], 0.95, 0.8, 1);

  const html = `<!-- /* Copyright (c) 2026 Josh Temple — MIT License */ -->
<button type="button" class="fp-elastic-btn" style="--dur:${duration}s;--lift:${lift}px;--scale:${scale}">
  <span>試してみる / Explore Now</span>
  <span aria-hidden="true">→</span>
</button>
<style>
/* Copyright (c) 2026 Josh Temple — MIT License */
.fp-elastic-btn {
  --btn-bg: #9a5317;
  --btn-shadow: #6b360b;
  --btn-ink: #ffffff;
  --btn-focus: #2555ff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
  max-width: 100%;
  padding: 12px 28px;
  border: 0;
  border-radius: 10px;
  background: var(--btn-bg);
  color: var(--btn-ink);
  font: 700 1rem/1.4 system-ui, -apple-system, sans-serif;
  cursor: pointer;
  box-shadow: 0 4px 0 var(--btn-shadow);
  transition: transform var(--dur) cubic-bezier(0.2, 0.8, 0.2, 1),
    box-shadow var(--dur) cubic-bezier(0.2, 0.8, 0.2, 1);
}
.fp-elastic-btn:hover:not(:disabled) {
  transform: translateY(calc(var(--lift) * -1));
  box-shadow: 0 calc(4px + var(--lift)) ${Math.max(4, lift * 2)}px -2px rgba(107, 54, 11, 0.42),
    0 4px 0 var(--btn-shadow);
}
.fp-elastic-btn:active:not(:disabled) {
  transform: translateY(2px) scale(var(--scale));
  box-shadow: 0 1px 0 var(--btn-shadow);
}
.fp-elastic-btn:focus-visible {
  outline: 3px solid var(--btn-focus);
  outline-offset: 3px;
}
.fp-elastic-btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
  box-shadow: none;
}
@media (prefers-color-scheme: dark) {
  .fp-elastic-btn {
    --btn-bg: #c8762d;
    --btn-shadow: #7a4211;
    --btn-ink: #141519;
    --btn-focus: #6d93ff;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fp-elastic-btn { transition: none; }
  .fp-elastic-btn:hover:not(:disabled),
  .fp-elastic-btn:active:not(:disabled) { transform: none; }
}
</style>`;

  const tailwind = `<!-- /* Copyright (c) 2026 Josh Temple — MIT License */ -->
<button
  type="button"
  style="--dur:${duration}s;--lift:${lift}px;--scale:${scale}"
  class="inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-[10px] bg-[#9A5317] px-7 py-3 text-base font-bold text-white shadow-[0_4px_0_#6B360B] transition-[transform,box-shadow] duration-[var(--dur)] ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:-translate-y-[var(--lift)] hover:shadow-[0_${4 + lift}px_${Math.max(4, lift * 2)}px_-2px_rgba(107,54,11,0.42),0_4px_0_#6B360B] active:translate-y-0.5 active:scale-[var(--scale)] active:shadow-[0_1px_0_#6B360B] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[#2555FF] disabled:cursor-not-allowed disabled:opacity-55 disabled:shadow-none motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 dark:bg-[#C8762D] dark:text-[#141519] dark:shadow-[0_4px_0_#7A4211] dark:focus-visible:outline-[#6D93FF]"
>
  <span>試してみる / Explore Now</span>
  <span aria-hidden="true">→</span>
</button>`;

  const react = `/* Copyright (c) 2026 Josh Temple — MIT License */
import React from 'react';

export interface ElasticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  duration?: number;
  lift?: number;
  pressScale?: number;
}

export function ElasticButton({
  children = '試してみる / Explore Now',
  duration = ${duration},
  lift = ${lift},
  pressScale = ${scale},
  disabled = false,
  className = '',
  style,
  ...rest
}: ElasticButtonProps) {
  return (
    <>
      <button
        type="button"
        disabled={disabled}
        className={\`fp-elastic-react \${className}\`.trim()}
        style={{
          ['--dur' as string]: \`\${duration}s\`,
          ['--lift' as string]: \`\${lift}px\`,
          ['--scale' as string]: pressScale,
          ...style,
        }}
        {...rest}
      >
        <span>{children}</span>
        <span aria-hidden="true">→</span>
      </button>
      <style>{\`
        .fp-elastic-react {
          display: inline-flex; align-items: center; justify-content: center; gap: 8px;
          min-height: 44px; max-width: 100%; padding: 12px 28px; border: 0; border-radius: 10px;
          background: #9a5317; color: #fff; font: 700 1rem/1.4 system-ui, sans-serif; cursor: pointer;
          box-shadow: 0 4px 0 #6b360b;
          transition: transform var(--dur) cubic-bezier(0.2, 0.8, 0.2, 1),
            box-shadow var(--dur) cubic-bezier(0.2, 0.8, 0.2, 1);
        }
        .fp-elastic-react:hover:not(:disabled) { transform: translateY(calc(var(--lift) * -1)); }
        .fp-elastic-react:active:not(:disabled) { transform: translateY(2px) scale(var(--scale)); box-shadow: 0 1px 0 #6b360b; }
        .fp-elastic-react:focus-visible { outline: 3px solid #2555ff; outline-offset: 3px; }
        .fp-elastic-react:disabled { opacity: 0.55; cursor: not-allowed; box-shadow: none; }
        @media (prefers-reduced-motion: reduce) {
          .fp-elastic-react { transition: none; }
          .fp-elastic-react:hover:not(:disabled),
          .fp-elastic-react:active:not(:disabled) { transform: none; }
        }
      \`}</style>
    </>
  );
}`;

  return { html, tailwind, react };
}

export const elasticButton: AnimationDefinition = {
  id: 'elastic-button',
  title: '押すと沈むボタン',
  description: 'ポインターを重ねると少し浮き、押すと縮むボタンです。変形と影で操作に手応えを添えます。',
  tags: ['ボタン', 'CSS', '変形', 'ホバー'],
  category: 'button',
  performanceScore: 98,
  a11yScore: 'AA',
  states: elasticButtonStates,
  comparison: elasticButtonComparison,
  xrayNotes: elasticButtonXrayNotes,
  verification: elasticButtonVerification,
  params: [
    { key: 'duration', cssVar: '--dur', label: '動きの時間', type: 'number', min: 0.1, max: 1.0, step: 0.1, default: 0.2, unit: 's' },
    { key: 'lift', cssVar: '--lift', label: '浮き上がる距離', type: 'number', min: 0, max: 20, step: 1, default: 4, unit: 'px' },
    { key: 'scale', cssVar: '--scale', label: '押したときの倍率', type: 'number', min: 0.8, max: 1.0, step: 0.01, default: 0.95 },
  ],
  Preview: ({ values, paused = false, theme = 'light', state = 'default', compare = 'good', xray = false }) => {
    const duration = clamp(values['duration'], 0.2, 0.1, 1);
    const lift = clamp(values['lift'], 4, 0, 20);
    const scale = clamp(values['scale'], 0.95, 0.8, 1);
    const [hovered, setHovered] = useState(false);
    const [pressed, setPressed] = useState(false);

    const isDark = theme === 'dark';
    const palette = isDark
      ? {
          bg: '#191C22',
          btnBg: '#C8762D',
          btnShadow: '#7A4211',
          btnInk: '#141519',
          focus: '#6D93FF',
          muted: '#B5B2A8',
          xray: '#6D93FF',
        }
      : {
          bg: '#FAF8F3',
          btnBg: '#9A5317',
          btnShadow: '#6B360B',
          btnInk: '#FFFFFF',
          focus: '#2555FF',
          muted: '#4C4F57',
          xray: '#2555FF',
        };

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
          <button
            type="button"
            onClick={() => {}}
            style={{
              height: 28,
              padding: '2px 12px',
              border: 0,
              borderRadius: 4,
              background: '#d6a16b',
              color: '#ffffff',
              fontSize: 12,
              fontWeight: 600,
              outline: 'none',
              cursor: 'pointer',
            }}
          >
            試してみる →
          </button>
          <span style={{ fontSize: 11, color: palette.muted }}>
            高さ28px・outline:none・低コントラスト
          </span>
        </div>
      );
    }

    const isDisabled = state === 'disabled';
    const isFocus = state === 'focus';
    const isActive = !isDisabled && (state === 'active' || pressed);
    const isHover = !isDisabled && !isActive && (state === 'hover' || hovered);

    const transform = paused
      ? 'none'
      : isActive
        ? `translateY(2px) scale(${scale})`
        : isHover
          ? `translateY(-${lift}px)`
          : 'translateY(0)';

    const boxShadow = isDisabled
      ? 'none'
      : isActive
        ? `0 1px 0 ${palette.btnShadow}`
        : isHover
          ? `0 ${4 + lift}px ${Math.max(4, lift * 2)}px -2px rgba(107,54,11,0.42), 0 4px 0 ${palette.btnShadow}`
          : `0 4px 0 ${palette.btnShadow}`;

    return (
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '24rem',
          padding: 24,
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
            onPointerEnter={() => setHovered(true)}
            onPointerLeave={() => {
              setHovered(false);
              setPressed(false);
            }}
            onPointerDown={() => setPressed(true)}
            onPointerUp={() => setPressed(false)}
            className="motion-reduce:transition-none motion-reduce:transform-none"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              minHeight: 44,
              maxWidth: '100%',
              padding: '12px 28px',
              border: 0,
              borderRadius: 10,
              background: palette.btnBg,
              color: palette.btnInk,
              fontSize: 15,
              fontWeight: 700,
              cursor: isDisabled ? 'not-allowed' : 'pointer',
              opacity: isDisabled ? 0.55 : 1,
              transform,
              boxShadow: xray ? `${boxShadow === 'none' ? '' : `${boxShadow}, `}inset 0 0 0 1px ${palette.xray}` : boxShadow,
              outline: isFocus ? `3px solid ${palette.focus}` : undefined,
              outlineOffset: isFocus ? 3 : undefined,
              transition: paused
                ? 'none'
                : `transform ${duration}s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow ${duration}s cubic-bezier(0.2, 0.8, 0.2, 1)`,
            }}
          >
            <span>試してみる</span>
            <span aria-hidden="true" className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>

          {xray && (
            <span
              style={{
                position: 'absolute',
                top: -12,
                left: 6,
                fontSize: 10,
                fontFamily: 'ui-monospace, monospace',
                background: palette.xray,
                color: '#FFFFFF',
                padding: '0 5px',
                borderRadius: 2,
              }}
            >
              Tab 1 · min-h 44px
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
            <span>--dur: {duration}s</span>
            <span>--lift: {lift}px</span>
            <span>--scale: {scale}</span>
            <span>transform-only</span>
          </div>
        )}
      </div>
    );
  },
  generateCode: (values) => {
    const duration = clamp(values['duration'], 0.2, 0.1, 1);
    const lift = clamp(values['lift'], 4, 0, 20);
    const scale = clamp(values['scale'], 0.95, 0.8, 1);
    return `<!-- Standalone HTML + CSS -->
<button type="button" class="btn-lift">Explore Now →</button>
<style>
.btn-lift { padding: 12px 32px; border: none; border-radius: 8px; cursor: pointer;
  font: 700 1rem system-ui, sans-serif; color: white; background: #cd853f;
  box-shadow: 0 4px 0 #a0522d;
  transition: transform ${duration}s cubic-bezier(.2,.8,.2,1), box-shadow ${duration}s cubic-bezier(.2,.8,.2,1); }
.btn-lift:hover { transform: translateY(-${lift}px);
  box-shadow: 0 ${4 + lift}px ${Math.max(1, lift * 2)}px -2px #a0522d66, 0 4px 0 #a0522d; }
.btn-lift:active { transform: translateY(0) scale(${scale}); box-shadow: none; }
.btn-lift:focus-visible { outline: 3px solid #332200; outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) { .btn-lift { transition: none; }
  .btn-lift:hover, .btn-lift:active { transform: none; } }
</style>`;
  },
  generateCodes: generateElasticButtonCodes,
  generatePrompt: (values) => {
    const duration = clamp(values['duration'], 0.2, 0.1, 1);
    const lift = clamp(values['lift'], 4, 0, 20);
    const scale = clamp(values['scale'], 0.95, 0.8, 1);
    return [
      '【1. 目的とコンポーネント構造】',
      'ポインター操作に立体的な手応えを返すプライマリボタンを実装してください。ネイティブの <button type="button"> を使用し、ラベル文字と装飾矢印アイコン（aria-hidden="true"）で構成すること。',
      '',
      '【2. デザイントークンと視覚仕様】',
      `CSSカスタムプロパティ（--dur: ${duration}s / --lift: ${lift}px / --scale: ${scale} / --btn-bg / --btn-shadow / --btn-ink / --btn-focus）を定義し、Light / Dark 両対応にしてください。ボタン文字と背景のコントラスト比は WCAG AA（4.5:1以上）を満たすこと。`,
      '',
      '【3. インタラクションと全状態仕様】',
      `Default / Hover / Active / Focus / Disabled の5状態を用意してください。Hover 時は translateY(-${lift}px) で浮き上がり、Active 時は translateY(2px) scale(${scale}) で沈み込み、Disabled 時は変形・影を無効化します。動きの時間は ${duration}s（cubic-bezier(0.2, 0.8, 0.2, 1)）とすること。`,
      '',
      '【4. レスポンシブ＆日本語組版条件】',
      '360px幅のスマートフォンでも横はみ出しゼロ（max-width: 100%）とし、最小高さ 44px（min-height: 44px）を確保。transform と box-shadow のみで動かし、周囲の要素にレイアウトシフトを起こさないこと。',
      '',
      '【5. アクセシビリティ＆実装制約】',
      ':focus-visible で明確なフォーカスリング（outline: 3px solid）を表示し、@media (prefers-reduced-motion: reduce) では transition と transform を無効化してください。外部UIライブラリは不要です。',
    ].join('\n');
  },
};