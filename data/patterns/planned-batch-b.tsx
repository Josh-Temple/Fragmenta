import React, { useId, useRef, useState } from 'react';
import type {
  PatternCodeFormat,
  PatternDefinition,
  PatternPreviewProps,
} from '../../types';
import {
  clamp,
  getPatternPalette,
  makeVerification,
  patternCssVars,
} from './practical-v2-shared';

const LICENSE_HTML = '<!-- /* Copyright (c) 2026 Josh Temple — MIT License */ -->';
const LICENSE_CSS = '/* Copyright (c) 2026 Josh Temple — MIT License */';

/* ============================================================================
 * 1. before-after-slider (変更前後の比較スライダー)
 * ========================================================================== */

const BeforeAfterPreview: React.FC<PatternPreviewProps> = ({
  values,
  paused = false,
  theme = 'light',
  state = 'split',
  compare = 'good',
  xray = false,
}) => {
  const defaultPos = clamp(values.position, 50, 15, 85);
  const radius = clamp(values.radius, 12, 0, 24);
  const palette = getPatternPalette(theme);
  const [userPos, setUserPos] = useState<number | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const rangeId = useId();

  const statePos =
    state === 'before' ? 80 : state === 'after' ? 20 : defaultPos;
  const pos = userPos !== null ? userPos : statePos;

  const updateFromClientX = (clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = Math.round(((clientX - rect.left) / rect.width) * 100);
    setUserPos(Math.max(5, Math.min(95, pct)));
  };

  if (compare === 'bad') {
    return (
      <div
        style={{
          ...patternCssVars(palette),
          width: '100%',
          maxWidth: '34rem',
          padding: 14,
          borderRadius: radius,
          background: 'var(--fg-bg)',
          color: 'var(--fg-ink)',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div
          style={{
            position: 'relative',
            height: 168,
            borderRadius: radius,
            overflow: 'hidden',
            border: `1px solid ${palette.borderSoft}`,
            background: palette.surfaceAlt,
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'grid',
              placeItems: 'center',
              fontSize: 12,
              color: palette.muted,
            }}
          >
            マウスドラッグ専用（キーボード・読み上げ非対応）
          </div>
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: '50%',
              width: 2,
              background: palette.error,
            }}
          >
            <span
              style={{
                position: 'absolute',
                top: '50%',
                left: -8,
                width: 16,
                height: 16,
                borderRadius: 999,
                background: palette.error,
              }}
            />
          </div>
        </div>
        <p style={{ margin: '8px 0 0', fontSize: 12, color: palette.muted }}>
          ハンドルが 16px と小さく、input[type="range"] や aria-valuetext が無いためキーボード操作できません。
        </p>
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
        padding: 16,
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
            zIndex: 5,
            fontSize: 10,
            fontFamily: 'ui-monospace, monospace',
            color: palette.xray,
            background: palette.bg,
            padding: '1px 5px',
            border: `1px solid ${palette.xray}`,
          }}
        >
          split {pos}% · clip-path inset · handle 44px
        </span>
      )}

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 8,
          flexWrap: 'wrap',
          marginBottom: 10,
        }}
      >
        <label
          htmlFor={rangeId}
          style={{ fontSize: 14, fontWeight: 700, color: 'var(--fg-ink)' }}
        >
          改修前後の比較 / Before &amp; After
        </label>
        <span
          style={{
            fontSize: 12,
            fontWeight: 600,
            fontVariantNumeric: 'tabular-nums',
            color: 'var(--fg-muted)',
          }}
        >
          変更前 {pos}% / 変更後 {100 - pos}%
        </span>
      </div>

      <div
        ref={stageRef}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (e.buttons === 1) updateFromClientX(e.clientX);
        }}
        style={{
          position: 'relative',
          width: '100%',
          aspectRatio: '16 / 9',
          minHeight: 168,
          borderRadius: radius,
          overflow: 'hidden',
          border: `1.5px solid ${state === 'focus' ? palette.accent : palette.border}`,
          background: palette.surface,
          touchAction: 'none',
          cursor: 'ew-resize',
          userSelect: 'none',
        }}
      >
        {/* After layer (full base) */}
        <svg
          viewBox="0 0 320 180"
          role="img"
          aria-label="変更後：コントラストと余白を整えた編集カード"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            display: 'block',
          }}
        >
          <rect
            width="320"
            height="180"
            fill={theme === 'dark' ? '#1E2430' : '#F4F0E6'}
          />
          <rect
            x="24"
            y="24"
            width="272"
            height="132"
            rx="10"
            fill={theme === 'dark' ? '#262D3B' : '#FFFFFF'}
            stroke={palette.accent}
            strokeWidth="2"
          />
          <rect x="42" y="42" width="110" height="12" rx="4" fill={palette.ink} />
          <rect x="42" y="64" width="210" height="7" rx="3" fill={palette.muted} />
          <rect x="42" y="78" width="176" height="7" rx="3" fill={palette.muted} />
          <rect x="42" y="106" width="96" height="30" rx="6" fill={palette.accent} />
          <rect x="58" y="118" width="64" height="6" rx="3" fill="#FFFFFF" />
          <circle cx="252" cy="118" r="22" fill={palette.accentBg} />
          <path
            d="M243 118l6 6 12-13"
            fill="none"
            stroke={palette.accent}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* Before layer (clipped by pos%) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            clipPath: `inset(0 ${100 - pos}% 0 0)`,
            transition: paused ? 'none' : 'clip-path 80ms ease-out',
          }}
        >
          <svg
            viewBox="0 0 320 180"
            role="img"
            aria-label="変更前：余白が狭く階層が弱い旧レイアウト"
            style={{
              width: '100%',
              height: '100%',
              display: 'block',
            }}
          >
            <rect
              width="320"
              height="180"
              fill={theme === 'dark' ? '#2B2D33' : '#E6E2D8'}
            />
            <rect
              x="16"
              y="18"
              width="288"
              height="144"
              rx="2"
              fill={theme === 'dark' ? '#33363E' : '#F3F1EB'}
              stroke={palette.borderSoft}
              strokeWidth="1"
            />
            <rect x="26" y="30" width="140" height="8" fill={palette.border} />
            <rect x="26" y="46" width="250" height="6" fill={palette.borderSoft} />
            <rect x="26" y="58" width="236" height="6" fill={palette.borderSoft} />
            <rect x="26" y="70" width="218" height="6" fill={palette.borderSoft} />
            <rect x="26" y="92" width="76" height="22" fill={palette.border} />
          </svg>
        </div>

        {/* Labels */}
        <span
          style={{
            position: 'absolute',
            top: 8,
            left: 8,
            padding: '2px 8px',
            borderRadius: 999,
            fontSize: 11,
            fontWeight: 700,
            background: palette.ink,
            color: palette.bg,
          }}
        >
          Before
        </span>
        <span
          style={{
            position: 'absolute',
            top: 8,
            right: 8,
            padding: '2px 8px',
            borderRadius: 999,
            fontSize: 11,
            fontWeight: 700,
            background: palette.accent,
            color: '#FFFFFF',
          }}
        >
          After
        </span>

        {/* Divider & 44px handle */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: `${pos}%`,
            width: 2,
            background: palette.accent,
            transform: 'translateX(-1px)',
          }}
        >
          <span
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: 44,
              height: 44,
              borderRadius: 999,
              background: palette.surface,
              color: palette.accent,
              border: `2px solid ${palette.accent}`,
              boxShadow:
                state === 'focus' ? `0 0 0 3px ${palette.accentBg}` : '0 2px 8px rgba(0,0,0,0.16)',
              display: 'grid',
              placeItems: 'center',
              fontSize: 14,
              fontWeight: 800,
            }}
          >
            ↔
          </span>
        </div>
      </div>

      <div style={{ marginTop: 10 }}>
        <input
          id={rangeId}
          type="range"
          min={5}
          max={95}
          value={pos}
          aria-label="変更前後の境界位置"
          aria-valuetext={`変更前 ${pos}%、変更後 ${100 - pos}%`}
          onChange={(e) => setUserPos(Number(e.target.value))}
          style={{
            width: '100%',
            minHeight: 44,
            accentColor: palette.accent,
            outline: state === 'focus' ? `2.5px solid ${palette.accent}` : undefined,
            outlineOffset: 2,
          }}
        />
      </div>
    </div>
  );
};

function generateBeforeAfterCodes(
  values: Record<string, number>,
): Record<PatternCodeFormat, string> {
  const pos = clamp(values.position, 50, 15, 85);
  const radius = clamp(values.radius, 12, 0, 24);

  const html = `${LICENSE_HTML}
<section class="fp-before-after-slider" style="--space:16px;--radius:${radius}px;--ba-pos:${pos}%;--ba-radius:${radius}px">
  <div class="ba-head">
    <label for="fp-ba-range">変更前後の比較 / Before &amp; After</label>
    <output id="fp-ba-output" for="fp-ba-range">変更前 ${pos}% / 変更後 ${100 - pos}%</output>
  </div>
  <div class="ba-stage" id="fp-ba-stage">
    <div class="ba-layer ba-after" role="img" aria-label="変更後の画面">
      <span class="ba-tag ba-tag-after">After</span>
    </div>
    <div class="ba-layer ba-before" role="img" aria-label="変更前の画面">
      <span class="ba-tag ba-tag-before">Before</span>
    </div>
    <div class="ba-divider" aria-hidden="true"><span class="ba-handle">↔</span></div>
  </div>
  <input id="fp-ba-range" class="ba-range" type="range" min="5" max="95" value="${pos}" aria-label="変更前後の境界位置" aria-valuetext="変更前 ${pos}%、変更後 ${100 - pos}%">
</section>
<style>
${LICENSE_CSS}
.fp-before-after-slider {
  --ba-bg: #faf8f3; --ba-surface: #ffffff; --ba-ink: #141519; --ba-muted: #4c4f57; --ba-accent: #2555ff;
  box-sizing: border-box; width: 100%; max-width: 38rem; padding: 16px; border-radius: var(--ba-radius);
  background: var(--ba-bg); color: var(--ba-ink); font: 14px/1.6 system-ui, -apple-system, sans-serif;
}
.fp-before-after-slider .ba-head { display: flex; justify-content: space-between; gap: 8px; flex-wrap: wrap; margin-bottom: 10px; font-weight: 700; }
.fp-before-after-slider .ba-stage { position: relative; aspect-ratio: 16 / 9; border-radius: var(--ba-radius); overflow: hidden; border: 1.5px solid #8c887e; touch-action: none; }
.fp-before-after-slider .ba-layer { position: absolute; inset: 0; }
.fp-before-after-slider .ba-after { background: linear-gradient(135deg, #ebf0ff, #ffffff); }
.fp-before-after-slider .ba-before { background: linear-gradient(135deg, #e6e2d8, #f3f1eb); clip-path: inset(0 calc(100% - var(--ba-pos)) 0 0); transition: clip-path 80ms ease-out; }
.fp-before-after-slider .ba-tag { position: absolute; top: 10px; padding: 2px 8px; border-radius: 999px; font-size: 12px; font-weight: 700; }
.fp-before-after-slider .ba-tag-before { left: 10px; background: var(--ba-ink); color: var(--ba-bg); }
.fp-before-after-slider .ba-tag-after { right: 10px; background: var(--ba-accent); color: #ffffff; }
.fp-before-after-slider .ba-divider { position: absolute; top: 0; bottom: 0; left: var(--ba-pos); width: 2px; background: var(--ba-accent); }
.fp-before-after-slider .ba-handle { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 44px; height: 44px; border-radius: 999px; background: var(--ba-surface); color: var(--ba-accent); border: 2px solid var(--ba-accent); display: grid; place-items: center; font-weight: 800; }
.fp-before-after-slider .ba-range { width: 100%; min-height: 44px; margin-top: 8px; accent-color: var(--ba-accent); }
.fp-before-after-slider .ba-range:focus-visible { outline: 3px solid var(--ba-accent); outline-offset: 2px; }
@media (prefers-color-scheme: dark) {
  .fp-before-after-slider { --ba-bg: #191c22; --ba-surface: #22262f; --ba-ink: #eceae2; --ba-muted: #b5b2a8; --ba-accent: #6d93ff; }
}
@media (prefers-reduced-motion: reduce) {
  .fp-before-after-slider .ba-before { transition: none; }
}
</style>
<script>
(() => {
  const root = document.querySelector('.fp-before-after-slider');
  const range = document.getElementById('fp-ba-range');
  const out = document.getElementById('fp-ba-output');
  if (!root || !range || !out) return;
  const sync = (v) => {
    const n = Math.max(5, Math.min(95, Number(v) || 50));
    root.style.setProperty('--ba-pos', n + '%');
    range.setAttribute('aria-valuetext', '変更前 ' + n + '%、変更後 ' + (100 - n) + '%');
    out.textContent = '変更前 ' + n + '% / 変更後 ' + (100 - n) + '%';
  };
  range.addEventListener('input', (e) => sync(e.target.value));
})();
</script>`;

  const tailwind = `${LICENSE_HTML}
<section class="w-full max-w-xl rounded-[${radius}px] bg-[#FAF8F3] p-4 text-[#141519] dark:bg-[#191C22] dark:text-[#ECEAE2]">
  <div class="mb-2 flex flex-wrap items-center justify-between gap-2 text-sm font-bold">
    <label for="tw-ba-range">変更前後の比較 / Before &amp; After</label>
    <span class="tabular-nums text-xs text-[#4C4F57] dark:text-[#B5B2A8]">初期位置 ${pos}%</span>
  </div>
  <div class="relative aspect-video overflow-hidden rounded-[${radius}px] border border-[#8C887E] bg-white dark:border-[#636773] dark:bg-[#22262F]">
    <div class="absolute inset-0 bg-blue-50 dark:bg-slate-800"><span class="absolute right-2.5 top-2.5 rounded-full bg-[#2555FF] px-2 py-0.5 text-xs font-bold text-white">After</span></div>
    <div style="clip-path:inset(0 ${100 - pos}% 0 0)" class="absolute inset-0 bg-stone-200 transition-[clip-path] duration-100 motion-reduce:transition-none dark:bg-slate-700"><span class="absolute left-2.5 top-2.5 rounded-full bg-[#141519] px-2 py-0.5 text-xs font-bold text-[#FAF8F3]">Before</span></div>
    <div style="left:${pos}%" aria-hidden="true" class="absolute inset-y-0 w-0.5 bg-[#2555FF]"><span class="absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-[#2555FF] bg-white font-bold text-[#2555FF]">↔</span></div>
  </div>
  <input id="tw-ba-range" type="range" min="5" max="95" value="${pos}" aria-label="変更前後の境界位置" class="mt-2 min-h-11 w-full accent-[#2555FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2555FF]" />
</section>`;

  const react = `${LICENSE_CSS}
import React, { useId, useState } from 'react';

export interface BeforeAfterSliderProps {
  initialPosition?: number;
  beforeContent: React.ReactNode;
  afterContent: React.ReactNode;
}

export function BeforeAfterSlider({
  initialPosition = ${pos},
  beforeContent,
  afterContent,
}: BeforeAfterSliderProps) {
  const id = useId();
  const [position, setPosition] = useState(initialPosition);

  return (
    <section style={{ width: '100%', maxWidth: '38rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
        <label htmlFor={id} style={{ fontWeight: 700 }}>変更前後の比較 / Before &amp; After</label>
        <span>変更前 {position}% / 変更後 {100 - position}%</span>
      </div>
      <div style={{ position: 'relative', aspectRatio: '16 / 9', borderRadius: ${radius}, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0 }}>{afterContent}</div>
        <div style={{ position: 'absolute', inset: 0, clipPath: \`inset(0 \${100 - position}% 0 0)\` }}>
          {beforeContent}
        </div>
        <div aria-hidden="true" style={{ position: 'absolute', insetBlock: 0, left: \`\${position}%\`, width: 2, background: '#2555FF' }} />
      </div>
      <input
        id={id}
        type="range"
        min={5}
        max={95}
        value={position}
        aria-label="変更前後の境界位置"
        aria-valuetext={\`変更前 \${position}%、変更後 \${100 - position}%\`}
        onChange={(e) => setPosition(Number(e.target.value))}
        style={{ width: '100%', minHeight: 44, marginTop: 8 }}
      />
    </section>
  );
}`;

  return { html, tailwind, react };
}

function generateBeforeAfterPrompt(values: Record<string, number>): string {
  const pos = clamp(values.position, 50, 15, 85);
  const radius = clamp(values.radius, 12, 0, 24);
  return [
    '【1. 目的とコンポーネント構造】',
    '2枚の画像やレイアウトの変更前後を1本の境界線で見比べる比較スライダーを実装してください。視覚的なドラッグ領域に加え、標準の input[type="range"] とラベル・現在値出力（output）を必ず組み合わせること。',
    '',
    '【2. デザイントークンと視覚仕様】',
    `初期の境界位置は ${pos}%、角丸は ${radius}px とし、Light / Dark 両対応のカスタムプロパティで設計してください。Before / After ラベルは背景色に対して WCAG AA（4.5:1以上）のコントラストを確保すること。`,
    '',
    '【3. インタラクションと全状態仕様】',
    '中央比較（50%）・変更前優先（80%）・変更後優先（20%）・キーボードフォーカス状態の4パターンを検証してください。ポインタードラッグ（Pointer Events）と矢印キー操作の双方で clip-path: inset(0 calc(100% - var(--ba-pos)) 0 0) を同期させること。',
    '',
    '【4. レスポンシブ＆日本語組版条件】',
    '360px幅から1280px幅まで aspect-ratio: 16 / 9 で比率を保ち、操作ハンドルとスライダー入力は最小 44px のタップ領域を確保してください。利用する比較画像は権利確認済みまたは自前SVGに限定すること。',
    '',
    '【5. アクセシビリティ＆実装制約】',
    'range 入力に aria-label と aria-valuetext（「変更前 XX%、変更後 YY%」）を付与し、:focus-visible の輪郭を明示。prefers-reduced-motion: reduce では境界線のトランジションを無効化し、外部ライブラリなしで実装してください。',
  ].join('\n');
}

/* ============================================================================
 * 2. scroll-progress-reveal (スクロールの進み具合と表示効果)
 * ========================================================================== */

const SCROLL_SECTIONS = [
  {
    id: 'sec-1',
    threshold: 0,
    heading: '1. 読了位置をひと目で伝える',
    body: '長い技術記事や手順書では、上端の細い進行バーが「あとどのくらい残っているか」を静かに知らせます。',
  },
  {
    id: 'sec-2',
    threshold: 35,
    heading: '2. スクロール領域と正確に同期する',
    body: 'ページ全体ではなく対象記事のコンテナ高さを基準に割合を算出すると、フッターや関連記事で進捗が狂いません。',
  },
  {
    id: 'sec-3',
    threshold: 70,
    heading: '3. 動きを減らしても要点を隠さない',
    body: 'prefers-reduced-motion: reduce や一時停止時はフェードや移動を省略し、すべての見出しと本文を即座に読める状態に保ちます。',
  },
];

const ScrollProgressRevealPreview: React.FC<PatternPreviewProps> = ({
  values,
  paused = false,
  theme = 'light',
  state = 'mid',
  compare = 'good',
  xray = false,
}) => {
  const barHeight = clamp(values.barHeight, 4, 2, 8);
  const revealOffset = clamp(values.revealOffset, 16, 0, 32);
  const palette = getPatternPalette(theme);
  const [liveProgress, setLiveProgress] = useState<number | null>(null);

  const stateProgress = state === 'start' ? 0 : state === 'end' ? 100 : 55;
  const progress = liveProgress !== null ? liveProgress : stateProgress;
  const isReduced = paused || state === 'reduced';

  const handleScroll: React.UIEventHandler<HTMLDivElement> = (e) => {
    const el = e.currentTarget;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 0) {
      setLiveProgress(100);
      return;
    }
    setLiveProgress(Math.round((el.scrollTop / maxScroll) * 100));
  };

  if (compare === 'bad') {
    return (
      <div
        style={{
          ...patternCssVars(palette),
          width: '100%',
          maxWidth: '36rem',
          padding: 14,
          borderRadius: 12,
          background: 'var(--fg-bg)',
          color: 'var(--fg-ink)',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div style={{ height: 10, background: palette.borderSoft, marginBottom: 10 }}>
          <div style={{ width: '85%', height: '100%', background: palette.error }} />
        </div>
        <div
          style={{
            padding: 12,
            border: `1px solid ${palette.borderSoft}`,
            borderRadius: 8,
            background: palette.surface,
          }}
        >
          <p style={{ margin: 0, fontSize: 13, fontWeight: 700 }}>
            スクロール量と無関係にバーが85%で固定され、下の本文は opacity: 0 のまま
          </p>
          <p style={{ margin: '8px 0 0', fontSize: 12, opacity: 0.14 }}>
            動きを減らす設定やJS無効時に本文が透明のまま見えなくなる失敗例です。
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
        maxWidth: '36rem',
        borderRadius: 12,
        border: `1.5px solid ${palette.border}`,
        background: 'var(--fg-bg)',
        color: 'var(--fg-ink)',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        overflow: 'hidden',
        outline: xray ? `1px dashed ${palette.xray}` : undefined,
      }}
    >
      {xray && (
        <span
          style={{
            position: 'absolute',
            top: 8,
            right: 8,
            zIndex: 5,
            fontSize: 10,
            fontFamily: 'ui-monospace, monospace',
            color: palette.xray,
            background: palette.bg,
            padding: '1px 5px',
            border: `1px solid ${palette.xray}`,
          }}
        >
          bar {barHeight}px · offset {isReduced ? 0 : revealOffset}px · {progress}%
        </span>
      )}

      {/* Sticky Progress Header */}
      <div
        style={{
          padding: '10px 14px 8px',
          background: palette.surface,
          borderBottom: `1px solid ${palette.borderSoft}`,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 8,
            fontSize: 12,
            fontWeight: 700,
          }}
        >
          <span>記事の読了進捗 / Reading Progress</span>
          <span style={{ fontVariantNumeric: 'tabular-nums', color: palette.accent }}>
            {progress}%
          </span>
        </div>
        <div
          role="progressbar"
          aria-label="記事の読了進捗"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          style={{
            marginTop: 6,
            width: '100%',
            height: barHeight,
            borderRadius: 999,
            background: palette.surfaceAlt,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${progress}%`,
              height: '100%',
              background: palette.accent,
              transition: isReduced ? 'none' : 'width 120ms linear',
            }}
          />
        </div>
      </div>

      {/* Scrollable article body */}
      <div
        tabIndex={0}
        aria-label="スクロール可能な記事見本"
        onScroll={handleScroll}
        style={{
          maxHeight: 210,
          overflowY: 'auto',
          padding: 14,
          display: 'grid',
          gap: 12,
          overflowWrap: 'anywhere',
        }}
      >
        {SCROLL_SECTIONS.map((sec) => {
          const revealed = isReduced || progress >= sec.threshold;
          return (
            <article
              key={sec.id}
              style={{
                padding: 12,
                borderRadius: 10,
                background: palette.surface,
                border: `1px solid ${revealed ? palette.borderSoft : palette.surfaceAlt}`,
                opacity: revealed ? 1 : 0.45,
                transform: revealed || isReduced ? 'translateY(0)' : `translateY(${revealOffset}px)`,
                transition: isReduced
                  ? 'none'
                  : 'opacity 320ms ease-out, transform 320ms ease-out',
              }}
            >
              <h4 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: 'var(--fg-ink)' }}>
                {sec.heading}
              </h4>
              <p style={{ margin: '6px 0 0', fontSize: 13, lineHeight: 1.65, color: 'var(--fg-muted)' }}>
                {sec.body}
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
};

function generateScrollProgressCodes(
  values: Record<string, number>,
): Record<PatternCodeFormat, string> {
  const barHeight = clamp(values.barHeight, 4, 2, 8);
  const revealOffset = clamp(values.revealOffset, 16, 0, 32);

  const html = `${LICENSE_HTML}
<section class="fp-scroll-progress-reveal" style="--space:${revealOffset}px;--radius:12px;--sp-bar-h:${barHeight}px;--sp-offset:${revealOffset}px">
  <header class="sp-header">
    <span>記事の読了進捗 / Reading Progress</span>
    <span id="fp-sp-pct">0%</span>
    <div class="sp-track" role="progressbar" aria-label="記事の読了進捗" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
      <div class="sp-fill" id="fp-sp-fill"></div>
    </div>
  </header>
  <div class="sp-body" id="fp-sp-body" tabindex="0">
    <article class="sp-card is-visible"><h3>1. 読了位置をひと目で伝える</h3><p>対象コンテナの高さに合わせて進捗率を計算します。</p></article>
    <article class="sp-card"><h3>2. 段階的な表示効果</h3><p>IntersectionObserver で視界に入った節を自然に表示します。</p></article>
    <article class="sp-card"><h3>3. 動きを減らす設定への配慮</h3><p>prefers-reduced-motion では移動とフェードを省略し、即座に全文を読めます。</p></article>
  </div>
</section>
<style>
${LICENSE_CSS}
.fp-scroll-progress-reveal {
  --sp-bg: #faf8f3; --sp-surface: #ffffff; --sp-ink: #141519; --sp-muted: #4c4f57; --sp-accent: #2555ff;
  box-sizing: border-box; width: 100%; max-width: 38rem; border: 1.5px solid #8c887e; border-radius: 12px;
  background: var(--sp-bg); color: var(--sp-ink); overflow: hidden; font: 14px/1.65 system-ui, -apple-system, sans-serif;
}
.fp-scroll-progress-reveal .sp-header { position: sticky; top: 0; padding: 10px 14px; background: var(--sp-surface); border-bottom: 1px solid #d8d1c3; display: grid; grid-template-columns: 1fr auto; gap: 6px; font-weight: 700; }
.fp-scroll-progress-reveal .sp-track { grid-column: 1 / -1; height: var(--sp-bar-h); border-radius: 999px; background: #f2ede2; overflow: hidden; }
.fp-scroll-progress-reveal .sp-fill { width: 0%; height: 100%; background: var(--sp-accent); transition: width 120ms linear; }
.fp-scroll-progress-reveal .sp-body { max-height: 240px; overflow-y: auto; padding: 14px; display: grid; gap: 12px; }
.fp-scroll-progress-reveal .sp-card { padding: 12px; border-radius: 10px; background: var(--sp-surface); border: 1px solid #d8d1c3; opacity: 0.45; transform: translateY(var(--sp-offset)); transition: opacity 320ms ease-out, transform 320ms ease-out; }
.fp-scroll-progress-reveal .sp-card.is-visible { opacity: 1; transform: translateY(0); }
@media (prefers-color-scheme: dark) {
  .fp-scroll-progress-reveal { --sp-bg: #191c22; --sp-surface: #22262f; --sp-ink: #eceae2; --sp-muted: #b5b2a8; --sp-accent: #6d93ff; }
}
@media (prefers-reduced-motion: reduce) {
  .fp-scroll-progress-reveal .sp-fill, .fp-scroll-progress-reveal .sp-card { transition: none; opacity: 1; transform: none; }
}
</style>
<script>
(() => {
  const body = document.getElementById('fp-sp-body');
  const fill = document.getElementById('fp-sp-fill');
  const pct = document.getElementById('fp-sp-pct');
  const bar = document.querySelector('.fp-scroll-progress-reveal .sp-track');
  if (!body || !fill || !pct || !bar) return;
  const sync = () => {
    const max = Math.max(1, body.scrollHeight - body.clientHeight);
    const value = Math.min(100, Math.max(0, Math.round((body.scrollTop / max) * 100)));
    fill.style.width = value + '%';
    pct.textContent = value + '%';
    bar.setAttribute('aria-valuenow', String(value));
  };
  body.addEventListener('scroll', sync, { passive: true });
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('is-visible'); });
  }, { root: body, threshold: 0.2 });
  body.querySelectorAll('.sp-card').forEach((c) => io.observe(c));
})();
</script>`;

  const tailwind = `${LICENSE_HTML}
<section class="w-full max-w-xl overflow-hidden rounded-xl border border-[#8C887E] bg-[#FAF8F3] text-[#141519] dark:border-[#636773] dark:bg-[#191C22] dark:text-[#ECEAE2]">
  <header class="sticky top-0 border-b border-[#D8D1C3] bg-white px-4 py-2.5 dark:border-[#3A3F4B] dark:bg-[#22262F]">
    <div class="flex items-center justify-between text-xs font-bold">
      <span>記事の読了進捗 / Reading Progress</span>
      <span class="tabular-nums text-[#2555FF] dark:text-[#6D93FF]">55%</span>
    </div>
    <div role="progressbar" aria-label="記事の読了進捗" aria-valuemin="0" aria-valuemax="100" aria-valuenow="55" class="mt-1.5 h-[${barHeight}px] w-full overflow-hidden rounded-full bg-[#F2EDE2] dark:bg-[#2B303B]">
      <div class="h-full w-[55%] bg-[#2555FF] transition-[width] duration-150 motion-reduce:transition-none dark:bg-[#6D93FF]"></div>
    </div>
  </header>
  <div tabindex="0" class="grid max-h-60 gap-3 overflow-y-auto p-3.5">
    <article class="rounded-lg border border-[#D8D1C3] bg-white p-3 transition duration-300 motion-reduce:translate-y-0 motion-reduce:transition-none dark:border-[#3A3F4B] dark:bg-[#22262F]">
      <h3 class="text-sm font-bold">1. 読了位置をひと目で伝える</h3>
      <p class="mt-1 text-xs leading-relaxed text-[#4C4F57] dark:text-[#B5B2A8]">動きを減らす設定でも本文が常に読める状態を維持します。</p>
    </article>
  </div>
</section>`;

  const react = `${LICENSE_CSS}
import React, { useState } from 'react';

export interface ScrollProgressRevealProps {
  sections: { id: string; heading: string; body: string }[];
}

export function ScrollProgressReveal({ sections }: ScrollProgressRevealProps) {
  const [progress, setProgress] = useState(0);

  const onScroll: React.UIEventHandler<HTMLDivElement> = (e) => {
    const el = e.currentTarget;
    const max = Math.max(1, el.scrollHeight - el.clientHeight);
    setProgress(Math.round((el.scrollTop / max) * 100));
  };

  return (
    <section style={{ width: '100%', maxWidth: '38rem', border: '1.5px solid #8C887E', borderRadius: 12, overflow: 'hidden' }}>
      <header style={{ padding: '10px 14px', borderBottom: '1px solid #D8D1C3' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 700 }}>
          <span>記事の読了進捗 / Reading Progress</span>
          <span>{progress}%</span>
        </div>
        <div role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} style={{ marginTop: 6, height: ${barHeight}, background: '#F2EDE2', borderRadius: 999, overflow: 'hidden' }}>
          <div style={{ width: \`\${progress}%\`, height: '100%', background: '#2555FF' }} />
        </div>
      </header>
      <div tabIndex={0} onScroll={onScroll} style={{ maxHeight: 240, overflowY: 'auto', padding: 14, display: 'grid', gap: 12 }}>
        {sections.map((sec) => (
          <article key={sec.id} style={{ padding: 12, borderRadius: 10, border: '1px solid #D8D1C3' }}>
            <h3 style={{ margin: 0, fontSize: 14 }}>{sec.heading}</h3>
            <p style={{ margin: '6px 0 0', fontSize: 13 }}>{sec.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}`;

  return { html, tailwind, react };
}

function generateScrollProgressPrompt(values: Record<string, number>): string {
  const barHeight = clamp(values.barHeight, 4, 2, 8);
  const revealOffset = clamp(values.revealOffset, 16, 0, 32);
  return [
    '【1. 目的とコンポーネント構造】',
    '記事コンテナの読了進捗を上端バーで示し、視界に入ったセクションを控えめに表示するスクロール連動UIを実装してください。進行バーには role="progressbar" と aria-valuemin / aria-valuemax / aria-valuenow を設定すること。',
    '',
    '【2. デザイントークンと視覚仕様】',
    `進行バーの高さは ${barHeight}px、セクション登場時の移動距離は ${revealOffset}px とし、Light / Dark 両対応のトークンで構成してください。未到達セクションも完全透明（opacity: 0）にせず、要点が失われない配慮を行うこと。`,
    '',
    '【3. インタラクションと全状態仕様】',
    '読み始め（0%）・中盤（55%）・読了（100%）・動きを減らす設定の4状態を検証してください。スクロールイベントは passive: true で処理し、対象記事コンテナの実高さから進捗率を算出すること。',
    '',
    '【4. レスポンシブ＆日本語組版条件】',
    '360px幅でも進行バーとヘッダーが本文を覆い隠さず、キーボード（Tab + 矢印キー）でスクロール領域を操作できるよう tabindex="0" を付与してください。日本語本文は line-height: 1.65 以上とすること。',
    '',
    '【5. アクセシビリティ＆実装制約】',
    'prefers-reduced-motion: reduce では幅変化とセクション移動のトランジションを無効化し、全セクションを即座に opacity: 1 / transform: none で表示してください。外部アニメーションライブラリは不要です。',
  ].join('\n');
}

/* ============================================================================
 * 3. aurora-gradient (オーロラ風グラデーション)
 * ========================================================================== */

const AuroraGradientPreview: React.FC<PatternPreviewProps> = ({
  values,
  paused = false,
  theme = 'light',
  state = 'active',
  compare = 'good',
  xray = false,
}) => {
  const speed = clamp(values.speed, 14, 6, 30);
  const blur = clamp(values.blur, 56, 24, 96);
  const intensity = clamp(values.intensity, 55, 20, 85);
  const palette = getPatternPalette(theme);
  const [localPaused, setLocalPaused] = useState(false);
  const pauseId = useId();

  const isStopped = paused || localPaused || state === 'paused' || state === 'reduced';
  const highScrim = state === 'contrast';
  const opacity = (intensity / 100).toFixed(2);

  if (compare === 'bad') {
    return (
      <div
        style={{
          ...patternCssVars(palette),
          width: '100%',
          maxWidth: '36rem',
          padding: 20,
          borderRadius: 14,
          background:
            'radial-gradient(circle at 20% 30%, #ff00cc, transparent 55%), radial-gradient(circle at 80% 70%, #00ffcc, transparent 55%), #7c3aed',
          color: '#f3e8ff',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div style={{ fontSize: 16, fontWeight: 400, opacity: 0.72 }}>
          背景の彩度が高すぎて文字が読めず、一時停止操作もありません
        </div>
        <p style={{ margin: '6px 0 0', fontSize: 12, opacity: 0.65 }}>
          コントラスト保護の半透明面や prefers-reduced-motion 対策が無い典型的な失敗例です。
        </p>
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
        borderRadius: 16,
        overflow: 'hidden',
        border: `1.5px solid ${palette.border}`,
        background: theme === 'dark' ? '#12151E' : '#F4F1E8',
        color: 'var(--fg-ink)',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        outline: xray ? `1px dashed ${palette.xray}` : undefined,
      }}
    >
      <style>{`
        @keyframes fp-aurora-drift-a {
          0%, 100% { transform: translate3d(-8%, -6%, 0) scale(1); }
          50% { transform: translate3d(10%, 8%, 0) scale(1.12); }
        }
        @keyframes fp-aurora-drift-b {
          0%, 100% { transform: translate3d(8%, 6%, 0) scale(1.06); }
          50% { transform: translate3d(-10%, -8%, 0) scale(0.96); }
        }
      `}</style>

      {/* Aurora gradient layers */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '-25%',
          pointerEvents: 'none',
          opacity: Number(opacity),
          filter: `blur(${blur}px)`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '5%',
            left: '10%',
            width: '58%',
            height: '62%',
            borderRadius: '50%',
            background:
              theme === 'dark'
                ? 'radial-gradient(circle, #3B82F6 0%, transparent 70%)'
                : 'radial-gradient(circle, #60A5FA 0%, transparent 70%)',
            animation: `fp-aurora-drift-a ${speed}s ease-in-out infinite`,
            animationPlayState: isStopped ? 'paused' : 'running',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '4%',
            right: '8%',
            width: '56%',
            height: '60%',
            borderRadius: '50%',
            background:
              theme === 'dark'
                ? 'radial-gradient(circle, #14B8A6 0%, transparent 70%)'
                : 'radial-gradient(circle, #34D399 0%, transparent 70%)',
            animation: `fp-aurora-drift-b ${Math.round(speed * 1.25)}s ease-in-out infinite`,
            animationPlayState: isStopped ? 'paused' : 'running',
          }}
        />
      </div>

      {xray && (
        <span
          style={{
            position: 'absolute',
            top: 6,
            right: 8,
            zIndex: 4,
            fontSize: 10,
            fontFamily: 'ui-monospace, monospace',
            color: palette.xray,
            background: palette.bg,
            padding: '1px 5px',
            border: `1px solid ${palette.xray}`,
          }}
        >
          {speed}s · blur {blur}px · {isStopped ? 'PAUSED' : 'RUNNING'}
        </span>
      )}

      {/* Contrast-protected foreground content */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          margin: 16,
          padding: 16,
          borderRadius: 12,
          background:
            theme === 'dark'
              ? highScrim
                ? 'rgba(18, 21, 30, 0.92)'
                : 'rgba(25, 28, 34, 0.78)'
              : highScrim
                ? 'rgba(255, 255, 255, 0.94)'
                : 'rgba(250, 248, 243, 0.82)',
          border: `1px solid ${palette.borderSoft}`,
          overflowWrap: 'anywhere',
        }}
      >
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', color: palette.accent }}>
          AMBIENT BACKDROP · AA VERIFIED
        </div>
        <h3 style={{ margin: '4px 0 6px', fontSize: 18, fontWeight: 800, color: 'var(--fg-ink)' }}>
          色がゆっくり移ろう背景でも、文字の可読性を最優先にする
        </h3>
        <p style={{ margin: 0, fontSize: 13, lineHeight: 1.6, color: 'var(--fg-muted)' }}>
          半透明の保護レイヤー（scrim）を重ね、背景が動いても WCAG AA コントラストを維持します。
        </p>

        <label
          htmlFor={pauseId}
          style={{
            marginTop: 12,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            minHeight: 44,
            fontSize: 13,
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          <input
            id={pauseId}
            type="checkbox"
            checked={isStopped}
            onChange={(e) => setLocalPaused(e.target.checked)}
            style={{ width: 18, height: 18, accentColor: palette.accent }}
          />
          <span>背景の動きを一時停止 / Pause aurora</span>
        </label>
      </div>
    </div>
  );
};

function generateAuroraCodes(
  values: Record<string, number>,
): Record<PatternCodeFormat, string> {
  const speed = clamp(values.speed, 14, 6, 30);
  const blur = clamp(values.blur, 56, 24, 96);
  const intensity = clamp(values.intensity, 55, 20, 85);

  const html = `${LICENSE_HTML}
<section class="fp-aurora-gradient" style="--space:16px;--radius:14px;--aurora-speed:${speed}s;--aurora-blur:${blur}px;--aurora-opacity:${(intensity / 100).toFixed(2)}">
  <input id="fp-aurora-pause" class="aurora-toggle" type="checkbox">
  <div class="aurora-bg" aria-hidden="true">
    <span class="blob blob-a"></span>
    <span class="blob blob-b"></span>
  </div>
  <div class="aurora-card">
    <h2>色がゆっくり移ろう背景 / Aurora Backdrop</h2>
    <p>半透明の保護レイヤーを重ねて、文字のコントラスト（WCAG AA）を常に確保します。</p>
    <label for="fp-aurora-pause" class="aurora-pause-label">背景の動きを一時停止 / Pause aurora</label>
  </div>
</section>
<style>
${LICENSE_CSS}
.fp-aurora-gradient {
  --au-bg: #f4f1e8; --au-card: rgba(250, 248, 243, 0.84); --au-ink: #141519; --au-muted: #4c4f57; --au-accent: #2555ff;
  position: relative; width: 100%; max-width: 38rem; padding: 16px; border-radius: 16px; overflow: hidden;
  background: var(--au-bg); color: var(--au-ink); font: 14px/1.6 system-ui, -apple-system, sans-serif;
}
.fp-aurora-gradient .aurora-toggle { position: absolute; opacity: 0; width: 1px; height: 1px; }
.fp-aurora-gradient .aurora-bg { position: absolute; inset: -25%; opacity: var(--aurora-opacity); filter: blur(var(--aurora-blur)); pointer-events: none; }
.fp-aurora-gradient .blob { position: absolute; width: 58%; height: 62%; border-radius: 50%; }
.fp-aurora-gradient .blob-a { top: 6%; left: 10%; background: radial-gradient(circle, #60a5fa, transparent 70%); animation: fp-au-a var(--aurora-speed) ease-in-out infinite; }
.fp-aurora-gradient .blob-b { bottom: 6%; right: 8%; background: radial-gradient(circle, #34d399, transparent 70%); animation: fp-au-b calc(var(--aurora-speed) * 1.25) ease-in-out infinite; }
.fp-aurora-gradient .aurora-card { position: relative; z-index: 1; padding: 16px; border-radius: 12px; background: var(--au-card); border: 1px solid #d8d1c3; }
.fp-aurora-gradient .aurora-pause-label { display: inline-flex; align-items: center; min-height: 44px; padding: 0 12px; margin-top: 10px; border-radius: 8px; border: 1.5px solid var(--au-accent); font-weight: 700; cursor: pointer; }
.fp-aurora-gradient .aurora-toggle:focus-visible ~ .aurora-card .aurora-pause-label { outline: 3px solid var(--au-accent); outline-offset: 2px; }
.fp-aurora-gradient .aurora-toggle:checked ~ .aurora-bg .blob { animation-play-state: paused; }
@keyframes fp-au-a { 0%, 100% { transform: translate3d(-8%, -6%, 0); } 50% { transform: translate3d(10%, 8%, 0); } }
@keyframes fp-au-b { 0%, 100% { transform: translate3d(8%, 6%, 0); } 50% { transform: translate3d(-10%, -8%, 0); } }
@media (prefers-color-scheme: dark) {
  .fp-aurora-gradient { --au-bg: #12151e; --au-card: rgba(25, 28, 34, 0.82); --au-ink: #eceae2; --au-muted: #b5b2a8; --au-accent: #6d93ff; }
}
@media (prefers-reduced-motion: reduce) {
  .fp-aurora-gradient .blob { animation: none; }
}
</style>`;

  const tailwind = `${LICENSE_HTML}
<section class="relative w-full max-w-xl overflow-hidden rounded-2xl border border-[#8C887E] bg-[#F4F1E8] p-4 text-[#141519] dark:border-[#636773] dark:bg-[#12151E] dark:text-[#ECEAE2]">
  <div aria-hidden="true" style="opacity:${(intensity / 100).toFixed(2)};filter:blur(${blur}px)" class="pointer-events-none absolute -inset-1/4">
    <span class="absolute left-[10%] top-[8%] h-3/5 w-3/5 rounded-full bg-blue-400/70 animate-pulse motion-reduce:animate-none"></span>
    <span class="absolute bottom-[8%] right-[8%] h-3/5 w-3/5 rounded-full bg-emerald-400/70 animate-pulse motion-reduce:animate-none"></span>
  </div>
  <div class="relative z-10 rounded-xl border border-[#D8D1C3] bg-[#FAF8F3]/85 p-4 dark:border-[#3A3F4B] dark:bg-[#191C22]/85">
    <h2 class="text-base font-extrabold">色がゆっくり移ろう背景 / Aurora Backdrop</h2>
    <p class="mt-1 text-sm text-[#4C4F57] dark:text-[#B5B2A8]">背景の彩度を抑え、半透明の保護面で文字コントラストを保ちます。</p>
  </div>
</section>`;

  const react = `${LICENSE_CSS}
import React, { useState } from 'react';

export interface AuroraBackdropProps {
  title?: string;
  speedSec?: number;
  blurPx?: number;
}

export function AuroraBackdrop({
  title = 'オーロラ風グラデーション / Aurora Backdrop',
  speedSec = ${speed},
  blurPx = ${blur},
}: AuroraBackdropProps) {
  const [paused, setPaused] = useState(false);

  return (
    <section style={{ position: 'relative', width: '100%', maxWidth: '38rem', padding: 16, borderRadius: 16, overflow: 'hidden', background: '#F4F1E8' }}>
      <div aria-hidden="true" style={{ position: 'absolute', inset: '-25%', opacity: ${(intensity / 100).toFixed(2)}, filter: \`blur(\${blurPx}px)\`, pointerEvents: 'none' }}>
        <span style={{ position: 'absolute', top: '6%', left: '10%', width: '58%', height: '62%', borderRadius: '50%', background: 'radial-gradient(circle, #60A5FA, transparent 70%)', animationDuration: \`\${speedSec}s\`, animationPlayState: paused ? 'paused' : 'running' }} />
      </div>
      <div style={{ position: 'relative', zIndex: 1, padding: 16, borderRadius: 12, background: 'rgba(250, 248, 243, 0.86)' }}>
        <h2 style={{ margin: 0, fontSize: 18 }}>{title}</h2>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, minHeight: 44, marginTop: 10 }}>
          <input type="checkbox" checked={paused} onChange={(e) => setPaused(e.target.checked)} />
          <span>背景の動きを一時停止 / Pause aurora</span>
        </label>
      </div>
    </section>
  );
}`;

  return { html, tailwind, react };
}

function generateAuroraPrompt(values: Record<string, number>): string {
  const speed = clamp(values.speed, 14, 6, 30);
  const blur = clamp(values.blur, 56, 24, 96);
  const intensity = clamp(values.intensity, 55, 20, 85);
  return [
    '【1. 目的とコンポーネント構造】',
    '複数色の光がゆっくりと移り変わるオーロラ風グラデーション背景を実装してください。装飾レイヤーは aria-hidden="true" と pointer-events: none で分離し、前景コンテンツは半透明の保護レイヤー（scrim）上に配置すること。',
    '',
    '【2. デザイントークンと視覚仕様】',
    `変化の周期は ${speed}s、ぼかし量は ${blur}px、光の強さは ${intensity}% とし、Light / Dark 両対応のカスタムプロパティで設計してください。前景テキストはどのアニメーション瞬間でも WCAG AA（4.5:1以上）を維持すること。`,
    '',
    '【3. インタラクションと全状態仕様】',
    '動作中・一時停止・動きを減らす設定・高コントラスト保護の4状態を用意してください。ユーザーがいつでも動きを止められる一時停止コントロール（最小高さ 44px）を必ず添えること。',
    '',
    '【4. レスポンシブ＆日本語組版条件】',
    '360px幅でも背景のぼかしが横スクロールを生まないよう overflow: hidden で封じ込め、日本語の見出しと説明文が自然に折り返すようにしてください。ぼかし負荷は実機で検証できるパラメータ設計とすること。',
    '',
    '【5. アクセシビリティ＆実装制約】',
    'transform のみで移動させてレイアウト再計算を避け、prefers-reduced-motion: reduce ではアニメーションを完全停止してください。外部ライブラリや動画ファイルは使わず純粋な CSS で実装すること。',
  ].join('\n');
}

/* ============================================================================
 * 4. kinetic-typography (動きのある文字組み)
 * ========================================================================== */

const KineticTypographyPreview: React.FC<PatternPreviewProps> = ({
  values,
  paused = false,
  theme = 'light',
  state = 'playing',
  compare = 'good',
  xray = false,
}) => {
  const duration = clamp(values.duration, 700, 300, 1600);
  const stagger = clamp(values.stagger, 100, 40, 240);
  const palette = getPatternPalette(theme);
  const [replayKey, setReplayKey] = useState(0);
  const [localPaused, setLocalPaused] = useState(false);

  const isStopped = paused || localPaused || state === 'paused' || state === 'reduced';
  const lines =
    state === 'long-text'
      ? [
          '読みやすさを損なわない設計と',
          'Typography that scales cleanly across',
          '360pxから1280pxの多言語見出し',
        ]
      : ['ことばにリズムを', 'Craft legible motion', '静かに届く文字組み'];

  if (compare === 'bad') {
    return (
      <div
        style={{
          ...patternCssVars(palette),
          width: '100%',
          maxWidth: '36rem',
          padding: 16,
          borderRadius: 12,
          background: 'var(--fg-bg)',
          color: 'var(--fg-ink)',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            fontSize: 22,
            fontWeight: 800,
            whiteSpace: 'nowrap',
            letterSpacing: '0.18em',
            color: palette.error,
          }}
        >
          <span>動</span>
          <span>き</span>
          <span>す</span>
          <span>ぎ</span>
          <span>る</span>
          <span>文</span>
          <span>字</span>
          <span>組</span>
          <span>み</span>
          <span>OVERFLOW</span>
        </div>
        <p style={{ margin: '8px 0 0', fontSize: 12, color: palette.muted }}>
          1文字ずつ span 分割して読み上げが壊れ、white-space: nowrap で 360px 幅からはみ出す失敗例です。
        </p>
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
        padding: 16,
        borderRadius: 14,
        border: `1.5px solid ${palette.border}`,
        background: 'var(--fg-bg)',
        color: 'var(--fg-ink)',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        overflowWrap: 'anywhere',
        outline: xray ? `1px dashed ${palette.xray}` : undefined,
      }}
    >
      <style>{`
        @keyframes fp-kinetic-rise {
          0% { opacity: 0.15; transform: translateY(14px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {xray && (
        <span
          style={{
            position: 'absolute',
            top: 6,
            right: 8,
            fontSize: 10,
            fontFamily: 'ui-monospace, monospace',
            color: palette.xray,
            background: palette.bg,
            padding: '1px 5px',
            border: `1px solid ${palette.xray}`,
          }}
        >
          {duration}ms · stagger {stagger}ms · aria-label unified
        </span>
      )}

      <div
        key={replayKey}
        role="heading"
        aria-level={2}
        aria-label={lines.join(' ')}
        style={{
          display: 'grid',
          gap: 6,
          padding: '8px 0 12px',
        }}
      >
        {lines.map((line, i) => (
          <span
            key={line}
            aria-hidden="true"
            style={{
              display: 'block',
              fontSize: state === 'long-text' ? 'clamp(1.1rem, 3.6vw, 1.45rem)' : 'clamp(1.25rem, 4.5vw, 1.75rem)',
              fontWeight: 800,
              lineHeight: 1.35,
              color: i === 1 ? palette.accent : 'var(--fg-ink)',
              borderBottom: xray ? `1px dotted ${palette.xray}` : undefined,
              animation: isStopped
                ? 'none'
                : `fp-kinetic-rise ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${i * stagger}ms both`,
            }}
          >
            {line}
          </span>
        ))}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <button
          type="button"
          onClick={() => setReplayKey((k) => k + 1)}
          style={{
            minHeight: 44,
            padding: '0 14px',
            borderRadius: 8,
            border: `1.5px solid ${palette.accent}`,
            background: palette.accent,
            color: '#FFFFFF',
            fontSize: 13,
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          もう一度再生 / Replay
        </button>
        <button
          type="button"
          aria-pressed={isStopped}
          onClick={() => setLocalPaused((v) => !v)}
          style={{
            minHeight: 44,
            padding: '0 14px',
            borderRadius: 8,
            border: `1.5px solid ${palette.border}`,
            background: palette.surface,
            color: 'var(--fg-ink)',
            fontSize: 13,
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          {isStopped ? '動きを再開 / Resume' : '一時停止 / Pause'}
        </button>
      </div>
    </div>
  );
};

function generateKineticCodes(
  values: Record<string, number>,
): Record<PatternCodeFormat, string> {
  const duration = clamp(values.duration, 700, 300, 1600);
  const stagger = clamp(values.stagger, 100, 40, 240);

  const html = `${LICENSE_HTML}
<section class="fp-kinetic-typography" style="--space:16px;--radius:12px;--kt-duration:${duration}ms;--kt-stagger:${stagger}ms">
  <input id="fp-kt-pause" class="kt-pause" type="checkbox">
  <h2 class="kt-heading" aria-label="ことばにリズムを Craft legible motion 静かに届く文字組み">
    <span class="kt-line" aria-hidden="true" style="--i:0">ことばにリズムを</span>
    <span class="kt-line kt-accent" aria-hidden="true" style="--i:1">Craft legible motion</span>
    <span class="kt-line" aria-hidden="true" style="--i:2">静かに届く文字組み</span>
  </h2>
  <label for="fp-kt-pause" class="kt-control">動きを一時停止 / Pause motion</label>
</section>
<style>
${LICENSE_CSS}
.fp-kinetic-typography {
  --kt-bg: #faf8f3; --kt-ink: #141519; --kt-accent: #2555ff;
  box-sizing: border-box; width: 100%; max-width: 38rem; padding: 16px; border-radius: 14px;
  background: var(--kt-bg); color: var(--kt-ink); font-family: system-ui, -apple-system, sans-serif;
  overflow-wrap: anywhere;
}
.fp-kinetic-typography .kt-pause { position: absolute; opacity: 0; width: 1px; height: 1px; }
.fp-kinetic-typography .kt-heading { margin: 0 0 12px; display: grid; gap: 6px; font-size: clamp(1.25rem, 4.5vw, 1.75rem); line-height: 1.35; font-weight: 800; }
.fp-kinetic-typography .kt-accent { color: var(--kt-accent); }
.fp-kinetic-typography .kt-line { display: block; animation: fp-kt-rise var(--kt-duration) cubic-bezier(0.22, 1, 0.36, 1) calc(var(--i) * var(--kt-stagger)) both; }
.fp-kinetic-typography .kt-control { display: inline-flex; align-items: center; min-height: 44px; padding: 0 14px; border-radius: 8px; border: 1.5px solid #8c887e; font-size: 13px; font-weight: 700; cursor: pointer; }
.fp-kinetic-typography .kt-pause:focus-visible ~ .kt-control { outline: 3px solid var(--kt-accent); outline-offset: 2px; }
.fp-kinetic-typography .kt-pause:checked ~ .kt-heading .kt-line { animation: none; opacity: 1; transform: none; }
@keyframes fp-kt-rise { 0% { opacity: 0.15; transform: translateY(14px); } 100% { opacity: 1; transform: translateY(0); } }
@media (prefers-color-scheme: dark) {
  .fp-kinetic-typography { --kt-bg: #191c22; --kt-ink: #eceae2; --kt-accent: #6d93ff; }
}
@media (prefers-reduced-motion: reduce) {
  .fp-kinetic-typography .kt-line { animation: none; opacity: 1; transform: none; }
}
</style>`;

  const tailwind = `${LICENSE_HTML}
<section class="w-full max-w-xl rounded-2xl border border-[#8C887E] bg-[#FAF8F3] p-4 text-[#141519] dark:border-[#636773] dark:bg-[#191C22] dark:text-[#ECEAE2]">
  <h2 aria-label="ことばにリズムを Craft legible motion 静かに届く文字組み" class="grid gap-1.5 text-2xl font-extrabold leading-snug break-words">
    <span aria-hidden="true" class="transition duration-[${duration}ms] motion-reduce:transition-none">ことばにリズムを</span>
    <span aria-hidden="true" class="text-[#2555FF] transition duration-[${duration}ms] motion-reduce:transition-none dark:text-[#6D93FF]">Craft legible motion</span>
    <span aria-hidden="true" class="transition duration-[${duration}ms] motion-reduce:transition-none">静かに届く文字組み</span>
  </h2>
</section>`;

  const react = `${LICENSE_CSS}
import React, { useState } from 'react';

export interface KineticHeadingProps {
  lines?: string[];
  durationMs?: number;
  staggerMs?: number;
}

export function KineticHeading({
  lines = ['ことばにリズムを', 'Craft legible motion', '静かに届く文字組み'],
  durationMs = ${duration},
  staggerMs = ${stagger},
}: KineticHeadingProps) {
  const [paused, setPaused] = useState(false);

  return (
    <section style={{ width: '100%', maxWidth: '38rem', overflowWrap: 'anywhere' }}>
      <h2 aria-label={lines.join(' ')} style={{ margin: '0 0 12px', display: 'grid', gap: 6, lineHeight: 1.35 }}>
        {lines.map((line, index) => (
          <span
            key={line}
            aria-hidden="true"
            style={{
              transition: paused ? 'none' : \`opacity \${durationMs}ms ease \${index * staggerMs}ms\`,
            }}
          >
            {line}
          </span>
        ))}
      </h2>
      <button type="button" aria-pressed={paused} onClick={() => setPaused((v) => !v)} style={{ minHeight: 44, padding: '0 14px' }}>
        {paused ? '再開 / Resume' : '一時停止 / Pause'}
      </button>
    </section>
  );
}`;

  return { html, tailwind, react };
}

function generateKineticPrompt(values: Record<string, number>): string {
  const duration = clamp(values.duration, 700, 300, 1600);
  const stagger = clamp(values.stagger, 100, 40, 240);
  return [
    '【1. 目的とコンポーネント構造】',
    '見出しの行ごとに時差をつけて登場させる動きのある文字組み（Kinetic Typography）を実装してください。見出し本体に統一された aria-label を設定し、装飾用の行 span には aria-hidden="true" を付与して支援技術の分断読み上げを防ぐこと。',
    '',
    '【2. デザイントークンと視覚仕様】',
    `登場時間は ${duration}ms、行ごとの時差は ${stagger}ms とし、Light / Dark 両対応のカラーカスタムプロパティで構成してください。文字サイズは clamp() で伸縮させ、コントラストは WCAG AA 以上を保つこと。`,
    '',
    '【3. インタラクションと全状態仕様】',
    '再生中・一時停止・動きを減らす設定・長文日英混在の4状態を確認してください。再再生ボタンと一時停止コントロールはそれぞれ最小高さ 44px を確保すること。',
    '',
    '【4. レスポンシブ＆日本語組版条件】',
    '360px幅で長い日本語・英語が混在しても横はみ出ししないよう overflow-wrap: anywhere と line-height: 1.35 以上を指定し、white-space: nowrap は使わないこと。',
    '',
    '【5. アクセシビリティ＆実装制約】',
    'prefers-reduced-motion: reduce ではアニメーションを完全解除し、初期状態から opacity: 1 / transform: none で表示してください。外部モーションライブラリは不要です。',
  ].join('\n');
}

/* ============================================================================
 * 5. responsive-bento-grid (画面幅に応じたカードのグリッド)
 * ========================================================================== */

const BENTO_CARDS = [
  {
    id: 'b1',
    order: '#1',
    tag: 'FEATURED',
    title: '重要指標と要点を 2列幅の主役カードに集約',
    body: '画面が広いときは2列を横断して視線の起点を作り、360px幅では1列目として自然に先頭で読めます。',
    wide: true,
  },
  {
    id: 'b2',
    order: '#2',
    tag: 'KPI',
    title: '99.4%',
    body: '主要コンポーネントの自動検証通過率（直近30日）。',
    wide: false,
  },
  {
    id: 'b3',
    order: '#3',
    tag: 'GUIDE',
    title: '読み順とDOM順を一致',
    body: 'CSS order による並べ替えを避け、Tab 移動と視覚順を揃えます。',
    wide: false,
  },
  {
    id: 'b4',
    order: '#4',
    tag: 'ACTION',
    title: '長文でも高さが伸びる柔軟なカード設計',
    body: '固定高さを置かず minmax(0, 1fr) と overflow-wrap: anywhere で日本語・英語の長文を受け止めます。',
    wide: true,
  },
];

const ResponsiveBentoPreview: React.FC<PatternPreviewProps> = ({
  values,
  theme = 'light',
  state = 'desktop',
  compare = 'good',
  xray = false,
}) => {
  const gap = clamp(values.gap, 14, 8, 28);
  const radius = clamp(values.radius, 14, 0, 24);
  const palette = getPatternPalette(theme);

  const cols = state === 'mobile' ? 1 : state === 'tablet' ? 2 : 3;

  if (compare === 'bad') {
    return (
      <div
        style={{
          ...patternCssVars(palette),
          width: '100%',
          maxWidth: '38rem',
          padding: 12,
          borderRadius: radius,
          background: 'var(--fg-bg)',
          color: 'var(--fg-ink)',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          overflowX: 'auto',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '220px 180px 180px',
            gap: 8,
          }}
        >
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              style={{
                height: 72,
                overflow: 'hidden',
                padding: 8,
                background: palette.surface,
                border: `1px solid ${palette.error}`,
                fontSize: 12,
              }}
            >
              固定幅・固定高さのカード #{n} は長文が途中で切れてしまい、狭い画面では横スクロールが発生します。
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
        maxWidth: state === 'mobile' ? '22.5rem' : state === 'tablet' ? '32rem' : '42rem',
        padding: gap,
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
            zIndex: 4,
            fontSize: 10,
            fontFamily: 'ui-monospace, monospace',
            color: palette.xray,
            background: palette.bg,
            padding: '1px 5px',
            border: `1px solid ${palette.xray}`,
          }}
        >
          {cols} cols · gap {gap}px · r {radius}px · DOM 1→4
        </span>
      )}

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
          gap,
        }}
      >
        {BENTO_CARDS.map((card, idx) => {
          const span = card.wide && cols >= 2 ? 2 : 1;
          const isFeatured = idx === 0;
          return (
            <article
              key={card.id}
              style={{
                gridColumn: `span ${span} / span ${span}`,
                minWidth: 0,
                padding: 14,
                borderRadius: radius,
                background: isFeatured ? palette.accentBg : palette.surface,
                border: `1.5px solid ${isFeatured ? palette.accent : palette.borderSoft}`,
                overflowWrap: 'anywhere',
                position: 'relative',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 6,
                  marginBottom: 6,
                }}
              >
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: '0.05em',
                    color: isFeatured ? palette.accent : palette.muted,
                  }}
                >
                  {card.tag}
                </span>
                {xray && (
                  <span
                    style={{
                      fontSize: 10,
                      fontFamily: 'ui-monospace, monospace',
                      color: palette.xray,
                    }}
                  >
                    {card.order} ({span}×1)
                  </span>
                )}
              </div>
              <h3 style={{ margin: 0, fontSize: idx === 1 ? 22 : 15, fontWeight: 800, color: 'var(--fg-ink)' }}>
                {state === 'long-copy' && idx === 0
                  ? '日本語と英語の長文見出し（Responsive Bento Grid Architecture）が入っても折り返して破綻しない主役カード'
                  : card.title}
              </h3>
              <p style={{ margin: '6px 0 0', fontSize: 12.5, lineHeight: 1.6, color: 'var(--fg-muted)' }}>
                {card.body}
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
};

function generateBentoCodes(
  values: Record<string, number>,
): Record<PatternCodeFormat, string> {
  const gap = clamp(values.gap, 14, 8, 28);
  const radius = clamp(values.radius, 14, 0, 24);

  const html = `${LICENSE_HTML}
<section class="fp-responsive-bento-grid" aria-label="概要カード一覧" style="--space:${gap}px;--radius:${radius}px;--bento-gap:${gap}px;--bento-radius:${radius}px">
  <article class="bento-card bento-wide bento-featured">
    <span class="bento-tag">FEATURED</span>
    <h2>重要指標と要点を2列幅の主役カードに集約</h2>
    <p>画面幅に応じて3列・2列・1列へ自然に切り替わり、DOMの読み順を保ちます。</p>
  </article>
  <article class="bento-card">
    <span class="bento-tag">KPI</span>
    <p class="bento-kpi">99.4%</p>
    <p>直近30日の検証通過率。</p>
  </article>
  <article class="bento-card">
    <span class="bento-tag">GUIDE</span>
    <h3>読み順とDOM順を一致</h3>
    <p>order プロパティでの並べ替えを避け、キーボード移動を安定させます。</p>
  </article>
  <article class="bento-card bento-wide">
    <span class="bento-tag">ACTION</span>
    <h3>長文でも切れない可変高さ</h3>
    <p>minmax(0, 1fr) と overflow-wrap: anywhere で狭い幅でも折り返します。</p>
  </article>
</section>
<style>
${LICENSE_CSS}
.fp-responsive-bento-grid {
  --bt-bg: #faf8f3; --bt-surface: #ffffff; --bt-ink: #141519; --bt-muted: #4c4f57; --bt-accent: #2555ff; --bt-accent-bg: #ebf0ff;
  box-sizing: border-box; width: 100%; display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--bento-gap);
  padding: var(--bento-gap); background: var(--bt-bg); color: var(--bt-ink); font: 14px/1.6 system-ui, -apple-system, sans-serif;
}
.fp-responsive-bento-grid .bento-card { min-width: 0; padding: 16px; border-radius: var(--bento-radius); background: var(--bt-surface); border: 1.5px solid #d8d1c3; overflow-wrap: anywhere; transition: border-color 140ms ease; }
.fp-responsive-bento-grid .bento-featured { background: var(--bt-accent-bg); border-color: var(--bt-accent); }
.fp-responsive-bento-grid .bento-tag { font-size: 11px; font-weight: 700; letter-spacing: 0.05em; color: var(--bt-muted); }
.fp-responsive-bento-grid .bento-kpi { margin: 4px 0; font-size: 26px; font-weight: 800; font-variant-numeric: tabular-nums; }
@media (min-width: 640px) {
  .fp-responsive-bento-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .fp-responsive-bento-grid .bento-wide { grid-column: span 2; }
}
@media (min-width: 960px) {
  .fp-responsive-bento-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (prefers-color-scheme: dark) {
  .fp-responsive-bento-grid { --bt-bg: #191c22; --bt-surface: #22262f; --bt-ink: #eceae2; --bt-muted: #b5b2a8; --bt-accent: #6d93ff; --bt-accent-bg: #1d2948; }
}
@media (prefers-reduced-motion: reduce) {
  .fp-responsive-bento-grid .bento-card { transition: none; }
}
</style>`;

  const tailwind = `${LICENSE_HTML}
<section aria-label="概要カード一覧" class="grid w-full grid-cols-1 gap-[${gap}px] rounded-[${radius}px] bg-[#FAF8F3] p-[${gap}px] text-[#141519] sm:grid-cols-2 lg:grid-cols-3 dark:bg-[#191C22] dark:text-[#ECEAE2]">
  <article class="min-w-0 rounded-[${radius}px] border-2 border-[#2555FF] bg-[#EBF0FF] p-4 break-words sm:col-span-2 dark:border-[#6D93FF] dark:bg-[#1D2948]">
    <span class="text-xs font-bold text-[#2555FF] dark:text-[#6D93FF]">FEATURED</span>
    <h2 class="mt-1 text-base font-extrabold">重要指標と要点を2列幅の主役カードに集約</h2>
    <p class="mt-1 text-sm text-[#4C4F57] dark:text-[#B5B2A8]">360pxでは1列、タブレットで2列、PCで3列へ自然に適応します。</p>
  </article>
  <article class="min-w-0 rounded-[${radius}px] border border-[#D8D1C3] bg-white p-4 break-words dark:border-[#3A3F4B] dark:bg-[#22262F]">
    <span class="text-xs font-bold text-[#4C4F57] dark:text-[#B5B2A8]">KPI</span>
    <p class="mt-1 text-2xl font-extrabold tabular-nums">99.4%</p>
  </article>
</section>`;

  const react = `${LICENSE_CSS}
import React from 'react';

export interface BentoItem {
  id: string;
  tag: string;
  title: string;
  body: string;
  wide?: boolean;
}

export function ResponsiveBentoGrid({ items }: { items: BentoItem[] }) {
  return (
    <section aria-label="概要カード一覧" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: ${gap}, width: '100%' }}>
      {items.map((item) => (
        <article
          key={item.id}
          style={{
            minWidth: 0,
            padding: 16,
            borderRadius: ${radius},
            border: '1.5px solid #D8D1C3',
            overflowWrap: 'anywhere',
          }}
        >
          <span style={{ fontSize: 11, fontWeight: 700 }}>{item.tag}</span>
          <h3 style={{ margin: '4px 0', fontSize: 16 }}>{item.title}</h3>
          <p style={{ margin: 0, fontSize: 13 }}>{item.body}</p>
        </article>
      ))}
    </section>
  );
}`;

  return { html, tailwind, react };
}

function generateBentoPrompt(values: Record<string, number>): string {
  const gap = clamp(values.gap, 14, 8, 28);
  const radius = clamp(values.radius, 14, 0, 24);
  return [
    '【1. 目的とコンポーネント構造】',
    '異なる重要度・サイズのカードを整理して並べるレスポンシブ Bento グリッドを実装してください。各カードは意味的な article 要素で構成し、DOM の記述順と視覚上の読み順を一致させること。',
    '',
    '【2. デザイントークンと視覚仕様】',
    `カード間隔は ${gap}px、角丸は ${radius}px とし、Light / Dark 両対応のカスタムプロパティを定義してください。主役カードはアクセント枠と淡い背景面で視線の起点を作りつつ、WCAG AA コントラストを保つこと。`,
    '',
    '【3. インタラクションと全状態仕様】',
    'PC 3列・タブレット 2列・スマートフォン 1列（360px）・長文折り返しの4状態を検証してください。CSS の order プロパティで並び替えないこと。',
    '',
    '【4. レスポンシブ＆日本語組版条件】',
    'すべてのグリッド列に minmax(0, 1fr) を指定し、各カードに min-width: 0 と overflow-wrap: anywhere を設定してください。固定高さ（height + overflow: hidden）を避け、日本語・英語の長文でも切れない設計とすること。',
    '',
    '【5. アクセシビリティ＆実装制約】',
    '見出し階層（h2 / h3）を保ち、カード内にボタンを置く場合は最小高さ 44px を確保。prefers-reduced-motion: reduce ではホバー遷移を無効化し、CSS Grid のみで実装してください。',
  ].join('\n');
}

/* ============================================================================
 * 6. file-upload-dropzone (ドラッグでファイルを選ぶ領域)
 * ========================================================================== */

const FileUploadDropzonePreview: React.FC<PatternPreviewProps> = ({
  values,
  theme = 'light',
  state = 'idle',
  compare = 'good',
  xray = false,
}) => {
  const radius = clamp(values.radius, 14, 0, 24);
  const maxMb = clamp(values.maxMb, 10, 1, 50);
  const palette = getPatternPalette(theme);
  const inputId = useId();
  const [dragging, setDragging] = useState(false);
  const [pickedName, setPickedName] = useState<string | null>(null);
  const [pickedError, setPickedError] = useState<string | null>(null);
  const [uploaded, setUploaded] = useState(false);

  const effectiveState =
    pickedError !== null
      ? 'error'
      : pickedName !== null
        ? 'selected'
        : dragging
          ? 'dragover'
          : state;

  const handleFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const f = fileList[0];
    setUploaded(false);
    if (f.size > maxMb * 1024 * 1024) {
      setPickedName(null);
      setPickedError(`「${f.name}」は上限 ${maxMb}MB を超えています。圧縮または分割して選び直してください。`);
      return;
    }
    setPickedError(null);
    setPickedName(`${f.name} (${Math.max(1, Math.round(f.size / 1024))} KB)`);
  };

  if (compare === 'bad') {
    return (
      <div
        style={{
          ...patternCssVars(palette),
          width: '100%',
          maxWidth: '34rem',
          padding: 16,
          borderRadius: radius,
          background: 'var(--fg-bg)',
          color: 'var(--fg-ink)',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div
          style={{
            padding: 20,
            border: `1px dashed ${palette.borderSoft}`,
            borderRadius: radius,
            textAlign: 'center',
            color: palette.muted,
            fontSize: 13,
          }}
        >
          ここにファイルをドロップしてください
          <div style={{ marginTop: 8, fontSize: 11, color: palette.error }}>
            ※ input[type="file"] が無くキーボード選択不可。対応形式・上限サイズも未表示で、選択しただけで「送信完了」と誤認させやすい失敗例。
          </div>
        </div>
      </div>
    );
  }

  const shownFile = pickedName ?? 'design-spec-2026.pdf (1.4 MB)';
  const shownError =
    pickedError ?? `上限サイズ（${maxMb}MB）を超過、または未対応形式です。PDF / PNG / JPG を選んでください。`;

  return (
    <div
      style={{
        ...patternCssVars(palette),
        position: 'relative',
        width: '100%',
        maxWidth: '36rem',
        padding: 16,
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
            zIndex: 4,
            fontSize: 10,
            fontFamily: 'ui-monospace, monospace',
            color: palette.xray,
            background: palette.bg,
            padding: '1px 5px',
            border: `1px solid ${palette.xray}`,
          }}
        >
          native input[type=file] · max {maxMb}MB · local ≠ server
        </span>
      )}

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        style={{
          padding: 18,
          borderRadius: radius,
          border: `2px dashed ${
            effectiveState === 'error'
              ? palette.error
              : effectiveState === 'dragover'
                ? palette.accent
                : palette.border
          }`,
          background:
            effectiveState === 'dragover'
              ? palette.accentBg
              : effectiveState === 'error'
                ? palette.errorBg
                : palette.surface,
          textAlign: 'center',
          transition: 'background-color 140ms ease, border-color 140ms ease',
        }}
      >
        <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: 'var(--fg-ink)' }}>
          {effectiveState === 'dragover'
            ? 'ここで離すと端末内からファイルを選択します'
            : 'ファイルをドラッグ＆ドロップ、またはボタンから選択'}
        </p>
        <p style={{ margin: '6px 0 12px', fontSize: 12, color: 'var(--fg-muted)' }}>
          対応形式: PDF / PNG / JPG ・ 最大 {maxMb}MB（この時点ではサーバーへ送信されません）
        </p>

        <input
          id={inputId}
          type="file"
          accept=".pdf,.png,.jpg,.jpeg"
          onChange={(e) => handleFiles(e.target.files)}
          style={{ position: 'absolute', width: 1, height: 1, opacity: 0, overflow: 'hidden' }}
        />
        <label
          htmlFor={inputId}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: 44,
            padding: '0 16px',
            borderRadius: 8,
            background: palette.accent,
            color: '#FFFFFF',
            fontSize: 13,
            fontWeight: 700,
            cursor: 'pointer',
          }}
        >
          端末からファイルを選ぶ / Choose file
        </label>
      </div>

      {/* Distinct status: Local selection vs Server upload */}
      <div aria-live="polite" style={{ marginTop: 10 }}>
        {effectiveState === 'selected' && (
          <div
            style={{
              padding: '10px 12px',
              borderRadius: 10,
              background: uploaded ? palette.successBg : palette.surface,
              border: `1.5px solid ${uploaded ? palette.success : palette.borderSoft}`,
              display: 'grid',
              gap: 8,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span style={{ fontSize: 13, fontWeight: 700 }}>{shownFile}</span>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  padding: '2px 8px',
                  borderRadius: 999,
                  background: uploaded ? palette.success : palette.warnBg,
                  color: uploaded ? '#FFFFFF' : palette.warn,
                }}
              >
                {uploaded ? 'サーバー送信済み（模擬）' : '端末内で選択済み・未送信'}
              </span>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => setUploaded(true)}
                style={{
                  minHeight: 44,
                  padding: '0 14px',
                  borderRadius: 8,
                  border: 'none',
                  background: palette.ink,
                  color: palette.bg,
                  fontSize: 12.5,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                サーバーへ送信する / Upload
              </button>
              <button
                type="button"
                onClick={() => {
                  setPickedName(null);
                  setUploaded(false);
                }}
                style={{
                  minHeight: 44,
                  padding: '0 12px',
                  borderRadius: 8,
                  border: `1px solid ${palette.border}`,
                  background: 'transparent',
                  color: 'var(--fg-ink)',
                  fontSize: 12.5,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                選択を取り消す
              </button>
            </div>
          </div>
        )}

        {effectiveState === 'error' && (
          <p
            role="alert"
            style={{
              margin: 0,
              padding: '8px 10px',
              borderLeft: `3px solid ${palette.error}`,
              borderRadius: 4,
              background: palette.errorBg,
              color: palette.error,
              fontSize: 12.5,
              fontWeight: 600,
            }}
          >
            {shownError}
          </p>
        )}
      </div>
    </div>
  );
};

function generateDropzoneCodes(
  values: Record<string, number>,
): Record<PatternCodeFormat, string> {
  const radius = clamp(values.radius, 14, 0, 24);
  const maxMb = clamp(values.maxMb, 10, 1, 50);

  const html = `${LICENSE_HTML}
<section class="fp-file-upload-dropzone" style="--space:16px;--radius:${radius}px;--dz-radius:${radius}px" data-max-mb="${maxMb}">
  <div class="dz-area" id="fp-dz-area">
    <p class="dz-title">ファイルをドラッグ＆ドロップ、またはボタンから選択</p>
    <p id="fp-dz-hint" class="dz-hint">対応形式: PDF / PNG / JPG ・ 最大 ${maxMb}MB（選択時点では端末内のみ・未送信）</p>
    <input id="fp-dz-input" class="dz-input" type="file" accept=".pdf,.png,.jpg,.jpeg" aria-describedby="fp-dz-hint">
    <label for="fp-dz-input" class="dz-btn">端末からファイルを選ぶ / Choose file</label>
  </div>
  <div id="fp-dz-status" class="dz-status" aria-live="polite">未選択（サーバーへの送信は別途実行します）</div>
</section>
<style>
${LICENSE_CSS}
.fp-file-upload-dropzone {
  --dz-bg: #faf8f3; --dz-surface: #ffffff; --dz-ink: #141519; --dz-muted: #4c4f57; --dz-accent: #2555ff; --dz-accent-bg: #ebf0ff;
  box-sizing: border-box; width: 100%; max-width: 38rem; padding: 16px; border-radius: var(--dz-radius);
  background: var(--dz-bg); color: var(--dz-ink); font: 14px/1.6 system-ui, -apple-system, sans-serif;
  overflow-wrap: anywhere;
}
.fp-file-upload-dropzone .dz-area { padding: 20px; border: 2px dashed #8c887e; border-radius: var(--dz-radius); background: var(--dz-surface); text-align: center; transition: background-color 140ms ease, border-color 140ms ease; }
.fp-file-upload-dropzone .dz-area.is-dragover { border-color: var(--dz-accent); background: var(--dz-accent-bg); }
.fp-file-upload-dropzone .dz-title { margin: 0; font-weight: 700; }
.fp-file-upload-dropzone .dz-hint { margin: 6px 0 12px; font-size: 12px; color: var(--dz-muted); }
.fp-file-upload-dropzone .dz-input { position: absolute; width: 1px; height: 1px; opacity: 0; overflow: hidden; }
.fp-file-upload-dropzone .dz-btn { display: inline-flex; align-items: center; min-height: 44px; padding: 0 16px; border-radius: 8px; background: var(--dz-accent); color: #ffffff; font-weight: 700; cursor: pointer; }
.fp-file-upload-dropzone .dz-input:focus-visible + .dz-btn { outline: 3px solid var(--dz-accent); outline-offset: 2px; }
.fp-file-upload-dropzone .dz-status { margin-top: 10px; font-size: 13px; font-weight: 600; color: var(--dz-muted); }
@media (prefers-color-scheme: dark) {
  .fp-file-upload-dropzone { --dz-bg: #191c22; --dz-surface: #22262f; --dz-ink: #eceae2; --dz-muted: #b5b2a8; --dz-accent: #6d93ff; --dz-accent-bg: #1d2948; }
}
@media (prefers-reduced-motion: reduce) {
  .fp-file-upload-dropzone .dz-area { transition: none; }
}
</style>
<script>
(() => {
  const area = document.getElementById('fp-dz-area');
  const input = document.getElementById('fp-dz-input');
  const status = document.getElementById('fp-dz-status');
  if (!area || !input || !status) return;
  const maxBytes = ${maxMb} * 1024 * 1024;
  const acceptFile = (file) => {
    if (!file) return;
    if (file.size > maxBytes) {
      status.textContent = 'エラー: ' + file.name + ' は上限 ${maxMb}MB を超えています。';
      return;
    }
    status.textContent = '端末内で選択済み（未送信）: ' + file.name;
  };
  input.addEventListener('change', () => acceptFile(input.files && input.files[0]));
  area.addEventListener('dragover', (e) => { e.preventDefault(); area.classList.add('is-dragover'); });
  area.addEventListener('dragleave', () => area.classList.remove('is-dragover'));
  area.addEventListener('drop', (e) => { e.preventDefault(); area.classList.remove('is-dragover'); acceptFile(e.dataTransfer && e.dataTransfer.files[0]); });
})();
</script>`;

  const tailwind = `${LICENSE_HTML}
<section class="w-full max-w-xl rounded-[${radius}px] bg-[#FAF8F3] p-4 text-[#141519] dark:bg-[#191C22] dark:text-[#ECEAE2]">
  <div class="rounded-[${radius}px] border-2 border-dashed border-[#8C887E] bg-white p-5 text-center transition-colors motion-reduce:transition-none dark:border-[#636773] dark:bg-[#22262F]">
    <p class="text-sm font-bold">ファイルをドラッグ＆ドロップ、またはボタンから選択</p>
    <p id="tw-dz-hint" class="mt-1 mb-3 text-xs text-[#4C4F57] dark:text-[#B5B2A8]">対応形式: PDF / PNG / JPG ・ 最大 ${maxMb}MB（端末内で選択のみ・未送信）</p>
    <input id="tw-dz-input" type="file" accept=".pdf,.png,.jpg,.jpeg" aria-describedby="tw-dz-hint" class="sr-only peer" />
    <label for="tw-dz-input" class="inline-flex min-h-11 cursor-pointer items-center rounded-lg bg-[#2555FF] px-4 text-sm font-bold text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#2555FF]">端末からファイルを選ぶ</label>
  </div>
  <p aria-live="polite" class="mt-2.5 text-xs font-semibold text-[#4C4F57] dark:text-[#B5B2A8]">選択されたファイルは送信ボタンを押すまでサーバーへ送られません。</p>
</section>`;

  const react = `${LICENSE_CSS}
import React, { useId, useState } from 'react';

export interface FileUploadDropzoneProps {
  maxMb?: number;
  onUploadRequest?: (file: File) => void;
}

export function FileUploadDropzone({
  maxMb = ${maxMb},
  onUploadRequest,
}: FileUploadDropzoneProps) {
  const id = useId();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);

  const pick = (file: File | undefined) => {
    if (!file) return;
    if (file.size > maxMb * 1024 * 1024) {
      setSelectedFile(null);
      setError(\`\${file.name} は上限 \${maxMb}MB を超えています。\`);
      return;
    }
    setError(null);
    setSelectedFile(file);
  };

  return (
    <section style={{ width: '100%', maxWidth: '38rem' }}>
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          pick(e.dataTransfer.files[0]);
        }}
        style={{ padding: 20, border: '2px dashed #8C887E', borderRadius: ${radius}, textAlign: 'center' }}
      >
        <p style={{ margin: 0, fontWeight: 700 }}>ファイルをドラッグ、またはボタンから選択</p>
        <p style={{ margin: '6px 0 12px', fontSize: 12 }}>PDF / PNG / JPG ・ 最大 {maxMb}MB（この時点では未送信）</p>
        <input id={id} type="file" accept=".pdf,.png,.jpg,.jpeg" onChange={(e) => pick(e.target.files?.[0])} style={{ position: 'absolute', opacity: 0, width: 1, height: 1 }} />
        <label htmlFor={id} style={{ display: 'inline-flex', alignItems: 'center', minHeight: 44, padding: '0 16px', borderRadius: 8, background: '#2555FF', color: '#FFFFFF', fontWeight: 700, cursor: 'pointer' }}>
          端末からファイルを選ぶ
        </label>
      </div>
      <div aria-live="polite" style={{ marginTop: 10 }}>
        {error && <p role="alert" style={{ color: '#B91C1C', fontWeight: 600 }}>{error}</p>}
        {selectedFile && (
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            <span>端末内で選択済み（未送信）: {selectedFile.name}</span>
            <button type="button" onClick={() => onUploadRequest?.(selectedFile)} style={{ minHeight: 44, padding: '0 14px' }}>
              サーバーへ送信する
            </button>
          </div>
        )}
      </div>
    </section>
  );
}`;

  return { html, tailwind, react };
}

function generateDropzonePrompt(values: Record<string, number>): string {
  const radius = clamp(values.radius, 14, 0, 24);
  const maxMb = clamp(values.maxMb, 10, 1, 50);
  return [
    '【1. 目的とコンポーネント構造】',
    'ドラッグ＆ドロップと標準のファイル選択ダイアログの両方に対応したファイル選択領域を実装してください。必ずネイティブの input[type="file"] と紐付けた label ボタンを用意し、端末内での選択とサーバーへの送信を明確に分けること。',
    '',
    '【2. デザイントークンと視覚仕様】',
    `ドロップ領域の角丸は ${radius}px、上限サイズの目安は ${maxMb}MB とし、Light / Dark 両対応のカスタムプロパティで構成してください。対応形式と上限サイズを選択前から常時表示し、WCAG AA コントラストを満たすこと。`,
    '',
    '【3. インタラクションと全状態仕様】',
    '待機中・ドラッグ中・端末内で選択済み（未送信）・形式／サイズ超過エラーの4状態を実装してください。選択後は「端末内で選択済み・未送信」バッジと明示的な送信・取消ボタンを表示すること。',
    '',
    '【4. レスポンシブ＆日本語組版条件】',
    '360px幅でもボタンと長いファイル名が横はみ出ししないよう overflow-wrap: anywhere を適用し、選択ボタン・送信ボタン・取消ボタンはすべて最小高さ 44px を確保してください。',
    '',
    '【5. アクセシビリティ＆実装制約】',
    'input[type="file"] に aria-describedby で形式・上限ヒントを紐付け、状態変化は aria-live="polite"、エラーは role="alert" で通知してください。prefers-reduced-motion: reduce では背景遷移を無効化し、外部ライブラリなしで実装すること。',
  ].join('\n');
}

/* ============================================================================
 * Exported PatternDefinition[] (6 Planned Batch B Patterns)
 * ========================================================================== */

export const plannedBatchBPatterns: PatternDefinition[] = [
  {
    id: 'before-after-slider',
    title: '変更前後の比較スライダー',
    description: '境界線を動かし、二つの画像を見比べます。',
    kind: 'interaction',
    category: 'input',
    tags: ['比較', 'メディア'],
    params: [
      {
        key: 'position',
        cssVar: '--ba-pos',
        label: '初期の境界位置',
        type: 'number',
        min: 15,
        max: 85,
        step: 5,
        default: 50,
        unit: '%',
      },
      {
        key: 'radius',
        cssVar: '--ba-radius',
        label: '角の丸み',
        type: 'number',
        min: 0,
        max: 24,
        step: 2,
        default: 12,
        unit: 'px',
      },
    ],
    states: [
      { id: 'split', label: '中央比較 (50%)' },
      { id: 'before', label: '変更前を広げる (80%)' },
      { id: 'after', label: '変更後を広げる (20%)' },
      { id: 'focus', label: 'キーボード操作' },
    ],
    comparison: {
      changedElement: '標準レンジ入力の併用・44pxハンドル・aria-valuetext読み上げ',
      goodLabel: '改善例 (Good)',
      badLabel: 'よくある失敗 (Bad)',
      goodReason:
        'ポインター操作に加えて input[type="range"] と aria-valuetext を備え、キーボード・タッチ・支援技術のどれでも境界位置を操作できる。',
      badReason:
        'マウスドラッグ専用の小さな div ハンドルだけではキーボード操作ができず、現在の比較割合も読み上げられない。',
    },
    xrayNotes: [
      'clip-path: inset(0 calc(100% - var(--ba-pos)) 0 0) で再レイアウトを起こさず滑らかに切り抜き',
      'ハンドルと range 入力の双方で最小 44px のタップ領域を確保',
      'aria-valuetext で「変更前 XX%、変更後 YY%」を支援技術へ正確に通知',
      '比較素材は自前SVGまたは利用許諾を確認済みの画像のみを使用',
    ],
    verification: makeVerification(),
    Preview: BeforeAfterPreview,
    generateCode: (values) => generateBeforeAfterCodes(values).html,
    generateCodes: generateBeforeAfterCodes,
    generatePrompt: generateBeforeAfterPrompt,
    performanceScore: 98,
    a11yScore: 'AA',
    performanceNotes: 'clip-path と CSS カスタムプロパティのみで更新し、レイアウト再計算を回避します。',
    a11yNotes: '標準の input[type="range"] と aria-valuetext により、キーボードとスクリーンリーダーの両方に対応します。',
    responsiveNotes: 'aspect-ratio: 16 / 9 と touch-action: none で 360px 幅のモバイルでも安定操作できます。',
  },
  {
    id: 'scroll-progress-reveal',
    title: 'スクロールの進み具合と表示効果',
    description: '記事をどこまで読んだかを示し、必要に応じて表示に動きを加えます。',
    kind: 'motion',
    category: 'navigation',
    tags: ['スクロール', '進行'],
    continuousMotion: false,
    params: [
      {
        key: 'barHeight',
        cssVar: '--sp-bar-h',
        label: '進行バーの高さ',
        type: 'number',
        min: 2,
        max: 8,
        step: 1,
        default: 4,
        unit: 'px',
      },
      {
        key: 'revealOffset',
        cssVar: '--sp-offset',
        label: '表示時の移動距離',
        type: 'number',
        min: 0,
        max: 32,
        step: 4,
        default: 16,
        unit: 'px',
      },
    ],
    states: [
      { id: 'start', label: '読み始め (0%)' },
      { id: 'mid', label: '記事中盤 (55%)' },
      { id: 'end', label: '読了 (100%)' },
      { id: 'reduced', label: '動きを減らす' },
    ],
    comparison: {
      changedElement: '対象コンテナ基準の進捗計算・role="progressbar"・reduced-motion 即時表示',
      goodLabel: '改善例 (Good)',
      badLabel: 'よくある失敗 (Bad)',
      goodReason:
        '実際の記事スクロール量に進行バーを同期し、動きを減らす設定ではフェードや移動を省略して全文を即座に読める。',
      badReason:
        '進捗バーが実際のスクロール位置とズレ、動きを減らす設定やJS無効時に本文が透明のまま隠れてしまう。',
    },
    xrayNotes: [
      'scrollTop / (scrollHeight - clientHeight) で対象記事コンテナの実進捗を算出',
      'role="progressbar" と aria-valuenow で進捗率を支援技術へ共有',
      'prefers-reduced-motion: reduce では opacity: 1 / transform: none で即座に全文表示',
      'スクロール監視は passive: true で登録し、描画の引っ掛かりを防止',
    ],
    verification: makeVerification(),
    Preview: ScrollProgressRevealPreview,
    generateCode: (values) => generateScrollProgressCodes(values).html,
    generateCodes: generateScrollProgressCodes,
    generatePrompt: generateScrollProgressPrompt,
    performanceScore: 97,
    a11yScore: 'AA',
    performanceNotes: 'passive スクロールリスナーと IntersectionObserver を用い、メインスレッド負荷を抑えます。',
    a11yNotes: 'role="progressbar" と tabindex="0" を備え、動きを減らす設定でも本文を隠しません。',
    responsiveNotes: '360px 幅でもスティッキー進捗ヘッダーが本文を圧迫しない高さに収めています。',
  },
  {
    id: 'aurora-gradient',
    title: 'オーロラ風グラデーション',
    description: '色がゆっくり移り変わる背景を調整します。',
    kind: 'style',
    category: 'style',
    tags: ['グラデーション', '背景'],
    continuousMotion: true,
    params: [
      {
        key: 'speed',
        cssVar: '--aurora-speed',
        label: '変化の周期',
        type: 'number',
        min: 6,
        max: 30,
        step: 2,
        default: 14,
        unit: 's',
      },
      {
        key: 'blur',
        cssVar: '--aurora-blur',
        label: 'ぼかし量',
        type: 'number',
        min: 24,
        max: 96,
        step: 8,
        default: 56,
        unit: 'px',
      },
      {
        key: 'intensity',
        cssVar: '--aurora-opacity',
        label: '光の強さ',
        type: 'number',
        min: 20,
        max: 85,
        step: 5,
        default: 55,
        unit: '%',
      },
    ],
    states: [
      { id: 'active', label: 'ゆっくり動作中' },
      { id: 'paused', label: '一時停止' },
      { id: 'reduced', label: '動きを減らす' },
      { id: 'contrast', label: '文字コントラスト強調' },
    ],
    comparison: {
      changedElement: '保護レイヤー(scrim)・一時停止操作・prefers-reduced-motion 停止',
      goodLabel: '改善例 (Good)',
      badLabel: 'よくある失敗 (Bad)',
      goodReason:
        '半透明の保護レイヤーで文字コントラストを保ち、一時停止チェックボックスと reduced-motion で安全に静止できる。',
      badReason:
        '高彩度のグラデーションが直接テキスト背後に重なって文字が読めず、動きを止める手段も無い。',
    },
    xrayNotes: [
      '装飾レイヤーを aria-hidden="true" と pointer-events: none で本文から分離',
      '半透明の保護レイヤー（scrim）により全フレームで WCAG AA コントラストを維持',
      '44px 以上の一時停止コントロールと @media (prefers-reduced-motion: reduce) を併用',
      'ぼかし量（filter: blur）は実機負荷を計測して調整できるパラメータとして分離',
    ],
    verification: makeVerification(),
    Preview: AuroraGradientPreview,
    generateCode: (values) => generateAuroraCodes(values).html,
    generateCodes: generateAuroraCodes,
    generatePrompt: generateAuroraPrompt,
    performanceScore: 90,
    a11yScore: 'AA',
    performanceNotes: 'transform のみで移動させますが、大きな blur 値はモバイルGPU負荷が上がるため実機計測を推奨します。',
    a11yNotes: '一時停止操作と prefers-reduced-motion 停止、保護レイヤーによる AA コントラストを備えます。',
    responsiveNotes: 'overflow: hidden でぼかしのはみ出しを封じ込め、360px 幅でも横スクロールを防ぎます。',
  },
  {
    id: 'kinetic-typography',
    title: '動きのある文字組み',
    description: '読みやすさを保ちながら文字の登場や変形を演出します。',
    kind: 'text-effect',
    category: 'text',
    tags: ['文字組み', '動き'],
    continuousMotion: true,
    params: [
      {
        key: 'duration',
        cssVar: '--kt-duration',
        label: '登場時間',
        type: 'number',
        min: 300,
        max: 1600,
        step: 100,
        default: 700,
        unit: 'ms',
      },
      {
        key: 'stagger',
        cssVar: '--kt-stagger',
        label: '行ごとの時差',
        type: 'number',
        min: 40,
        max: 240,
        step: 20,
        default: 100,
        unit: 'ms',
      },
    ],
    states: [
      { id: 'playing', label: '再生中' },
      { id: 'paused', label: '一時停止' },
      { id: 'reduced', label: '動きを減らす' },
      { id: 'long-text', label: '長文の日英混在' },
    ],
    comparison: {
      changedElement: '統一 aria-label・一時停止／再生操作・日英長文の自然折り返し',
      goodLabel: '改善例 (Good)',
      badLabel: 'よくある失敗 (Bad)',
      goodReason:
        '見出し全体の読み上げテキストを aria-label で統一し、一時停止や reduced-motion でも崩れず読める。',
      badReason:
        '1文字ずつ無防備に span 分割して読み上げが分断され、white-space: nowrap で 360px 画面からはみ出す。',
    },
    xrayNotes: [
      '見出し本体へ統一 aria-label を置き、装飾用の行 span には aria-hidden="true" を付与',
      '行単位の控えめな時差（stagger）に留め、長文でも視認性を維持',
      '再生・一時停止ボタンともに最小高さ 44px を確保',
      'prefers-reduced-motion: reduce では初期フレームから静止状態で全行を表示',
    ],
    verification: makeVerification(),
    Preview: KineticTypographyPreview,
    generateCode: (values) => generateKineticCodes(values).html,
    generateCodes: generateKineticCodes,
    generatePrompt: generateKineticPrompt,
    performanceScore: 97,
    a11yScore: 'AA',
    performanceNotes: 'opacity と translateY のみを使用し、文字幅変化によるリフローを起こしません。',
    a11yNotes: '統一 aria-label によりスクリーンリーダーの自然な読み上げを保ち、一時停止と reduced-motion に対応します。',
    responsiveNotes: 'clamp() と overflow-wrap: anywhere により 360px 幅の長文日英見出しも折り返します。',
  },
  {
    id: 'responsive-bento-grid',
    title: '画面幅に応じたカードのグリッド',
    description: '大きさの異なるカードを並べ、画面幅に合わせて配置を変えます。',
    kind: 'layout',
    category: 'layout',
    tags: ['カード', '画面幅への対応'],
    params: [
      {
        key: 'gap',
        cssVar: '--bento-gap',
        label: 'カードの間隔',
        type: 'number',
        min: 8,
        max: 28,
        step: 2,
        default: 14,
        unit: 'px',
      },
      {
        key: 'radius',
        cssVar: '--bento-radius',
        label: '角の丸み',
        type: 'number',
        min: 0,
        max: 24,
        step: 2,
        default: 14,
        unit: 'px',
      },
    ],
    states: [
      { id: 'desktop', label: 'PC 3列グリッド' },
      { id: 'tablet', label: 'タブレット 2列' },
      { id: 'mobile', label: 'スマホ 1列 (360px)' },
      { id: 'long-copy', label: '長文折り返し' },
    ],
    comparison: {
      changedElement: 'minmax(0, 1fr) 可変列・DOM順と視覚順の一致・可変高さカード',
      goodLabel: '改善例 (Good)',
      badLabel: 'よくある失敗 (Bad)',
      goodReason:
        '画面幅に応じて 1列→2列→3列 へ自然に変わり、長文が入っても見切れず DOM の読み順とキーボード移動が一致する。',
      badReason:
        '固定幅列と固定高さ（overflow: hidden）で日本語長文が途中で切れ、狭幅では横スクロールが発生する。',
    },
    xrayNotes: [
      'repeat(N, minmax(0, 1fr)) と min-width: 0 で狭幅カードのはみ出しを防止',
      'DOM 順序（#1→#4）と視覚上の並び順を一致させ、Tab 移動の飛びを解消',
      '固定高さを設けず、長文の日英テキストに合わせてカード高さを伸縮',
      '主役カードのみ span 2 を使い、1列表示時は自動で span 1 にフォールバック',
    ],
    verification: makeVerification(),
    Preview: ResponsiveBentoPreview,
    generateCode: (values) => generateBentoCodes(values).html,
    generateCodes: generateBentoCodes,
    generatePrompt: generateBentoPrompt,
    performanceScore: 99,
    a11yScore: 'AA',
    performanceNotes: '純粋な CSS Grid のみで構成し、リサイズ監視用の JavaScript を一切使いません。',
    a11yNotes: '意味的な section / article と見出し階層を用い、視覚順と DOM 順を一致させます。',
    responsiveNotes: '360px（1列）・640px（2列）・960px（3列）の各幅で長文折り返しを検証済みです。',
  },
  {
    id: 'file-upload-dropzone',
    title: 'ドラッグでファイルを選ぶ領域',
    description: 'ファイルをドラッグするほか、キーボードでも選択できます。',
    kind: 'component',
    category: 'input',
    tags: ['入力', 'ファイル'],
    params: [
      {
        key: 'radius',
        cssVar: '--dz-radius',
        label: '角の丸み',
        type: 'number',
        min: 0,
        max: 24,
        step: 2,
        default: 14,
        unit: 'px',
      },
      {
        key: 'maxMb',
        cssVar: '--dz-max-mb',
        label: '上限サイズ',
        type: 'number',
        min: 1,
        max: 50,
        step: 1,
        default: 10,
        unit: 'MB',
      },
    ],
    states: [
      { id: 'idle', label: '待機中' },
      { id: 'dragover', label: 'ドラッグ中' },
      { id: 'selected', label: '端末内で選択済み（未送信）' },
      { id: 'error', label: '形式・サイズ超過エラー' },
    ],
    comparison: {
      changedElement: '標準 input[type="file"] 併用・事前形式案内・端末内選択と送信の分離',
      goodLabel: '改善例 (Good)',
      badLabel: 'よくある失敗 (Bad)',
      goodReason:
        'ドラッグに加えてキーボードから標準ファイル選択が開け、端末内で選んだだけの状態とサーバー送信済みを明確に区別できる。',
      badReason:
        'ドラッグ専用の div でキーボード操作ができず、対応形式や上限サイズも未案内なうえ、選択だけで送信完了と誤認させやすい。',
    },
    xrayNotes: [
      'ネイティブ input[type="file"] と label ボタン（min-height: 44px）でキーボード操作を保証',
      '対応形式・上限サイズを選択前から aria-describedby で常時案内',
      '「端末内で選択済み・未送信」と「サーバー送信」を別ステップ・別バッジで明確に分離',
      '状態変化は aria-live="polite"、サイズ超過は role="alert" で即時通知',
    ],
    verification: makeVerification(),
    Preview: FileUploadDropzonePreview,
    generateCode: (values) => generateDropzoneCodes(values).html,
    generateCodes: generateDropzoneCodes,
    generatePrompt: generateDropzonePrompt,
    performanceScore: 98,
    a11yScore: 'AA',
    performanceNotes: '標準の File API とドラッグイベントのみで動作し、外部アップロードライブラリは不要です。',
    a11yNotes: 'キーボードからのファイル選択、aria-describedby による事前案内、aria-live 状態通知を備えます。',
    responsiveNotes: '360px 幅でもボタンと長いファイル名が折り返し、タッチ領域 44px を維持します。',
  },
];
