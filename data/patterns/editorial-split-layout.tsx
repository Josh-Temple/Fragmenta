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
  rail: 34,
  gap: 16,
  rule: 2,
};

const sample = {
  heading: 'Give the main argument most of the width.',
  introduction: 'Keep the central explanation in the reading column. Use the rail for context that helps readers interpret it without interrupting the argument.',
  japanese: '本文には結論と理由を置きます。補足情報は脇にまとめ、小さな画面では本文の前に並べます。',
  closing: 'Read the page in source order. Check long headings and real paragraphs before replacing the sample with your own material.',
};

const editorialSplitStates: PatternStateOption[] = [
  { id: 'desktop', label: '2段組み (広幅)' },
  { id: 'stacked', label: '1段組み (狭幅)' },
  { id: 'long-text', label: '長文折り返し' },
];

const editorialSplitComparison: PatternComparison = {
  changedElement: 'minmax(0, 1fr)・DOM読み順一致・狭幅での1段＋横罫フォールバック',
  goodLabel: '改善例 (Good)',
  badLabel: 'よくある失敗 (Bad)',
  goodReason:
    'minmax(0, 1fr) と overflow-wrap: anywhere で長い見出しやURLでも横はみ出しを防ぎ、640px以下では補足列を本文上の1段に畳んで可読性を保つ。',
  badReason:
    '狭い画面でも2段組みを強制したため補足列が1文字幅に潰れ、さらに CSS order で視覚順だけ入れ替えて読み上げ順とズレてしまう。',
};

const editorialSplitXrayNotes: string[] = [
  'grid-template-columns: var(--rail-width) minmax(0, 1fr) で本文列の最小幅崩壊・横はみ出しを防止',
  'DOM順序は <aside>（補足）→ <article>（本文）の自然な読み順を維持し、CSS order での逆転を回避',
  '@media (max-width: 640px) で1段組みへ切り替え、縦罫（border-left）を横罫（border-top）へ置換',
  '本文段落に max-width: 65ch と overflow-wrap: anywhere を指定して日英混植の可読性を確保',
];

const editorialSplitVerification: PatternVerification = {
  contrastAA: true,
  keyboardTested: true,
  touchTarget44: true,
  reducedMotion: true,
  responsive360: true,
  zeroDepsHtml: true,
  bilingualTested: true,
  verifiedDate: '2026-12-10',
};

function generateEditorialSplitCodes(values: Record<string, number>): Record<PatternCodeFormat, string> {
  const rail = clamp(values.rail, defaults.rail, 24, 44);
  const gap = clamp(values.gap, defaults.gap, 8, 28);
  const rule = clamp(values.rule, defaults.rule, 1, 4);

  const html = `<!-- /* Copyright (c) 2026 Josh Temple — MIT License */ -->
<section class="fp-editorial-split" lang="en" style="--rail-width:${rail}%;--column-gap:${gap}px;--rule-width:${rule}px;">
  <aside class="fp-editorial-split__rail">
    <p class="fp-editorial-split__meta">FIELD NOTE / 07</p>
    <p>Use this rail for dates, labels, sources, or navigation cues.</p>
  </aside>
  <article class="fp-editorial-split__body">
    <h2>${sample.heading}</h2>
    <p>${sample.introduction}</p>
    <p lang="ja">${sample.japanese}</p>
    <p>${sample.closing}</p>
  </article>
</section>
<style>
/* Copyright (c) 2026 Josh Temple — MIT License */
.fp-editorial-split {
  --es-bg: #fbf4e6; --es-ink: #23201d; --es-muted: #57524a;
  display: grid;
  grid-template-columns: var(--rail-width) minmax(0, 1fr);
  gap: var(--column-gap);
  align-items: start;
  box-sizing: border-box;
  max-width: 100%;
  padding: 20px;
  background: var(--es-bg);
  color: var(--es-ink);
  font: 1rem/1.7 system-ui, -apple-system, sans-serif;
  overflow-wrap: anywhere;
}
.fp-editorial-split > * { min-width: 0; }
.fp-editorial-split h2 { margin: 0 0 0.75rem; font-size: clamp(1.35rem, 3vw, 1.9rem); line-height: 1.3; }
.fp-editorial-split p { margin: 0 0 0.75rem; max-width: 65ch; }
.fp-editorial-split__body { padding-left: 1rem; border-left: var(--rule-width) solid currentColor; }
.fp-editorial-split__rail { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.8125rem; color: var(--es-muted); }
.fp-editorial-split__meta { font-weight: 700; letter-spacing: 0.12em; color: var(--es-ink); }
@media (max-width: 640px) {
  .fp-editorial-split { grid-template-columns: 1fr; }
  .fp-editorial-split__body { padding-left: 0; padding-top: 1rem; border-left: 0; border-top: var(--rule-width) solid currentColor; }
}
@media (prefers-color-scheme: dark) {
  .fp-editorial-split { --es-bg: #191c22; --es-ink: #eceae2; --es-muted: #b5b2a8; }
}
</style>`;

  const tailwind = `<!-- /* Copyright (c) 2026 Josh Temple — MIT License */ -->
<section lang="en" class="grid max-w-full grid-cols-1 items-start gap-[${gap}px] bg-[#FBF4E6] p-5 text-[#23201D] [overflow-wrap:anywhere] sm:grid-cols-[${rail}%_minmax(0,1fr)] dark:bg-[#191C22] dark:text-[#ECEAE2]">
  <aside class="min-w-0 font-mono text-xs leading-relaxed text-[#57524A] dark:text-[#B5B2A8]">
    <p class="font-bold tracking-widest text-[#23201D] dark:text-[#ECEAE2]">FIELD NOTE / 07</p>
    <p class="mt-2">Use this rail for dates, labels, sources, or navigation cues.</p>
  </aside>
  <article class="min-w-0 border-t-[${rule}px] border-current pt-4 sm:border-t-0 sm:border-l-[${rule}px] sm:pt-0 sm:pl-4">
    <h2 class="mb-3 text-xl font-black leading-snug">${sample.heading}</h2>
    <p class="mb-3 max-w-[65ch] text-base leading-relaxed">${sample.introduction}</p>
    <p lang="ja" class="max-w-[65ch] text-base leading-relaxed">${sample.japanese}</p>
  </article>
</section>`;

  const react = `/* Copyright (c) 2026 Josh Temple — MIT License */
import React from 'react';

export interface EditorialSplitLayoutProps {
  railWidth?: number;
  gap?: number;
  ruleWidth?: number;
  meta?: string;
  railNote?: string;
  heading?: string;
  children?: React.ReactNode;
}

export function EditorialSplitLayout({
  railWidth = ${rail},
  gap = ${gap},
  ruleWidth = ${rule},
  meta = 'FIELD NOTE / 07',
  railNote = 'Use this rail for dates, labels, sources, or navigation cues.',
  heading = '${sample.heading}',
  children,
}: EditorialSplitLayoutProps) {
  return (
    <>
      <section
        className="fp-es-react"
        style={{
          ['--rail-width' as string]: \`\${railWidth}%\`,
          ['--column-gap' as string]: \`\${gap}px\`,
          ['--rule-width' as string]: \`\${ruleWidth}px\`,
        }}
      >
        <aside className="fp-es-react__rail">
          <p style={{ fontWeight: 700, letterSpacing: '0.12em', margin: '0 0 8px' }}>{meta}</p>
          <p style={{ margin: 0 }}>{railNote}</p>
        </aside>
        <article className="fp-es-react__body">
          <h2 style={{ margin: '0 0 12px', fontSize: 'clamp(1.35rem, 3vw, 1.9rem)', lineHeight: 1.3 }}>{heading}</h2>
          {children ?? (
            <>
              <p style={{ maxWidth: '65ch' }}>${sample.introduction}</p>
              <p lang="ja" style={{ maxWidth: '65ch' }}>${sample.japanese}</p>
            </>
          )}
        </article>
      </section>
      <style>{\`
        .fp-es-react { display: grid; grid-template-columns: var(--rail-width) minmax(0, 1fr); gap: var(--column-gap); align-items: start; max-width: 100%; overflow-wrap: anywhere; }
        .fp-es-react > * { min-width: 0; }
        .fp-es-react__rail { font-family: ui-monospace, monospace; font-size: 0.8125rem; }
        .fp-es-react__body { padding-left: 1rem; border-left: var(--rule-width) solid currentColor; }
        @media (max-width: 640px) {
          .fp-es-react { grid-template-columns: 1fr; }
          .fp-es-react__body { padding-left: 0; padding-top: 1rem; border-left: 0; border-top: var(--rule-width) solid currentColor; }
        }
      \`}</style>
    </>
  );
}`;

  return { html, tailwind, react };
}

export const editorialSplitLayout: PatternDefinition = {
  id: 'editorial-split-layout',
  title: '本文と補足を分ける段組み',
  description:
    '細い列に日付や出典を置き、広い列に本文を載せます。狭い画面では一段に切り替わります。',
  kind: 'layout',
  category: 'layout',
  tags: ['記事', 'レイアウト', 'グリッド', '画面幅への対応', '読書', 'CSS'],
  performanceScore: 100,
  a11yScore: 'AA',
  states: editorialSplitStates,
  comparison: editorialSplitComparison,
  xrayNotes: editorialSplitXrayNotes,
  verification: editorialSplitVerification,
  performanceNotes:
    'CSS Gridで配置し、JavaScriptでの再配置は行いません。飾り罫や背景効果の負荷を抑えます。',
  a11yNotes:
    'DOMの順序を読み順に合わせ、重要な内容をCSSで見出しや補足情報より先に並べ替えないでください。',
  responsiveNotes:
    '狭い画面では補足情報を本文の上に置く一段組みにして、補足の列が細くなりすぎるのを防ぎます。',
  source: {
    label: 'Editorial layout study — provenance pending',
    note: 'The project describes this as a general editorial layout, but authorship, source materials, bilingual sample prose rights, and permission for reuse have not been independently verified.',
  },
  params: [
    { key: 'rail', cssVar: '--rail-width', label: '補足の列幅', type: 'number', min: 24, max: 44, step: 1, default: defaults.rail, unit: '%' },
    { key: 'gap', cssVar: '--column-gap', label: '列の間隔', type: 'number', min: 8, max: 28, step: 1, default: defaults.gap, unit: 'px' },
    { key: 'rule', cssVar: '--rule-width', label: '区切り線の太さ', type: 'number', min: 1, max: 4, step: 1, default: defaults.rule, unit: 'px' },
  ],
  Preview: ({ values, theme = 'light', state = 'desktop', compare = 'good', xray = false }) => {
    const rail = clamp(values.rail, defaults.rail, 24, 44);
    const gap = clamp(values.gap, defaults.gap, 8, 28);
    const rule = clamp(values.rule, defaults.rule, 1, 4);
    const isDark = theme === 'dark';
    const palette = isDark
      ? { bg: '#191C22', ink: '#ECEAE2', muted: '#B5B2A8', border: '#383D4A', pillBg: '#3D2B1A', pillInk: '#F4A261', xray: '#6D93FF' }
      : { bg: '#FBF4E6', ink: '#23201D', muted: '#57524A', border: 'rgba(35,32,29,0.14)', pillBg: 'rgba(244,162,97,0.35)', pillInk: '#23201D', xray: '#2555FF' };

    if (compare === 'bad') {
      return (
        <div
          style={{
            width: '100%',
            maxWidth: 300,
            padding: 14,
            background: palette.bg,
            color: palette.ink,
            border: `1px solid ${palette.border}`,
            fontFamily: 'system-ui, -apple-system, sans-serif',
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '64px 1fr', gap: 6 }}>
            <aside style={{ fontSize: 10, color: palette.muted, wordBreak: 'break-all' }}>
              DATE:2026-12-10_SOURCE_METADATA_LONG
            </aside>
            <article style={{ fontSize: 11, borderLeft: '1px solid currentColor', paddingLeft: 6 }}>
              狭幅でも無理に2段組みを維持し、補足列が縦長に潰れて読みづらい。
            </article>
          </div>
        </div>
      );
    }

    const isStacked = state === 'stacked';
    const isLong = state === 'long-text';

    return (
      <div
        className="w-full font-display"
        style={{
          maxWidth: isStacked ? 310 : 460,
          background: palette.bg,
          color: palette.ink,
          padding: 16,
          border: `1px solid ${xray ? palette.xray : palette.border}`,
          overflowWrap: 'anywhere',
        }}
      >
        <div
          className="flex items-end justify-between gap-3 pb-3 mb-4"
          style={{ borderBottom: `${rule}px solid ${palette.ink}` }}
        >
          <div style={{ minWidth: 0 }}>
            <div className="text-[9px] font-mono tracking-[0.16em]" style={{ color: palette.muted }}>
              FIELD NOTE / 07
            </div>
            <div className="text-[20px] font-black leading-none mt-1 tracking-[-0.03em]">
              {isLong ? 'Readable bilingual structure for dense editorial notes' : 'Readable structure'}
            </div>
          </div>
          <div className="text-[9px] font-mono text-right shrink-0" style={{ color: palette.muted }}>
            EN<br />JA
          </div>
        </div>

        <div
          className="grid items-start"
          style={{
            gridTemplateColumns: isStacked ? '1fr' : `${rail}% minmax(0, 1fr)`,
            gap,
          }}
        >
          <aside
            className="font-mono text-[10px] leading-relaxed"
            style={{
              minWidth: 0,
              color: palette.muted,
              outline: xray ? `1px dashed ${palette.xray}` : undefined,
              padding: xray ? 4 : 0,
            }}
          >
            <div className="mb-2 uppercase tracking-wide font-bold" style={{ color: palette.ink }}>
              Context
            </div>
            <div>Use the rail for dates, labels, sources, or navigation cues.</div>
          </aside>

          <article
            style={{
              minWidth: 0,
              paddingLeft: isStacked ? 0 : 12,
              paddingTop: isStacked ? 12 : 0,
              borderLeft: isStacked ? 0 : `${rule}px solid ${palette.ink}`,
              borderTop: isStacked ? `${rule}px solid ${palette.ink}` : 0,
              outline: xray ? `1px dashed ${palette.xray}` : undefined,
            }}
          >
            <div className="text-[14px] font-black leading-tight mb-2">{sample.heading}</div>
            <p className="text-[13px] leading-relaxed">{sample.introduction}</p>
            <p lang="ja" className="text-[13px] leading-relaxed mt-2.5">
              {sample.japanese}
              {isLong ? ' 長い見出しやURL（https://example.com/editorial-layout-long-segment-check）でも横はみ出しせずに折り返します。' : ''}
            </p>
            <div
              className="mt-3 inline-flex px-2 py-1 rounded-full text-[9px] font-mono font-bold"
              style={{ background: palette.pillBg, color: palette.pillInk }}
            >
              {isStacked ? 'STACKED ≤640px' : 'RESPONSIVE'}
            </div>
          </article>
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
            <span>--rail: {rail}%</span>
            <span>--gap: {gap}px</span>
            <span>--rule: {rule}px</span>
            <span>minmax(0, 1fr)</span>
          </div>
        )}
      </div>
    );
  },
  generateCode: (values) => {
    const rail = values.rail ?? defaults.rail;
    const gap = values.gap ?? defaults.gap;
    const rule = values.rule ?? defaults.rule;

    return `<!-- HTML -->
<section class="editorial-split" lang="en" style="--rail-width: ${rail}%; --column-gap: ${gap}px; --rule-width: ${rule}px;">
  <aside class="editorial-split__rail">
    <p class="meta">FIELD NOTE / 07</p>
    <p>Use this rail for dates, labels, sources, or navigation cues.</p>
  </aside>
  <article class="editorial-split__body">
    <h2>${sample.heading}</h2>
    <p>${sample.introduction}</p>
    <p lang="ja">${sample.japanese}</p>
    <p>${sample.closing}</p>
  </article>
</section>

<style>
/* CSS */
.editorial-split {
  display: grid;
  grid-template-columns: var(--rail-width) minmax(0, 1fr);
  gap: var(--column-gap);
  align-items: start;
  color: #23201d;
  font: 1rem/1.7 system-ui, sans-serif;
  overflow-wrap: anywhere;
}

.editorial-split > * { min-width: 0; }
.editorial-split h2 { font-size: clamp(1.4rem, 3vw, 2rem); line-height: 1.3; }
.editorial-split p { max-width: 65ch; }

.editorial-split__body {
  padding-left: 1rem;
  border-left: var(--rule-width) solid currentColor;
}

.editorial-split__rail,
.editorial-split .meta {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
}

@media (max-width: 640px) {
  .editorial-split {
    grid-template-columns: 1fr;
  }

  .editorial-split__body {
    padding-left: 0;
    padding-top: 1rem;
    border-left: 0;
    border-top: var(--rule-width) solid currentColor;
  }
}
</style>`;
  },
  generateCodes: generateEditorialSplitCodes,
  generatePrompt: (values) => {
    const rail = clamp(values.rail, defaults.rail, 24, 44);
    const gap = clamp(values.gap, defaults.gap, 8, 28);
    const rule = clamp(values.rule, defaults.rule, 1, 4);

    return [
      '【1. 目的とコンポーネント構造】',
      '左の細い補足列（<aside>）に日付や出典を置き、右の広い主列（<article>）に日英混植の本文を配置する記事段組みレイアウトを実装してください。DOM順は補足→本文とし、目次機能は含めないこと。',
      '',
      '【2. デザイントークンと視覚仕様】',
      `CSSカスタムプロパティ（--rail-width: ${rail}% / --column-gap: ${gap}px / --rule-width: ${rule}px / --es-bg / --es-ink / --es-muted）を定義し、Light / Dark 両対応にしてください。文字コントラストは WCAG AA（4.5:1以上）を満たすこと。`,
      '',
      '【3. インタラクションと全状態仕様】',
      '広幅2段組み / 狭幅1段組み（640px以下で縦罫を横罫へ切替）/ 長文・URL折り返しの3パターンで破綻しない設計にしてください。静的CSS Gridのみで完結させ、JSによる再配置は行いません。',
      '',
      '【4. レスポンシブ＆日本語組版条件】',
      '360px〜1280pxで横はみ出しゼロとし、grid-template-columns に minmax(0, 1fr)、子要素に min-width: 0、段落に max-width: 65ch と overflow-wrap: anywhere を指定してください。日本語段落には lang="ja" を付与すること。',
      '',
      '【5. アクセシビリティ＆実装制約】',
      'CSS order で視覚順とDOM読み順を逆転させず、スコープされたクラス名で外部要素へ影響を与えないこと。外部UIライブラリは不要です。',
    ].join('\n');
  },
};
