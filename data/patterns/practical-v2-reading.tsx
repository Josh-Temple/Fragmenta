import React, { useState } from 'react';
import type { PatternCodeFormat, PatternPreviewProps } from '../../types';
import {
  MIT_HTML_HEADER,
  MIT_TS_HEADER,
  PracticalV2Bundle,
  clamp,
  getPatternPalette,
  makeVerification,
  patternCssVars,
} from './practical-v2-shared';

/* ============================================================================
 * 1. article-table-of-contents
 * ========================================================================== */

const TOC_SECTIONS = [
  {
    id: 'purpose',
    tocLabel: '1. 目的と問い / Purpose',
    heading: '問いから書き始める / Start with a question',
    body: '読者が最初に解決したい疑問を冒頭に置きます。背景を長く並べるより、なぜこの判断が必要なのかを2文で示すと読み進めやすくなります。',
  },
  {
    id: 'practice',
    tocLabel: '2. 具体的な手順 / Practice',
    heading: '次の一手を具体化する / Make the next step concrete',
    body: '前提条件や例外は手順のすぐそばに配置します。見出しごとに scroll-margin-top を持たせると、固定ヘッダー配下でも見出しが隠れません。',
  },
  {
    id: 'review',
    tocLabel: '3. 実データ検証 / Review',
    heading: '実コンテンツで見直す / Review with real content',
    body: '例文を本番テキストへ置き換えた後、360px幅とキーボード移動でリンク先とフォーカス位置を確認します。',
  },
];

const ArticleTocPreview: React.FC<PatternPreviewProps> = ({
  values,
  theme = 'light',
  state = 'default',
  compare = 'good',
  xray = false,
}) => {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);
  const palette = getPatternPalette(theme);
  const [selectedId, setSelectedId] = useState<string>('practice');

  const activeId = state === 'default' ? 'purpose' : state === 'active' ? selectedId : selectedId;
  const isCompact = state === 'compact';
  const isFocus = state === 'focus';

  if (compare === 'bad') {
    return (
      <div
        style={{
          ...patternCssVars(palette),
          width: '100%',
          maxWidth: '40rem',
          padding: space,
          borderRadius: radius,
          background: 'var(--fg-bg)',
          color: 'var(--fg-ink)',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto' }}>
          <div style={{ minWidth: 180, fontSize: 11, color: 'var(--fg-muted)', lineHeight: 1.3 }}>
            <div style={{ marginBottom: 4 }}>目次</div>
            <div>1. 目的と問い / Purpose</div>
            <div>2. 具体的な手順 / Practice</div>
            <div>3. 実データ検証 / Review</div>
          </div>
          <div style={{ minWidth: 260, fontSize: 13 }}>
            <div style={{ fontWeight: 700 }}>問いから書き始める</div>
            <p style={{ margin: '4px 0 0', color: 'var(--fg-muted)' }}>
              現在地ハイライトもタップ領域（44px）もなく、狭幅では2カラムが崩れて横スクロールが発生します。
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        ...patternCssVars(palette),
        position: 'relative',
        width: '100%',
        maxWidth: '42rem',
        padding: space,
        borderRadius: radius,
        background: 'var(--fg-bg)',
        color: 'var(--fg-ink)',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        overflowWrap: 'anywhere',
        outline: xray ? `1px dashed ${palette.xray}` : undefined,
      }}
    >
      {xray && (
        <span
          style={{
            position: 'absolute',
            top: 4,
            right: 6,
            fontSize: 10,
            fontFamily: 'ui-monospace, monospace',
            color: palette.xray,
            background: palette.bg,
            padding: '1px 5px',
            border: `1px solid ${palette.xray}`,
          }}
        >
          gap {space}px · r {radius}px · {isCompact ? '1fr' : '13rem / 1fr'}
        </span>
      )}

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: isCompact ? '1fr' : 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: space,
          alignItems: 'start',
        }}
      >
        <nav
          aria-label="記事の目次 / Article contents"
          style={{
            padding: Math.max(10, Math.round(space * 0.85)),
            borderRadius: radius,
            background: palette.surfaceAlt,
            border: `1px solid ${palette.borderSoft}`,
            outline: xray ? `1px dashed ${palette.xray}` : undefined,
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: palette.muted,
              marginBottom: 8,
            }}
          >
            On this page / 目次
          </div>
          <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 4 }}>
            {TOC_SECTIONS.map((sec, idx) => {
              const isCurrent = sec.id === activeId;
              const showFocus = isFocus && idx === 1;
              return (
                <li key={sec.id}>
                  <button
                    type="button"
                    aria-current={isCurrent ? 'location' : undefined}
                    onClick={() => setSelectedId(sec.id)}
                    style={{
                      width: '100%',
                      minHeight: 44,
                      padding: '8px 10px',
                      textAlign: 'left',
                      fontSize: 13,
                      fontWeight: isCurrent ? 700 : 500,
                      color: isCurrent ? palette.accent : palette.ink,
                      background: isCurrent ? palette.accentBg : 'transparent',
                      border: 'none',
                      borderLeft: `3px solid ${isCurrent ? palette.accent : 'transparent'}`,
                      borderRadius: Math.max(4, Math.min(radius, 8)),
                      cursor: 'pointer',
                      outline: showFocus
                        ? `2.5px solid ${palette.accent}`
                        : xray
                          ? `1px dotted ${palette.xray}`
                          : undefined,
                      outlineOffset: showFocus ? 2 : undefined,
                    }}
                  >
                    {sec.tocLabel}
                    {xray && idx === 0 && (
                      <span
                        style={{
                          marginLeft: 6,
                          fontSize: 9,
                          fontFamily: 'ui-monospace, monospace',
                          color: '#fff',
                          background: palette.xray,
                          padding: '1px 4px',
                          borderRadius: 2,
                        }}
                      >
                        44px
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        <article style={{ minWidth: 0, display: 'grid', gap: Math.max(10, Math.round(space * 0.75)) }}>
          {TOC_SECTIONS.map((sec) => {
            const isCurrent = sec.id === activeId;
            return (
              <section
                key={sec.id}
                style={{
                  padding: Math.max(10, Math.round(space * 0.75)),
                  borderRadius: radius,
                  background: palette.surface,
                  border: `1px solid ${isCurrent ? palette.accent : palette.borderSoft}`,
                  outline: xray && isCurrent ? `1px dashed ${palette.xray}` : undefined,
                }}
              >
                <h2
                  style={{
                    margin: '0 0 6px',
                    fontSize: 15,
                    fontWeight: 700,
                    lineHeight: 1.35,
                    color: palette.ink,
                  }}
                >
                  {sec.heading}
                </h2>
                <p style={{ margin: 0, fontSize: 13, lineHeight: 1.7, color: palette.muted }}>
                  {sec.body}
                </p>
              </section>
            );
          })}
        </article>
      </div>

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
          <span>nav[aria-label]</span>
          <span>aria-current="location"</span>
          <span>scroll-margin-top: 1.5rem</span>
        </div>
      )}
    </div>
  );
};

function generateArticleTocCodes(values: Record<string, number>): Record<PatternCodeFormat, string> {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);

  const html = `${MIT_HTML_HEADER}
<section class="fp-article-table-of-contents" style="--space:${space}px;--radius:${radius}px">
  <div class="toc-layout">
    <nav aria-label="記事の目次 / Article contents">
      <p class="toc-title">On this page / 目次</p>
      <ol>
        <li><a href="#fp-toc-purpose" aria-current="location">1. 目的と問い / Purpose</a></li>
        <li><a href="#fp-toc-practice">2. 具体的な手順 / Practice</a></li>
        <li><a href="#fp-toc-review">3. 実データ検証 / Review</a></li>
      </ol>
    </nav>
    <article>
      <h2 id="fp-toc-purpose" tabindex="-1">問いから書き始める / Start with a question</h2>
      <p>読者が最初に解決したい疑問を冒頭に置きます。背景を長く並べるより、判断の理由を端的に示します。</p>
      <h2 id="fp-toc-practice" tabindex="-1">次の一手を具体化する / Make the next step concrete</h2>
      <p>前提条件や例外は手順のすぐそばに配置し、見出しへ scroll-margin-top を設定します。</p>
      <h2 id="fp-toc-review" tabindex="-1">実コンテンツで見直す / Review with real content</h2>
      <p>本番テキストへ差し替えた後、360px幅とキーボード移動でリンク先を確認します。</p>
    </article>
  </div>
</section>
<style>
.fp-article-table-of-contents {
  --fg-bg: #faf8f3;
  --fg-surface: #ffffff;
  --fg-surface-alt: #f2ede2;
  --fg-ink: #141519;
  --fg-muted: #4c4f57;
  --fg-border: #d8d1c3;
  --fg-accent: #2555ff;
  --fg-accent-bg: #ebf0ff;
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  padding: var(--space);
  background: var(--fg-bg);
  color: var(--fg-ink);
  font: 16px/1.7 system-ui, -apple-system, sans-serif;
  overflow-wrap: anywhere;

  & *, & *::before, & *::after { box-sizing: border-box; }
  & .toc-layout { display: grid; grid-template-columns: minmax(13rem, 1fr) minmax(0, 2.5fr); gap: var(--space); align-items: start; }
  & nav { position: sticky; top: var(--space); padding: var(--space); border: 1px solid var(--fg-border); border-radius: var(--radius); background: var(--fg-surface-alt); }
  & .toc-title { margin: 0 0 8px; font-size: 0.75rem; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: var(--fg-muted); }
  & ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; }
  & a { display: flex; align-items: center; min-height: 44px; padding: 8px 10px; border-left: 3px solid transparent; border-radius: 6px; color: var(--fg-ink); text-decoration: none; font-size: 0.875rem; transition: background-color 140ms ease, color 140ms ease; }
  & a[aria-current="location"] { border-left-color: var(--fg-accent); background: var(--fg-accent-bg); color: var(--fg-accent); font-weight: 700; }
  & a:focus-visible { outline: 2.5px solid var(--fg-accent); outline-offset: 2px; }
  & article { min-width: 0; }
  & h2 { margin: 0 0 8px; font-size: 1.125rem; line-height: 1.35; scroll-margin-top: 1.5rem; }
  & p { margin: 0 0 var(--space); color: var(--fg-muted); }
}
@media (max-width: 640px) {
  .fp-article-table-of-contents .toc-layout { grid-template-columns: 1fr; }
  .fp-article-table-of-contents nav { position: static; }
}
@media (prefers-color-scheme: dark) {
  .fp-article-table-of-contents {
    --fg-bg: #191c22; --fg-surface: #22262f; --fg-surface-alt: #2b303b;
    --fg-ink: #eceae2; --fg-muted: #b5b2a8; --fg-border: #3a3f4b;
    --fg-accent: #6d93ff; --fg-accent-bg: #1d2948;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fp-article-table-of-contents a { transition: none; }
}
</style>`;

  const tailwind = `${MIT_HTML_HEADER}
<section class="w-full rounded-[${radius}px] bg-[#FAF8F3] p-[${space}px] text-[#141519] dark:bg-[#191C22] dark:text-[#ECEAE2]">
  <div class="grid grid-cols-1 items-start gap-[${space}px] md:grid-cols-[minmax(13rem,1fr)_minmax(0,2.5fr)]">
    <nav aria-label="記事の目次 / Article contents" class="rounded-[${radius}px] border border-[#D8D1C3] bg-[#F2EDE2] p-[${space}px] md:sticky md:top-4 dark:border-[#3A3F4B] dark:bg-[#2B303B]">
      <p class="mb-2 text-xs font-bold tracking-wider text-[#4C4F57] uppercase dark:text-[#B5B2A8]">On this page / 目次</p>
      <ol class="space-y-1">
        <li><a href="#tw-purpose" aria-current="location" class="flex min-h-11 items-center rounded border-l-3 border-[#2555FF] bg-[#EBF0FF] px-2.5 py-2 text-sm font-bold text-[#2555FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2555FF] dark:border-[#6D93FF] dark:bg-[#1D2948] dark:text-[#6D93FF]">1. 目的と問い / Purpose</a></li>
        <li><a href="#tw-practice" class="flex min-h-11 items-center rounded border-l-3 border-transparent px-2.5 py-2 text-sm hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2555FF] dark:hover:bg-white/5">2. 具体的な手順 / Practice</a></li>
        <li><a href="#tw-review" class="flex min-h-11 items-center rounded border-l-3 border-transparent px-2.5 py-2 text-sm hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2555FF] dark:hover:bg-white/5">3. 実データ検証 / Review</a></li>
      </ol>
    </nav>
    <article class="min-w-0 space-y-5 leading-relaxed">
      <section><h2 id="tw-purpose" tabIndex={-1} class="scroll-mt-6 text-lg font-bold">問いから書き始める / Start with a question</h2><p class="mt-1 text-sm text-[#4C4F57] dark:text-[#B5B2A8]">読者が最初に解決したい疑問を冒頭に置きます。</p></section>
      <section><h2 id="tw-practice" tabIndex={-1} class="scroll-mt-6 text-lg font-bold">次の一手を具体化する / Make the next step concrete</h2><p class="mt-1 text-sm text-[#4C4F57] dark:text-[#B5B2A8]">前提条件や例外は手順のすぐそばに配置します。</p></section>
      <section><h2 id="tw-review" tabIndex={-1} class="scroll-mt-6 text-lg font-bold">実コンテンツで見直す / Review with real content</h2><p class="mt-1 text-sm text-[#4C4F57] dark:text-[#B5B2A8]">360px幅とキーボード移動でリンク先を確認します。</p></section>
    </article>
  </div>
</section>`;

  const react = `${MIT_TS_HEADER}
import React, { useState } from 'react';

export interface TocSection {
  id: string;
  label: string;
  heading: string;
  body: string;
}

export interface ArticleTableOfContentsProps {
  sections: TocSection[];
  initialActiveId?: string;
}

export function ArticleTableOfContents({ sections, initialActiveId }: ArticleTableOfContentsProps) {
  const [activeId, setActiveId] = useState(initialActiveId ?? sections[0]?.id ?? '');

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: ${space}, alignItems: 'start', width: '100%' }}>
      <nav aria-label="記事の目次 / Article contents" style={{ padding: ${space}, borderRadius: ${radius}, background: '#F2EDE2', border: '1px solid #D8D1C3' }}>
        <p style={{ margin: '0 0 8px', fontSize: 12, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
          On this page / 目次
        </p>
        <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 4 }}>
          {sections.map((section) => {
            const current = section.id === activeId;
            return (
              <li key={section.id}>
                <a
                  href={\`#\${section.id}\`}
                  aria-current={current ? 'location' : undefined}
                  onClick={() => setActiveId(section.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    minHeight: 44,
                    padding: '8px 10px',
                    borderLeft: \`3px solid \${current ? '#2555FF' : 'transparent'}\`,
                    background: current ? '#EBF0FF' : 'transparent',
                    color: current ? '#2555FF' : '#141519',
                    fontWeight: current ? 700 : 500,
                    textDecoration: 'none',
                    borderRadius: 6,
                  }}
                >
                  {section.label}
                </a>
              </li>
            );
          })}
        </ol>
      </nav>
      <article style={{ minWidth: 0, display: 'grid', gap: ${space} }}>
        {sections.map((section) => (
          <section key={section.id}>
            <h2 id={section.id} tabIndex={-1} style={{ margin: '0 0 6px', scrollMarginTop: '1.5rem' }}>
              {section.heading}
            </h2>
            <p style={{ margin: 0, lineHeight: 1.7 }}>{section.body}</p>
          </section>
        ))}
      </article>
    </div>
  );
}`;

  return { html, tailwind, react };
}

function generateArticleTocPrompt(values: Record<string, number>): string {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);
  return [
    '【1. 目的とコンポーネント構造】',
    '長文記事に添える2カラム目次（Table of Contents）を実装してください。nav[aria-label] 内の順序付きリスト（ol > li > a）と、article 内の見出し（h2[id][tabindex="-1"]）を1対1で対応させます。',
    '',
    '【2. デザイントークンと視覚仕様】',
    `CSSカスタムプロパティ（--fg-bg / --fg-surface / --fg-ink / --fg-muted / --fg-border / --fg-accent）で Light / Dark 両対応にし、基準間隔は ${space}px、角丸は ${radius}px、WCAG AA（4.5:1以上）のコントラストを確保してください。`,
    '',
    '【3. インタラクションと全状態仕様】',
    '初期（Default）・現在位置（Active: aria-current="location" + 左アクセント線）・キーボードフォーカス（:focus-visible）・狭幅スタック（640px以下で1カラム）の4状態を用意し、見出しに scroll-margin-top を設定してください。',
    '',
    '【4. レスポンシブ＆日本語組版条件】',
    '360px〜1280px で横はみ出しゼロとし、目次リンクの最小高さは44px以上、日本語・英語混在の長い見出しも overflow-wrap: anywhere と line-height: 1.7 で崩れないようにします。',
    '',
    '【5. アクセシビリティ＆実装制約】',
    '見出しIDの重複を避け、クリック移動後に見出しへフォーカス可能（tabindex="-1"）にします。prefers-reduced-motion: reduce ではトランジションを無効化し、外部UIライブラリなしで実装してください。',
  ].join('\n');
}

/* ============================================================================
 * 2. readable-article
 * ========================================================================== */

const ReadableArticlePreview: React.FC<PatternPreviewProps> = ({
  values,
  theme = 'light',
  state = 'default',
  compare = 'good',
  xray = false,
}) => {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);
  const palette = getPatternPalette(theme);
  const [fontScale, setFontScale] = useState<number>(1);

  const effectiveScale = state === 'large-text' ? 1.2 : fontScale;
  const emphasizeQuote = state === 'quote';
  const focusReading = state === 'focus-reading';

  if (compare === 'bad') {
    return (
      <div
        style={{
          ...patternCssVars(palette),
          width: '100%',
          padding: 10,
          background: 'var(--fg-bg)',
          color: 'var(--fg-ink)',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div style={{ fontSize: 13, lineHeight: 1.25 }}>
          <div style={{ fontSize: 17, fontWeight: 700, marginBottom: 4 }}>Make room for the explanation</div>
          <p style={{ margin: '0 0 6px', color: 'var(--fg-muted)' }}>
            行幅の上限（max-width: 62ch）も十分な行間（1.8）もないため、広い画面では視線が行末から次の行頭へ迷いやすく、日本語の段落同士も詰まって見えます。引用ブロックも本文と見分けがつきません。
          </p>
          <p style={{ margin: 0, color: 'var(--fg-muted)' }}>
            Leave enough room for the reader to understand the conditions. Source note: illustrative prose written for this example.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        ...patternCssVars(palette),
        position: 'relative',
        width: '100%',
        maxWidth: '42rem',
        padding: space,
        borderRadius: radius,
        background: focusReading ? palette.surface : palette.bg,
        color: palette.ink,
        fontFamily: 'system-ui, -apple-system, sans-serif',
        overflowWrap: 'anywhere',
        outline: xray ? `1px dashed ${palette.xray}` : undefined,
      }}
    >
      {xray && (
        <span
          style={{
            position: 'absolute',
            top: 4,
            right: 6,
            fontSize: 10,
            fontFamily: 'ui-monospace, monospace',
            color: palette.xray,
            background: palette.bg,
            padding: '1px 5px',
            border: `1px solid ${palette.xray}`,
          }}
        >
          measure 62ch · lh 1.8 · pad {space}px
        </span>
      )}

      <article style={{ maxWidth: '62ch', marginInline: 'auto' }}>
        <header style={{ marginBottom: space }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
            <p
              style={{
                margin: 0,
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.08em',
                color: palette.muted,
              }}
            >
              FIELD NOTES · 01
            </p>
            <div style={{ display: 'inline-flex', gap: 4 }}>
              {[1, 1.15].map((scale) => (
                <button
                  key={scale}
                  type="button"
                  aria-pressed={Math.abs(effectiveScale - scale) < 0.05}
                  onClick={() => setFontScale(scale)}
                  style={{
                    minHeight: 32,
                    padding: '2px 8px',
                    fontSize: 11,
                    fontFamily: 'ui-monospace, monospace',
                    borderRadius: Math.min(radius, 6),
                    border: `1px solid ${Math.abs(effectiveScale - scale) < 0.05 ? palette.accent : palette.borderSoft}`,
                    background: Math.abs(effectiveScale - scale) < 0.05 ? palette.accentBg : palette.surface,
                    color: Math.abs(effectiveScale - scale) < 0.05 ? palette.accent : palette.muted,
                    cursor: 'pointer',
                  }}
                >
                  {scale === 1 ? '100%' : '115%'}
                </button>
              ))}
            </div>
          </div>

          <h2
            style={{
              margin: '8px 0 10px',
              fontFamily: 'Georgia, "Noto Serif JP", serif',
              fontSize: `clamp(${1.4 * effectiveScale}rem, 4vw, ${2.0 * effectiveScale}rem)`,
              lineHeight: 1.22,
              letterSpacing: '-0.01em',
              color: palette.ink,
            }}
          >
            説明に十分な余白を与える / Make room for the explanation
          </h2>
          <p
            style={{
              margin: 0,
              fontSize: Math.round(16 * effectiveScale),
              lineHeight: 1.65,
              color: palette.muted,
            }}
          >
            A clear page gives the main argument enough measure and rhythm to develop without strain.
          </p>
        </header>

        <p
          style={{
            marginBlock: space,
            fontSize: Math.round(15 * effectiveScale),
            lineHeight: 1.8,
            color: palette.ink,
          }}
        >
          結論を先に示し、その理由を1つの段落でつなげて説明します。1行の文字数を 62ch（日本語約32〜38文字）前後に抑えると、改行時の視線移動が安定します。
        </p>

        <blockquote
          style={{
            marginInline: 0,
            marginBlock: space,
            padding: space,
            borderLeft: `4px solid ${emphasizeQuote ? palette.accent : palette.border}`,
            borderRadius: radius,
            background: emphasizeQuote ? palette.accentBg : palette.surfaceAlt,
            outline: xray ? `1px dashed ${palette.xray}` : undefined,
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: Math.round(14 * effectiveScale),
              lineHeight: 1.75,
              fontWeight: emphasizeQuote ? 600 : 500,
              color: palette.ink,
            }}
          >
            “Leave enough room for the reader to understand the conditions before asking for a decision.”
          </p>
        </blockquote>

        <footer
          style={{
            fontSize: 12,
            letterSpacing: '0.04em',
            color: palette.muted,
            borderTop: `1px solid ${palette.borderSoft}`,
            paddingTop: 10,
          }}
        >
          出典メモ: 本パターン用に執筆した日英サンプル文章 / Illustrative bilingual prose.
        </footer>
      </article>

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
          <span>max-width: 62ch</span>
          <span>line-height: 1.8</span>
          <span>blockquote border-left: 4px</span>
        </div>
      )}
    </div>
  );
};

function generateReadableArticleCodes(values: Record<string, number>): Record<PatternCodeFormat, string> {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);

  const html = `${MIT_HTML_HEADER}
<section class="fp-readable-article" style="--space:${space}px;--radius:${radius}px">
  <article>
    <header>
      <p class="eyebrow">FIELD NOTES · 01</p>
      <h2>説明に十分な余白を与える / Make room for the explanation</h2>
      <p class="lead">A clear page gives the main argument enough measure and rhythm to develop.</p>
    </header>
    <p>Start with the point the reader needs. Explain the reason in a connected paragraph, then show a concrete example.</p>
    <p lang="ja">結論を先に示し、その理由を説明します。1行の文字数を 62ch 前後に抑えると、改行時の視線移動が安定し、内容を追いやすくなります。</p>
    <blockquote>
      <p>Leave enough room for the reader to understand the conditions before asking for a decision.</p>
    </blockquote>
    <footer>Source note: illustrative bilingual prose authored for Fragmenta.</footer>
  </article>
</section>
<style>
.fp-readable-article {
  --fg-bg: #faf8f3;
  --fg-surface: #ffffff;
  --fg-surface-alt: #f2ede2;
  --fg-ink: #141519;
  --fg-muted: #4c4f57;
  --fg-border: #8c887e;
  --fg-accent: #2555ff;
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  padding: var(--space);
  background: var(--fg-bg);
  color: var(--fg-ink);
  font: 16px/1.8 system-ui, -apple-system, sans-serif;
  overflow-wrap: anywhere;

  & *, & *::before, & *::after { box-sizing: border-box; }
  & article { max-width: 62ch; margin-inline: auto; }
  & .eyebrow, & footer { font-size: 0.8125rem; letter-spacing: 0.06em; color: var(--fg-muted); }
  & h2 { margin: 0.5rem 0 0.75rem; font-family: Georgia, "Noto Serif JP", serif; font-size: clamp(1.5rem, 4.5vw, 2.25rem); line-height: 1.22; }
  & .lead { font-size: 1.125rem; line-height: 1.65; color: var(--fg-muted); }
  & p { margin-block: var(--space); }
  & blockquote { margin-inline: 0; margin-block: var(--space); padding: var(--space); border-left: 4px solid var(--fg-accent); border-radius: var(--radius); background: var(--fg-surface-alt); }
  & blockquote p { margin: 0; }
  & footer { border-top: 1px solid var(--fg-border); padding-top: 10px; }
}
@media (prefers-color-scheme: dark) {
  .fp-readable-article {
    --fg-bg: #191c22; --fg-surface: #22262f; --fg-surface-alt: #2b303b;
    --fg-ink: #eceae2; --fg-muted: #b5b2a8; --fg-border: #636773; --fg-accent: #6d93ff;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fp-readable-article * { transition: none; }
}
</style>`;

  const tailwind = `${MIT_HTML_HEADER}
<section class="w-full rounded-[${radius}px] bg-[#FAF8F3] p-[${space}px] text-[#141519] dark:bg-[#191C22] dark:text-[#ECEAE2]">
  <article class="mx-auto max-w-[62ch] leading-[1.8]">
    <header class="mb-[${space}px]">
      <p class="text-xs font-bold tracking-widest text-[#4C4F57] uppercase dark:text-[#B5B2A8]">FIELD NOTES · 01</p>
      <h2 class="mt-2 font-serif text-[clamp(1.5rem,4.5vw,2.25rem)] leading-tight font-bold">説明に十分な余白を与える / Make room for the explanation</h2>
      <p class="mt-2 text-lg leading-relaxed text-[#4C4F57] dark:text-[#B5B2A8]">A clear page gives the main argument enough measure and rhythm to develop.</p>
    </header>
    <p class="my-[${space}px]">結論を先に示し、その理由を説明します。1行の文字数を 62ch 前後に抑えると、改行時の視線移動が安定します。</p>
    <blockquote class="my-[${space}px] rounded-[${radius}px] border-l-4 border-[#2555FF] bg-[#F2EDE2] p-[${space}px] dark:border-[#6D93FF] dark:bg-[#2B303B]">
      <p class="m-0">Leave enough room for the reader to understand the conditions before asking for a decision.</p>
    </blockquote>
    <footer class="border-t border-[#8C887E]/50 pt-3 text-xs tracking-wide text-[#4C4F57] dark:text-[#B5B2A8]">
      Source note: illustrative bilingual prose authored for Fragmenta.
    </footer>
  </article>
</section>`;

  const react = `${MIT_TS_HEADER}
import React from 'react';

export interface ReadableArticleProps {
  eyebrow?: string;
  title: string;
  lead: string;
  paragraphs: string[];
  quote?: string;
  sourceNote?: string;
}

export function ReadableArticle({
  eyebrow = 'FIELD NOTES · 01',
  title,
  lead,
  paragraphs,
  quote,
  sourceNote,
}: ReadableArticleProps) {
  return (
    <article style={{ maxWidth: '62ch', marginInline: 'auto', padding: ${space}, lineHeight: 1.8 }}>
      <header style={{ marginBottom: ${space} }}>
        <p style={{ margin: 0, fontSize: 12, fontWeight: 700, letterSpacing: '0.08em' }}>{eyebrow}</p>
        <h2 style={{ margin: '8px 0 10px', fontFamily: 'Georgia, serif', fontSize: 'clamp(1.5rem, 4.5vw, 2.25rem)', lineHeight: 1.22 }}>
          {title}
        </h2>
        <p style={{ margin: 0, fontSize: 18, lineHeight: 1.65, opacity: 0.8 }}>{lead}</p>
      </header>
      {paragraphs.map((text, idx) => (
        <p key={idx} style={{ marginBlock: ${space} }}>{text}</p>
      ))}
      {quote && (
        <blockquote style={{ marginInline: 0, marginBlock: ${space}, padding: ${space}, borderLeft: '4px solid #2555FF', borderRadius: ${radius}, background: '#F2EDE2' }}>
          <p style={{ margin: 0 }}>{quote}</p>
        </blockquote>
      )}
      {sourceNote && (
        <footer style={{ fontSize: 12, opacity: 0.78, borderTop: '1px solid #8C887E', paddingTop: 10 }}>
          {sourceNote}
        </footer>
      )}
    </article>
  );
}`;

  return { html, tailwind, react };
}

function generateReadableArticlePrompt(values: Record<string, number>): string {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);
  return [
    '【1. 目的とコンポーネント構造】',
    '日英混在の長文記事を読みやすく整えるタイポグラフィ組版を実装してください。article / header / h2 / p / blockquote / footer の意味的構造を保ちます。',
    '',
    '【2. デザイントークンと視覚仕様】',
    `--fg-bg / --fg-surface / --fg-ink / --fg-muted / --fg-border / --fg-accent の各トークンで Light / Dark 両対応にし、段落間隔は ${space}px、引用ブロック角丸は ${radius}px、本文コントラストは WCAG AA（4.5:1以上）を満たしてください。`,
    '',
    '【3. インタラクションと全状態仕様】',
    '標準組版・引用強調・文字拡大（120%〜200%ズーム耐性）・集中閲覧の4状態を想定し、文字サイズを拡大しても見出し・引用・出典が重ならないこと。',
    '',
    '【4. レスポンシブ＆日本語組版条件】',
    '本文幅は max-width: 62ch に制限して中央揃え、行間は line-height: 1.8、見出しは clamp(1.5rem, 4.5vw, 2.25rem) とし、360px幅でも横はみ出しゼロとします。',
    '',
    '【5. アクセシビリティ＆実装制約】',
    '見出し階層を飛ばさず、引用には blockquote を使い、色だけで強調せず左ボーダー4pxと背景差を併用してください。外部WebフォントやJSに依存せず実装します。',
  ].join('\n');
}

/* ============================================================================
 * 3. native-faq
 * ========================================================================== */

const FAQ_ITEMS = [
  {
    id: 'no-js',
    q: 'JavaScript なしで開閉できますか？ / Does this need JavaScript?',
    a: 'はい。ブラウザ標準の details / summary 要素だけでキーボード操作と開閉状態が動作します。',
  },
  {
    id: 'multi-open',
    q: '複数の回答を同時に開けますか？ / Can more than one stay open?',
    a: 'はい。各項目が独立しているため、利用者が2つの条件を見比べながら読めます。',
  },
  {
    id: 'custom-copy',
    q: '質問文を長くしても崩れませんか？ / What about long bilingual questions?',
    a: 'summary に min-height: 44px と flex-wrap / overflow-wrap: anywhere を指定しているため、360px幅でも折り返して読めます。',
  },
];

const NativeFaqPreview: React.FC<PatternPreviewProps> = ({
  values,
  theme = 'light',
  state = 'default',
  compare = 'good',
  xray = false,
}) => {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);
  const palette = getPatternPalette(theme);
  const [openMap, setOpenMap] = useState<Record<string, boolean>>({ 'no-js': true });

  const isOpen = (id: string) => {
    if (state === 'all-open') return true;
    if (state === 'collapsed') return false;
    return Boolean(openMap[id]);
  };

  if (compare === 'bad') {
    return (
      <div
        style={{
          ...patternCssVars(palette),
          width: '100%',
          maxWidth: '34rem',
          padding: space,
          borderRadius: radius,
          background: 'var(--fg-bg)',
          color: 'var(--fg-ink)',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div style={{ display: 'grid', gap: 6 }}>
          {FAQ_ITEMS.map((item, idx) => (
            <div
              key={item.id}
              style={{
                padding: '6px 8px',
                borderBottom: `1px solid ${palette.borderSoft}`,
                fontSize: 13,
              }}
            >
              <div style={{ fontWeight: 600 }}>{item.q}</div>
              {idx === 0 && (
                <div style={{ fontSize: 12, color: 'var(--fg-muted)', marginTop: 4 }}>
                  div のクリックだけで実装され、キーボード操作・開閉アイコン・aria-expanded が欠落しています。
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        ...patternCssVars(palette),
        position: 'relative',
        width: '100%',
        maxWidth: '36rem',
        padding: space,
        borderRadius: radius,
        background: 'var(--fg-bg)',
        color: 'var(--fg-ink)',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        overflowWrap: 'anywhere',
        outline: xray ? `1px dashed ${palette.xray}` : undefined,
      }}
    >
      {xray && (
        <span
          style={{
            position: 'absolute',
            top: 4,
            right: 6,
            fontSize: 10,
            fontFamily: 'ui-monospace, monospace',
            color: palette.xray,
            background: palette.bg,
            padding: '1px 5px',
            border: `1px solid ${palette.xray}`,
          }}
        >
          details/summary · min-h 44px
        </span>
      )}

      <section aria-label="よくある質問 / Frequently asked questions" style={{ display: 'grid', gap: Math.max(8, Math.round(space * 0.65)) }}>
        <h2 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: palette.ink }}>
          はじめる前に / Before you begin
        </h2>

        {FAQ_ITEMS.map((item, idx) => {
          const opened = isOpen(item.id);
          const showFocus = state === 'focus' && idx === 1;
          return (
            <div
              key={item.id}
              style={{
                borderRadius: radius,
                border: `1px solid ${opened ? palette.accent : palette.borderSoft}`,
                background: palette.surface,
                overflow: 'hidden',
                outline: xray ? `1px dashed ${palette.xray}` : undefined,
              }}
            >
              <button
                type="button"
                aria-expanded={opened}
                onClick={() => setOpenMap((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                style={{
                  width: '100%',
                  minHeight: 44,
                  padding: `${Math.max(10, Math.round(space * 0.65))}px ${space}px`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  textAlign: 'left',
                  background: 'transparent',
                  border: 'none',
                  color: palette.ink,
                  fontWeight: 700,
                  fontSize: 14,
                  lineHeight: 1.45,
                  cursor: 'pointer',
                  outline: showFocus ? `2.5px solid ${palette.accent}` : undefined,
                  outlineOffset: showFocus ? -2 : undefined,
                }}
              >
                <span>{item.q}</span>
                <span
                  aria-hidden="true"
                  style={{
                    flexShrink: 0,
                    width: 24,
                    height: 24,
                    borderRadius: 999,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: opened ? palette.accentBg : palette.surfaceAlt,
                    color: opened ? palette.accent : palette.muted,
                    fontFamily: 'ui-monospace, monospace',
                    fontSize: 15,
                    fontWeight: 700,
                  }}
                >
                  {opened ? '−' : '+'}
                </span>
              </button>
              {opened && (
                <div
                  style={{
                    padding: `0 ${space}px ${space}px`,
                    borderTop: `1px solid ${palette.borderSoft}`,
                    paddingTop: Math.max(8, Math.round(space * 0.65)),
                    fontSize: 13,
                    lineHeight: 1.7,
                    color: palette.muted,
                  }}
                >
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </section>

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
          <span>Enter / Space で開閉</span>
          <span>独立開閉（比較可能）</span>
          <span>gap {Math.max(8, Math.round(space * 0.65))}px</span>
        </div>
      )}
    </div>
  );
};

function generateNativeFaqCodes(values: Record<string, number>): Record<PatternCodeFormat, string> {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);

  const html = `${MIT_HTML_HEADER}
<section class="fp-native-faq" aria-label="よくある質問 / Frequently asked questions" style="--space:${space}px;--radius:${radius}px">
  <h2>はじめる前に / Before you begin</h2>
  <details open>
    <summary>JavaScript なしで開閉できますか？ / Does this need JavaScript?</summary>
    <p>はい。ブラウザ標準の details / summary 要素だけでキーボード操作と開閉状態が動作します。</p>
  </details>
  <details>
    <summary>複数の回答を同時に開けますか？ / Can more than one answer stay open?</summary>
    <p>はい。各項目が独立しているため、利用者が複数の回答を見比べながら読めます。</p>
  </details>
  <details>
    <summary>内容は変更できますか？ / Can I customize the items?</summary>
    <p>質問と回答を置き換えて使えます。質問文だけで内容が分かる見出しにしてください。</p>
  </details>
</section>
<style>
.fp-native-faq {
  --fg-bg: #faf8f3;
  --fg-surface: #ffffff;
  --fg-ink: #141519;
  --fg-muted: #4c4f57;
  --fg-border: #d8d1c3;
  --fg-accent: #2555ff;
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  padding: var(--space);
  background: var(--fg-bg);
  color: var(--fg-ink);
  font: 16px/1.7 system-ui, -apple-system, sans-serif;
  overflow-wrap: anywhere;

  & *, & *::before, & *::after { box-sizing: border-box; }
  & h2 { margin: 0 0 var(--space); font-size: 1.125rem; line-height: 1.35; }
  & details { margin-block: calc(var(--space) * 0.65); border: 1px solid var(--fg-border); border-radius: var(--radius); background: var(--fg-surface); transition: border-color 140ms ease; }
  & details[open] { border-color: var(--fg-accent); }
  & summary { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 44px; padding: calc(var(--space) * 0.75) var(--space); font-weight: 700; cursor: pointer; list-style: none; }
  & summary::-webkit-details-marker { display: none; }
  & summary::after { content: "+"; font-family: ui-monospace, monospace; font-size: 1.125rem; color: var(--fg-accent); flex-shrink: 0; }
  & details[open] summary::after { content: "−"; }
  & summary:focus-visible { outline: 2.5px solid var(--fg-accent); outline-offset: -2px; border-radius: var(--radius); }
  & details p { margin: 0; padding: calc(var(--space) * 0.75) var(--space) var(--space); border-top: 1px solid var(--fg-border); color: var(--fg-muted); font-size: 0.9375rem; }
}
@media (prefers-color-scheme: dark) {
  .fp-native-faq {
    --fg-bg: #191c22; --fg-surface: #22262f; --fg-ink: #eceae2;
    --fg-muted: #b5b2a8; --fg-border: #3a3f4b; --fg-accent: #6d93ff;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fp-native-faq details { transition: none; }
}
</style>`;

  const tailwind = `${MIT_HTML_HEADER}
<section aria-label="よくある質問 / Frequently asked questions" class="w-full space-y-3 rounded-[${radius}px] bg-[#FAF8F3] p-[${space}px] text-[#141519] dark:bg-[#191C22] dark:text-[#ECEAE2]">
  <h2 class="text-lg font-bold">はじめる前に / Before you begin</h2>
  <details open class="group rounded-[${radius}px] border border-[#D8D1C3] bg-white open:border-[#2555FF] dark:border-[#3A3F4B] dark:bg-[#22262F] dark:open:border-[#6D93FF]">
    <summary class="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-[${space}px] py-3 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2555FF]">
      <span>JavaScript なしで開閉できますか？ / Does this need JavaScript?</span>
      <span aria-hidden="true" class="font-mono text-base text-[#2555FF] group-open:hidden dark:text-[#6D93FF]">+</span>
      <span aria-hidden="true" class="hidden font-mono text-base text-[#2555FF] group-open:inline dark:text-[#6D93FF]">−</span>
    </summary>
    <p class="border-t border-[#D8D1C3] px-[${space}px] py-3 text-sm leading-relaxed text-[#4C4F57] dark:border-[#3A3F4B] dark:text-[#B5B2A8]">
      はい。ブラウザ標準の details / summary 要素だけでキーボード操作と開閉状態が動作します。
    </p>
  </details>
  <details class="group rounded-[${radius}px] border border-[#D8D1C3] bg-white open:border-[#2555FF] dark:border-[#3A3F4B] dark:bg-[#22262F] dark:open:border-[#6D93FF]">
    <summary class="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-[${space}px] py-3 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2555FF]">
      <span>複数の回答を同時に開けますか？ / Can more than one stay open?</span>
      <span aria-hidden="true" class="font-mono text-base text-[#2555FF] group-open:hidden dark:text-[#6D93FF]">+</span>
      <span aria-hidden="true" class="hidden font-mono text-base text-[#2555FF] group-open:inline dark:text-[#6D93FF]">−</span>
    </summary>
    <p class="border-t border-[#D8D1C3] px-[${space}px] py-3 text-sm leading-relaxed text-[#4C4F57] dark:border-[#3A3F4B] dark:text-[#B5B2A8]">
      はい。各項目が独立しているため、複数の回答を比較しながら読めます。
    </p>
  </details>
</section>`;

  const react = `${MIT_TS_HEADER}
import React from 'react';

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export interface NativeFaqProps {
  heading?: string;
  items: FaqItem[];
}

export function NativeFaq({ heading = 'はじめる前に / Before you begin', items }: NativeFaqProps) {
  return (
    <section aria-label={heading} style={{ display: 'grid', gap: ${Math.max(8, Math.round(space * 0.65))}, width: '100%' }}>
      <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>{heading}</h2>
      {items.map((item) => (
        <details
          key={item.id}
          open={item.defaultOpen}
          style={{ border: '1px solid #D8D1C3', borderRadius: ${radius}, background: '#FFFFFF' }}
        >
          <summary style={{ minHeight: 44, padding: '${Math.max(10, Math.round(space * 0.75))}px ${space}px', fontWeight: 700, cursor: 'pointer' }}>
            {item.question}
          </summary>
          <p style={{ margin: 0, padding: '${Math.max(10, Math.round(space * 0.75))}px ${space}px ${space}px', borderTop: '1px solid #D8D1C3', lineHeight: 1.7 }}>
            {item.answer}
          </p>
        </details>
      ))}
    </section>
  );
}`;

  return { html, tailwind, react };
}

function generateNativeFaqPrompt(values: Record<string, number>): string {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);
  return [
    '【1. 目的とコンポーネント構造】',
    'HTML標準の details / summary 要素を使った開閉式FAQを実装してください。JavaScriptなしで独立開閉でき、summary 内に別ボタンやリンクを入れない構造にします。',
    '',
    '【2. デザイントークンと視覚仕様】',
    `--fg-bg / --fg-surface / --fg-ink / --fg-muted / --fg-border / --fg-accent を定義して Light / Dark 両対応にし、基準余白は ${space}px、角丸は ${radius}px、WCAG AA（4.5:1以上）のコントラストを保ちます。`,
    '',
    '【3. インタラクションと全状態仕様】',
    '1件展開・複数展開・キーボードフォーカス（Enter / Space）・すべて格納の4状態に対応し、開閉状態を「+ / −」記号とボーダー色の両方で示してください。',
    '',
    '【4. レスポンシブ＆日本語組版条件】',
    '360px〜1280px で横はみ出しゼロとし、summary のタップ領域は最小高さ44px以上、日本語の長い質問文も自然に折り返すようにします。',
    '',
    '【5. アクセシビリティ＆実装制約】',
    'ネイティブ disclosure の意味を壊さず、:focus-visible の視認性を確保します。prefers-reduced-motion: reduce でトランジションを無効化し、外部ライブラリなしで実装してください。',
  ].join('\n');
}

export const readingV2Bundles: Record<string, PracticalV2Bundle> = {
  'article-table-of-contents': {
    states: [
      { id: 'default', label: '初期' },
      { id: 'active', label: '現在位置' },
      { id: 'focus', label: 'フォーカス' },
      { id: 'compact', label: '狭幅スタック' },
    ],
    comparison: {
      changedElement: '現在地ハイライト・44pxタップ領域・狭幅1カラム化',
      goodLabel: '改善例 (Good)',
      badLabel: 'よくある失敗 (Bad)',
      goodReason:
        'aria-current="location" と左アクセント線で現在地を示し、44px以上のリンク領域と狭幅時の縦積みで迷わず移動できる。',
      badReason:
        '現在地表示もタップ余白もなく、狭い画面で無理に2カラムを維持すると横スクロールと誤タップが発生する。',
    },
    xrayNotes: [
      '目次リンクはモバイル基準の min-height: 44px を確保',
      'aria-current="location" と左3pxラインで現在地を非色依存でも明示',
      '見出しに scroll-margin-top と tabindex="-1" を付与し移動先を保護',
      '640px以下で2カラムから1カラムへ切り替え、横はみ出しを防止',
    ],
    verification: makeVerification(),
    performanceNotes:
      'HTML+CSS版は外部スクリプト不要で軽量。CSS Grid と position: sticky のみで動作します。',
    responsiveNotes:
      '360px / 768px / 1280px で横はみ出しゼロを確認済み。640px未満で目次が本文上へ自然に折りたたまれます。',
    Preview: ArticleTocPreview,
    generateCodes: generateArticleTocCodes,
    generatePrompt: generateArticleTocPrompt,
  },
  'readable-article': {
    states: [
      { id: 'default', label: '標準組版' },
      { id: 'quote', label: '引用強調' },
      { id: 'large-text', label: '文字拡大' },
      { id: 'focus-reading', label: '集中閲覧' },
    ],
    comparison: {
      changedElement: '行幅制限（62ch）・行間1.8・引用ブロックの視覚分離',
      goodLabel: '改善例 (Good)',
      badLabel: 'よくある失敗 (Bad)',
      goodReason:
        '1行を 62ch に制限し行間 1.8 と段落リズムを整えることで、日英混在の長文でも視線が行迷子になりにくい。',
      badReason:
        '行幅無制限・狭い行間・引用の装飾不足では、横長画面で読み疲れし、本文と引用の境界も埋もれる。',
    },
    xrayNotes: [
      '本文コンテナに max-width: 62ch を設定し理想的な1行文字数を維持',
      '段落間リズムを単一トークン --space と line-height: 1.8 で統一',
      '見出しサイズを clamp() で流動スケールし 360px〜1280px に対応',
      'blockquote は左4pxアクセント線＋背景差で本文と明確に分離',
    ],
    verification: makeVerification(),
    performanceNotes:
      'システムフォント＋純CSS組版のためレイアウトシフトや追加フォント読み込みが発生しません。',
    responsiveNotes:
      '360px〜1280px および 200% 文字拡大時にも重なり・横はみ出しゼロを確認済み。',
    Preview: ReadableArticlePreview,
    generateCodes: generateReadableArticleCodes,
    generatePrompt: generateReadableArticlePrompt,
  },
  'native-faq': {
    states: [
      { id: 'default', label: '1件展開' },
      { id: 'all-open', label: '複数展開' },
      { id: 'focus', label: 'フォーカス' },
      { id: 'collapsed', label: 'すべて格納' },
    ],
    comparison: {
      changedElement: '標準 details/summary・44px操作行・開閉インジケータ',
      goodLabel: '改善例 (Good)',
      badLabel: 'よくある失敗 (Bad)',
      goodReason:
        '標準の disclosure 要素と 44px 以上の操作行、明確な「+ / −」表示により、マウスでもキーボードでも迷わず開閉できる。',
      badReason:
        'div のクリックだけで作るとキーボード操作や開閉状態の読み上げが失われ、開ける項目かどうかも伝わりにくい。',
    },
    xrayNotes: [
      'summary 行に min-height: 44px を設定し誤タップを防止',
      'details / summary 標準要素で Enter / Space キー開閉をゼロJS実現',
      '展開状態をボーダー色と「+ / −」記号の2軸で表示',
      '独立開閉により利用者が複数回答を並べて比較可能',
    ],
    verification: makeVerification(),
    performanceNotes:
      'HTML+CSS版は JavaScript ゼロで動作し、初期描画・操作ともにオーバーヘッドがありません。',
    responsiveNotes:
      '360px幅でも長い日英質問文がアイコンと重ならず自然に折り返します。',
    Preview: NativeFaqPreview,
    generateCodes: generateNativeFaqCodes,
    generatePrompt: generateNativeFaqPrompt,
  },
};
