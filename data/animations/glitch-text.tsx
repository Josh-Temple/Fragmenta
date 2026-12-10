import React from 'react';
import type {
  AnimationDefinition,
  PatternCodeFormat,
  PatternComparison,
  PatternStateOption,
  PatternVerification,
} from '../../types';

const clamp = (value: number, fallback: number, min: number, max: number) =>
  Number.isFinite(value) ? Math.max(min, Math.min(max, value)) : fallback;

const glitchTextStates: PatternStateOption[] = [
  { id: 'active', label: '動作中' },
  { id: 'paused', label: '一時停止' },
  { id: 'reduced', label: '動きを減らす' },
  { id: 'focus', label: '停止操作フォーカス' },
];

const glitchTextComparison: PatternComparison = {
  changedElement: '一時停止チェックボックス・aria-hidden装飾レイヤー・動きを減らす設定',
  goodLabel: '改善例 (Good)',
  badLabel: 'よくある失敗 (Bad)',
  goodReason:
    '複製レイヤーを aria-hidden="true" にして重複読み上げを防ぎ、一時停止コントロールと prefers-reduced-motion 制御で安全に静止できる。',
  badReason:
    '3重のテキストをそのまま並べてスクリーンリーダーが「GLITCH GLITCH GLITCH」と重複読み上げし、点滅・ずれを止める手段もない。',
};

const glitchTextXrayNotes: string[] = [
  '疑似要素または複製スパンに aria-hidden="true" を付与し、支援技術の重複読み上げを防止',
  'Pause animation チェックボックス（min-height: 44px）でユーザーがいつでも装飾動作を停止可能',
  '@media (prefers-reduced-motion: reduce) でアニメーションと位置ずれを完全解除',
  '本文ではなく短い見出し・ロゴ装飾に限定し、高コントラストな基準文字を常に維持',
];

const glitchTextVerification: PatternVerification = {
  contrastAA: true,
  keyboardTested: true,
  touchTarget44: true,
  reducedMotion: true,
  responsive360: true,
  zeroDepsHtml: true,
  bilingualTested: true,
  verifiedDate: '2026-12-10',
};

function generateGlitchTextCodes(values: Record<string, number>): Record<PatternCodeFormat, string> {
  const intensity = clamp(values['intensity'], 2, 1, 10);

  const html = `<!-- /* Copyright (c) 2026 Josh Temple — MIT License */ -->
<label class="fp-glitch-wrap" style="--intensity:${intensity}px">
  <input type="checkbox" class="fp-glitch-pause" aria-label="アニメーションを一時停止 / Pause animation">
  <span>動きを一時停止 / Pause animation</span>
  <span class="fp-glitch-text" role="img" aria-label="GLITCH" data-text="GLITCH">GLITCH</span>
</label>
<style>
/* Copyright (c) 2026 Josh Temple — MIT License */
.fp-glitch-wrap {
  --gl-ink: #141519; --gl-cyan: #0f766e; --gl-amber: #b45309; --gl-focus: #2555ff;
  display: inline-grid; grid-template-columns: 24px minmax(0, 1fr); gap: 8px;
  align-items: center; max-width: 100%; min-height: 44px;
  color: var(--gl-ink); font: 14px/1.5 system-ui, -apple-system, sans-serif;
}
.fp-glitch-pause { width: 20px; height: 20px; margin: 0; accent-color: var(--gl-ink); }
.fp-glitch-pause:focus-visible { outline: 3px solid var(--gl-focus); outline-offset: 3px; }
.fp-glitch-text {
  grid-column: 1 / -1; position: relative; display: inline-block;
  font: 800 clamp(1.75rem, 6vw, 2.5rem)/1.2 ui-monospace, SFMono-Regular, monospace;
  color: var(--gl-ink); letter-spacing: -0.02em;
}
.fp-glitch-text::before, .fp-glitch-text::after {
  content: attr(data-text); position: absolute; inset: 0; pointer-events: none;
}
.fp-glitch-text::before {
  color: var(--gl-cyan); clip-path: inset(0 0 55% 0);
  animation: fp-glitch-l 1.5s ease-in-out infinite alternate;
}
.fp-glitch-text::after {
  color: var(--gl-amber); clip-path: polygon(0 78%, 100% 22%, 100% 100%, 0 100%);
  animation: fp-glitch-r 1.8s ease-in-out infinite alternate;
}
@keyframes fp-glitch-l { 0%, 100% { transform: translateX(calc(var(--intensity) * -1)); opacity: 0.7; } 50% { transform: translateX(0); opacity: 0.35; } }
@keyframes fp-glitch-r { 0%, 100% { transform: translateX(var(--intensity)); opacity: 0.7; } 50% { transform: translateX(0); opacity: 0.35; } }
.fp-glitch-pause:checked ~ .fp-glitch-text::before,
.fp-glitch-pause:checked ~ .fp-glitch-text::after { animation-play-state: paused; transform: none; opacity: 0; }
@media (prefers-color-scheme: dark) {
  .fp-glitch-wrap { --gl-ink: #eceae2; --gl-cyan: #2dd4bf; --gl-amber: #fbbf24; --gl-focus: #6d93ff; }
}
@media (prefers-reduced-motion: reduce) {
  .fp-glitch-text::before, .fp-glitch-text::after { animation: none; transform: none; opacity: 0; }
}
</style>`;

  const tailwind = `<!-- /* Copyright (c) 2026 Josh Temple — MIT License */ -->
<div class="inline-grid max-w-full gap-2 text-[#141519] dark:text-[#ECEAE2]">
  <span role="img" aria-label="GLITCH" class="relative inline-block font-mono text-4xl font-extrabold tracking-tight">
    GLITCH
    <span aria-hidden="true" style="clip-path:inset(0 0 55% 0);transform:translateX(-${intensity}px)" class="pointer-events-none absolute inset-0 text-teal-700 opacity-70 animate-pulse motion-reduce:hidden dark:text-teal-300">GLITCH</span>
    <span aria-hidden="true" style="clip-path:polygon(0 78%,100% 22%,100% 100%,0 100%);transform:translateX(${intensity}px)" class="pointer-events-none absolute inset-0 text-amber-700 opacity-70 animate-pulse motion-reduce:hidden dark:text-amber-300">GLITCH</span>
  </span>
</div>`;

  const react = `/* Copyright (c) 2026 Josh Temple — MIT License */
import React, { useState } from 'react';

export interface GlitchHeadingProps {
  text?: string;
  intensity?: number;
}

export function GlitchHeading({ text = 'GLITCH', intensity = ${intensity} }: GlitchHeadingProps) {
  const [paused, setPaused] = useState(false);

  return (
    <div style={{ display: 'inline-grid', gap: 8, maxWidth: '100%' }}>
      <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, minHeight: 44, fontSize: 14 }}>
        <input type="checkbox" checked={paused} onChange={e => setPaused(e.target.checked)} style={{ width: 20, height: 20 }} />
        <span>動きを一時停止 / Pause animation</span>
      </label>
      <span role="img" aria-label={text} className="fp-glitch-react" style={{ position: 'relative', display: 'inline-block', fontFamily: 'ui-monospace, monospace', fontWeight: 800, fontSize: '2.25rem' }}>
        {text}
        {!paused && (
          <>
            <span aria-hidden="true" style={{ position: 'absolute', inset: 0, color: '#0f766e', opacity: 0.65, clipPath: 'inset(0 0 55% 0)', transform: \`translateX(-\${intensity}px)\`, pointerEvents: 'none' }}>{text}</span>
            <span aria-hidden="true" style={{ position: 'absolute', inset: 0, color: '#b45309', opacity: 0.65, clipPath: 'polygon(0 78%,100% 22%,100% 100%,0 100%)', transform: \`translateX(\${intensity}px)\`, pointerEvents: 'none' }}>{text}</span>
          </>
        )}
      </span>
      <style>{\`@media (prefers-reduced-motion: reduce) { .fp-glitch-react > span[aria-hidden="true"] { display: none; } }\`}</style>
    </div>
  );
}`;

  return { html, tailwind, react };
}

export const glitchText: AnimationDefinition = {
  id: 'glitch-text',
  title: 'グリッチ文字',
  description: 'CSSの clip-path で文字の一部を切り出し、横にずらして映像の乱れを表現します。',
  tags: ['文字', 'CSS', 'ゆがみ', '視覚効果'],
  category: 'text',
  continuousMotion: true,
  a11yNotes: '文字のずれは装飾です。一時停止するか、静止した題字を使えます。動きを減らす設定ではアニメーションが止まります。光刺激に対する安全性は評価していません。',
  performanceScore: 85,
  a11yScore: 'AA',
  states: glitchTextStates,
  comparison: glitchTextComparison,
  xrayNotes: glitchTextXrayNotes,
  verification: glitchTextVerification,
  params: [
    { key: 'intensity', cssVar: '--intensity', label: '文字のずれ', type: 'number', min: 1, max: 10, step: 1, default: 2, unit: 'px' },
  ],
  Preview: ({ values, paused = false, theme = 'light', state = 'active', compare = 'good', xray = false }) => {
    const intensity = clamp(values['intensity'], 2, 1, 10);
    const isDark = theme === 'dark';
    const palette = isDark
      ? { bg: '#191C22', ink: '#ECEAE2', cyan: '#2DD4BF', amber: '#FBBF24', muted: '#B5B2A8', focus: '#6D93FF', xray: '#6D93FF' }
      : { bg: '#FAF8F3', ink: '#141519', cyan: '#0F766E', amber: '#B45309', muted: '#4C4F57', focus: '#2555FF', xray: '#2555FF' };

    if (compare === 'bad') {
      return (
        <div
          style={{
            width: '100%',
            maxWidth: '24rem',
            padding: 20,
            borderRadius: 12,
            background: palette.bg,
            color: palette.ink,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
            fontFamily: 'system-ui, -apple-system, sans-serif',
          }}
        >
          <div style={{ fontFamily: 'ui-monospace, monospace', fontWeight: 800, fontSize: 28, letterSpacing: '0.02em' }}>
            <span style={{ color: '#ff00ff' }}>GLITCH</span>{' '}
            <span style={{ color: '#00ffff' }}>GLITCH</span>
          </div>
          <span style={{ fontSize: 11, color: palette.muted }}>
            aria-hidden なし（重複読み上げ）・一時停止不可・激しい色差
          </span>
        </div>
      );
    }

    const isStopped = paused || state === 'paused' || state === 'reduced';
    const isFocus = state === 'focus';

    return (
      <div
        style={{
          width: '100%',
          maxWidth: '24rem',
          padding: 20,
          borderRadius: 12,
          background: palette.bg,
          color: palette.ink,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 12,
          outline: xray ? `1px dashed ${palette.xray}` : undefined,
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div
          role="img"
          aria-label="GLITCH"
          className="relative font-mono font-bold text-4xl tracking-tighter cursor-default"
          style={{ color: palette.ink, boxShadow: xray ? `0 0 0 1px ${palette.xray}` : undefined, padding: '2px 8px' }}
        >
          <span className="relative inline-block">
            GLITCH
            {!isStopped && (
              <>
                <span
                  className="absolute top-0 left-0 opacity-70 animate-pulse motion-reduce:hidden"
                  aria-hidden="true"
                  style={{
                    color: palette.cyan,
                    clipPath: 'polygon(0 0, 100% 0, 100% 45%, 0 45%)',
                    transform: `translateX(-${intensity}px)`,
                  }}
                >
                  GLITCH
                </span>
                <span
                  className="absolute top-0 left-0 opacity-70 animate-pulse motion-reduce:hidden"
                  aria-hidden="true"
                  style={{
                    color: palette.amber,
                    clipPath: 'polygon(0 80%, 100% 20%, 100% 100%, 0 100%)',
                    transform: `translateX(${intensity}px)`,
                  }}
                >
                  GLITCH
                </span>
              </>
            )}
          </span>
        </div>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            minHeight: 44,
            padding: '0 10px',
            borderRadius: 8,
            outline: isFocus ? `3px solid ${palette.focus}` : undefined,
            outlineOffset: isFocus ? 2 : undefined,
            fontSize: 12,
            color: palette.muted,
          }}
        >
          <span
            aria-hidden="true"
            style={{
              width: 16,
              height: 16,
              borderRadius: 4,
              border: `2px solid ${palette.ink}`,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 11,
              fontWeight: 800,
              color: palette.ink,
            }}
          >
            {isStopped ? '✓' : ''}
          </span>
          <span>{state === 'reduced' ? 'prefers-reduced-motion: 静止' : isStopped ? '一時停止中' : '動きを一時停止'}</span>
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
            <span>aria-hidden="true" x2</span>
            <span>--intensity: {intensity}px</span>
            <span>pause control 44px</span>
          </div>
        )}
      </div>
    );
  },
  generateCode: (values) => {
    const intensity = clamp(values['intensity'], 2, 1, 10);
    return `<!-- Standalone HTML + CSS: paste into an HTML document -->
<label class="glitch-example">
  <input type="checkbox" aria-label="Pause animation">
  <span>Pause animation</span>
  <span class="glitch-text" role="img" aria-label="GLITCH" data-text="GLITCH">GLITCH</span>
</label>
<style>
.glitch-example { display: inline-grid; grid-template-columns: 24px minmax(0, 1fr); gap: 8px;
  align-items: center; max-width: 100%; min-height: 44px; color: #332200; font: 14px/1.5 system-ui, sans-serif; }
.glitch-example > input { width: 20px; height: 20px; margin: 0; accent-color: #332200; }
.glitch-example > input:focus-visible { outline: 2px solid #332200; outline-offset: 4px; }
.glitch-example > .glitch-text { grid-column: 1 / -1; }
.glitch-text { position: relative; display: inline-block; font: 800 2.5rem/1.2 monospace; color: #332200; }
.glitch-text::before, .glitch-text::after {
  content: attr(data-text); position: absolute; inset: 0; pointer-events: none;
}
.glitch-text::before { color: #66cdaa; clip-path: inset(0 0 55% 0);
  animation: glitch-left 1.5s ease-in-out infinite alternate; }
.glitch-text::after { color: #cd853f; clip-path: polygon(0 80%, 100% 20%, 100% 100%, 0 100%);
  animation: glitch-right 1.8s ease-in-out infinite alternate; }
@keyframes glitch-left { 0%, 100% { transform: translateX(-${intensity}px); opacity: .7; } 50% { transform: translateX(0); opacity: .4; } }
@keyframes glitch-right { 0%, 100% { transform: translateX(${intensity}px); opacity: .7; } 50% { transform: translateX(0); opacity: .4; } }
.glitch-example > input:checked ~ .glitch-text::before,
.glitch-example > input:checked ~ .glitch-text::after { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) { .glitch-text::before, .glitch-text::after { animation: none; transform: none; } }
</style>`;
  },
  generateCodes: generateGlitchTextCodes,
  generatePrompt: (values) => {
    const intensity = clamp(values['intensity'], 2, 1, 10);
    return [
      '【1. 目的とコンポーネント構造】',
      'CSSの clip-path と疑似要素（::before / ::after）で短い装飾見出しに映像の乱れ表現を加えるUIを実装してください。表示文字・data-text・aria-label を一致させ、装飾レイヤーは支援技術から除外すること。',
      '',
      '【2. デザイントークンと視覚仕様】',
      `CSSカスタムプロパティ（--intensity: ${intensity}px / --gl-ink / --gl-cyan / --gl-amber / --gl-focus）を定義し、Light / Dark 両対応にしてください。基準文字のコントラスト比は WCAG AA（4.5:1以上）を維持すること。`,
      '',
      '【3. インタラクションと全状態仕様】',
      `Active（左右 ${intensity}px の緩やかなずれ）/ Paused（チェックボックスで完全停止）/ Reduced Motion（装飾非表示で静止）/ Focus の4状態を用意してください。本文には使わず短い題字に限定します。`,
      '',
      '【4. レスポンシブ＆日本語組版条件】',
      '360px幅のスマートフォンでも文字サイズを clamp() で収めて横はみ出しゼロとし、一時停止チェックボックス行は min-height: 44px 以上を確保してください。',
      '',
      '【5. アクセシビリティ＆実装制約】',
      '「Pause animation」チェックボックスをキーボード操作・:focus-visible に対応させ、@media (prefers-reduced-motion: reduce) ではアニメーションと変形を無効化してください。光刺激に対する安全性は保証しない旨を明記し、外部ライブラリは不要です。',
    ].join('\n');
  },
};
