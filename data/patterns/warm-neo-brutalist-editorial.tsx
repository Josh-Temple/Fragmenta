import React from 'react';
import type {
  PatternCodeFormat,
  PatternComparison,
  PatternDefinition,
  PatternStateOption,
  PatternVerification,
} from '../../types';

const clamp = (value: number, fallback: number, min: number, max: number) =>
  Number.isFinite(value) ? Math.max(min, Math.min(max, value)) : fallback;

const defaults = {
  radius: 22,
  border: 3,
  shadow: 8,
  spacing: 18,
};

const sample = {
  heading: 'Make the next step easy to understand.',
  body: 'Use one clear heading, a short explanation, and a label that describes the action. Give supporting details less visual weight.',
  japanese: '見出しで話題を示し、本文で理由を伝えます。色だけに頼らず、言葉と配置でも情報の違いを表しましょう。',
};

const warmEditorialStates: PatternStateOption[] = [
  { id: 'default', label: '標準カード' },
  { id: 'focus', label: '操作フォーカス' },
  { id: 'compact', label: '狭幅 (360px)' },
];

const warmEditorialComparison: PatternComparison = {
  changedElement: '装飾の強弱整理・WCAG AAコントラスト・狭幅での影と余白の自動縮小',
  goodLabel: '改善例 (Good)',
  badLabel: 'よくある失敗 (Bad)',
  goodReason:
    '太い枠とハードシャドウを主カード1つに絞り、本文のコントラストと行間を保つうえ、480px以下では影と余白を安全に縮めて横はみ出しを防ぐ。',
  badReason:
    'すべての要素に極太枠と原色蛍光背景・大きな影を重ねて視線が散り、スマホ幅では影が右端からはみ出して本文も読みづらい。',
};

const warmEditorialXrayNotes: string[] = [
  '4つのデザインパラメータ（--editorial-radius / border / shadow / spacing）をカード単位でスコープ',
  '強い輪郭線とオフセット影は主カードに限定し、本文の可読性（line-height: 1.7）を最優先',
  '480px以下で padding と shadow を calc() で自動縮小し、shadow=0 の設定値も破綻せず保持',
  '差し色バッジに枠線と高コントラスト文字を併用し、色覚に依存しない情報階層を実現',
];

const warmEditorialVerification: PatternVerification = {
  contrastAA: true,
  keyboardTested: true,
  touchTarget44: true,
  reducedMotion: true,
  responsive360: true,
  zeroDepsHtml: true,
  bilingualTested: true,
  verifiedDate: '2026-12-10',
};

function generateWarmEditorialCodes(values: Record<string, number>): Record<PatternCodeFormat, string> {
  const radius = clamp(values.radius, defaults.radius, 8, 32);
  const border = clamp(values.border, defaults.border, 1, 5);
  const shadow = clamp(values.shadow, defaults.shadow, 0, 14);
  const spacing = clamp(values.spacing, defaults.spacing, 10, 28);

  const html = `<!-- /* Copyright (c) 2026 Josh Temple — MIT License */ -->
<article class="fp-warm-card" lang="en" style="--editorial-radius:${radius}px;--editorial-border:${border}px;--editorial-shadow:${shadow}px;--editorial-spacing:${spacing}px;">
  <div class="fp-warm-card__top">
    <p class="fp-warm-card__meta">DESIGN NOTE · EN / JA</p>
    <span class="fp-warm-card__badge">STYLE</span>
  </div>
  <h2>${sample.heading}</h2>
  <p>${sample.body}</p>
  <p lang="ja">${sample.japanese}</p>
</article>
<style>
/* Copyright (c) 2026 Josh Temple — MIT License */
.fp-warm-card {
  --surface: #fffdf7;
  --ink: #211b17;
  --accent-green: #b8e6a3;
  box-sizing: border-box;
  max-width: 100%;
  padding: var(--editorial-spacing);
  font: 1rem/1.7 system-ui, -apple-system, sans-serif;
  overflow-wrap: anywhere;
  color: var(--ink);
  background: var(--surface);
  border: var(--editorial-border) solid var(--ink);
  border-radius: var(--editorial-radius);
  box-shadow: var(--editorial-shadow) var(--editorial-shadow) 0 var(--ink);
}
.fp-warm-card__top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 12px; }
.fp-warm-card__meta { margin: 0; font: 700 0.75rem/1.4 ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: 0.08em; }
.fp-warm-card__badge {
  display: inline-block; padding: 0.2em 0.65em; border: 1.5px solid var(--ink); border-radius: 999px;
  background: var(--accent-green); color: #211b17; font: 700 0.7rem/1.2 ui-monospace, monospace; letter-spacing: 0.08em;
}
.fp-warm-card h2 { margin: 0 0 10px; font: 800 clamp(1.35rem, 4vw, 2.2rem)/1.15 system-ui, sans-serif; letter-spacing: -0.03em; }
.fp-warm-card p { margin: 0 0 10px; max-width: 65ch; }
@media (max-width: 480px) {
  .fp-warm-card {
    padding: max(8px, calc(var(--editorial-spacing) - 4px));
    box-shadow: max(0px, calc(var(--editorial-shadow) - 3px)) max(0px, calc(var(--editorial-shadow) - 3px)) 0 var(--ink);
  }
}
@media (prefers-color-scheme: dark) {
  .fp-warm-card { --surface: #22262f; --ink: #eceae2; --accent-green: #86efac; }
}
</style>`;

  const tailwind = `<!-- /* Copyright (c) 2026 Josh Temple — MIT License */ -->
<article
  lang="en"
  class="box-border max-w-full rounded-[${radius}px] border-[${border}px] border-[#211B17] bg-[#FFFDF7] p-[${spacing}px] text-[#211B17] shadow-[${shadow}px_${shadow}px_0_#211B17] [overflow-wrap:anywhere] dark:border-[#ECEAE2] dark:bg-[#22262F] dark:text-[#ECEAE2] dark:shadow-[${shadow}px_${shadow}px_0_#ECEAE2]"
>
  <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
    <p class="font-mono text-xs font-bold tracking-wider">DESIGN NOTE · EN / JA</p>
    <span class="rounded-full border border-[#211B17] bg-[#B8E6A3] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#211B17]">STYLE</span>
  </div>
  <h2 class="mb-2 text-2xl font-extrabold leading-tight tracking-tight">${sample.heading}</h2>
  <p class="mb-2 max-w-[65ch] text-base leading-relaxed">${sample.body}</p>
  <p lang="ja" class="max-w-[65ch] text-base leading-relaxed">${sample.japanese}</p>
</article>`;

  const react = `/* Copyright (c) 2026 Josh Temple — MIT License */
import React from 'react';

export interface WarmBrutalistCardProps {
  radius?: number;
  border?: number;
  shadow?: number;
  spacing?: number;
  meta?: string;
  badge?: string;
  heading?: string;
  children?: React.ReactNode;
}

export function WarmBrutalistCard({
  radius = ${radius},
  border = ${border},
  shadow = ${shadow},
  spacing = ${spacing},
  meta = 'DESIGN NOTE · EN / JA',
  badge = 'STYLE',
  heading = '${sample.heading}',
  children,
}: WarmBrutalistCardProps) {
  return (
    <article
      lang="en"
      style={{
        boxSizing: 'border-box',
        maxWidth: '100%',
        padding: spacing,
        borderRadius: radius,
        border: \`\${border}px solid #211b17\`,
        background: '#fffdf7',
        color: '#211b17',
        boxShadow: \`\${shadow}px \${shadow}px 0 #211b17\`,
        overflowWrap: 'anywhere',
      }}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 12 }}>
        <p style={{ margin: 0, fontFamily: 'ui-monospace, monospace', fontSize: 12, fontWeight: 700, letterSpacing: '0.08em' }}>{meta}</p>
        <span style={{ padding: '2px 10px', borderRadius: 999, border: '1.5px solid #211b17', background: '#b8e6a3', fontFamily: 'ui-monospace, monospace', fontSize: 11, fontWeight: 700 }}>
          {badge}
        </span>
      </div>
      <h2 style={{ margin: '0 0 10px', fontSize: 'clamp(1.35rem, 4vw, 2rem)', fontWeight: 800, lineHeight: 1.15, letterSpacing: '-0.03em' }}>{heading}</h2>
      {children ?? (
        <>
          <p style={{ margin: '0 0 10px', lineHeight: 1.7 }}>${sample.body}</p>
          <p lang="ja" style={{ margin: 0, lineHeight: 1.7 }}>${sample.japanese}</p>
        </>
      )}
    </article>
  );
}`;

  return { html, tailwind, react };
}

export const warmNeoBrutalistEditorial: PatternDefinition = {
  id: 'warm-neo-brutalist-editorial',
  title: '太い枠と影で見せる記事',
  description:
    '暖色の紙面に太字の見出し、等幅の補足情報、厚い輪郭線、ずらした影を組み合わせます。落ち着いた差し色と広い余白で強弱を付けます。',
  kind: 'style',
  category: 'style',
  tags: ['記事', 'ネオブルータリズム', '暖色', '輪郭線', 'ずらした影', 'CSS'],
  performanceScore: 100,
  a11yScore: 'AA',
  states: warmEditorialStates,
  comparison: warmEditorialComparison,
  xrayNotes: warmEditorialXrayNotes,
  verification: warmEditorialVerification,
  performanceNotes:
    '静的なCSSで表示します。大きくずらした影や装飾の枠は、一部の要素に絞ります。',
  a11yNotes:
    '本文のコントラストとフォーカス表示を保ち、状態は差し色以外の手掛かりでも伝えます。',
  responsiveNotes:
    '狭い画面では枠、影、外側の余白を少し減らし、情報の優先順位と読み順を保ちます。',
  source: {
    label: 'Editorial style study — provenance pending',
    note: 'The project describes this as synthesized from general visual characteristics, but authorship, source materials, sample prose rights, and permission for reuse have not been independently verified.',
  },
  params: [
    { key: 'radius', cssVar: '--pattern-radius', label: '角の丸み', type: 'number', min: 8, max: 32, step: 1, default: defaults.radius, unit: 'px' },
    { key: 'border', cssVar: '--pattern-border', label: '枠線の太さ', type: 'number', min: 1, max: 5, step: 1, default: defaults.border, unit: 'px' },
    { key: 'shadow', cssVar: '--pattern-shadow', label: '影のずれ', type: 'number', min: 0, max: 14, step: 1, default: defaults.shadow, unit: 'px' },
    { key: 'spacing', cssVar: '--pattern-spacing', label: '内側の余白', type: 'number', min: 10, max: 28, step: 1, default: defaults.spacing, unit: 'px' },
  ],
  Preview: ({ values, theme = 'light', state = 'default', compare = 'good', xray = false }) => {
    const radius = clamp(values.radius, defaults.radius, 8, 32);
    const border = clamp(values.border, defaults.border, 1, 5);
    const shadow = clamp(values.shadow, defaults.shadow, 0, 14);
    const spacing = clamp(values.spacing, defaults.spacing, 10, 28);

    const isDark = theme === 'dark';
    const palette = isDark
      ? {
          paper: '#191C22',
          surface: '#22262F',
          ink: '#ECEAE2',
          muted: '#B5B2A8',
          accentOrange: '#F9735B',
          accentGreen: '#86EFAC',
          badgeInk: '#141519',
          focus: '#6D93FF',
          xray: '#6D93FF',
        }
      : {
          paper: '#FFF3D9',
          surface: '#FFFDF7',
          ink: '#211B17',
          muted: '#57504A',
          accentOrange: '#F45B3F',
          accentGreen: '#B8E6A3',
          badgeInk: '#211B17',
          focus: '#2555FF',
          xray: '#2555FF',
        };

    if (compare === 'bad') {
      return (
        <div
          style={{
            width: '100%',
            maxWidth: 270,
            padding: 12,
            background: '#ff0',
            color: '#ff00aa',
            border: '5px solid #000',
            boxShadow: '12px 12px 0 #00ff00',
            fontFamily: 'system-ui, -apple-system, sans-serif',
          }}
        >
          <div style={{ fontWeight: 900, fontSize: 16 }}>刺激が強すぎる配色と過剰な影</div>
          <p style={{ margin: '6px 0 0', fontSize: 12 }}>
            蛍光背景と低コントラスト文字・過大な影で本文が読めず狭幅ではみ出す。
          </p>
        </div>
      );
    }

    const isCompact = state === 'compact';
    const isFocus = state === 'focus';
    const effectiveShadow = isCompact ? Math.max(0, shadow - 3) : shadow;
    const effectiveSpacing = isCompact ? Math.max(10, spacing - 4) : spacing;

    return (
      <div
        className="w-full font-display"
        style={{
          maxWidth: isCompact ? 270 : 320,
          background: palette.paper,
          color: palette.ink,
          padding: effectiveSpacing,
          borderRadius: Math.max(10, radius - 4),
          outline: xray ? `1px dashed ${palette.xray}` : undefined,
        }}
      >
        <div className="flex items-center justify-between gap-3 mb-4">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-[0.18em]" style={{ color: palette.muted }}>
              Pattern 01
            </div>
            <div className="text-[18px] font-black leading-none mt-1">Interface Notes</div>
          </div>
          <button
            type="button"
            aria-label="記事アクション"
            className="min-w-11 min-h-11 rounded-full flex items-center justify-center font-black"
            style={{
              border: `${border}px solid ${palette.ink}`,
              background: palette.surface,
              color: palette.ink,
              outline: isFocus ? `3px solid ${palette.focus}` : undefined,
              outlineOffset: isFocus ? 2 : undefined,
            }}
          >
            +
          </button>
        </div>

        <div className="mb-4">
          <div className="text-[10px] font-mono mb-1" style={{ color: palette.muted }}>
            STYLE / EDITORIAL
          </div>
          <div className="text-[26px] font-black leading-[0.98] tracking-[-0.04em]">
            Warm web
            <br />
            hierarchy
          </div>
          <div className="mt-2 h-2 w-16 rounded-full" style={{ background: palette.accentOrange }} />
        </div>

        <div
          style={{
            background: palette.surface,
            padding: Math.max(12, effectiveSpacing - 3),
            border: `${border}px solid ${palette.ink}`,
            borderRadius: radius,
            boxShadow: `${effectiveShadow}px ${effectiveShadow}px 0 ${palette.ink}`,
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="text-[10px] font-mono font-bold">DESIGN NOTE · EN / JA</div>
            <div
              className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold"
              style={{
                border: `1.5px solid ${palette.ink}`,
                background: palette.accentGreen,
                color: palette.badgeInk,
              }}
            >
              STYLE
            </div>
          </div>
          <div className="text-[16px] font-black leading-tight">{sample.heading}</div>
          <p className="text-[13px] leading-relaxed mt-2 font-body">{sample.body}</p>
          <p lang="ja" className="text-[13px] leading-relaxed mt-3 font-body">{sample.japanese}</p>
        </div>

        {xray && (
          <div
            style={{
              marginTop: 10,
              fontSize: 10,
              fontFamily: 'ui-monospace, monospace',
              color: palette.xray,
              display: 'flex',
              flexWrap: 'wrap',
              gap: 8,
            }}
          >
            <span>r:{radius}px</span>
            <span>b:{border}px</span>
            <span>sh:{effectiveShadow}px</span>
            <span>pad:{effectiveSpacing}px</span>
          </div>
        )}
      </div>
    );
  },
  generateCode: (values) => {
    const radius = values.radius ?? defaults.radius;
    const border = values.border ?? defaults.border;
    const shadow = values.shadow ?? defaults.shadow;
    const spacing = values.spacing ?? defaults.spacing;

    return `<!-- HTML -->
<article class="editorial-card" lang="en" style="--editorial-radius: ${radius}px; --editorial-border: ${border}px; --editorial-shadow: ${shadow}px; --editorial-spacing: ${spacing}px;">
  <p class="meta">DESIGN NOTE · EN / JA</p>
  <span class="badge">STYLE</span>
  <h2>${sample.heading}</h2>
  <p>${sample.body}</p>
  <p lang="ja">${sample.japanese}</p>
</article>

<style>
/* CSS */
.editorial-card {
  --paper: #fff3d9;
  --surface: #fffdf7;
  --ink: #211b17;
  --accent-orange: #f45b3f;
  --accent-green: #b8e6a3;
}

.editorial-card {
  box-sizing: border-box;
  max-width: 100%;
  padding: var(--editorial-spacing);
  font: 1rem/1.7 system-ui, sans-serif;
  overflow-wrap: anywhere;
  color: var(--ink);
  background: var(--surface);
  border: var(--editorial-border) solid var(--ink);
  border-radius: var(--editorial-radius);
  box-shadow: var(--editorial-shadow) var(--editorial-shadow) 0 var(--ink);
}

.editorial-card h2 {
  font: 800 clamp(1.5rem, 4vw, 2.8rem)/1.1 system-ui, sans-serif;
  letter-spacing: -0.04em;
}

.editorial-card .meta,
.editorial-card .badge {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  letter-spacing: 0.08em;
}

.editorial-card .badge {
  display: inline-block;
  padding: 0.2em 0.6em;
  border: 1px solid var(--ink);
  border-radius: 999px;
  background: var(--accent-green);
}

@media (max-width: 480px) {
  .editorial-card {
    padding: max(8px, calc(var(--editorial-spacing) - 4px));
    box-shadow: max(0px, calc(var(--editorial-shadow) - 3px)) max(0px, calc(var(--editorial-shadow) - 3px)) 0 var(--ink);
  }
}
</style>`;
  },
  generateCodes: generateWarmEditorialCodes,
  generatePrompt: (values) => {
    const radius = clamp(values.radius, defaults.radius, 8, 32);
    const border = clamp(values.border, defaults.border, 1, 5);
    const shadow = clamp(values.shadow, defaults.shadow, 0, 14);
    const spacing = clamp(values.spacing, defaults.spacing, 10, 28);

    return [
      '【1. 目的とコンポーネント構造】',
      '暖色紙面と太い輪郭線・オフセット影で構成するネオブルータリズム調の記事カード（<article>）を実装してください。等幅メタ情報・バッジ・見出し・英語段落・日本語段落（lang="ja"）で構成すること。',
      '',
      '【2. デザイントークンと視覚仕様】',
      `CSSカスタムプロパティ（--editorial-radius: ${radius}px / --editorial-border: ${border}px / --editorial-shadow: ${shadow}px / --editorial-spacing: ${spacing}px / --surface / --ink / --accent-green）を定義し、Light / Dark 両対応かつ WCAG AA（4.5:1以上）を満たすこと。`,
      '',
      '【3. インタラクションと全状態仕様】',
      '標準カード / 操作ボタンフォーカス（44×44px・:focus-visible）/ 狭幅コンパクト表示の3状態を設計してください。太い枠とハードシャドウは主カードに絞り、第三者のブランド・文章・ロゴは流用しないこと。',
      '',
      '【4. レスポンシブ＆日本語組版条件】',
      '480px以下では padding と shadow を max(0px, calc(...)) で縮小し、shadow=0 の場合も破綻しないこと。360px幅で横はみ出しゼロ、line-height: 1.7、overflow-wrap: anywhere を指定してください。',
      '',
      '【5. アクセシビリティ＆実装制約】',
      '補足情報やバッジのCSSをカード内へ厳密にスコープし、色だけでなく枠線とラベルテキストでも情報を伝達すること。外部UIライブラリは不要です。',
    ].join('\n');
  },
};
