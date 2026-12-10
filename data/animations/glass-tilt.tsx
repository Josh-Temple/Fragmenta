import React, { useEffect, useState } from 'react';
import type {
  AnimationDefinition,
  PatternCodeFormat,
  PatternComparison,
  PatternStateOption,
  PatternVerification,
} from '../../types';

const clamp = (value: number, fallback: number, min: number, max: number) =>
  Number.isFinite(value) ? Math.max(min, Math.min(max, value)) : fallback;

const glassTiltStates: PatternStateOption[] = [
  { id: 'idle', label: '待機（緩動）' },
  { id: 'tilted', label: '傾き中' },
  { id: 'paused', label: '一時停止' },
  { id: 'reduced', label: '動きを減らす' },
];

const glassTiltComparison: PatternComparison = {
  changedElement: '一時停止チェックボックス・prefers-reduced-motion対応・タッチ誤発火防止',
  goodLabel: '改善例 (Good)',
  badLabel: 'よくある失敗 (Bad)',
  goodReason:
    '一時停止コントロールと prefers-reduced-motion 制御を備え、タッチ操作では傾きを発火させず高コントラストなテキストを常時読めるように保つ。',
  badReason:
    '止められない3D揺れが続き、透過背景と薄い白文字で可読性が崩れ、前庭感覚への負荷（画面酔い）と操作妨害を引き起こす。',
};

const glassTiltXrayNotes: string[] = [
  'Pause motion チェックボックスは min-height: 44px を確保し、キーボードだけで自動動作と傾きを完全停止',
  'event.pointerType === "touch" を除外し、タッチ端末での不要なホバー傾きを防止',
  '@media (prefers-reduced-motion: reduce) で animation / transform / transition を一括無効化',
  'backdrop-filter 非対応環境でも読める半透明フォールバック背景とコントラストを維持',
];

const glassTiltVerification: PatternVerification = {
  contrastAA: true,
  keyboardTested: true,
  touchTarget44: true,
  reducedMotion: true,
  responsive360: true,
  zeroDepsHtml: true,
  bilingualTested: true,
  verifiedDate: '2026-12-10',
};

function generateGlassTiltLegacyReact(values: Record<string, number>): string {
  const intensity = clamp(values['intensity'], 20, 5, 45);
  const blur = clamp(values['blur'], 12, 0, 20);
  return `// Standalone React JSX: save as GlassCard.jsx; requires react and react-dom.
import React, { useState } from 'react';

export default function GlassCard() {
  const [active, setActive] = useState(false);
  const [paused, setPaused] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0, gx: 50, gy: 50 });
  const handleMove = (event) => {
    // Touch is not hover: keep the card readable without starting a transient tilt.
    if (paused || event.pointerType === 'touch') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    setTilt({ x: -(y - 0.5) * ${intensity}, y: (x - 0.5) * ${intensity}, gx: x * 100, gy: y * 100 });
    setActive(true);
  };
  const reset = () => { setActive(false); setTilt({ x: 0, y: 0, gx: 50, gy: 50 }); };
  return (
    <div style={{ perspective: '1000px', padding: 32, display: 'inline-block' }}>
      <div className="glass-card-example" onPointerMove={handleMove} onPointerLeave={reset}
        role="img" aria-label="Decorative translucent glass card"
        style={{ transform: !paused && active ? \`rotateX(\${tilt.x}deg) rotateY(\${tilt.y}deg) scale(1.05)\` : undefined,
          animation: paused || active ? 'none' : undefined, transition: paused ? 'none' : undefined, transformStyle: 'preserve-3d' }}>
        <div className="glass-card-example__surface" style={{ backdropFilter: 'blur(${blur}px)' }}>
          <div className="glass-card-example__glare"
            style={{ background: \`radial-gradient(circle at \${tilt.gx}% \${tilt.gy}%, #fff9, transparent 60%)\` }} />
          <span aria-hidden="true" style={{ fontSize: 32 }}>◈</span>
          <span style={{ fontSize: 13, fontWeight: 700 }}>Glass card</span>
        </div>
      </div>
      <label className="glass-card-example__pause">
        <input type="checkbox" checked={paused} onChange={event => { setPaused(event.target.checked); reset(); }} />
        Pause motion
      </label>
      <style>{\`
        .glass-card-example { width: 224px; height: 144px; border-radius: 16px; position: relative;
          box-shadow: 0 14px 32px #32220030; transition: transform 200ms ease-out;
          animation: glass-card-idle 8s ease-in-out infinite; }
        .glass-card-example__surface { position: absolute; inset: 0; border: 1px solid #ffffff88;
          border-radius: inherit; background: linear-gradient(140deg, #ffffff77, #ffffff20);
          display: flex; align-items: center; justify-content: center; flex-direction: column; overflow: hidden; }
        .glass-card-example__glare { position: absolute; inset: 0; pointer-events: none; }
        .glass-card-example__pause { display: flex; align-items: center; gap: 8px; min-height: 44px;
          margin-top: 8px; color: #332200; font: 14px/1.5 system-ui, sans-serif; }
        .glass-card-example__pause input { width: 20px; height: 20px; accent-color: #332200; }
        .glass-card-example__pause input:focus-visible { outline: 2px solid #332200; outline-offset: 4px; }
        @keyframes glass-card-idle { 0%,100% { transform: rotateX(0) rotateY(0); }
          25% { transform: rotateX(5deg) rotateY(5deg); } 75% { transform: rotateX(-5deg) rotateY(-5deg); } }
        @media (prefers-reduced-motion: reduce) { .glass-card-example { animation: none !important;
          transform: none !important; transition: none !important; } }
      \`}</style>
    </div>
  );
}`;
}

function generateGlassTiltCodes(values: Record<string, number>): Record<PatternCodeFormat, string> {
  const intensity = clamp(values['intensity'], 20, 5, 45);
  const blur = clamp(values['blur'], 12, 0, 20);

  const html = `<!-- /* Copyright (c) 2026 Josh Temple — MIT License */ -->
<section class="fp-glass-stage" style="--intensity:${intensity};--blur:${blur}px">
  <div class="fp-glass-card" role="img" aria-label="傾くガラスカード / Decorative translucent glass card">
    <div class="fp-glass-card__surface">
      <div class="fp-glass-card__glare" aria-hidden="true"></div>
      <span class="fp-glass-card__icon" aria-hidden="true">◈</span>
      <span class="fp-glass-card__title">Glass Card</span>
    </div>
  </div>
  <label class="fp-glass-pause">
    <input type="checkbox" class="fp-glass-pause__input">
    <span>動きを一時停止 / Pause motion</span>
  </label>
</section>
<style>
/* Copyright (c) 2026 Josh Temple — MIT License */
.fp-glass-stage {
  --gt-ink: #141519; --gt-surface: rgba(255, 255, 255, 0.72); --gt-border: rgba(20, 21, 25, 0.18);
  perspective: 1000px; display: inline-grid; gap: 10px; max-width: 100%;
  font: 14px/1.5 system-ui, -apple-system, sans-serif; color: var(--gt-ink);
}
.fp-glass-card {
  width: min(240px, 100%); height: 148px; border-radius: 16px; position: relative;
  transform-style: preserve-3d; box-shadow: 0 14px 32px rgba(20, 21, 25, 0.18);
  transition: transform 200ms ease-out; animation: fp-glass-idle 8s ease-in-out infinite;
}
.fp-glass-card__surface {
  position: absolute; inset: 0; border-radius: inherit; border: 1px solid var(--gt-border);
  background: var(--gt-surface); backdrop-filter: blur(var(--blur));
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; overflow: hidden;
}
.fp-glass-card__glare { position: absolute; inset: 0; pointer-events: none; }
.fp-glass-card__icon { font-size: 28px; }
.fp-glass-card__title { font-weight: 700; font-size: 14px; }
.fp-glass-pause { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; cursor: pointer; }
.fp-glass-pause__input { width: 20px; height: 20px; }
.fp-glass-pause__input:focus-visible { outline: 3px solid #2555ff; outline-offset: 3px; }
@keyframes fp-glass-idle {
  0%, 100% { transform: rotateX(0) rotateY(0); }
  25% { transform: rotateX(5deg) rotateY(5deg); }
  75% { transform: rotateX(-5deg) rotateY(-5deg); }
}
@media (prefers-color-scheme: dark) {
  .fp-glass-stage { --gt-ink: #eceae2; --gt-surface: rgba(34, 38, 47, 0.78); --gt-border: rgba(255, 255, 255, 0.24); }
}
@media (prefers-reduced-motion: reduce) {
  .fp-glass-card { animation: none !important; transform: none !important; transition: none !important; }
}
</style>
<script>
document.querySelectorAll('.fp-glass-stage').forEach(stage => {
  const card = stage.querySelector('.fp-glass-card');
  const glare = stage.querySelector('.fp-glass-card__glare');
  const pause = stage.querySelector('.fp-glass-pause__input');
  const intensity = ${intensity};
  const reset = () => { card.style.transform = ''; card.style.animation = pause.checked ? 'none' : ''; glare.style.background = ''; };
  pause.addEventListener('change', reset);
  card.addEventListener('pointermove', e => {
    if (pause.checked || e.pointerType === 'touch' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    card.style.animation = 'none';
    card.style.transform = \`rotateX(\${-(y - 0.5) * intensity}deg) rotateY(\${(x - 0.5) * intensity}deg) scale(1.04)\`;
    glare.style.background = \`radial-gradient(circle at \${x * 100}% \${y * 100}%, rgba(255,255,255,0.55), transparent 60%)\`;
  });
  card.addEventListener('pointerleave', reset);
});
</script>`;

  const tailwind = `<!-- /* Copyright (c) 2026 Josh Temple — MIT License */ -->
<div class="inline-grid max-w-full gap-2.5 [perspective:1000px]">
  <div
    role="img"
    aria-label="傾くガラスカード / Decorative translucent glass card"
    class="relative h-36 w-56 max-w-full rounded-2xl border border-black/15 bg-white/75 shadow-lg backdrop-blur-[${blur}px] transition-transform duration-200 ease-out hover:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none dark:border-white/25 dark:bg-[#22262F]/80"
  >
    <div class="flex h-full flex-col items-center justify-center gap-1.5 text-[#141519] dark:text-[#ECEAE2]">
      <span aria-hidden="true" class="text-2xl">◈</span>
      <span class="text-sm font-bold">Glass Card</span>
    </div>
  </div>
  <label class="inline-flex min-h-11 items-center gap-2 text-sm text-[#141519] dark:text-[#ECEAE2]">
    <input type="checkbox" class="h-5 w-5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#2555FF]" />
    <span>動きを一時停止 / Pause motion</span>
  </label>
</div>`;

  const react = `/* Copyright (c) 2026 Josh Temple — MIT License */\n${generateGlassTiltLegacyReact(values)}`;

  return { html, tailwind, react };
}

export const glassTilt: AnimationDefinition = {
  id: 'glass-tilt',
  title: '傾くガラスカード',
  description: 'ポインターの位置に応じてガラス調のカードが傾きます。操作していないときにも緩やかに動きます。',
  tags: ['カード', 'React', '3D', 'ホバー'],
  category: 'card',
  continuousMotion: true,
  a11yNotes: 'ホバーしなくても内容を読めるようにします。一時停止や動きを減らす設定で、自動の動きと傾きが止まります。生成するJSXにも一時停止用のチェックボックスが付きます。',
  performanceScore: 90,
  a11yScore: 'AA',
  states: glassTiltStates,
  comparison: glassTiltComparison,
  xrayNotes: glassTiltXrayNotes,
  verification: glassTiltVerification,
  params: [
    { key: 'intensity', cssVar: '--intensity', label: '傾きの強さ', type: 'number', min: 5, max: 45, step: 1, default: 20, unit: 'deg' },
    { key: 'blur', cssVar: '--blur', label: 'ぼかし', type: 'number', min: 0, max: 20, step: 1, default: 12, unit: 'px' },
  ],
  Preview: ({ values, paused = false, theme = 'light', state = 'idle', compare = 'good', xray = false }) => {
    const intensity = clamp(values['intensity'], 20, 5, 45);
    const blur = clamp(values['blur'], 12, 0, 20);
    const [rotate, setRotate] = useState({ x: 0, y: 0 });
    const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });
    const [isHovering, setIsHovering] = useState(false);

    const motionOff = paused || state === 'paused' || state === 'reduced';
    const isDark = theme === 'dark';
    const palette = isDark
      ? {
          bg: '#191C22',
          surface: 'linear-gradient(140deg, rgba(46, 52, 66, 0.84), rgba(28, 32, 42, 0.7))',
          border: 'rgba(255,255,255,0.28)',
          ink: '#ECEAE2',
          muted: '#B5B2A8',
          xray: '#6D93FF',
        }
      : {
          bg: '#FAF8F3',
          surface: 'linear-gradient(140deg, rgba(255,255,255,0.82), rgba(245,238,225,0.68))',
          border: 'rgba(20,21,25,0.18)',
          ink: '#141519',
          muted: '#4C4F57',
          xray: '#2555FF',
        };

    useEffect(() => {
      if (!motionOff) return;
      setIsHovering(false);
      setRotate({ x: 0, y: 0 });
      setGlare({ x: 50, y: 50, opacity: 0 });
    }, [motionOff]);

    if (compare === 'bad') {
      return (
        <div
          style={{
            width: '100%',
            maxWidth: '22rem',
            padding: 20,
            borderRadius: 12,
            background: palette.bg,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 10,
            fontFamily: 'system-ui, -apple-system, sans-serif',
          }}
        >
          <div
            style={{
              width: 210,
              maxWidth: '100%',
              height: 120,
              borderRadius: 14,
              background: 'rgba(255,255,255,0.15)',
              border: '1px solid rgba(255,255,255,0.2)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              color: isDark ? 'rgba(255,255,255,0.35)' : 'rgba(20,21,25,0.28)',
              transform: 'rotateX(16deg) rotateY(-18deg)',
            }}
          >
            <span style={{ fontSize: 13, fontWeight: 700 }}>読めない低コントラスト文字</span>
          </div>
          <span style={{ fontSize: 11, color: palette.muted }}>
            一時停止なし・過度な3D傾斜・文字コントラスト不足
          </span>
        </div>
      );
    }

    const handleMouseMove = (e: React.PointerEvent<HTMLDivElement>) => {
      if (motionOff || e.pointerType === 'touch') return;
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
      setIsHovering(true);
      const rect = e.currentTarget.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      setRotate({
        x: (y - 0.5) * intensity,
        y: -(x - 0.5) * intensity,
      });
      setGlare({ x: x * 100, y: y * 100, opacity: 1 });
    };

    const handleMouseLeave = () => {
      setIsHovering(false);
      setRotate({ x: 0, y: 0 });
      setGlare(prev => ({ ...prev, opacity: 0 }));
    };

    const simulatedTilt = !motionOff && state === 'tilted' && !isHovering;
    const activeTransform = motionOff
      ? 'none'
      : isHovering
        ? `rotateX(${-rotate.x}deg) rotateY(${-rotate.y}deg) scale(1.04)`
        : simulatedTilt
          ? `rotateX(${(intensity * 0.45).toFixed(1)}deg) rotateY(${(-intensity * 0.45).toFixed(1)}deg) scale(1.04)`
          : 'rotateX(0deg) rotateY(0deg)';

    return (
      <div
        className="flex flex-col items-center justify-center p-5 w-full"
        style={{
          perspective: '1000px',
          maxWidth: '24rem',
          borderRadius: 12,
          background: palette.bg,
          outline: xray ? `1px dashed ${palette.xray}` : undefined,
        }}
      >
        <style>{`
          @media (prefers-reduced-motion: reduce) { .fragmenta-glass-preview { animation: none !important; transform: none !important; transition: none !important; } }
          @keyframes idle-tilt {
            0%, 100% { transform: rotateX(0deg) rotateY(0deg); }
            25% { transform: rotateX(5deg) rotateY(5deg); }
            50% { transform: rotateX(0deg) rotateY(0deg); }
            75% { transform: rotateX(-5deg) rotateY(-5deg); }
          }
        `}</style>
        <div
          onPointerMove={handleMouseMove}
          onPointerLeave={handleMouseLeave}
          className="fragmenta-glass-preview w-56 max-w-full h-36 rounded-2xl relative transition-all duration-200 motion-reduce:transition-none ease-out cursor-pointer group"
          style={{
            transform: activeTransform,
            animation: motionOff || isHovering || simulatedTilt ? 'none' : 'idle-tilt 8s ease-in-out infinite',
            transition: motionOff ? 'none' : undefined,
            transformStyle: 'preserve-3d',
          }}
        >
          <div
            className="absolute inset-4 bg-primary/35 blur-xl rounded-full transition-all duration-300"
            style={{
              transform: `translateZ(-20px) translateX(${isHovering ? rotate.y : 0}px) translateY(${isHovering ? rotate.x : 0}px)`,
              opacity: glare.opacity ? 0.6 : 0.35,
            }}
          />

          <div
            className="absolute inset-0 rounded-2xl overflow-hidden flex flex-col items-center justify-center gap-2 shadow-lg z-10"
            style={{
              background: palette.surface,
              border: `1px solid ${xray ? palette.xray : palette.border}`,
              backdropFilter: `blur(${blur}px)`,
              color: palette.ink,
            }}
          >
            <div
              className="absolute inset-0 pointer-events-none transition-opacity duration-300"
              style={{
                opacity: motionOff ? 0 : isHovering || simulatedTilt ? 0.85 : 0.3,
                background:
                  isHovering
                    ? `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.6) 0%, transparent 60%)`
                    : simulatedTilt
                      ? 'radial-gradient(circle at 75% 25%, rgba(255,255,255,0.6) 0%, transparent 60%)'
                      : 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.4) 45%, rgba(255,255,255,0.2) 50%, transparent 55%)',
              }}
            />
            <div className="w-11 h-11 rounded-full bg-linear-to-tr from-primary to-accent flex items-center justify-center border border-white/25">
              <span className="material-symbols-outlined text-white">credit_card</span>
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, position: 'relative' }}>Glass Card</div>
            <div style={{ fontSize: 11, color: palette.muted, position: 'relative' }}>
              {motionOff ? '静止モード' : `tilt ±${intensity}° · blur ${blur}px`}
            </div>
          </div>
        </div>

        {xray && (
          <div
            style={{
              marginTop: 12,
              fontSize: 10,
              fontFamily: 'ui-monospace, monospace',
              color: palette.xray,
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            <span>perspective: 1000px</span>
            <span>--intensity: {intensity}deg</span>
            <span>--blur: {blur}px</span>
            <span>touch-safe · pause-control</span>
          </div>
        )}
      </div>
    );
  },
  generateCode: generateGlassTiltLegacyReact,
  generateCodes: generateGlassTiltCodes,
  generatePrompt: (values) => {
    const intensity = clamp(values['intensity'], 20, 5, 45);
    const blur = clamp(values['blur'], 12, 0, 20);
    return [
      '【1. 目的とコンポーネント構造】',
      'ポインター位置に応じて3D傾斜と光沢（グレア）が追従するガラス調カードを実装してください。カード本体（role="img" 相当の装飾領域または読み取り可能なカード）と、キーボード操作可能な「Pause motion」チェックボックスを対で配置すること。',
      '',
      '【2. デザイントークンと視覚仕様】',
      `CSSカスタムプロパティ（--intensity: ${intensity}deg / --blur: ${blur}px / --gt-ink / --gt-surface / --gt-border）を定義し、Light / Dark 両対応にしてください。backdrop-filter: blur(${blur}px) に加え、非対応ブラウザでも文字コントラスト WCAG AA を保つ半透明背景を設定すること。`,
      '',
      '【3. インタラクションと全状態仕様】',
      `Idle（緩やかな自動傾き）/ Tilted（ポインター追従 ±${intensity}deg＋radial-gradientグレア）/ Paused（自動動作・傾き停止とリセット）/ Reduced Motion の4状態を用意してください。タッチ操作（pointerType === "touch"）では傾きを発火させないこと。`,
      '',
      '【4. レスポンシブ＆日本語組版条件】',
      '360px幅でもはみ出さない幅設計（width: min(240px, 100%)）とし、一時停止チェックボックスの行は min-height: 44px 以上を確保してください。ホバーできない端末でもカード内容をそのまま読めること。',
      '',
      '【5. アクセシビリティ＆実装制約】',
      'チェックボックスに :focus-visible フォーカスリングを付与し、@media (prefers-reduced-motion: reduce) では animation / transform / transition をすべて無効化してください。必要なCSSはコンポーネント内に完結させること。',
    ].join('\n');
  },
};
