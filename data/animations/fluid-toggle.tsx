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

const fluidToggleStates: PatternStateOption[] = [
  { id: 'off', label: 'オフ' },
  { id: 'on', label: 'オン' },
  { id: 'focus', label: 'フォーカス' },
  { id: 'disabled', label: '無効' },
];

const fluidToggleComparison: PatternComparison = {
  changedElement: 'role="switch"・可視ラベルと状態文字・44pxヒット領域',
  goodLabel: '改善例 (Good)',
  badLabel: 'よくある失敗 (Bad)',
  goodReason:
    'ネイティブの role="switch" と可視ラベル・ON/OFF テキストを併記し、44px以上のタップ領域とフォーカスリングを備えるため、色覚や支援技術に依存せず操作できる。',
  badReason:
    'div をクリック可能にしただけでキーボード操作や読み上げができず、色変化しか手がかりがないためオン/オフの判別が難しい。',
};

const fluidToggleXrayNotes: string[] = [
  '外側のラベル行全体で min-height: 44px を確保し、小さなスイッチでも確実にタップ可能',
  'role="switch" と aria-checked で支援技術へオン/オフ状態を正確に通知',
  '色だけに頼らず ON / OFF テキスト状態表示を併記して色覚多様性に対応',
  'prefers-reduced-motion: reduce 時はつまみの伸縮・移動トランジションを即座に無効化',
];

const fluidToggleVerification: PatternVerification = {
  contrastAA: true,
  keyboardTested: true,
  touchTarget44: true,
  reducedMotion: true,
  responsive360: true,
  zeroDepsHtml: true,
  bilingualTested: true,
  verifiedDate: '2026-12-10',
};

function generateFluidToggleCodes(values: Record<string, number>): Record<PatternCodeFormat, string> {
  const stretch = clamp(values['stretch'], 28, 20, 32);
  const duration = clamp(values['duration'], 0.3, 0.1, 0.8);
  const offset = 48 - stretch;

  const html = `<!-- /* Copyright (c) 2026 Josh Temple — MIT License */ -->
<label class="fp-fluid-toggle" style="--dur:${duration}s;--stretch:${stretch}px;--offset:${offset}px">
  <span class="fp-fluid-toggle__label">通知を受け取る / Notifications</span>
  <span class="fp-fluid-toggle__control">
    <input class="fp-fluid-toggle__input" type="checkbox" role="switch">
    <span class="fp-fluid-toggle__track" aria-hidden="true">
      <span class="fp-fluid-toggle__thumb"></span>
    </span>
    <span class="fp-fluid-toggle__state" aria-hidden="true"></span>
  </span>
</label>
<style>
/* Copyright (c) 2026 Josh Temple — MIT License */
.fp-fluid-toggle {
  --ft-bg: #faf8f3;
  --ft-ink: #141519;
  --ft-track-off: #7a766d;
  --ft-track-on: #9a5317;
  --ft-thumb: #ffffff;
  --ft-focus: #2555ff;
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 44px;
  max-width: 100%;
  padding: 6px 12px;
  border-radius: 12px;
  background: var(--ft-bg);
  color: var(--ft-ink);
  font: 600 0.9375rem/1.4 system-ui, -apple-system, sans-serif;
  cursor: pointer;
}
.fp-fluid-toggle__control { display: inline-flex; align-items: center; gap: 8px; position: relative; }
.fp-fluid-toggle__input { position: absolute; width: 1px; height: 1px; opacity: 0; margin: 0; }
.fp-fluid-toggle__track {
  display: flex; align-items: center; box-sizing: border-box;
  width: 56px; height: 32px; padding: 4px; border-radius: 9999px;
  background: var(--ft-track-off); transition: background var(--dur) ease;
}
.fp-fluid-toggle__thumb {
  display: block; width: 24px; height: 24px; border-radius: 9999px;
  background: var(--ft-thumb); box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
  transition: width var(--dur) ease, transform var(--dur) ease;
}
.fp-fluid-toggle__state::before { content: "OFF"; font: 700 0.75rem/1 ui-monospace, monospace; }
.fp-fluid-toggle__input:checked + .fp-fluid-toggle__track { background: var(--ft-track-on); }
.fp-fluid-toggle__input:checked + .fp-fluid-toggle__track .fp-fluid-toggle__thumb {
  width: var(--stretch); transform: translateX(var(--offset));
}
.fp-fluid-toggle__input:checked ~ .fp-fluid-toggle__state::before { content: "ON"; }
.fp-fluid-toggle__input:focus-visible + .fp-fluid-toggle__track {
  outline: 3px solid var(--ft-focus); outline-offset: 3px;
}
.fp-fluid-toggle__input:disabled + .fp-fluid-toggle__track { opacity: 0.45; cursor: not-allowed; }
@media (prefers-color-scheme: dark) {
  .fp-fluid-toggle {
    --ft-bg: #191c22; --ft-ink: #eceae2; --ft-track-off: #5a5e6b;
    --ft-track-on: #c8762d; --ft-focus: #6d93ff;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fp-fluid-toggle__track, .fp-fluid-toggle__thumb { transition: none; }
}
</style>`;

  const tailwind = `<!-- /* Copyright (c) 2026 Josh Temple — MIT License */ -->
<label class="inline-flex min-h-11 max-w-full cursor-pointer items-center justify-between gap-4 rounded-xl bg-[#FAF8F3] px-3 py-1.5 text-sm font-semibold text-[#141519] dark:bg-[#191C22] dark:text-[#ECEAE2]">
  <span>通知を受け取る / Notifications</span>
  <span class="relative inline-flex items-center gap-2">
    <input type="checkbox" role="switch" class="peer sr-only" />
    <span
      aria-hidden="true"
      class="flex h-8 w-14 items-center rounded-full bg-[#7A766D] p-1 transition-colors duration-[${Math.round(duration * 1000)}ms] peer-checked:bg-[#9A5317] peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-[#2555FF] peer-disabled:cursor-not-allowed peer-disabled:opacity-45 motion-reduce:transition-none dark:bg-[#5A5E6B] dark:peer-checked:bg-[#C8762D] dark:peer-focus-visible:outline-[#6D93FF]"
    >
      <span class="block h-6 w-6 rounded-full bg-white shadow transition-all duration-[${Math.round(duration * 1000)}ms] peer-checked:w-[${stretch}px] motion-reduce:transition-none"></span>
    </span>
  </span>
</label>`;

  const react = `/* Copyright (c) 2026 Josh Temple — MIT License */
import React, { useId, useState } from 'react';

export interface FluidToggleProps {
  label?: string;
  defaultChecked?: boolean;
  disabled?: boolean;
  duration?: number;
  stretch?: number;
  onChange?: (checked: boolean) => void;
}

export function FluidToggle({
  label = '通知を受け取る / Notifications',
  defaultChecked = false,
  disabled = false,
  duration = ${duration},
  stretch = ${stretch},
  onChange,
}: FluidToggleProps) {
  const id = useId();
  const [checked, setChecked] = useState(defaultChecked);
  const [pressed, setPressed] = useState(false);

  const thumbWidth = checked || pressed ? stretch : 24;
  const thumbX = checked ? 48 - thumbWidth : 0;

  const toggle = () => {
    if (disabled) return;
    const next = !checked;
    setChecked(next);
    onChange?.(next);
  };

  return (
    <>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12, minHeight: 44 }}>
        <label htmlFor={id} style={{ fontWeight: 600, fontSize: 15, cursor: disabled ? 'not-allowed' : 'pointer' }}>
          {label}
        </label>
        <button
          id={id}
          type="button"
          role="switch"
          aria-checked={checked}
          disabled={disabled}
          onClick={toggle}
          onPointerDown={() => !disabled && setPressed(true)}
          onPointerUp={() => setPressed(false)}
          onPointerLeave={() => setPressed(false)}
          className="fp-fluid-toggle-react"
          style={{
            width: 56, height: 32, padding: 4, border: 0, borderRadius: 9999,
            display: 'inline-flex', alignItems: 'center', cursor: disabled ? 'not-allowed' : 'pointer',
            background: checked ? '#9a5317' : '#7a766d', opacity: disabled ? 0.45 : 1,
            transition: \`background \${duration}s ease\`,
          }}
        >
          <span
            aria-hidden="true"
            style={{
              display: 'block', height: 24, width: thumbWidth, borderRadius: 9999, background: '#fff',
              transform: \`translateX(\${thumbX}px)\`,
              transition: \`width \${duration}s ease, transform \${duration}s ease\`,
            }}
          />
        </button>
        <span aria-hidden="true" style={{ fontFamily: 'ui-monospace, monospace', fontSize: 12, fontWeight: 700 }}>
          {checked ? 'ON' : 'OFF'}
        </span>
      </div>
      <style>{\`
        .fp-fluid-toggle-react:focus-visible { outline: 3px solid #2555ff; outline-offset: 3px; }
        @media (prefers-reduced-motion: reduce) {
          .fp-fluid-toggle-react, .fp-fluid-toggle-react > span { transition: none !important; }
        }
      \`}</style>
    </>
  );
}`;

  return { html, tailwind, react };
}

export const fluidToggle: AnimationDefinition = {
  id: 'fluid-toggle',
  title: '伸び縮みするスイッチ',
  description: 'オンに切り替えると、丸いつまみが横に伸びながら移動します。',
  tags: ['入力', 'CSS', '操作', 'フォーム'],
  category: 'input',
  performanceScore: 100,
  a11yScore: 'AA',
  states: fluidToggleStates,
  comparison: fluidToggleComparison,
  xrayNotes: fluidToggleXrayNotes,
  verification: fluidToggleVerification,
  params: [
    { key: 'duration', cssVar: '--dur', label: '動きの時間', type: 'number', min: 0.1, max: 0.8, step: 0.1, default: 0.3, unit: 's' },
    { key: 'stretch', cssVar: '--stretch', label: 'つまみの横幅', type: 'number', min: 20, max: 32, step: 2, default: 28, unit: 'px' },
  ],
  Preview: ({ values, paused = false, theme = 'light', state = 'off', compare = 'good', xray = false }) => {
    const [manualOn, setManualOn] = useState<boolean | null>(null);
    const [isPressed, setIsPressed] = useState(false);
    const stretch = clamp(values['stretch'], 28, 20, 32);
    const duration = clamp(values['duration'], 0.3, 0.1, 0.8);

    const isDark = theme === 'dark';
    const palette = isDark
      ? {
          bg: '#191C22',
          surface: '#22262F',
          ink: '#ECEAE2',
          muted: '#B5B2A8',
          trackOff: '#5A5E6B',
          trackOn: '#C8762D',
          focus: '#6D93FF',
          xray: '#6D93FF',
        }
      : {
          bg: '#FAF8F3',
          surface: '#FFFFFF',
          ink: '#141519',
          muted: '#4C4F57',
          trackOff: '#7A766D',
          trackOn: '#9A5317',
          focus: '#2555FF',
          xray: '#2555FF',
        };

    if (compare === 'bad') {
      return (
        <div
          style={{
            width: '100%',
            maxWidth: '24rem',
            padding: 18,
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
          <div
            style={{
              width: 34,
              height: 18,
              borderRadius: 9999,
              background: '#d6d3cd',
              padding: 2,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <div style={{ width: 14, height: 14, borderRadius: 9999, background: '#fff' }} />
          </div>
          <span style={{ fontSize: 11, color: palette.muted }}>
            div実装・ラベルなし・高さ18px・フォーカス不可
          </span>
        </div>
      );
    }

    const isDisabled = state === 'disabled';
    const isFocus = state === 'focus';
    const baseOn = state === 'on';
    const isOn = isDisabled ? false : manualOn !== null && state === 'off' ? manualOn : baseOn;
    const width = isOn || isPressed ? stretch : 24;
    const x = isOn ? 48 - width : 0;

    return (
      <div
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '24rem',
          padding: 16,
          borderRadius: 12,
          background: palette.bg,
          color: palette.ink,
          outline: xray ? `1px dashed ${palette.xray}` : undefined,
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <style>{`@media (prefers-reduced-motion: reduce) { .fragmenta-toggle-demo, .fragmenta-toggle-demo > span { transition: none !important; } }`}</style>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            minHeight: 44,
            padding: '4px 8px',
            borderRadius: 8,
            background: palette.surface,
            boxShadow: xray ? `inset 0 0 0 1px ${palette.xray}` : undefined,
          }}
        >
          <span style={{ fontSize: 14, fontWeight: 600 }}>通知を受け取る</span>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, position: 'relative' }}>
            <button
              type="button"
              role="switch"
              aria-checked={isOn}
              aria-label="設定の切り替え"
              disabled={isDisabled}
              onClick={() => !isDisabled && setManualOn(prev => !(prev ?? baseOn))}
              onPointerDown={() => !isDisabled && setIsPressed(true)}
              onPointerUp={() => setIsPressed(false)}
              onPointerCancel={() => setIsPressed(false)}
              onPointerLeave={() => setIsPressed(false)}
              className="fragmenta-toggle-demo motion-reduce:transition-none"
              style={{
                width: 56,
                height: 32,
                padding: 4,
                border: 0,
                borderRadius: 9999,
                display: 'flex',
                alignItems: 'center',
                cursor: isDisabled ? 'not-allowed' : 'pointer',
                background: isOn ? palette.trackOn : palette.trackOff,
                opacity: isDisabled ? 0.45 : 1,
                outline: isFocus ? `3px solid ${palette.focus}` : undefined,
                outlineOffset: isFocus ? 3 : undefined,
                transition: paused ? 'none' : `background ${duration}s ease`,
              }}
            >
              <span
                aria-hidden="true"
                className="motion-reduce:transition-none"
                style={{
                  display: 'block',
                  height: 24,
                  width: `${width}px`,
                  borderRadius: 9999,
                  background: '#FFFFFF',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.25)',
                  transform: `translateX(${x}px)`,
                  transition: paused ? 'none' : `width ${duration}s ease, transform ${duration}s ease`,
                }}
              />
            </button>
            <span
              aria-hidden="true"
              style={{
                fontFamily: 'ui-monospace, monospace',
                fontSize: 11,
                fontWeight: 700,
                minWidth: 26,
                color: isOn ? palette.trackOn : palette.muted,
              }}
            >
              {isOn ? 'ON' : 'OFF'}
            </span>
          </div>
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
            <span>role="switch"</span>
            <span>aria-checked="{String(isOn)}"</span>
            <span>min-h 44px</span>
            <span>--stretch: {stretch}px</span>
          </div>
        )}
      </div>
    );
  },
  generateCode: (values) => {
    const stretch = clamp(values['stretch'], 28, 20, 32);
    const duration = clamp(values['duration'], 0.3, 0.1, 0.8);
    return `<!-- Standalone semantic toggle: no JavaScript dependency -->
<label class="fluid-toggle">
  <input class="fluid-toggle__input" type="checkbox" role="switch" aria-label="Fluid toggle">
  <span class="fluid-toggle__track" aria-hidden="true"><span class="fluid-toggle__thumb"></span></span>
</label>
<style>
.fluid-toggle { display: inline-flex; position: relative; cursor: pointer; }
.fluid-toggle__input { position: absolute; width: 1px; height: 1px; opacity: 0; }
.fluid-toggle__track { display: flex; align-items: center; box-sizing: border-box; width: 56px; height: 32px;
  padding: 4px; border-radius: 9999px; background: #44330033; transition: background ${duration}s; }
.fluid-toggle__thumb { display: block; width: 24px; height: 24px; border-radius: 9999px;
  background: white; box-shadow: 0 1px 3px #0002; transition: width ${duration}s, transform ${duration}s; }
.fluid-toggle__input:checked + .fluid-toggle__track { background: #cd853f; }
.fluid-toggle__input:checked + .fluid-toggle__track .fluid-toggle__thumb {
  width: ${stretch}px; transform: translateX(${46 - stretch}px); }
.fluid-toggle__input:focus-visible + .fluid-toggle__track { outline: 3px solid #332200; outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) { .fluid-toggle__track, .fluid-toggle__thumb { transition: none; } }
</style>`;
  },
  generateCodes: generateFluidToggleCodes,
  generatePrompt: (values) => {
    const stretch = clamp(values['stretch'], 28, 20, 32);
    const duration = clamp(values['duration'], 0.3, 0.1, 0.8);
    return [
      '【1. 目的とコンポーネント構造】',
      '設定のオン/オフを切り替えるトグルスイッチを実装してください。<input type="checkbox" role="switch"> または <button role="switch" aria-checked> を用い、可視ラベルと ON/OFF の文字状態表示を併記すること。',
      '',
      '【2. デザイントークンと視覚仕様】',
      `CSSカスタムプロパティ（--dur: ${duration}s / --stretch: ${stretch}px / --ft-bg / --ft-ink / --ft-track-off / --ft-track-on / --ft-focus）を定義し、Light / Dark 両対応にしてください。オフ時は直径24pxの円、オン時は横幅 ${stretch}px の丸みのあるつまみに伸縮させます。`,
      '',
      '【3. インタラクションと全状態仕様】',
      `Off / On / Focus / Disabled の4状態を用意してください。切り替え時間は ${duration}s とし、色変化だけでなくつまみの位置・幅と ON/OFF テキストで状態差を明確に伝えます。`,
      '',
      '【4. レスポンシブ＆日本語組版条件】',
      '360px幅のスマートフォンでもラベルとスイッチが崩れず収まること。行全体のタップ領域は min-height: 44px 以上を確保してください。',
      '',
      '【5. アクセシビリティ＆実装制約】',
      'Space / Enter キー操作と :focus-visible フォーカスリングに対応し、@media (prefers-reduced-motion: reduce) ではトラックとつまみの transition をすべて無効化すること。外部UIライブラリは不要です。',
    ].join('\n');
  },
};