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
 * 7. breadcrumb-trail
 * ========================================================================== */

const CRUMB_LEVELS = [
  { id: 'home', label: 'ホーム / Home', summary: 'サイト全体のトップ階層です。' },
  { id: 'library', label: 'UIライブラリ / Library', summary: '実用UIパターンをカテゴリ別に整理しています。' },
  { id: 'reading', label: '読書・記事設計 / Reading', summary: '長文記事や目次など読書体験向けの一覧です。' },
  { id: 'current', label: 'パンくずリスト / Breadcrumb', summary: '現在表示中のページ（aria-current="page"）です。' },
];

const BreadcrumbTrailPreview: React.FC<PatternPreviewProps> = ({
  values,
  theme = 'light',
  state = 'default',
  compare = 'good',
  xray = false,
}) => {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);
  const palette = getPatternPalette(theme);
  const [selectedCrumb, setSelectedCrumb] = useState<string>('current');

  const items =
    state === 'deep'
      ? CRUMB_LEVELS
      : state === 'compact'
        ? [CRUMB_LEVELS[0], { id: 'ellipsis', label: '…', summary: '中間階層を省略表示' }, CRUMB_LEVELS[3]]
        : [CRUMB_LEVELS[0], CRUMB_LEVELS[1], CRUMB_LEVELS[3]];

  const isFocus = state === 'focus';
  const activeDetail = CRUMB_LEVELS.find((c) => c.id === selectedCrumb) ?? CRUMB_LEVELS[3];

  if (compare === 'bad') {
    return (
      <div
        style={{
          ...patternCssVars(palette),
          width: '100%',
          maxWidth: '36rem',
          padding: space,
          borderRadius: radius,
          background: 'var(--fg-bg)',
          color: 'var(--fg-ink)',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div style={{ fontSize: 11, whiteSpace: 'nowrap', overflow: 'hidden', color: 'var(--fg-muted)' }}>
          Home &gt; UIライブラリ &gt; 読書・記事設計 &gt; パンくずリスト（折り返し不可・現在地区別なし）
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
        maxWidth: '40rem',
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
          nav[aria-label="Breadcrumb"] · link 44px
        </span>
      )}

      <nav
        aria-label="パンくずリスト / Breadcrumb"
        style={{
          padding: `${Math.max(6, Math.round(space * 0.5))}px ${space}px`,
          borderRadius: radius,
          background: palette.surfaceAlt,
          border: `1px solid ${palette.borderSoft}`,
          outline: xray ? `1px dashed ${palette.xray}` : undefined,
        }}
      >
        <ol
          style={{
            listStyle: 'none',
            margin: 0,
            padding: 0,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: 4,
          }}
        >
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            const isEllipsis = item.id === 'ellipsis';
            const showFocus = isFocus && idx === 1;
            return (
              <li key={item.id} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                {idx > 0 && (
                  <span aria-hidden="true" style={{ color: palette.muted, fontSize: 13, paddingInline: 2 }}>
                    /
                  </span>
                )}
                {isLast ? (
                  <span
                    aria-current="page"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      minHeight: 44,
                      padding: '4px 6px',
                      fontSize: 13,
                      fontWeight: 700,
                      color: palette.ink,
                    }}
                  >
                    {item.label}
                  </span>
                ) : isEllipsis ? (
                  <span
                    aria-label="省略された中間階層"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      minHeight: 44,
                      padding: '4px 8px',
                      fontSize: 13,
                      color: palette.muted,
                    }}
                  >
                    …
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSelectedCrumb(item.id)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      minHeight: 44,
                      padding: '4px 8px',
                      fontSize: 13,
                      fontWeight: 500,
                      color: palette.accent,
                      background: 'transparent',
                      border: 'none',
                      borderRadius: 6,
                      textDecoration: 'underline',
                      textUnderlineOffset: 3,
                      cursor: 'pointer',
                      outline: showFocus
                        ? `2.5px solid ${palette.accent}`
                        : xray
                          ? `1px dotted ${palette.xray}`
                          : undefined,
                      outlineOffset: showFocus ? 2 : undefined,
                    }}
                  >
                    {item.label}
                  </button>
                )}
              </li>
            );
          })}
        </ol>
      </nav>

      <div
        style={{
          marginTop: Math.max(10, Math.round(space * 0.75)),
          padding: Math.max(10, Math.round(space * 0.75)),
          borderRadius: radius,
          background: palette.surface,
          border: `1px solid ${palette.borderSoft}`,
          fontSize: 13,
        }}
      >
        <strong style={{ display: 'block', marginBottom: 4 }}>{activeDetail.label}</strong>
        <span style={{ color: palette.muted }}>{activeDetail.summary}</span>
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
          <span>区切り「/」は aria-hidden</span>
          <span>現在地 aria-current="page"</span>
          <span>flex-wrap で折り返し</span>
        </div>
      )}
    </div>
  );
};

function generateBreadcrumbTrailCodes(values: Record<string, number>): Record<PatternCodeFormat, string> {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);

  const html = `${MIT_HTML_HEADER}
<section class="fp-breadcrumb-trail" style="--space:${space}px;--radius:${radius}px">
  <nav aria-label="パンくずリスト / Breadcrumb">
    <ol>
      <li><a href="#fp-bc-home">ホーム / Home</a></li>
      <li><a href="#fp-bc-library">UIライブラリ / Library</a></li>
      <li><span aria-current="page">パンくずリスト / Breadcrumb</span></li>
    </ol>
  </nav>
</section>
<style>
.fp-breadcrumb-trail {
  --fg-bg: #faf8f3;
  --fg-surface-alt: #f2ede2;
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
  font: 16px/1.6 system-ui, -apple-system, sans-serif;
  overflow-wrap: anywhere;

  & *, & *::before, & *::after { box-sizing: border-box; }
  & nav { padding: calc(var(--space) * 0.5) var(--space); border: 1px solid var(--fg-border); border-radius: var(--radius); background: var(--fg-surface-alt); }
  & ol { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; align-items: center; gap: 4px; }
  & li { display: inline-flex; align-items: center; gap: 6px; }
  & li + li::before { content: "/"; color: var(--fg-muted); }
  & a, & [aria-current="page"] { display: inline-flex; align-items: center; min-height: 44px; padding: 4px 6px; font-size: 0.875rem; }
  & a { color: var(--fg-accent); text-underline-offset: 3px; border-radius: 6px; transition: opacity 140ms ease; }
  & a:focus-visible { outline: 2.5px solid var(--fg-accent); outline-offset: 2px; }
  & [aria-current="page"] { font-weight: 700; color: var(--fg-ink); }
}
@media (prefers-color-scheme: dark) {
  .fp-breadcrumb-trail {
    --fg-bg: #191c22; --fg-surface-alt: #2b303b; --fg-ink: #eceae2;
    --fg-muted: #b5b2a8; --fg-border: #3a3f4b; --fg-accent: #6d93ff;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fp-breadcrumb-trail a { transition: none; }
}
</style>`;

  const tailwind = `${MIT_HTML_HEADER}
<nav aria-label="パンくずリスト / Breadcrumb" class="w-full rounded-[${radius}px] border border-[#D8D1C3] bg-[#F2EDE2] px-[${space}px] py-2 text-[#141519] dark:border-[#3A3F4B] dark:bg-[#2B303B] dark:text-[#ECEAE2]">
  <ol class="flex flex-wrap items-center gap-1 text-sm">
    <li class="inline-flex items-center gap-1.5">
      <a href="#home" class="inline-flex min-h-11 items-center rounded px-1.5 text-[#2555FF] underline underline-offset-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2555FF] dark:text-[#6D93FF]">ホーム / Home</a>
    </li>
    <li aria-hidden="true" class="text-[#4C4F57] dark:text-[#B5B2A8]">/</li>
    <li class="inline-flex items-center gap-1.5">
      <a href="#library" class="inline-flex min-h-11 items-center rounded px-1.5 text-[#2555FF] underline underline-offset-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2555FF] dark:text-[#6D93FF]">UIライブラリ / Library</a>
    </li>
    <li aria-hidden="true" class="text-[#4C4F57] dark:text-[#B5B2A8]">/</li>
    <li>
      <span aria-current="page" class="inline-flex min-h-11 items-center px-1.5 font-bold">パンくずリスト / Breadcrumb</span>
    </li>
  </ol>
</nav>`;

  const react = `${MIT_TS_HEADER}
import React from 'react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbTrailProps {
  items: BreadcrumbItem[];
}

export function BreadcrumbTrail({ items }: BreadcrumbTrailProps) {
  return (
    <nav aria-label="パンくずリスト / Breadcrumb" style={{ padding: '${Math.max(6, Math.round(space * 0.5))}px ${space}px', borderRadius: ${radius}, background: '#F2EDE2', border: '1px solid #D8D1C3' }}>
      <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6 }}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.label} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              {index > 0 && <span aria-hidden="true">/</span>}
              {isLast || !item.href ? (
                <span aria-current="page" style={{ display: 'inline-flex', alignItems: 'center', minHeight: 44, fontWeight: 700 }}>
                  {item.label}
                </span>
              ) : (
                <a href={item.href} style={{ display: 'inline-flex', alignItems: 'center', minHeight: 44, color: '#2555FF', textUnderlineOffset: 3 }}>
                  {item.label}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}`;

  return { html, tailwind, react };
}

function generateBreadcrumbTrailPrompt(values: Record<string, number>): string {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);
  return [
    '【1. 目的とコンポーネント構造】',
    '階層位置を示すパンくずリスト（Breadcrumb）を実装してください。nav[aria-label="パンくずリスト / Breadcrumb"] 内に順序付きリスト（ol）を置き、親階層をリンク、現在地を span[aria-current="page"] で表します。',
    '',
    '【2. デザイントークンと視覚仕様】',
    `--fg-bg / --fg-surface-alt / --fg-ink / --fg-muted / --fg-border / --fg-accent で Light / Dark 両対応にし、基準余白は ${space}px、角丸は ${radius}px、WCAG AA（4.5:1以上）のコントラストを保ちます。`,
    '',
    '【3. インタラクションと全状態仕様】',
    '3階層標準・深い階層（自動折り返し）・キーボードフォーカス（:focus-visible）・狭幅省略（…）の4状態に対応し、装飾用の区切り記号「/」は読み上げから除外します。',
    '',
    '【4. レスポンシブ＆日本語組版条件】',
    '360px幅でも横スクロールや切り捨て（overflow: hidden）を起こさず flex-wrap で自然に折り返し、各リンクのタップ高さを 44px 以上確保してください。',
    '',
    '【5. アクセシビリティ＆実装制約】',
    '現在地にはリンクを貼らず aria-current="page" を設定し、prefers-reduced-motion: reduce に対応。外部ライブラリなしで実装してください。',
  ].join('\n');
}

/* ============================================================================
 * 8. empty-state
 * ========================================================================== */

const EmptyStatePreview: React.FC<PatternPreviewProps> = ({
  values,
  theme = 'light',
  state = 'default',
  compare = 'good',
  xray = false,
}) => {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);
  const palette = getPatternPalette(theme);
  const [tipsVisible, setTipsVisible] = useState<boolean>(false);
  const [cleared, setCleared] = useState<boolean>(false);

  const showTips = state === 'tips-open' || tipsVisible;
  const isFiltered = state === 'filtered';
  const isFocus = state === 'focus';

  if (compare === 'bad') {
    return (
      <div
        style={{
          ...patternCssVars(palette),
          width: '100%',
          maxWidth: '32rem',
          padding: space,
          borderRadius: radius,
          background: 'var(--fg-bg)',
          color: 'var(--fg-muted)',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          textAlign: 'center',
          fontSize: 13,
        }}
      >
        データがありません。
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
          role="status" · CTA 44px
        </span>
      )}

      <section
        aria-label="検索結果0件の案内 / No matching results"
        role="status"
        style={{
          textAlign: 'center',
          padding: `${Math.round(space * 1.5)}px ${space}px`,
          borderRadius: radius,
          border: `1.5px dashed ${palette.border}`,
          background: palette.surface,
          outline: xray ? `1px dashed ${palette.xray}` : undefined,
        }}
      >
        <div
          aria-hidden="true"
          style={{
            width: 48,
            height: 48,
            margin: '0 auto 10px',
            borderRadius: 999,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: palette.surfaceAlt,
            color: palette.ink,
            fontSize: 22,
            fontWeight: 700,
          }}
        >
          ⌕
        </div>

        <h2 style={{ margin: '0 0 6px', fontSize: 17, fontWeight: 700 }}>
          {cleared
            ? '絞り込みを解除しました / Filters cleared'
            : '一致するノートが見つかりません / No matching notes'}
        </h2>

        <p style={{ margin: '0 auto', maxWidth: '36ch', fontSize: 13, lineHeight: 1.65, color: palette.muted }}>
          {isFiltered
            ? '「タグ: 公開済み」「期間: 今週」の条件に一致する項目はありません。保存済みのデータは削除されていません。'
            : 'キーワードを短くするか、絞り込み条件を1つ外して再検索してください。保存済みノートは安全に保持されています。'}
        </p>

        <div style={{ marginTop: 14, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 8 }}>
          <button
            type="button"
            onClick={() => setCleared((prev) => !prev)}
            style={{
              minHeight: 44,
              padding: '10px 16px',
              borderRadius: Math.max(4, Math.min(radius, 10)),
              border: `1.5px solid ${palette.accent}`,
              background: palette.accent,
              color: '#FFFFFF',
              fontSize: 13,
              fontWeight: 700,
              cursor: 'pointer',
              outline: isFocus ? `2.5px solid ${palette.ink}` : undefined,
              outlineOffset: isFocus ? 2 : undefined,
            }}
          >
            {cleared ? '元の0件表示へ戻す' : '絞り込みを解除 / Clear filters'}
          </button>

          <button
            type="button"
            aria-expanded={showTips}
            onClick={() => setTipsVisible((prev) => !prev)}
            style={{
              minHeight: 44,
              padding: '10px 14px',
              borderRadius: Math.max(4, Math.min(radius, 10)),
              border: `1px solid ${palette.border}`,
              background: 'transparent',
              color: palette.ink,
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {showTips ? '検索のヒントを閉じる' : '検索のヒントを見る'}
          </button>
        </div>

        {showTips && (
          <div
            style={{
              marginTop: 12,
              padding: '10px 12px',
              borderRadius: 8,
              background: palette.surfaceAlt,
              textAlign: 'left',
              fontSize: 12,
              lineHeight: 1.65,
              color: palette.ink,
            }}
          >
            <strong>検索のヒント / Search tips:</strong> 複合語を1語に減らす、英語表記と日本語表記を切り替える、日付フィルタを「全期間」に戻すと見つかりやすくなります。
          </div>
        )}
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
          <span>データ未削除の安心説明</span>
          <span>一次回復CTA + ヒント導線</span>
          <span>ボタン min-h 44px</span>
        </div>
      )}
    </div>
  );
};

function generateEmptyStateCodes(values: Record<string, number>): Record<PatternCodeFormat, string> {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);

  const html = `${MIT_HTML_HEADER}
<section class="fp-empty-state" style="--space:${space}px;--radius:${radius}px">
  <div class="empty" role="status" aria-label="検索結果0件 / No results">
    <span class="symbol" aria-hidden="true">⌕</span>
    <h2>一致するノートが見つかりません / No matching notes</h2>
    <p>キーワードを短くするか、絞り込み条件を1つ外して再検索してください。保存済みノートは削除されていません。</p>
    <div class="actions">
      <a class="cta primary" href="#fp-empty-reset">絞り込みを解除 / Clear filters</a>
      <a class="cta" href="#fp-empty-tips">検索のヒントを見る</a>
    </div>
  </div>
  <section id="fp-empty-tips" class="tips" tabindex="-1">
    <h3>検索のヒント / Search tips</h3>
    <p>キーワードを1語減らす、日英表記を切り替える、日付フィルタを全期間に戻すと見つかりやすくなります。</p>
  </section>
</section>
<style>
.fp-empty-state {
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
  font: 16px/1.65 system-ui, -apple-system, sans-serif;
  overflow-wrap: anywhere;

  & *, & *::before, & *::after { box-sizing: border-box; }
  & .empty { text-align: center; padding: calc(var(--space) * 1.5) var(--space); border: 1.5px dashed var(--fg-border); border-radius: var(--radius); background: var(--fg-surface); }
  & .symbol { display: inline-flex; align-items: center; justify-content: center; width: 48px; height: 48px; margin-bottom: 10px; border-radius: 999px; background: var(--fg-surface-alt); font-size: 1.5rem; }
  & h2 { margin: 0 0 8px; font-size: 1.125rem; }
  & .empty p { margin: 0 auto; max-width: 38ch; font-size: 0.875rem; color: var(--fg-muted); }
  & .actions { margin-top: 14px; display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; }
  & .cta { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; padding: 10px 16px; border: 1.5px solid var(--fg-border); border-radius: calc(var(--radius) * 0.75); color: var(--fg-ink); font-size: 0.875rem; font-weight: 700; text-decoration: none; transition: opacity 140ms ease; }
  & .cta.primary { border-color: var(--fg-accent); background: var(--fg-accent); color: #ffffff; }
  & .cta:focus-visible { outline: 2.5px solid var(--fg-accent); outline-offset: 2px; }
  & .tips { margin-top: var(--space); padding: var(--space); border-radius: var(--radius); background: var(--fg-surface-alt); font-size: 0.875rem; }
  & .tips h3 { margin: 0 0 6px; font-size: 0.9375rem; }
  & .tips p { margin: 0; color: var(--fg-muted); }
}
@media (prefers-color-scheme: dark) {
  .fp-empty-state {
    --fg-bg: #191c22; --fg-surface: #22262f; --fg-surface-alt: #2b303b;
    --fg-ink: #eceae2; --fg-muted: #b5b2a8; --fg-border: #636773; --fg-accent: #6d93ff;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fp-empty-state .cta { transition: none; }
}
</style>`;

  const tailwind = `${MIT_HTML_HEADER}
<section role="status" aria-label="検索結果0件 / No results" class="w-full rounded-[${radius}px] bg-[#FAF8F3] p-[${space}px] text-[#141519] dark:bg-[#191C22] dark:text-[#ECEAE2]">
  <div class="rounded-[${radius}px] border border-dashed border-[#8C887E] bg-white px-[${space}px] py-6 text-center dark:border-[#636773] dark:bg-[#22262F]">
    <div aria-hidden="true" class="mx-auto mb-3 inline-flex size-12 items-center justify-center rounded-full bg-[#F2EDE2] text-2xl dark:bg-[#2B303B]">⌕</div>
    <h2 class="text-base font-bold">一致するノートが見つかりません / No matching notes</h2>
    <p class="mx-auto mt-1.5 max-w-[38ch] text-sm text-[#4C4F57] dark:text-[#B5B2A8]">
      キーワードを短くするか、絞り込み条件を1つ外してください。保存済みノートは削除されていません。
    </p>
    <div class="mt-4 flex flex-wrap justify-center gap-2">
      <button type="button" class="inline-flex min-h-11 items-center rounded-[${Math.max(4, Math.min(radius, 10))}px] bg-[#2555FF] px-4 py-2 text-sm font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2555FF] dark:bg-[#6D93FF] dark:text-[#141519]">
        絞り込みを解除 / Clear filters
      </button>
      <a href="#search-tips" class="inline-flex min-h-11 items-center rounded-[${Math.max(4, Math.min(radius, 10))}px] border border-[#8C887E] px-4 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2555FF]">
        検索のヒントを見る
      </a>
    </div>
  </div>
</section>`;

  const react = `${MIT_TS_HEADER}
import React from 'react';

export interface EmptyStateProps {
  title?: string;
  description?: string;
  onClearFilters?: () => void;
  tipsHref?: string;
}

export function EmptyState({
  title = '一致するノートが見つかりません / No matching notes',
  description = 'キーワードを短くするか、絞り込み条件を1つ外してください。保存済みノートは削除されていません。',
  onClearFilters,
  tipsHref = '#search-tips',
}: EmptyStateProps) {
  return (
    <section
      role="status"
      aria-label={title}
      style={{ textAlign: 'center', padding: ${Math.round(space * 1.5)}, border: '1.5px dashed #8C887E', borderRadius: ${radius}, background: '#FFFFFF' }}
    >
      <div aria-hidden="true" style={{ width: 48, height: 48, margin: '0 auto 10px', borderRadius: 999, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: '#F2EDE2', fontSize: 22 }}>
        ⌕
      </div>
      <h2 style={{ margin: '0 0 8px', fontSize: 18 }}>{title}</h2>
      <p style={{ margin: '0 auto', maxWidth: '38ch', fontSize: 14, lineHeight: 1.65 }}>{description}</p>
      <div style={{ marginTop: 14, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 8 }}>
        {onClearFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            style={{ minHeight: 44, padding: '10px 16px', borderRadius: ${Math.max(4, Math.min(radius, 10))}, border: 'none', background: '#2555FF', color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}
          >
            絞り込みを解除 / Clear filters
          </button>
        )}
        <a href={tipsHref} style={{ display: 'inline-flex', alignItems: 'center', minHeight: 44, padding: '10px 14px', borderRadius: ${Math.max(4, Math.min(radius, 10))}, border: '1px solid #8C887E', textDecoration: 'none' }}>
          検索のヒントを見る
        </a>
      </div>
    </section>
  );
}`;

  return { html, tailwind, react };
}

function generateEmptyStatePrompt(values: Record<string, number>): string {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);
  return [
    '【1. 目的とコンポーネント構造】',
    '検索結果や一覧が0件だった際のエンプティステートを実装してください。アイコン（aria-hidden）・見出し・安心説明（データが消えたわけではない旨）・一次回復アクション（絞り込み解除）・補助ヒント導線で構成します。',
    '',
    '【2. デザイントークンと視覚仕様】',
    `--fg-bg / --fg-surface / --fg-surface-alt / --fg-ink / --fg-muted / --fg-border / --fg-accent を定義し Light / Dark 両対応にします。基準余白は ${space}px、角丸は ${radius}px、WCAG AA（4.5:1以上）を満たすこと。`,
    '',
    '【3. インタラクションと全状態仕様】',
    '0件結果・フィルタ絞り込み中・ヒント展開・CTAフォーカスの4状態に対応し、動的に0件へ変化した場合は role="status" でスクリーンリーダーへ通知してください。',
    '',
    '【4. レスポンシブ＆日本語組版条件】',
    '360px幅でもボタン群が flex-wrap で重ならず、各ボタンは最小高さ44px以上、説明文は max-width: 38ch で中央揃えの読みやすい幅を保ちます。',
    '',
    '【5. アクセシビリティ＆実装制約】',
    '読み込み中や通信エラーとは明確に使い分け、装飾アイコンは aria-hidden="true" とします。prefers-reduced-motion: reduce に対応し外部ライブラリなしで実装してください。',
  ].join('\n');
}

/* ============================================================================
 * 9. responsive-data-table
 * ========================================================================== */

const TABLE_ROWS = [
  { format: 'HTML', bestFor: 'レスポンシブな閲覧 / Responsive reading', check: '見出し階層とキーボード操作', size: '軽量 (~12KB)' },
  { format: 'PDF', bestFor: '印刷・固定レイアウト / Fixed layout', check: 'テキスト選択と読み上げ順序', size: '中量 (~180KB)' },
  { format: 'Plain text', bestFor: '最小限のデータ交換 / Simple exchange', check: '文字コード UTF-8 と改行幅', size: '極小 (~2KB)' },
];

const ResponsiveDataTablePreview: React.FC<PatternPreviewProps> = ({
  values,
  theme = 'light',
  state = 'default',
  compare = 'good',
  xray = false,
}) => {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);
  const palette = getPatternPalette(theme);
  const [highlightRow, setHighlightRow] = useState<number>(0);

  const isFocus = state === 'focus';
  const isScrolled = state === 'scrolled';
  const isCompact = state === 'compact';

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
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 10, tableLayout: 'fixed' }}>
          <tbody>
            {TABLE_ROWS.map((row) => (
              <tr key={row.format}>
                <td style={{ padding: 3, borderBottom: `1px solid ${palette.borderSoft}`, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{row.format}</td>
                <td style={{ padding: 3, borderBottom: `1px solid ${palette.borderSoft}`, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{row.bestFor}</td>
                <td style={{ padding: 3, borderBottom: `1px solid ${palette.borderSoft}`, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{row.check}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div
      style={{
        ...patternCssVars(palette),
        position: 'relative',
        width: '100%',
        maxWidth: isCompact ? '22rem' : '42rem',
        padding: space,
        borderRadius: radius,
        background: 'var(--fg-bg)',
        color: 'var(--fg-ink)',
        fontFamily: 'system-ui, -apple-system, sans-serif',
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
          role="region" tabindex="0" · scope
        </span>
      )}

      <p id="preview-table-help" style={{ margin: '0 0 8px', fontSize: 12, color: palette.muted }}>
        狭い画面では表領域をフォーカスして左右キーで横スクロールできます（見本データ）。
        {isScrolled ? ' ← 横スクロール中 →' : ''}
      </p>

      <div
        role="region"
        aria-label="公開形式の比較表 / Format comparison"
        aria-describedby="preview-table-help"
        tabIndex={0}
        style={{
          maxWidth: '100%',
          overflowX: 'auto',
          borderRadius: radius,
          border: `1.5px solid ${isFocus ? palette.accent : palette.borderSoft}`,
          background: palette.surface,
          outline: isFocus
            ? `2.5px solid ${palette.accent}`
            : xray
              ? `1px dashed ${palette.xray}`
              : undefined,
          outlineOffset: isFocus ? 2 : undefined,
        }}
      >
        <table
          style={{
            width: '100%',
            minWidth: '30rem',
            borderCollapse: 'collapse',
            fontSize: 13,
            transform: isScrolled ? 'translateX(-48px)' : undefined,
            transition: 'transform 160ms ease',
          }}
        >
          <caption
            style={{
              textAlign: 'left',
              fontWeight: 700,
              fontSize: 14,
              padding: `${Math.max(10, Math.round(space * 0.75))}px ${space}px`,
              borderBottom: `1px solid ${palette.borderSoft}`,
              color: palette.ink,
            }}
          >
            公開形式の比較 / Publishing formats
          </caption>
          <thead>
            <tr style={{ background: palette.surfaceAlt }}>
              <th scope="col" style={{ textAlign: 'left', padding: `${Math.max(10, Math.round(space * 0.7))}px ${space}px`, borderBottom: `1px solid ${palette.border}` }}>
                形式 / Format
              </th>
              <th scope="col" style={{ textAlign: 'left', padding: `${Math.max(10, Math.round(space * 0.7))}px ${space}px`, borderBottom: `1px solid ${palette.border}` }}>
                適した用途 / Best for
              </th>
              <th scope="col" style={{ textAlign: 'left', padding: `${Math.max(10, Math.round(space * 0.7))}px ${space}px`, borderBottom: `1px solid ${palette.border}` }}>
                共有前の確認 / Check
              </th>
              <th scope="col" style={{ textAlign: 'right', padding: `${Math.max(10, Math.round(space * 0.7))}px ${space}px`, borderBottom: `1px solid ${palette.border}` }}>
                目安 / Size
              </th>
            </tr>
          </thead>
          <tbody>
            {TABLE_ROWS.map((row, idx) => {
              const selected = highlightRow === idx;
              return (
                <tr
                  key={row.format}
                  onClick={() => setHighlightRow(idx)}
                  style={{
                    background: selected ? palette.accentBg : 'transparent',
                    cursor: 'pointer',
                  }}
                >
                  <th
                    scope="row"
                    style={{
                      textAlign: 'left',
                      verticalAlign: 'top',
                      padding: `${Math.max(10, Math.round(space * 0.7))}px ${space}px`,
                      borderBottom: idx === TABLE_ROWS.length - 1 ? 'none' : `1px solid ${palette.borderSoft}`,
                      fontWeight: 700,
                      color: selected ? palette.accent : palette.ink,
                    }}
                  >
                    {row.format}
                  </th>
                  <td
                    style={{
                      verticalAlign: 'top',
                      padding: `${Math.max(10, Math.round(space * 0.7))}px ${space}px`,
                      borderBottom: idx === TABLE_ROWS.length - 1 ? 'none' : `1px solid ${palette.borderSoft}`,
                      color: palette.ink,
                    }}
                  >
                    {row.bestFor}
                  </td>
                  <td
                    style={{
                      verticalAlign: 'top',
                      padding: `${Math.max(10, Math.round(space * 0.7))}px ${space}px`,
                      borderBottom: idx === TABLE_ROWS.length - 1 ? 'none' : `1px solid ${palette.borderSoft}`,
                      color: palette.muted,
                    }}
                  >
                    {row.check}
                  </td>
                  <td
                    style={{
                      textAlign: 'right',
                      verticalAlign: 'top',
                      fontVariantNumeric: 'tabular-nums',
                      whiteSpace: 'nowrap',
                      padding: `${Math.max(10, Math.round(space * 0.7))}px ${space}px`,
                      borderBottom: idx === TABLE_ROWS.length - 1 ? 'none' : `1px solid ${palette.borderSoft}`,
                      color: palette.muted,
                    }}
                  >
                    {row.size}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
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
          <span>caption + th[scope="col|row"]</span>
          <span>横スクロールを .scroll 内に隔離</span>
          <span>数値列は右揃え tabular-nums</span>
        </div>
      )}
    </div>
  );
};

function generateResponsiveDataTableCodes(values: Record<string, number>): Record<PatternCodeFormat, string> {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);

  const html = `${MIT_HTML_HEADER}
<section class="fp-responsive-data-table" style="--space:${space}px;--radius:${radius}px">
  <p id="fp-table-help" class="help">狭い画面では表領域をフォーカスして左右キーで横スクロールできます（見本データ）。</p>
  <div class="scroll" role="region" aria-label="公開形式の比較 / Format comparison" aria-describedby="fp-table-help" tabindex="0">
    <table>
      <caption>公開形式の比較 / Publishing formats</caption>
      <thead>
        <tr>
          <th scope="col">形式 / Format</th>
          <th scope="col">適した用途 / Best for</th>
          <th scope="col">共有前の確認 / Check</th>
          <th scope="col" class="num">目安 / Size</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">HTML</th>
          <td>レスポンシブな閲覧 / Responsive reading</td>
          <td>見出し階層とキーボード操作</td>
          <td class="num">~12KB</td>
        </tr>
        <tr>
          <th scope="row">PDF</th>
          <td>印刷・固定レイアウト / Fixed layout</td>
          <td>テキスト選択と読み上げ順序</td>
          <td class="num">~180KB</td>
        </tr>
        <tr>
          <th scope="row">Plain text</th>
          <td>最小限のデータ交換 / Simple exchange</td>
          <td>文字コード UTF-8 と改行幅</td>
          <td class="num">~2KB</td>
        </tr>
      </tbody>
    </table>
  </div>
</section>
<style>
.fp-responsive-data-table {
  --fg-bg: #faf8f3;
  --fg-surface: #ffffff;
  --fg-surface-alt: #f2ede2;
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
  font: 16px/1.6 system-ui, -apple-system, sans-serif;

  & *, & *::before, & *::after { box-sizing: border-box; }
  & .help { margin: 0 0 8px; font-size: 0.8125rem; color: var(--fg-muted); }
  & .scroll { max-width: 100%; overflow-x: auto; border: 1px solid var(--fg-border); border-radius: var(--radius); background: var(--fg-surface); }
  & .scroll:focus-visible { outline: 2.5px solid var(--fg-accent); outline-offset: 2px; }
  & table { border-collapse: collapse; width: 100%; min-width: 32rem; }
  & caption { text-align: left; font-weight: 700; padding: calc(var(--space) * 0.75) var(--space); border-bottom: 1px solid var(--fg-border); }
  & th, & td { text-align: left; vertical-align: top; padding: calc(var(--space) * 0.75) var(--space); border-bottom: 1px solid var(--fg-border); font-size: 0.875rem; }
  & thead { background: var(--fg-surface-alt); }
  & tbody tr:last-child > * { border-bottom: 0; }
  & .num { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
}
@media (prefers-color-scheme: dark) {
  .fp-responsive-data-table {
    --fg-bg: #191c22; --fg-surface: #22262f; --fg-surface-alt: #2b303b;
    --fg-ink: #eceae2; --fg-muted: #b5b2a8; --fg-border: #3a3f4b; --fg-accent: #6d93ff;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fp-responsive-data-table * { transition: none; }
}
</style>`;

  const tailwind = `${MIT_HTML_HEADER}
<section class="w-full rounded-[${radius}px] bg-[#FAF8F3] p-[${space}px] text-[#141519] dark:bg-[#191C22] dark:text-[#ECEAE2]">
  <p id="tw-table-help" class="mb-2 text-xs text-[#4C4F57] dark:text-[#B5B2A8]">
    狭い画面では表領域をフォーカスして左右キーで横スクロールできます（見本データ）。
  </p>
  <div role="region" aria-label="公開形式の比較 / Format comparison" aria-describedby="tw-table-help" tabIndex={0} class="max-w-full overflow-x-auto rounded-[${radius}px] border border-[#D8D1C3] bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2555FF] dark:border-[#3A3F4B] dark:bg-[#22262F] dark:focus-visible:outline-[#6D93FF]">
    <table class="w-full min-w-[32rem] border-collapse text-left text-sm">
      <caption class="border-b border-[#D8D1C3] px-[${space}px] py-3 text-left font-bold dark:border-[#3A3F4B]">公開形式の比較 / Publishing formats</caption>
      <thead class="bg-[#F2EDE2] dark:bg-[#2B303B]">
        <tr>
          <th scope="col" class="border-b border-[#D8D1C3] px-[${space}px] py-2.5 dark:border-[#3A3F4B]">形式 / Format</th>
          <th scope="col" class="border-b border-[#D8D1C3] px-[${space}px] py-2.5 dark:border-[#3A3F4B]">適した用途</th>
          <th scope="col" class="border-b border-[#D8D1C3] px-[${space}px] py-2.5 dark:border-[#3A3F4B]">共有前の確認</th>
          <th scope="col" class="border-b border-[#D8D1C3] px-[${space}px] py-2.5 text-right dark:border-[#3A3F4B]">目安</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-[#D8D1C3] dark:divide-[#3A3F4B]">
        <tr><th scope="row" class="px-[${space}px] py-2.5 font-bold">HTML</th><td class="px-[${space}px] py-2.5">レスポンシブ閲覧</td><td class="px-[${space}px] py-2.5">見出し階層</td><td class="px-[${space}px] py-2.5 text-right tabular-nums">~12KB</td></tr>
        <tr><th scope="row" class="px-[${space}px] py-2.5 font-bold">PDF</th><td class="px-[${space}px] py-2.5">固定レイアウト</td><td class="px-[${space}px] py-2.5">読み上げ順序</td><td class="px-[${space}px] py-2.5 text-right tabular-nums">~180KB</td></tr>
      </tbody>
    </table>
  </div>
</section>`;

  const react = `${MIT_TS_HEADER}
import React, { useId } from 'react';

export interface TableRowData {
  format: string;
  bestFor: string;
  check: string;
  size: string;
}

export interface ResponsiveDataTableProps {
  caption: string;
  rows: TableRowData[];
}

export function ResponsiveDataTable({ caption, rows }: ResponsiveDataTableProps) {
  const helpId = useId();

  return (
    <section style={{ width: '100%' }}>
      <p id={helpId} style={{ margin: '0 0 8px', fontSize: 12 }}>
        狭い画面では表領域をフォーカスして左右キーで横スクロールできます。
      </p>
      <div
        role="region"
        aria-label={caption}
        aria-describedby={helpId}
        tabIndex={0}
        style={{ maxWidth: '100%', overflowX: 'auto', border: '1px solid #D8D1C3', borderRadius: ${radius}, background: '#FFFFFF' }}
      >
        <table style={{ width: '100%', minWidth: '32rem', borderCollapse: 'collapse' }}>
          <caption style={{ textAlign: 'left', fontWeight: 700, padding: ${space} }}>{caption}</caption>
          <thead>
            <tr style={{ background: '#F2EDE2' }}>
              <th scope="col" style={{ textAlign: 'left', padding: ${space} }}>形式</th>
              <th scope="col" style={{ textAlign: 'left', padding: ${space} }}>適した用途</th>
              <th scope="col" style={{ textAlign: 'left', padding: ${space} }}>共有前の確認</th>
              <th scope="col" style={{ textAlign: 'right', padding: ${space} }}>目安</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.format}>
                <th scope="row" style={{ textAlign: 'left', padding: ${space}, borderTop: '1px solid #D8D1C3' }}>{row.format}</th>
                <td style={{ padding: ${space}, borderTop: '1px solid #D8D1C3' }}>{row.bestFor}</td>
                <td style={{ padding: ${space}, borderTop: '1px solid #D8D1C3' }}>{row.check}</td>
                <td style={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums', padding: ${space}, borderTop: '1px solid #D8D1C3' }}>{row.size}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}`;

  return { html, tailwind, react };
}

function generateResponsiveDataTablePrompt(values: Record<string, number>): string {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);
  return [
    '【1. 目的とコンポーネント構造】',
    '狭い画面でもページ全体を崩さずに閲覧できる横スクロール対応の比較表を実装してください。スクロール容器に role="region" / aria-label / aria-describedby / tabindex="0" を付け、表には caption・thead・th[scope="col"|"row"] を必ず含めます。',
    '',
    '【2. デザイントークンと視覚仕様】',
    `--fg-bg / --fg-surface / --fg-surface-alt / --fg-ink / --fg-muted / --fg-border / --fg-accent で Light / Dark 両対応にし、セル余白は ${space}px、外枠角丸は ${radius}px、数値列は右揃え＋tabular-nums とします。`,
    '',
    '【3. インタラクションと全状態仕様】',
    '標準表示・横スクロール中・キーボードフォーカス（:focus-visible）・360px狭幅の4状態を用意し、キーボードのみでも表領域へフォーカスして左右矢印キーでスクロールできること。',
    '',
    '【4. レスポンシブ＆日本語組版条件】',
    '360px幅では .scroll 容器内だけで横スクロールを完結させ、ページ本体の横はみ出しをゼロに保ちます。セル文字を省略記号で切り捨てず、縦方向に自然に折り返してください。',
    '',
    '【5. アクセシビリティ＆実装制約】',
    '表見出しとデータの対応（scope）を壊さず、prefers-reduced-motion: reduce でトランジションを無効化。外部テーブルライブラリなしで実装してください。',
  ].join('\n');
}

export const navigationDataV2Bundles: Record<string, PracticalV2Bundle> = {
  'breadcrumb-trail': {
    states: [
      { id: 'default', label: '3階層' },
      { id: 'deep', label: '深い階層' },
      { id: 'focus', label: 'フォーカス' },
      { id: 'compact', label: '狭幅省略' },
    ],
    comparison: {
      changedElement: 'flex-wrap 折り返し・aria-current="page"・44pxリンク',
      goodLabel: '改善例 (Good)',
      badLabel: 'よくある失敗 (Bad)',
      goodReason:
        '上位階層リンクに44px高さを確保し、現在地を太字＋aria-current="page" で区別しつつ狭幅では折り返すため迷わない。',
      badReason:
        '折り返し禁止で端が見切れ、現在地と親階層の区別もタップ余白もないと、モバイルで戻る操作に失敗する。',
    },
    xrayNotes: [
      'nav[aria-label] + ol で階層順序を支援技術へ正確に伝達',
      '現在地はリンクにせず span[aria-current="page"] で明示',
      '区切り記号「/」は aria-hidden 扱い（またはCSS疑似要素）',
      '各リンクは min-height: 44px と flex-wrap で360px幅に対応',
    ],
    verification: makeVerification(),
    performanceNotes:
      '軽量なリスト構造と Flexbox のみで構成され、描画負荷はほぼゼロです。',
    responsiveNotes:
      '360px幅でも横はみ出しせず複数行へ自然に折り返し、深い階層では中間省略にも対応できます。',
    Preview: BreadcrumbTrailPreview,
    generateCodes: generateBreadcrumbTrailCodes,
    generatePrompt: generateBreadcrumbTrailPrompt,
  },
  'empty-state': {
    states: [
      { id: 'default', label: '0件結果' },
      { id: 'filtered', label: '絞り込み中' },
      { id: 'tips-open', label: 'ヒント展開' },
      { id: 'focus', label: 'フォーカス' },
    ],
    comparison: {
      changedElement: 'データ未削除の安心説明・一次回復CTA・検索ヒント導線',
      goodLabel: '改善例 (Good)',
      badLabel: 'よくある失敗 (Bad)',
      goodReason:
        '0件の理由と「データは消えていない」安心説明に加え、絞り込み解除ボタンと検索ヒントを添えることで即座に復帰できる。',
      badReason:
        '「データがありません」の一言だけでは、保存データが消えたのか検索条件が厳しいのか分からず行き止まりになる。',
    },
    xrayNotes: [
      'role="status" により動的検索で0件になった変化を支援技術へ通知',
      '一次回復CTA（絞り込み解除）と補助導線（検索ヒント）を44px以上で配置',
      '説明文は max-width: 38ch で中央揃えの可読性を維持',
      '装飾アイコンは aria-hidden="true" で読み上げノイズを回避',
    ],
    verification: makeVerification(),
    performanceNotes:
      '画像素材や外部アイコンフォントを使わず、即座に表示される軽量実装です。',
    responsiveNotes:
      '360px幅でもボタンが縦に折り返され、余白と可読幅を保ちます。',
    Preview: EmptyStatePreview,
    generateCodes: generateEmptyStateCodes,
    generatePrompt: generateEmptyStatePrompt,
  },
  'responsive-data-table': {
    states: [
      { id: 'default', label: '標準表示' },
      { id: 'scrolled', label: '横スクロール中' },
      { id: 'focus', label: '領域フォーカス' },
      { id: 'compact', label: '360px狭幅' },
    ],
    comparison: {
      changedElement: 'フォーカス可能スクロール領域・caption・th[scope]',
      goodLabel: '改善例 (Good)',
      badLabel: 'よくある失敗 (Bad)',
      goodReason:
        'tabindex="0" の role="region" 内で横スクロールを完結させ、caption と th[scope] で見出し対応を保つため狭い画面でも読める。',
      badReason:
        '見出しもスクロール領域もなく文字を省略記号（…）で切り捨てると、重要な比較項目が判読不能になる。',
    },
    xrayNotes: [
      'スクロール容器に role="region" / tabindex="0" / aria-describedby を付与',
      'caption と th[scope="col" | "row"] でセルと見出しの対応を保証',
      '横スクロールを .scroll 内に閉じ込め、ページ全体の横はみ出しを防止',
      '数値列は右揃え＋tabular-nums で比較しやすく整列',
    ],
    verification: makeVerification(),
    performanceNotes:
      '標準の table 要素と CSS overflow-x: auto のみで動作し、JSによる幅計算は不要です。',
    responsiveNotes:
      '360px幅でもページ本体の横スクロールを発生させず、キーボード左右キーで表内を移動できます。',
    Preview: ResponsiveDataTablePreview,
    generateCodes: generateResponsiveDataTableCodes,
    generatePrompt: generateResponsiveDataTablePrompt,
  },
};
