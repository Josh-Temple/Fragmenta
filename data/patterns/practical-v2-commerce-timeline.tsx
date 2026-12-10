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
 * 4. pricing-comparison
 * ========================================================================== */

const PLANS = [
  {
    id: 'personal',
    name: 'Personal / 個人',
    badge: '基本プラン',
    monthly: '¥1,200',
    annual: '¥980',
    period: '/ 月（税込・見本）',
    features: ['ワークスペース 1件', 'HTML / CSS エクスポート', 'メールサポート'],
    cta: 'Personal を確認',
    featured: false,
  },
  {
    id: 'team',
    name: 'Team / チーム',
    badge: '共同作業向け',
    monthly: '¥3,200',
    annual: '¥2,600',
    period: '/ 月（税込・見本）',
    features: ['共有ワークスペース 無制限', 'チーム権限＆履歴管理', '優先サポート＆請求書対応'],
    cta: 'Team を確認',
    featured: true,
  },
];

const PricingComparisonPreview: React.FC<PatternPreviewProps> = ({
  values,
  theme = 'light',
  state = 'default',
  compare = 'good',
  xray = false,
}) => {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);
  const palette = getPatternPalette(theme);
  const [selectedPlan, setSelectedPlan] = useState<string>('team');

  const isAnnual = state === 'annual';
  const isSelectedState = state === 'selected';
  const isFocus = state === 'focus';

  if (compare === 'bad') {
    return (
      <div
        style={{
          ...patternCssVars(palette),
          width: '100%',
          maxWidth: '38rem',
          padding: space,
          borderRadius: radius,
          background: 'var(--fg-bg)',
          color: 'var(--fg-ink)',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              style={{
                padding: 8,
                border: `1px solid ${palette.borderSoft}`,
                background: palette.surface,
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 700 }}>{plan.name}</div>
              <div style={{ fontSize: 18, fontWeight: 800, margin: '4px 0' }}>{plan.monthly}</div>
              <div style={{ fontSize: 11, color: palette.muted }}>機能一覧あり</div>
              <span
                style={{
                  display: 'inline-block',
                  marginTop: 6,
                  fontSize: 11,
                  textDecoration: 'underline',
                  color: palette.muted,
                }}
              >
                選択
              </span>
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
          auto-fit 220px · CTA 44px
        </span>
      )}

      <p
        style={{
          margin: '0 0 10px',
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: '0.06em',
          color: palette.muted,
        }}
      >
        ILLUSTRATIVE PRICES · 見本料金（実決済なし）{isAnnual ? ' · 年額20%割引表示' : ''}
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: space,
        }}
      >
        {PLANS.map((plan, idx) => {
          const isChosen = (isSelectedState || selectedPlan === plan.id) && selectedPlan === plan.id;
          const showFocus = isFocus && idx === 1;
          return (
            <article
              key={plan.id}
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: Math.max(10, Math.round(space * 0.75)),
                padding: space,
                borderRadius: radius,
                background: palette.surface,
                border: `${plan.featured || isChosen ? 2 : 1}px solid ${
                  isChosen ? palette.accent : plan.featured ? palette.ink : palette.borderSoft
                }`,
                outline: xray ? `1px dashed ${palette.xray}` : undefined,
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6, flexWrap: 'wrap' }}>
                  <h2 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>{plan.name}</h2>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      padding: '2px 7px',
                      borderRadius: 999,
                      background: plan.featured ? palette.accentBg : palette.surfaceAlt,
                      color: plan.featured ? palette.accent : palette.muted,
                    }}
                  >
                    {plan.badge}
                  </span>
                </div>

                <p style={{ margin: '10px 0 8px', fontSize: 26, fontWeight: 800, lineHeight: 1.15 }}>
                  {isAnnual ? plan.annual : plan.monthly}{' '}
                  <small style={{ fontSize: 12, fontWeight: 500, color: palette.muted }}>{plan.period}</small>
                </p>

                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, lineHeight: 1.65, color: palette.muted }}>
                  {plan.features.map((feat) => (
                    <li key={feat}>{feat}</li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                aria-pressed={isChosen}
                onClick={() => setSelectedPlan(plan.id)}
                style={{
                  width: '100%',
                  minHeight: 44,
                  padding: '10px 14px',
                  borderRadius: Math.max(4, Math.min(radius, 10)),
                  border: `1.5px solid ${isChosen ? palette.accent : palette.ink}`,
                  background: isChosen ? palette.accent : 'transparent',
                  color: isChosen ? '#FFFFFF' : palette.ink,
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: 'pointer',
                  outline: showFocus ? `2.5px solid ${palette.accent}` : undefined,
                  outlineOffset: showFocus ? 2 : undefined,
                }}
              >
                {isChosen ? `✓ ${plan.cta}（選択中）` : plan.cta}
              </button>
            </article>
          );
        })}
      </div>

      <p style={{ margin: '10px 0 0', fontSize: 12, color: palette.muted, lineHeight: 1.55 }}>
        注記：購入前に税区分・自動更新・解約手順を必ず明記してください（現在の選択：{selectedPlan === 'team' ? 'Team' : 'Personal'}）。
      </p>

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
          <span>等高カード flex-col</span>
          <span>CTA min-h 44px</span>
          <span>税・解約注記を近接配置</span>
        </div>
      )}
    </div>
  );
};

function generatePricingComparisonCodes(values: Record<string, number>): Record<PatternCodeFormat, string> {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);

  const html = `${MIT_HTML_HEADER}
<section class="fp-pricing-comparison" aria-label="料金プラン比較 / Example plans" style="--space:${space}px;--radius:${radius}px">
  <p class="eyebrow">ILLUSTRATIVE PRICES · 見本料金（実決済なし）</p>
  <div class="plans">
    <article class="plan">
      <div class="head">
        <h2>Personal / 個人</h2>
        <span class="badge">基本プラン</span>
      </div>
      <p class="price">¥1,200 <small>/ 月（税込・見本）</small></p>
      <ul>
        <li>ワークスペース 1件</li>
        <li>HTML / CSS エクスポート</li>
        <li>メールサポート</li>
      </ul>
      <a class="cta" href="#fp-pricing-note">Personal を確認</a>
    </article>
    <article class="plan featured">
      <div class="head">
        <h2>Team / チーム</h2>
        <span class="badge">共同作業向け</span>
      </div>
      <p class="price">¥3,200 <small>/ 月（税込・見本）</small></p>
      <ul>
        <li>共有ワークスペース 無制限</li>
        <li>チーム権限＆履歴管理</li>
        <li>優先サポート＆請求書対応</li>
      </ul>
      <a class="cta primary" href="#fp-pricing-note">Team を確認</a>
    </article>
  </div>
  <p id="fp-pricing-note" class="note" tabindex="-1">
    見本データです。本番では実際の決済画面へ接続し、税区分・自動更新・解約条件を申込前に明示してください。
  </p>
</section>
<style>
.fp-pricing-comparison {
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
  font: 16px/1.6 system-ui, -apple-system, sans-serif;
  overflow-wrap: anywhere;

  & *, & *::before, & *::after { box-sizing: border-box; }
  & .eyebrow { margin: 0 0 10px; font-size: 0.75rem; font-weight: 700; letter-spacing: 0.06em; color: var(--fg-muted); }
  & .plans { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space); }
  & .plan { display: flex; flex-direction: column; justify-content: space-between; gap: 12px; padding: var(--space); border: 1px solid var(--fg-border); border-radius: var(--radius); background: var(--fg-surface); }
  & .plan.featured { border: 2px solid var(--fg-accent); }
  & .head { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
  & h2 { margin: 0; font-size: 1.0625rem; }
  & .badge { font-size: 0.75rem; font-weight: 700; padding: 2px 8px; border-radius: 999px; background: var(--fg-surface-alt); color: var(--fg-muted); }
  & .featured .badge { background: var(--fg-accent-bg); color: var(--fg-accent); }
  & .price { margin: 0; font-size: 1.75rem; font-weight: 800; line-height: 1.2; }
  & .price small { font-size: 0.8125rem; font-weight: 500; color: var(--fg-muted); }
  & ul { margin: 0; padding-left: 1.2rem; color: var(--fg-muted); font-size: 0.875rem; }
  & .cta { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; padding: 10px 14px; border: 1.5px solid var(--fg-ink); border-radius: calc(var(--radius) * 0.75); color: var(--fg-ink); font-weight: 700; text-decoration: none; transition: opacity 140ms ease; }
  & .cta.primary { border-color: var(--fg-accent); background: var(--fg-accent); color: #ffffff; }
  & .cta:focus-visible { outline: 2.5px solid var(--fg-accent); outline-offset: 2px; }
  & .note { margin: 12px 0 0; font-size: 0.8125rem; color: var(--fg-muted); }
}
@media (max-width: 560px) {
  .fp-pricing-comparison .plans { grid-template-columns: 1fr; }
}
@media (prefers-color-scheme: dark) {
  .fp-pricing-comparison {
    --fg-bg: #191c22; --fg-surface: #22262f; --fg-surface-alt: #2b303b;
    --fg-ink: #eceae2; --fg-muted: #b5b2a8; --fg-border: #3a3f4b;
    --fg-accent: #6d93ff; --fg-accent-bg: #1d2948;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fp-pricing-comparison .cta { transition: none; }
}
</style>`;

  const tailwind = `${MIT_HTML_HEADER}
<section aria-label="料金プラン比較 / Example plans" class="w-full rounded-[${radius}px] bg-[#FAF8F3] p-[${space}px] text-[#141519] dark:bg-[#191C22] dark:text-[#ECEAE2]">
  <p class="mb-3 text-xs font-bold tracking-wider text-[#4C4F57] dark:text-[#B5B2A8]">ILLUSTRATIVE PRICES · 見本料金（実決済なし）</p>
  <div class="grid grid-cols-1 gap-[${space}px] sm:grid-cols-2">
    <article class="flex flex-col justify-between gap-3 rounded-[${radius}px] border border-[#D8D1C3] bg-white p-[${space}px] dark:border-[#3A3F4B] dark:bg-[#22262F]">
      <div class="space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-base font-bold">Personal / 個人</h2>
          <span class="rounded-full bg-[#F2EDE2] px-2 py-0.5 text-xs font-bold text-[#4C4F57] dark:bg-[#2B303B] dark:text-[#B5B2A8]">基本プラン</span>
        </div>
        <p class="text-2xl font-extrabold">¥1,200 <small class="text-xs font-normal text-[#4C4F57] dark:text-[#B5B2A8]">/ 月（税込・見本）</small></p>
        <ul class="list-disc space-y-1 pl-5 text-sm text-[#4C4F57] dark:text-[#B5B2A8]">
          <li>ワークスペース 1件</li>
          <li>HTML / CSS エクスポート</li>
        </ul>
      </div>
      <a href="#tw-pricing-note" class="inline-flex min-h-11 items-center justify-center rounded-[${Math.max(4, Math.min(radius, 10))}px] border border-[#141519] px-4 py-2 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2555FF] dark:border-[#ECEAE2]">Personal を確認</a>
    </article>
    <article class="flex flex-col justify-between gap-3 rounded-[${radius}px] border-2 border-[#2555FF] bg-white p-[${space}px] dark:border-[#6D93FF] dark:bg-[#22262F]">
      <div class="space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-base font-bold">Team / チーム</h2>
          <span class="rounded-full bg-[#EBF0FF] px-2 py-0.5 text-xs font-bold text-[#2555FF] dark:bg-[#1D2948] dark:text-[#6D93FF]">共同作業向け</span>
        </div>
        <p class="text-2xl font-extrabold">¥3,200 <small class="text-xs font-normal text-[#4C4F57] dark:text-[#B5B2A8]">/ 月（税込・見本）</small></p>
        <ul class="list-disc space-y-1 pl-5 text-sm text-[#4C4F57] dark:text-[#B5B2A8]">
          <li>共有ワークスペース 無制限</li>
          <li>優先サポート＆請求書対応</li>
        </ul>
      </div>
      <a href="#tw-pricing-note" class="inline-flex min-h-11 items-center justify-center rounded-[${Math.max(4, Math.min(radius, 10))}px] bg-[#2555FF] px-4 py-2 text-sm font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2555FF] dark:bg-[#6D93FF] dark:text-[#141519]">Team を確認</a>
    </article>
  </div>
</section>`;

  const react = `${MIT_TS_HEADER}
import React, { useState } from 'react';

export interface PricingPlan {
  id: string;
  name: string;
  badge: string;
  price: string;
  period: string;
  features: string[];
  featured?: boolean;
}

export interface PricingComparisonProps {
  plans: PricingPlan[];
  onSelect?: (planId: string) => void;
}

export function PricingComparison({ plans, onSelect }: PricingComparisonProps) {
  const [selectedId, setSelectedId] = useState(plans.find((p) => p.featured)?.id ?? plans[0]?.id ?? '');

  return (
    <section aria-label="料金プラン比較 / Example plans" style={{ width: '100%' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: ${space} }}>
        {plans.map((plan) => {
          const chosen = plan.id === selectedId;
          return (
            <article
              key={plan.id}
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 12,
                padding: ${space},
                borderRadius: ${radius},
                border: \`\${chosen ? 2 : 1}px solid \${chosen ? '#2555FF' : '#D8D1C3'}\`,
                background: '#FFFFFF',
              }}
            >
              <div>
                <h2 style={{ margin: 0, fontSize: 17 }}>{plan.name}</h2>
                <p style={{ margin: '8px 0', fontSize: 26, fontWeight: 800 }}>
                  {plan.price} <small style={{ fontSize: 12, fontWeight: 400 }}>{plan.period}</small>
                </p>
                <ul style={{ margin: 0, paddingLeft: 18 }}>
                  {plan.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
              </div>
              <button
                type="button"
                aria-pressed={chosen}
                onClick={() => { setSelectedId(plan.id); onSelect?.(plan.id); }}
                style={{
                  minHeight: 44,
                  borderRadius: ${Math.max(4, Math.min(radius, 10))},
                  border: '1.5px solid #2555FF',
                  background: chosen ? '#2555FF' : 'transparent',
                  color: chosen ? '#FFFFFF' : '#141519',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {chosen ? '選択中' : \`\${plan.name} を確認\`}
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}`;

  return { html, tailwind, react };
}

function generatePricingComparisonPrompt(values: Record<string, number>): string {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);
  return [
    '【1. 目的とコンポーネント構造】',
    '2〜3個の料金プランを公平に比較できるカードグリッドを実装してください。各カードは article 要素で構造化し、プラン名・用途バッジ・価格（単位・税表記）・機能リスト・CTAボタンを縦に揃えます。',
    '',
    '【2. デザイントークンと視覚仕様】',
    `--fg-bg / --fg-surface / --fg-ink / --fg-muted / --fg-border / --fg-accent を用いて Light / Dark 両対応にし、カード余白と間隔は ${space}px、角丸は ${radius}px、WCAG AA（4.5:1以上）を満たしてください。`,
    '',
    '【3. インタラクションと全状態仕様】',
    '月額比較・年額割引・選択済み（aria-pressed="true"）・キーボードフォーカスの4状態を用意し、下部に見本注記および税・自動更新・解約条件の案内欄を配置します。',
    '',
    '【4. レスポンシブ＆日本語組版条件】',
    '360px幅では1カラム、560px以上で等幅2カラムに切り替え、CTAボタンは最小高さ44px以上、等高カードでボタン下端を揃えてください。',
    '',
    '【5. アクセシビリティ＆実装制約】',
    '強調プランを色だけに頼らず枠線幅（2px）とバッジ文言で区別し、:focus-visible を明示します。prefers-reduced-motion: reduce に対応し、外部UIライブラリなしで実装してください。',
  ].join('\n');
}

/* ============================================================================
 * 5. release-timeline
 * ========================================================================== */

const RELEASES = [
  {
    id: 'v2-4',
    date: '2026-12-08',
    label: '2026年12月8日 · v2.4',
    kind: 'breaking' as const,
    tag: '破壊的変更',
    title: 'ナビゲーション構造を刷新 / Clearer navigation',
    summary: 'セクション名を目的ベースへ統一し、旧URLからの301リダイレクトを追加しました。',
    detail: '変更点: /ui → /browse へ恒久転送。ブックマーク済みの旧パスも自動的に案内されます。',
  },
  {
    id: 'v2-3',
    date: '2026-11-24',
    label: '2026年11月24日 · v2.3',
    kind: 'feature' as const,
    tag: '機能改善',
    title: '日英組版の余白を最適化 / Reading rhythm update',
    summary: '見出しと本文の余白比率を見直し、360px画面での視認性を改善しました。',
    detail: '変更点: line-height を 1.8 に統一し、長文段落の最大幅を 62ch に調整しました。',
  },
  {
    id: 'v2-2',
    date: '2026-11-10',
    label: '2026年11月10日 · v2.2',
    kind: 'fix' as const,
    tag: '修正',
    title: 'フォーカスリングの視認性修正 / Focus visibility fix',
    summary: 'ダークテーマ上のリンクとボタンに高コントラストのアウトラインを適用しました。',
    detail: '変更点: :focus-visible に 2.5px ソリッド枠と 2px オフセットを設定しました。',
  },
];

const ReleaseTimelinePreview: React.FC<PatternPreviewProps> = ({
  values,
  theme = 'light',
  state = 'default',
  compare = 'good',
  xray = false,
}) => {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);
  const palette = getPatternPalette(theme);
  const [expandedId, setExpandedId] = useState<string>('v2-4');

  const visibleReleases = state === 'filtered' ? RELEASES.filter((r) => r.kind === 'breaking') : RELEASES;
  const showAllDetails = state === 'expanded';
  const isFocus = state === 'focus';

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
        <div style={{ fontSize: 13, lineHeight: 1.45, display: 'grid', gap: 6 }}>
          <div>・最近：ナビゲーションを変えました</div>
          <div>・先月：文字を読みやすくしました</div>
          <div>・その前：細かいバグを直しました</div>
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
        maxWidth: '38rem',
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
          ol.timeline · &lt;time datetime&gt;
        </span>
      )}

      <h2 style={{ margin: '0 0 12px', fontSize: 16, fontWeight: 700 }}>
        更新履歴 / Release notes
      </h2>

      <ol
        style={{
          listStyle: 'none',
          margin: 0,
          paddingLeft: Math.max(18, space + 4),
          borderLeft: `2px solid ${palette.border}`,
          display: 'grid',
          gap: Math.max(10, Math.round(space * 0.75)),
        }}
      >
        {visibleReleases.map((item, idx) => {
          const isExpanded = showAllDetails || expandedId === item.id;
          const isBreaking = item.kind === 'breaking';
          const showFocus = isFocus && idx === 0;
          return (
            <li
              key={item.id}
              style={{
                position: 'relative',
                padding: Math.max(12, Math.round(space * 0.85)),
                borderRadius: radius,
                background: palette.surface,
                border: `1px solid ${isBreaking ? palette.error : palette.borderSoft}`,
                outline: xray ? `1px dashed ${palette.xray}` : undefined,
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: -(Math.max(18, space + 4) + 7),
                  top: 18,
                  width: 12,
                  height: 12,
                  borderRadius: 999,
                  background: isBreaking ? palette.error : idx === 0 ? palette.accent : palette.ink,
                  border: `2px solid ${palette.bg}`,
                }}
              />

              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <time
                  dateTime={item.date}
                  style={{ fontSize: 12, fontFamily: 'ui-monospace, monospace', color: palette.muted }}
                >
                  {item.label}
                </time>
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    padding: '1px 7px',
                    borderRadius: 4,
                    background: isBreaking ? palette.errorBg : palette.accentBg,
                    color: isBreaking ? palette.error : palette.accent,
                  }}
                >
                  {item.tag}
                </span>
              </div>

              <h3 style={{ margin: '4px 0 6px', fontSize: 15, fontWeight: 700, lineHeight: 1.35 }}>
                {item.title}
              </h3>
              <p style={{ margin: 0, fontSize: 13, lineHeight: 1.65, color: palette.muted }}>
                {item.summary}
              </p>

              <button
                type="button"
                aria-expanded={isExpanded}
                onClick={() => setExpandedId((prev) => (prev === item.id ? '' : item.id))}
                style={{
                  marginTop: 8,
                  minHeight: 44,
                  padding: '6px 10px',
                  fontSize: 12,
                  fontWeight: 700,
                  borderRadius: Math.max(4, Math.min(radius, 8)),
                  border: `1px solid ${palette.borderSoft}`,
                  background: palette.surfaceAlt,
                  color: palette.ink,
                  cursor: 'pointer',
                  outline: showFocus ? `2.5px solid ${palette.accent}` : undefined,
                  outlineOffset: showFocus ? 2 : undefined,
                }}
              >
                {isExpanded ? '詳細を閉じる' : '詳細を見る'}
              </button>

              {isExpanded && (
                <p
                  style={{
                    margin: '8px 0 0',
                    padding: '8px 10px',
                    borderRadius: 6,
                    background: palette.bg,
                    fontSize: 12,
                    lineHeight: 1.6,
                    color: palette.ink,
                  }}
                >
                  {item.detail}
                </p>
              )}
            </li>
          );
        })}
      </ol>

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
          <span>軸線 2px + 12px ノード</span>
          <span>ISO 8601 datetime 属性</span>
          <span>詳細ボタン min-h 44px</span>
        </div>
      )}
    </div>
  );
};

function generateReleaseTimelineCodes(values: Record<string, number>): Record<PatternCodeFormat, string> {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);

  const html = `${MIT_HTML_HEADER}
<section class="fp-release-timeline" aria-label="更新履歴 / Release history" style="--space:${space}px;--radius:${radius}px">
  <h2>更新履歴 / Release notes</h2>
  <ol class="timeline">
    <li class="breaking">
      <div class="meta">
        <time datetime="2026-12-08">2026-12-08 · v2.4</time>
        <span class="tag">破壊的変更</span>
      </div>
      <h3>ナビゲーション構造を刷新 / Clearer navigation</h3>
      <p>セクション名を目的ベースへ統一し、旧URLからの301リダイレクトを追加しました。</p>
    </li>
    <li>
      <div class="meta">
        <time datetime="2026-11-24">2026-11-24 · v2.3</time>
        <span class="tag">機能改善</span>
      </div>
      <h3>日英組版の余白を最適化 / Reading rhythm update</h3>
      <p>見出しと本文の余白比率を見直し、360px画面での視認性を改善しました。</p>
    </li>
    <li>
      <div class="meta">
        <time datetime="2026-11-10">2026-11-10 · v2.2</time>
        <span class="tag">修正</span>
      </div>
      <h3>フォーカスリングの視認性修正 / Focus visibility fix</h3>
      <p>ダークテーマ上のリンクとボタンに高コントラストのアウトラインを適用しました。</p>
    </li>
  </ol>
</section>
<style>
.fp-release-timeline {
  --fg-bg: #faf8f3;
  --fg-surface: #ffffff;
  --fg-ink: #141519;
  --fg-muted: #4c4f57;
  --fg-border: #8c887e;
  --fg-border-soft: #d8d1c3;
  --fg-accent: #2555ff;
  --fg-accent-bg: #ebf0ff;
  --fg-error: #b91c1c;
  --fg-error-bg: #fef2f2;
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  padding: var(--space);
  background: var(--fg-bg);
  color: var(--fg-ink);
  font: 16px/1.65 system-ui, -apple-system, sans-serif;
  overflow-wrap: anywhere;

  & *, & *::before, & *::after { box-sizing: border-box; }
  & h2 { margin: 0 0 var(--space); font-size: 1.125rem; }
  & .timeline { list-style: none; margin: 0; padding-left: calc(var(--space) + 6px); border-left: 2px solid var(--fg-border); display: grid; gap: calc(var(--space) * 0.75); }
  & .timeline li { position: relative; padding: var(--space); border: 1px solid var(--fg-border-soft); border-radius: var(--radius); background: var(--fg-surface); }
  & .timeline li::before { content: ""; position: absolute; left: calc(-1 * var(--space) - 13px); top: 1.25rem; width: 12px; height: 12px; border-radius: 999px; background: var(--fg-accent); border: 2px solid var(--fg-bg); }
  & .timeline li.breaking { border-color: var(--fg-error); }
  & .timeline li.breaking::before { background: var(--fg-error); }
  & .meta { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 4px; }
  & time { font-size: 0.8125rem; font-family: ui-monospace, monospace; color: var(--fg-muted); }
  & .tag { font-size: 0.75rem; font-weight: 700; padding: 1px 7px; border-radius: 4px; background: var(--fg-accent-bg); color: var(--fg-accent); }
  & .breaking .tag { background: var(--fg-error-bg); color: var(--fg-error); }
  & h3 { margin: 4px 0 6px; font-size: 1rem; line-height: 1.35; }
  & p { margin: 0; font-size: 0.875rem; color: var(--fg-muted); }
}
@media (prefers-color-scheme: dark) {
  .fp-release-timeline {
    --fg-bg: #191c22; --fg-surface: #22262f; --fg-ink: #eceae2; --fg-muted: #b5b2a8;
    --fg-border: #636773; --fg-border-soft: #3a3f4b; --fg-accent: #6d93ff;
    --fg-accent-bg: #1d2948; --fg-error: #fca5a5; --fg-error-bg: #3b181b;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fp-release-timeline * { transition: none; }
}
</style>`;

  const tailwind = `${MIT_HTML_HEADER}
<section aria-label="更新履歴 / Release history" class="w-full rounded-[${radius}px] bg-[#FAF8F3] p-[${space}px] text-[#141519] dark:bg-[#191C22] dark:text-[#ECEAE2]">
  <h2 class="mb-4 text-lg font-bold">更新履歴 / Release notes</h2>
  <ol class="space-y-3 border-l-2 border-[#8C887E] pl-[${space + 6}px] dark:border-[#636773]">
    <li class="relative rounded-[${radius}px] border border-red-700/60 bg-white p-[${space}px] dark:border-red-400/60 dark:bg-[#22262F]">
      <span aria-hidden="true" class="absolute top-5 -left-[${space + 13}px] size-3 rounded-full border-2 border-[#FAF8F3] bg-red-700 dark:border-[#191C22] dark:bg-red-400"></span>
      <div class="mb-1 flex flex-wrap items-center gap-2">
        <time dateTime="2026-12-08" class="font-mono text-xs text-[#4C4F57] dark:text-[#B5B2A8]">2026-12-08 · v2.4</time>
        <span class="rounded bg-red-50 px-1.5 py-0.5 text-xs font-bold text-red-700 dark:bg-red-950 dark:text-red-300">破壊的変更</span>
      </div>
      <h3 class="text-base font-bold">ナビゲーション構造を刷新 / Clearer navigation</h3>
      <p class="mt-1 text-sm text-[#4C4F57] dark:text-[#B5B2A8]">セクション名を目的ベースへ統一し、旧URLからの301リダイレクトを追加しました。</p>
    </li>
    <li class="relative rounded-[${radius}px] border border-[#D8D1C3] bg-white p-[${space}px] dark:border-[#3A3F4B] dark:bg-[#22262F]">
      <span aria-hidden="true" class="absolute top-5 -left-[${space + 13}px] size-3 rounded-full border-2 border-[#FAF8F3] bg-[#2555FF] dark:border-[#191C22] dark:bg-[#6D93FF]"></span>
      <div class="mb-1 flex flex-wrap items-center gap-2">
        <time dateTime="2026-11-24" class="font-mono text-xs text-[#4C4F57] dark:text-[#B5B2A8]">2026-11-24 · v2.3</time>
        <span class="rounded bg-[#EBF0FF] px-1.5 py-0.5 text-xs font-bold text-[#2555FF] dark:bg-[#1D2948] dark:text-[#6D93FF]">機能改善</span>
      </div>
      <h3 class="text-base font-bold">日英組版の余白を最適化 / Reading rhythm update</h3>
      <p class="mt-1 text-sm text-[#4C4F57] dark:text-[#B5B2A8]">見出しと本文の余白比率を見直し、360px画面での視認性を改善しました。</p>
    </li>
  </ol>
</section>`;

  const react = `${MIT_TS_HEADER}
import React from 'react';

export interface ReleaseEntry {
  id: string;
  isoDate: string;
  displayDate: string;
  tag: string;
  breaking?: boolean;
  title: string;
  summary: string;
}

export interface ReleaseTimelineProps {
  entries: ReleaseEntry[];
}

export function ReleaseTimeline({ entries }: ReleaseTimelineProps) {
  return (
    <section aria-label="更新履歴 / Release history" style={{ width: '100%' }}>
      <ol style={{ listStyle: 'none', margin: 0, paddingLeft: ${space + 6}, borderLeft: '2px solid #8C887E', display: 'grid', gap: ${Math.max(10, Math.round(space * 0.75))} }}>
        {entries.map((entry) => (
          <li
            key={entry.id}
            style={{
              position: 'relative',
              padding: ${space},
              borderRadius: ${radius},
              border: \`1px solid \${entry.breaking ? '#B91C1C' : '#D8D1C3'}\`,
              background: '#FFFFFF',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', marginBottom: 4 }}>
              <time dateTime={entry.isoDate} style={{ fontSize: 12, fontFamily: 'ui-monospace, monospace' }}>
                {entry.displayDate}
              </time>
              <span style={{ fontSize: 11, fontWeight: 700, padding: '1px 6px', borderRadius: 4, background: entry.breaking ? '#FEF2F2' : '#EBF0FF', color: entry.breaking ? '#B91C1C' : '#2555FF' }}>
                {entry.tag}
              </span>
            </div>
            <h3 style={{ margin: '4px 0 6px', fontSize: 16 }}>{entry.title}</h3>
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.65 }}>{entry.summary}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}`;

  return { html, tailwind, react };
}

function generateReleaseTimelinePrompt(values: Record<string, number>): string {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);
  return [
    '【1. 目的とコンポーネント構造】',
    'リリースノートや変更履歴を時系列に並べる縦型タイムラインを実装してください。順序付きリスト（ol）と機械可読な time[datetime="YYYY-MM-DD"] 要素、種別バッジ（破壊的変更 / 機能改善 / 修正）を組み合わせます。',
    '',
    '【2. デザイントークンと視覚仕様】',
    `--fg-bg / --fg-surface / --fg-ink / --fg-muted / --fg-border / --fg-accent / --fg-error を定義し Light / Dark 両対応にします。基準間隔は ${space}px、カード角丸は ${radius}px、WCAG AA（4.5:1以上）を満たすこと。`,
    '',
    '【3. インタラクションと全状態仕様】',
    '最新順・詳細展開（aria-expanded）・破壊的変更フィルタ・キーボードフォーカスの4状態に対応し、破壊的変更は赤色だけでなく明示的なラベルと枠線で識別できるようにしてください。',
    '',
    '【4. レスポンシブ＆日本語組版条件】',
    '360px〜1280px でタイムライン軸線とノード点がカードと重ならず、長い日本語タイトルや日付ラベルも自然に折り返すようにします。',
    '',
    '【5. アクセシビリティ＆実装制約】',
    '装飾用のノード丸印は aria-hidden="true" または疑似要素とし、詳細開閉ボタンは最小高さ44pxを確保。prefers-reduced-motion: reduce に対応し外部ライブラリなしで実装してください。',
  ].join('\n');
}

/* ============================================================================
 * 6. metric-summary
 * ========================================================================== */

const METRICS = [
  { label: '完了件数 / Completed', value: '128', unit: '件 / requests', delta: '+14% 前月比' },
  { label: '初回応答中央値 / Median response', value: '4.2', unit: '時間 / hours', delta: '−0.8h 改善' },
  { label: '未対応件数 / Open queue', value: '16', unit: '件 / requests', delta: '横ばい' },
];

const MetricSummaryPreview: React.FC<PatternPreviewProps> = ({
  values,
  theme = 'light',
  state = 'default',
  compare = 'good',
  xray = false,
}) => {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);
  const palette = getPatternPalette(theme);
  const [selectedMetric, setSelectedMetric] = useState<number>(0);

  const isLoading = state === 'loading';
  const isStale = state === 'stale';
  const showDelta = state === 'positive' || state === 'default';

  if (compare === 'bad') {
    return (
      <div
        style={{
          ...patternCssVars(palette),
          width: '100%',
          maxWidth: '38rem',
          padding: space,
          borderRadius: radius,
          background: 'var(--fg-bg)',
          color: 'var(--fg-ink)',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
          {['128', '4.2', '16'].map((num) => (
            <div key={num} style={{ padding: 10, background: palette.surface, border: `1px solid ${palette.borderSoft}` }}>
              <div style={{ fontSize: 22, fontWeight: 800 }}>{num}</div>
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
          dl &gt; div (dt/dd) · tabular-nums
        </span>
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: 6, marginBottom: 10 }}>
        <h2 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>今月の活動要約 / Activity this month</h2>
        <span
          role={isStale ? 'status' : undefined}
          style={{
            fontSize: 11,
            fontFamily: 'ui-monospace, monospace',
            padding: isStale ? '2px 7px' : 0,
            borderRadius: 4,
            background: isStale ? palette.warnBg : 'transparent',
            color: isStale ? palette.warn : palette.muted,
            fontWeight: isStale ? 700 : 500,
          }}
        >
          {isStale
            ? '⚠ 最終更新 3時間前（遅延中・見本）'
            : isLoading
              ? '集計データを読み込み中…'
              : '見本データ · 2026-11-01〜11-30 (JST)'}
        </span>
      </div>

      <dl
        style={{
          margin: 0,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
          gap: space,
        }}
      >
        {METRICS.map((item, idx) => {
          const active = selectedMetric === idx;
          return (
            <div
              key={item.label}
              onClick={() => setSelectedMetric(idx)}
              style={{
                padding: space,
                borderRadius: radius,
                background: palette.surface,
                border: `1.5px solid ${active ? palette.accent : palette.borderSoft}`,
                cursor: 'pointer',
                outline: xray ? `1px dashed ${palette.xray}` : undefined,
              }}
            >
              <dt style={{ fontSize: 12, fontWeight: 600, color: palette.muted, lineHeight: 1.4 }}>
                {item.label}
              </dt>
              <dd
                style={{
                  margin: `${Math.max(8, Math.round(space * 0.65))}px 0 0`,
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {isLoading ? (
                  <span
                    aria-label="読み込み中"
                    style={{
                      display: 'block',
                      height: 28,
                      width: '60%',
                      borderRadius: 6,
                      background: palette.surfaceAlt,
                    }}
                  />
                ) : (
                  <>
                    <span style={{ display: 'block', fontSize: 28, fontWeight: 800, lineHeight: 1.1, color: palette.ink }}>
                      {item.value}
                    </span>
                    <span style={{ display: 'block', marginTop: 4, fontSize: 12, color: palette.muted }}>
                      {item.unit}
                    </span>
                    {showDelta && (
                      <span
                        style={{
                          display: 'inline-block',
                          marginTop: 6,
                          fontSize: 11,
                          fontWeight: 700,
                          padding: '2px 6px',
                          borderRadius: 4,
                          background: idx < 2 ? palette.successBg : palette.surfaceAlt,
                          color: idx < 2 ? palette.success : palette.muted,
                        }}
                      >
                        {item.delta}
                      </span>
                    )}
                  </>
                )}
              </dd>
            </div>
          );
        })}
      </dl>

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
          <span>集計期間＋タイムゾーン明示</span>
          <span>単位・増減ラベル併記</span>
          <span>auto-fit 175px</span>
        </div>
      )}
    </div>
  );
};

function generateMetricSummaryCodes(values: Record<string, number>): Record<PatternCodeFormat, string> {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);

  const html = `${MIT_HTML_HEADER}
<section class="fp-metric-summary" aria-label="指標の要約 / Activity summary" style="--space:${space}px;--radius:${radius}px">
  <header class="head">
    <h2>今月の活動要約 / Activity this month</h2>
    <p class="period">見本データ · 2026-11-01〜11-30 (JST) · 実接続なし</p>
  </header>
  <dl>
    <div>
      <dt>完了件数 / Completed requests</dt>
      <dd>
        <strong>128</strong>
        <span class="unit">件 / requests</span>
        <span class="delta positive">+14% 前月比</span>
      </dd>
    </div>
    <div>
      <dt>初回応答中央値 / Median response</dt>
      <dd>
        <strong>4.2</strong>
        <span class="unit">時間 / hours</span>
        <span class="delta positive">−0.8h 改善</span>
      </dd>
    </div>
    <div>
      <dt>未対応件数 / Open requests</dt>
      <dd>
        <strong>16</strong>
        <span class="unit">件 / requests</span>
        <span class="delta">横ばい</span>
      </dd>
    </div>
  </dl>
</section>
<style>
.fp-metric-summary {
  --fg-bg: #faf8f3;
  --fg-surface: #ffffff;
  --fg-surface-alt: #f2ede2;
  --fg-ink: #141519;
  --fg-muted: #4c4f57;
  --fg-border: #d8d1c3;
  --fg-success: #15803d;
  --fg-success-bg: #f0fdf4;
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  padding: var(--space);
  background: var(--fg-bg);
  color: var(--fg-ink);
  font: 16px/1.6 system-ui, -apple-system, sans-serif;
  overflow-wrap: anywhere;

  & *, & *::before, & *::after { box-sizing: border-box; }
  & .head { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 6px; margin-bottom: 12px; }
  & h2 { margin: 0; font-size: 1.0625rem; }
  & .period { margin: 0; font-size: 0.75rem; font-family: ui-monospace, monospace; color: var(--fg-muted); }
  & dl { margin: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space); }
  & dl > div { padding: var(--space); border: 1px solid var(--fg-border); border-radius: var(--radius); background: var(--fg-surface); }
  & dt { font-size: 0.8125rem; font-weight: 600; color: var(--fg-muted); }
  & dd { margin: calc(var(--space) * 0.65) 0 0; font-variant-numeric: tabular-nums; }
  & strong { display: block; font-size: 1.875rem; font-weight: 800; line-height: 1.1; }
  & .unit { display: block; margin-top: 4px; font-size: 0.75rem; color: var(--fg-muted); }
  & .delta { display: inline-block; margin-top: 6px; padding: 2px 6px; border-radius: 4px; font-size: 0.75rem; font-weight: 700; background: var(--fg-surface-alt); color: var(--fg-muted); }
  & .delta.positive { background: var(--fg-success-bg); color: var(--fg-success); }
}
@media (max-width: 600px) {
  .fp-metric-summary dl { grid-template-columns: 1fr; }
}
@media (prefers-color-scheme: dark) {
  .fp-metric-summary {
    --fg-bg: #191c22; --fg-surface: #22262f; --fg-surface-alt: #2b303b;
    --fg-ink: #eceae2; --fg-muted: #b5b2a8; --fg-border: #3a3f4b;
    --fg-success: #4ade80; --fg-success-bg: #132e21;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fp-metric-summary * { transition: none; }
}
</style>`;

  const tailwind = `${MIT_HTML_HEADER}
<section aria-label="指標の要約 / Activity summary" class="w-full rounded-[${radius}px] bg-[#FAF8F3] p-[${space}px] text-[#141519] dark:bg-[#191C22] dark:text-[#ECEAE2]">
  <div class="mb-3 flex flex-wrap items-baseline justify-between gap-2">
    <h2 class="text-base font-bold">今月の活動要約 / Activity this month</h2>
    <p class="font-mono text-xs text-[#4C4F57] dark:text-[#B5B2A8]">見本データ · 2026-11-01〜11-30 (JST)</p>
  </div>
  <dl class="grid grid-cols-1 gap-[${space}px] sm:grid-cols-3">
    <div class="rounded-[${radius}px] border border-[#D8D1C3] bg-white p-[${space}px] dark:border-[#3A3F4B] dark:bg-[#22262F]">
      <dt class="text-xs font-semibold text-[#4C4F57] dark:text-[#B5B2A8]">完了件数 / Completed</dt>
      <dd class="mt-2 tabular-nums">
        <strong class="block text-3xl font-extrabold">128</strong>
        <span class="mt-1 block text-xs text-[#4C4F57] dark:text-[#B5B2A8]">件 / requests</span>
        <span class="mt-1.5 inline-block rounded bg-green-50 px-1.5 py-0.5 text-xs font-bold text-green-700 dark:bg-green-950 dark:text-green-300">+14% 前月比</span>
      </dd>
    </div>
    <div class="rounded-[${radius}px] border border-[#D8D1C3] bg-white p-[${space}px] dark:border-[#3A3F4B] dark:bg-[#22262F]">
      <dt class="text-xs font-semibold text-[#4C4F57] dark:text-[#B5B2A8]">初回応答中央値 / Median</dt>
      <dd class="mt-2 tabular-nums">
        <strong class="block text-3xl font-extrabold">4.2</strong>
        <span class="mt-1 block text-xs text-[#4C4F57] dark:text-[#B5B2A8]">時間 / hours</span>
        <span class="mt-1.5 inline-block rounded bg-green-50 px-1.5 py-0.5 text-xs font-bold text-green-700 dark:bg-green-950 dark:text-green-300">−0.8h 改善</span>
      </dd>
    </div>
    <div class="rounded-[${radius}px] border border-[#D8D1C3] bg-white p-[${space}px] dark:border-[#3A3F4B] dark:bg-[#22262F]">
      <dt class="text-xs font-semibold text-[#4C4F57] dark:text-[#B5B2A8]">未対応件数 / Open</dt>
      <dd class="mt-2 tabular-nums">
        <strong class="block text-3xl font-extrabold">16</strong>
        <span class="mt-1 block text-xs text-[#4C4F57] dark:text-[#B5B2A8]">件 / requests</span>
      </dd>
    </div>
  </dl>
</section>`;

  const react = `${MIT_TS_HEADER}
import React from 'react';

export interface MetricItem {
  label: string;
  value: string;
  unit: string;
  delta?: string;
}

export interface MetricSummaryProps {
  title?: string;
  period: string;
  items: MetricItem[];
}

export function MetricSummary({
  title = '今月の活動要約 / Activity this month',
  period,
  items,
}: MetricSummaryProps) {
  return (
    <section aria-label={title} style={{ width: '100%' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 6, marginBottom: 12 }}>
        <h2 style={{ margin: 0, fontSize: 17 }}>{title}</h2>
        <p style={{ margin: 0, fontSize: 12, fontFamily: 'ui-monospace, monospace' }}>{period}</p>
      </div>
      <dl style={{ margin: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: ${space} }}>
        {items.map((item) => (
          <div key={item.label} style={{ padding: ${space}, borderRadius: ${radius}, border: '1px solid #D8D1C3', background: '#FFFFFF' }}>
            <dt style={{ fontSize: 13, fontWeight: 600 }}>{item.label}</dt>
            <dd style={{ margin: '10px 0 0', fontVariantNumeric: 'tabular-nums' }}>
              <strong style={{ display: 'block', fontSize: 28, fontWeight: 800 }}>{item.value}</strong>
              <span style={{ display: 'block', fontSize: 12 }}>{item.unit}</span>
              {item.delta && <span style={{ display: 'inline-block', marginTop: 6, fontSize: 11, fontWeight: 700 }}>{item.delta}</span>}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}`;

  return { html, tailwind, react };
}

function generateMetricSummaryPrompt(values: Record<string, number>): string {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);
  return [
    '【1. 目的とコンポーネント構造】',
    'KPIや活動実績を並べる指標サマリーを実装してください。見出し・集計期間（タイムゾーン含む）・定義リスト（dl > div > dt + dd）を使い、数値に必ず単位と増減の文脈を添えます。',
    '',
    '【2. デザイントークンと視覚仕様】',
    `--fg-bg / --fg-surface / --fg-ink / --fg-muted / --fg-border / --fg-success を定義して Light / Dark 両対応にし、基準間隔は ${space}px、角丸は ${radius}px、数値には font-variant-numeric: tabular-nums を指定してください。`,
    '',
    '【3. インタラクションと全状態仕様】',
    '通常集計・前月比強調・読み込み中スケルトン・データ遅延警告（role="status"）の4状態を用意し、増減は色だけでなく「+14%」「−0.8h」など記号付きテキストで伝えます。',
    '',
    '【4. レスポンシブ＆日本語組版条件】',
    '360px幅では1カラム、600px以上で3カラムに展開し、桁数の大きい数値や日本語ラベルでも横はみ出しゼロとします。',
    '',
    '【5. アクセシビリティ＆実装制約】',
    'dl / dt / dd の意味的対応を保ち、見本データと実データの区別を明記してください。prefers-reduced-motion: reduce に対応し外部グラフライブラリなしで実装します。',
  ].join('\n');
}

export const commerceTimelineV2Bundles: Record<string, PracticalV2Bundle> = {
  'pricing-comparison': {
    states: [
      { id: 'default', label: '月額比較' },
      { id: 'annual', label: '年額割引' },
      { id: 'selected', label: '選択済み' },
      { id: 'focus', label: 'フォーカス' },
    ],
    comparison: {
      changedElement: '等高カード・44px CTA・税/解約条件の明示',
      goodLabel: '改善例 (Good)',
      badLabel: 'よくある失敗 (Bad)',
      goodReason:
        '単位・税表記・用途バッジ・等高レイアウトと44px以上のCTAを揃え、申込前の条件注記を近くに置くことで誤認を防ぐ。',
      badReason:
        '金額の単位や比較条件が抜けたまま小さなリンクだけを並べると、違いが伝わらず誤選択や不信につながる。',
    },
    xrayNotes: [
      'カード内のボタン下端を flex-direction: column + justify-content: space-between で整列',
      'CTAボタンは最小高さ 44px を確保し選択状態を aria-pressed で通知',
      '強調プランを枠線2px＋用途バッジで非色依存に区別',
      '560px未満では1カラムへ切り替え、360px幅でも崩れない',
    ],
    verification: makeVerification(),
    performanceNotes:
      'HTML+CSS版は純粋な CSS Grid + Flexbox で構築され、外部スクリプトやレイアウト計測は不要です。',
    responsiveNotes:
      '360pxで1カラム、560px以上で2カラムに自動切替。長い日英プラン名も折り返し耐性を確認済み。',
    Preview: PricingComparisonPreview,
    generateCodes: generatePricingComparisonCodes,
    generatePrompt: generatePricingComparisonPrompt,
  },
  'release-timeline': {
    states: [
      { id: 'default', label: '最新順' },
      { id: 'expanded', label: '詳細展開' },
      { id: 'filtered', label: '破壊的変更のみ' },
      { id: 'focus', label: 'フォーカス' },
    ],
    comparison: {
      changedElement: '機械可読 <time datetime>・種別バッジ・縦軸ライン構造',
      goodLabel: '改善例 (Good)',
      badLabel: 'よくある失敗 (Bad)',
      goodReason:
        'ISO日付の time 要素、バージョン番号、変更種別バッジ、縦軸タイムラインを揃えることで影響度と時系列が一目で分かる。',
      badReason:
        '「最近」「先月」といった曖昧な箇条書きだけでは、いつ何が変わったかや破壊的変更の有無が判別できない。',
    },
    xrayNotes: [
      'ol 要素と <time datetime="YYYY-MM-DD"> で時系列を構造化',
      '左軸線 2px と 12px ノード点を --space 連動で正確に配置',
      '破壊的変更は赤色だけでなく明示バッジ＋枠線で強調',
      '詳細開閉ボタンに min-height: 44px と aria-expanded を付与',
    ],
    verification: makeVerification(),
    performanceNotes:
      '疑似要素と CSS Grid で描画しており、スクロール時の再計算コストが極めて低い構成です。',
    responsiveNotes:
      '360px幅でも軸線とカードが干渉せず、日付とバッジが flex-wrap で自然に2段へ折り返します。',
    Preview: ReleaseTimelinePreview,
    generateCodes: generateReleaseTimelineCodes,
    generatePrompt: generateReleaseTimelinePrompt,
  },
  'metric-summary': {
    states: [
      { id: 'default', label: '通常集計' },
      { id: 'positive', label: '前月比強調' },
      { id: 'loading', label: '読み込み中' },
      { id: 'stale', label: 'データ遅延' },
    ],
    comparison: {
      changedElement: '単位・集計期間・dl/dt/dd 構造と tabular-nums',
      goodLabel: '改善例 (Good)',
      badLabel: 'よくある失敗 (Bad)',
      goodReason:
        '各数値に指標名・単位・集計期間（タイムゾーン）・前月比を添え、tabular-nums で桁揃えすることで誤読を防ぐ。',
      badReason:
        'ラベルも単位も期間もない裸の数字だけでは、何の指標か・いつ時点の値か判断できない。',
    },
    xrayNotes: [
      'dl > div > dt + dd で指標名と数値の意味的対応を維持',
      'font-variant-numeric: tabular-nums で数値の桁幅を均一化',
      '集計期間・タイムゾーン・遅延警告（role="status"）をヘッダーに集約',
      '600px未満は1カラム、以上は3カラムへ自動展開',
    ],
    verification: makeVerification(),
    performanceNotes:
      'グラフライブラリを使わず標準HTMLとCSS Gridのみで描画するため、即時表示されます。',
    responsiveNotes:
      '360px〜1280px で横はみ出しゼロ。長い日本語ラベルや大きな桁数も折り返し・等幅数字で安定します。',
    Preview: MetricSummaryPreview,
    generateCodes: generateMetricSummaryCodes,
    generatePrompt: generateMetricSummaryPrompt,
  },
};
