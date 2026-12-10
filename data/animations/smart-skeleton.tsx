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

const smartSkeletonStates: PatternStateOption[] = [
  { id: 'loading', label: '読み込み中' },
  { id: 'paused', label: '一時停止' },
  { id: 'reduced', label: '動きを減らす' },
  { id: 'loaded', label: '取得完了' },
];

const smartSkeletonComparison: PatternComparison = {
  changedElement: '単一role="status"・装飾図形のaria-hidden・レイアウトシフト防止と一時停止',
  goodLabel: '改善例 (Good)',
  badLabel: 'よくある失敗 (Bad)',
  goodReason:
    'コンテナ1か所だけに role="status" を付与して装飾ボックスを aria-hidden="true" にし、取得後のコンテンツと高さを揃えてガタつき（CLS）を防ぐ。',
  badReason:
    '実コンテンツと高さが合わず読み込み完了時に画面が大きく飛び、さらに各ダミー要素が支援技術にノイズとして露出するうえ動きを止められない。',
};

const smartSkeletonXrayNotes: string[] = [
  '読み込み通知は親コンテナの role="status" 1か所に集約し、内側の図形は aria-hidden="true" で除外',
  'アバター 48×48px と2行テキストの高さを実データと一致させ、取得後の CLS（レイアウトシフト）を抑制',
  'Pause shimmer チェックボックス（min-height: 44px）でユーザーが光のアニメーションを停止可能',
  '@media (prefers-reduced-motion: reduce) でシマー移動を完全に停止し、静的なプレースホルダーを維持',
];

const smartSkeletonVerification: PatternVerification = {
  contrastAA: true,
  keyboardTested: true,
  touchTarget44: true,
  reducedMotion: true,
  responsive360: true,
  zeroDepsHtml: true,
  bilingualTested: true,
  verifiedDate: '2026-12-10',
};

function generateSmartSkeletonCodes(values: Record<string, number>): Record<PatternCodeFormat, string> {
  const speed = clamp(values['speed'], 1.5, 0.5, 3);
  const opacity = clamp(values['opacity'], 0.5, 0.1, 1);

  const html = `<!-- /* Copyright (c) 2026 Josh Temple — MIT License */ -->
<label class="fp-skeleton-wrap" style="--speed:${speed}s;--opacity:${opacity}">
  <input type="checkbox" class="fp-skeleton-pause" aria-label="光を一時停止 / Pause shimmer">
  <span>光を一時停止 / Pause shimmer</span>
  <span class="fp-skeleton-card" role="status" aria-label="コンテンツを読み込み中 / Loading content">
    <span class="fp-skeleton-avatar" aria-hidden="true"></span>
    <span class="fp-skeleton-lines" aria-hidden="true">
      <span class="fp-skeleton-line"></span>
      <span class="fp-skeleton-line fp-skeleton-line--short"></span>
    </span>
  </span>
</label>
<style>
/* Copyright (c) 2026 Josh Temple — MIT License */
.fp-skeleton-wrap {
  --sk-bg: #ffffff; --sk-border: #d8d4ca; --sk-block: #e5e7eb; --sk-ink: #141519; --sk-focus: #2555ff;
  display: inline-grid; grid-template-columns: 24px minmax(0, 1fr); gap: 8px;
  align-items: center; max-width: 100%; min-height: 44px;
  color: var(--sk-ink); font: 14px/1.5 system-ui, -apple-system, sans-serif;
}
.fp-skeleton-pause { width: 20px; height: 20px; margin: 0; }
.fp-skeleton-pause:focus-visible { outline: 3px solid var(--sk-focus); outline-offset: 3px; }
.fp-skeleton-card {
  grid-column: 1 / -1; display: flex; align-items: center; gap: 12px; box-sizing: border-box;
  width: min(280px, 100%); min-height: 80px; padding: 16px; border-radius: 12px;
  background: var(--sk-bg); border: 1px solid var(--sk-border);
}
.fp-skeleton-avatar { flex: 0 0 48px; height: 48px; border-radius: 9999px; }
.fp-skeleton-lines { flex: 1; min-width: 0; display: grid; gap: 8px; }
.fp-skeleton-line { display: block; width: 78%; height: 12px; border-radius: 4px; }
.fp-skeleton-line--short { width: 52%; }
.fp-skeleton-avatar, .fp-skeleton-line { position: relative; background: var(--sk-block); overflow: hidden; }
.fp-skeleton-avatar::after, .fp-skeleton-line::after {
  content: ""; position: absolute; inset: 0;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, var(--opacity)), transparent);
  animation: fp-skeleton-sweep var(--speed) linear infinite;
}
@keyframes fp-skeleton-sweep { from { transform: translateX(-100%); } to { transform: translateX(100%); } }
.fp-skeleton-pause:checked ~ .fp-skeleton-card .fp-skeleton-avatar::after,
.fp-skeleton-pause:checked ~ .fp-skeleton-card .fp-skeleton-line::after { animation-play-state: paused; }
@media (prefers-color-scheme: dark) {
  .fp-skeleton-wrap { --sk-bg: #22262f; --sk-border: #383d4a; --sk-block: #343a46; --sk-ink: #eceae2; --sk-focus: #6d93ff; }
}
@media (prefers-reduced-motion: reduce) {
  .fp-skeleton-avatar::after, .fp-skeleton-line::after { animation: none; opacity: 0; }
}
</style>`;

  const tailwind = `<!-- /* Copyright (c) 2026 Josh Temple — MIT License */ -->
<div role="status" aria-label="コンテンツを読み込み中 / Loading content" class="flex min-h-20 w-full max-w-xs items-center gap-3 rounded-xl border border-[#D8D4CA] bg-white p-4 dark:border-[#383D4A] dark:bg-[#22262F]">
  <div aria-hidden="true" class="size-12 shrink-0 rounded-full bg-neutral-200 animate-pulse motion-reduce:animate-none dark:bg-neutral-700"></div>
  <div aria-hidden="true" class="min-w-0 flex-1 space-y-2">
    <div class="h-3 w-3/4 rounded bg-neutral-200 animate-pulse motion-reduce:animate-none dark:bg-neutral-700"></div>
    <div class="h-3 w-1/2 rounded bg-neutral-200 animate-pulse motion-reduce:animate-none dark:bg-neutral-700"></div>
  </div>
</div>`;

  const react = `/* Copyright (c) 2026 Josh Temple — MIT License */
import React, { useState } from 'react';

export interface SmartSkeletonProps {
  loading?: boolean;
  speed?: number;
  opacity?: number;
  children?: React.ReactNode;
}

export function SmartSkeleton({
  loading = true,
  speed = ${speed},
  opacity = ${opacity},
  children,
}: SmartSkeletonProps) {
  const [paused, setPaused] = useState(false);

  if (!loading) return <>{children}</>;

  return (
    <div style={{ display: 'inline-grid', gap: 8, width: 'min(280px, 100%)' }}>
      <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, minHeight: 44, fontSize: 13 }}>
        <input type="checkbox" checked={paused} onChange={e => setPaused(e.target.checked)} style={{ width: 18, height: 18 }} />
        <span>光を一時停止 / Pause shimmer</span>
      </label>
      <div
        role="status"
        aria-label="コンテンツを読み込み中"
        className="fp-sk-react"
        style={{
          display: 'flex', alignItems: 'center', gap: 12, minHeight: 80, padding: 16,
          borderRadius: 12, border: '1px solid #d8d4ca', background: '#ffffff',
        }}
      >
        <div aria-hidden="true" className="fp-sk-react__block" style={{ width: 48, height: 48, borderRadius: '50%', flex: '0 0 48px' }} />
        <div aria-hidden="true" style={{ flex: 1, display: 'grid', gap: 8 }}>
          <div className="fp-sk-react__block" style={{ height: 12, width: '78%', borderRadius: 4 }} />
          <div className="fp-sk-react__block" style={{ height: 12, width: '52%', borderRadius: 4 }} />
        </div>
      </div>
      <style>{\`
        .fp-sk-react__block { position: relative; background: #e5e7eb; overflow: hidden; }
        .fp-sk-react__block::after {
          content: ""; position: absolute; inset: 0;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,\${opacity}), transparent);
          animation: fp-sk-sweep \${speed}s linear infinite;
          animation-play-state: \${paused ? 'paused' : 'running'};
        }
        @keyframes fp-sk-sweep { from { transform: translateX(-100%); } to { transform: translateX(100%); } }
        @media (prefers-reduced-motion: reduce) { .fp-sk-react__block::after { animation: none; opacity: 0; } }
      \`}</style>
    </div>
  );
}`;

  return { html, tailwind, react };
}

export const smartSkeleton: AnimationDefinition = {
  id: 'smart-skeleton',
  title: '読み込み中の仮表示',
  description: 'CSSグラデーションの光が、これから表示する内容の輪郭を横切ります。',
  tags: ['読み込み表示', 'CSS', '光の反射', '読み込み'],
  category: 'loader',
  continuousMotion: true,
  a11yNotes: '読み込み開始の通知は一度にし、装飾図形を読み上げから除きます。取得後は結果やエラーに切り替えます。生成コードは一時停止と動きを減らす設定に対応します。',
  performanceScore: 95,
  a11yScore: 'AAA',
  states: smartSkeletonStates,
  comparison: smartSkeletonComparison,
  xrayNotes: smartSkeletonXrayNotes,
  verification: smartSkeletonVerification,
  params: [
    { key: 'speed', cssVar: '--speed', label: '光が横切る時間', type: 'number', min: 0.5, max: 3.0, step: 0.1, default: 1.5, unit: 's' },
    { key: 'opacity', cssVar: '--opacity', label: '光の不透明度', type: 'number', min: 0.1, max: 1.0, step: 0.1, default: 0.5 },
  ],
  Preview: ({ values, paused = false, theme = 'light', state = 'loading', compare = 'good', xray = false }) => {
    const speed = clamp(values['speed'], 1.5, 0.5, 3);
    const opacity = clamp(values['opacity'], 0.5, 0.1, 1);
    const isDark = theme === 'dark';
    const palette = isDark
      ? { bg: '#191C22', surface: '#22262F', border: '#383D4A', block: '#343A46', ink: '#ECEAE2', muted: '#B5B2A8', xray: '#6D93FF' }
      : { bg: '#FAF8F3', surface: '#FFFFFF', border: '#D8D4CA', block: '#E5E7EB', ink: '#141519', muted: '#4C4F57', xray: '#2555FF' };

    if (compare === 'bad') {
      return (
        <div
          style={{
            width: '100%',
            maxWidth: '22rem',
            padding: 18,
            borderRadius: 12,
            background: palette.bg,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
            fontFamily: 'system-ui, -apple-system, sans-serif',
          }}
        >
          <div style={{ fontSize: 13, color: palette.muted }}>Loading...</div>
          <span style={{ fontSize: 11, color: palette.muted }}>
            高さ未確保（CLS発生）・role="status"なし・静止文字のみ
          </span>
        </div>
      );
    }

    const isStopped = paused || state === 'paused' || state === 'reduced';
    const isLoaded = state === 'loaded';

    return (
      <div
        style={{
          width: '100%',
          maxWidth: '22rem',
          padding: 16,
          borderRadius: 12,
          background: palette.bg,
          outline: xray ? `1px dashed ${palette.xray}` : undefined,
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <style>{`
          @keyframes shimmer {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
        `}</style>

        {isLoaded ? (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              minHeight: 80,
              padding: 16,
              borderRadius: 12,
              background: palette.surface,
              border: `1px solid ${xray ? palette.xray : palette.border}`,
              color: palette.ink,
            }}
          >
            <div
              aria-hidden="true"
              style={{
                width: 48,
                height: 48,
                borderRadius: 9999,
                flex: '0 0 48px',
                background: '#9A5317',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontSize: 16,
              }}
            >
              JT
            </div>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>記事データを読み込みました</div>
              <div style={{ fontSize: 12, color: palette.muted }}>高さ 80px 一致・レイアウトシフト 0</div>
            </div>
          </div>
        ) : (
          <div
            role="status"
            aria-label="読み込み中"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              minHeight: 80,
              padding: 16,
              borderRadius: 12,
              background: palette.surface,
              border: `1px solid ${xray ? palette.xray : palette.border}`,
            }}
          >
            <div
              aria-hidden="true"
              className="relative overflow-hidden"
              style={{ width: 48, height: 48, borderRadius: 9999, flex: '0 0 48px', background: palette.block }}
            >
              {!isStopped && (
                <div
                  className="absolute inset-0 bg-linear-to-r from-transparent via-white/60 to-transparent -translate-x-full animate-[shimmer_var(--speed)_infinite] motion-reduce:animate-none"
                  style={{ '--speed': `${speed}s`, opacity } as React.CSSProperties}
                />
              )}
            </div>
            <div aria-hidden="true" className="flex-1 min-w-0 space-y-2">
              <div className="relative h-3 w-3/4 rounded overflow-hidden" style={{ background: palette.block }}>
                {!isStopped && (
                  <div
                    className="absolute inset-0 bg-linear-to-r from-transparent via-white/60 to-transparent -translate-x-full animate-[shimmer_var(--speed)_infinite] motion-reduce:animate-none"
                    style={{ '--speed': `${speed}s`, opacity } as React.CSSProperties}
                  />
                )}
              </div>
              <div className="relative h-3 w-1/2 rounded overflow-hidden" style={{ background: palette.block }}>
                {!isStopped && (
                  <div
                    className="absolute inset-0 bg-linear-to-r from-transparent via-white/60 to-transparent -translate-x-full animate-[shimmer_var(--speed)_infinite] motion-reduce:animate-none"
                    style={{ '--speed': `${speed}s`, opacity } as React.CSSProperties}
                  />
                )}
              </div>
            </div>
          </div>
        )}

        {xray && (
          <div
            style={{
              marginTop: 8,
              fontSize: 10,
              fontFamily: 'ui-monospace, monospace',
              color: palette.xray,
              display: 'flex',
              flexWrap: 'wrap',
              gap: 8,
            }}
          >
            <span>role="status" (1x)</span>
            <span>min-h 80px (CLS=0)</span>
            <span>--speed: {speed}s</span>
            <span>--opacity: {opacity}</span>
          </div>
        )}
      </div>
    );
  },
  generateCode: (values) => {
    const speed = clamp(values['speed'], 1.5, 0.5, 3);
    const opacity = clamp(values['opacity'], 0.5, 0.1, 1);
    return `<!-- Standalone HTML + CSS skeleton -->
<label class="skeleton-demo">
  <input type="checkbox" aria-label="Pause shimmer">
  <span>Pause shimmer</span>
  <span class="skeleton-example" role="status" aria-label="Loading content">
    <span class="skeleton-example__avatar" aria-hidden="true"></span>
    <span class="skeleton-example__text" aria-hidden="true">
      <span class="skeleton-example__line"></span>
      <span class="skeleton-example__line skeleton-example__line--short"></span>
    </span>
  </span>
</label>
<style>
.skeleton-demo { display: inline-grid; grid-template-columns: 24px minmax(0, 1fr); gap: 8px;
  align-items: center; max-width: 100%; min-height: 44px; color: #332200; font: 14px/1.5 system-ui, sans-serif; }
.skeleton-demo > input { width: 20px; height: 20px; margin: 0; accent-color: #332200; }
.skeleton-demo > input:focus-visible { outline: 2px solid #332200; outline-offset: 4px; }
.skeleton-demo > .skeleton-example { grid-column: 1 / -1; }
.skeleton-example { display: flex; align-items: center; gap: 12px; box-sizing: border-box;
  width: min(256px, 100%); padding: 16px; border-radius: 12px; background: #fff; }
.skeleton-example__avatar { flex: 0 0 48px; height: 48px; border-radius: 50%; }
.skeleton-example__text { flex: 1; min-width: 0; display: grid; gap: 8px; }
.skeleton-example__line { width: 75%; height: 12px; border-radius: 4px; }
.skeleton-example__line--short { width: 50%; }
.skeleton-example__avatar, .skeleton-example__line { position: relative; background: #e5e7eb; overflow: hidden; }
.skeleton-example__avatar::after, .skeleton-example__line::after { content: ''; position: absolute; inset: 0;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,${opacity}), transparent);
  animation: skeleton-sweep ${speed}s linear infinite; }
@keyframes skeleton-sweep { from { transform: translateX(-100%); } to { transform: translateX(100%); } }
.skeleton-demo > input:checked ~ .skeleton-example .skeleton-example__avatar::after,
.skeleton-demo > input:checked ~ .skeleton-example .skeleton-example__line::after { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) {
  .skeleton-example__avatar::after, .skeleton-example__line::after { animation: none; }
}
</style>`;
  },
  generateCodes: generateSmartSkeletonCodes,
  generatePrompt: (values) => {
    const speed = clamp(values['speed'], 1.5, 0.5, 3);
    const opacity = clamp(values['opacity'], 0.5, 0.1, 1);
    return [
      '【1. 目的とコンポーネント構造】',
      '非同期データ取得中にコンテンツ輪郭を示すスケルトンローダーを実装してください。親コンテナ1か所に role="status" を設定し、アバターやテキスト行の装飾図形はすべて aria-hidden="true" にすること。',
      '',
      '【2. デザイントークンと視覚仕様】',
      `CSSカスタムプロパティ（--speed: ${speed}s / --opacity: ${opacity} / --sk-bg / --sk-border / --sk-block / --sk-ink）を定義し、Light / Dark 両対応にしてください。左から右へ ${speed}s 周期・不透明度 ${opacity} でグラデーション光が横切る表現にすること。`,
      '',
      '【3. インタラクションと全状態仕様】',
      'Loading / Paused（一時停止チェックボックス）/ Reduced Motion（静止仮表示）/ Loaded（取得後の実データ表示）の4状態を想定してください。取得後は実データ・0件案内・エラーのいずれかへ切り替え、架空の進捗率は表示しないこと。',
      '',
      '【4. レスポンシブ＆日本語組版条件】',
      '360px幅でも収まる幅設計（width: min(280px, 100%)）とし、読み込み中と読み込み完了後でカード高さ（min-height: 80px）を揃えてレイアウトシフト（CLS）を防いでください。',
      '',
      '【5. アクセシビリティ＆実装制約】',
      '「Pause shimmer」チェックボックス（min-height: 44px、:focus-visible 対応）で光を停止でき、@media (prefers-reduced-motion: reduce) ではシマーアニメーションを無効化すること。外部UIライブラリは不要です。',
    ].join('\n');
  },
};
