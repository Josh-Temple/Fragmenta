import React, { useState } from 'react';
import type {
  PatternCodeFormat,
  PatternComparison,
  PatternPreviewProps,
  PatternStateOption,
  PatternVerification,
} from '../../types';

const clamp = (value: number, fallback: number, min: number, max: number) =>
  Number.isFinite(value) ? Math.max(min, Math.min(max, value)) : fallback;

export const inlineValidationStates: PatternStateOption[] = [
  { id: 'default', label: '初期' },
  { id: 'focus', label: 'フォーカス' },
  { id: 'error', label: 'エラー' },
  { id: 'valid', label: '正常' },
  { id: 'disabled', label: '無効' },
];

export const inlineValidationComparison: PatternComparison = {
  changedElement: 'ラベル常時表示・入力後検証・非色アイコンと回復手順',
  goodLabel: '改善例 (Good)',
  badLabel: 'よくある失敗 (Bad)',
  goodReason:
    'ラベルと形式ヒントを常時表示し、フォーカス離脱後に高コントラスト色＋アイコン＋具体的な修正手順で知らせるため迷わない。',
  badReason:
    'プレースホルダー頼みで入力中に項目名が消え、曖昧な「無効な値」と細い赤枠だけでは原因も直し方も分からない。',
};

export const inlineValidationXrayNotes: string[] = [
  '入力欄はモバイル操作基準の最小高さ 44px（min-height: 44px）を確保',
  'ラベル・入力欄・エラー文の余白を単一トークン --space で統一',
  'aria-describedby でヒントとエラー文を入力欄へ紐付け、支援技術へ通知',
  '色覚に依存しない SVG アイコン（! / ✓）を状態表示に併用',
];

export const inlineValidationVerification: PatternVerification = {
  contrastAA: true,
  keyboardTested: true,
  touchTarget44: true,
  reducedMotion: true,
  responsive360: true,
  zeroDepsHtml: true,
  bilingualTested: true,
  verifiedDate: '2026-12-04',
};

export function generateInlineValidationCodes(
  values: Record<string, number>,
): Record<PatternCodeFormat, string> {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);

  const html = `<!-- MIT License · Copyright (c) 2026 Josh Temple -->
<section class="fp-inline-validation" style="--space:${space}px;--radius:${radius}px">
  <div class="field">
    <div class="label-row">
      <label for="fp-inline-validation-email">メールアドレス / Email address</label>
      <span class="badge">必須</span>
    </div>
    <p id="fp-inline-validation-hint" class="hint">確認メールの送信先を入力してください（例: name@example.com）</p>
    <div class="control">
      <input
        id="fp-inline-validation-email"
        type="email"
        required
        autocomplete="email"
        inputmode="email"
        placeholder="name@example.com"
        aria-describedby="fp-inline-validation-hint fp-inline-validation-error"
      >
      <span class="status-icon" aria-hidden="true">!</span>
    </div>
    <p id="fp-inline-validation-error" class="error" role="alert">
      「@」とドメインを含めて入力してください（例: name@example.com）
    </p>
  </div>
</section>
<style>
.fp-inline-validation {
  --ui-bg: #faf8f3;
  --ui-surface: #ffffff;
  --ui-ink: #141519;
  --ui-ink-muted: #4c4f57;
  --ui-border: #8c887e;
  --ui-focus: #2555ff;
  --ui-error: #b91c1c;
  --ui-error-bg: #fef2f2;
  --ui-success: #15803d;
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  padding: var(--space);
  background: var(--ui-bg);
  color: var(--ui-ink);
  font: 16px/1.6 system-ui, -apple-system, sans-serif;
  overflow-wrap: anywhere;

  & *, & *::before, & *::after { box-sizing: border-box; }
  & .field { max-width: 30rem; display: grid; gap: calc(var(--space) * 0.5); }
  & .label-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
  & label { font-size: 0.9375rem; font-weight: 700; color: var(--ui-ink); }
  & .badge { font-size: 0.75rem; font-weight: 700; padding: 2px 6px; border-radius: 4px; background: var(--ui-error-bg); color: var(--ui-error); }
  & .hint { margin: 0; font-size: 0.8125rem; color: var(--ui-ink-muted); }
  & .control { position: relative; }
  & input {
    display: block; width: 100%; min-height: 44px;
    padding: 10px 40px 10px 12px;
    border: 1.5px solid var(--ui-border); border-radius: var(--radius);
    background: var(--ui-surface); color: var(--ui-ink); font: inherit;
    transition: border-color 140ms ease, box-shadow 140ms ease;
  }
  & input:focus-visible { outline: 2.5px solid var(--ui-focus); outline-offset: 2px; border-color: var(--ui-focus); }
  & .status-icon {
    display: none; position: absolute; right: 12px; top: 50%; transform: translateY(-50%);
    width: 20px; height: 20px; border-radius: 999px;
    background: var(--ui-error); color: #ffffff; font: 700 12px/20px system-ui, sans-serif; text-align: center;
  }
  & .error {
    display: none; margin: 0; padding: 8px 10px; border-left: 3px solid var(--ui-error);
    border-radius: 4px; background: var(--ui-error-bg); color: var(--ui-error); font-size: 0.8125rem; font-weight: 600;
  }
  & .control:has(input:user-invalid) input,
  & .control:has(input[aria-invalid="true"]) input { border-color: var(--ui-error); }
  & .control:has(input:user-invalid) .status-icon,
  & .control:has(input[aria-invalid="true"]) .status-icon { display: inline-block; }
  & .field:has(input:user-invalid) .error,
  & .field:has(input[aria-invalid="true"]) .error { display: block; }
  & input:user-valid { border-color: var(--ui-success); }
}
@media (prefers-color-scheme: dark) {
  .fp-inline-validation {
    --ui-bg: #191c22; --ui-surface: #22262f; --ui-ink: #eceae2;
    --ui-ink-muted: #b5b2a8; --ui-border: #636773; --ui-focus: #6d93ff;
    --ui-error: #fca5a5; --ui-error-bg: #3b181b; --ui-success: #4ade80;
  }
}
@media (prefers-reduced-motion: reduce) {
  .fp-inline-validation input { transition: none; }
}
</style>`;

  const tailwind = `<!-- MIT License · Copyright (c) 2026 Josh Temple -->
<div class="w-full max-w-md space-y-2 rounded-[${radius}px] bg-[#FAF8F3] p-[${space}px] text-[#141519] dark:bg-[#191C22] dark:text-[#ECEAE2]">
  <div class="flex flex-wrap items-center gap-2">
    <label for="tw-email" class="text-sm font-bold">メールアドレス / Email address</label>
    <span class="rounded bg-red-50 px-1.5 py-0.5 text-xs font-bold text-red-700 dark:bg-red-950 dark:text-red-300">必須</span>
  </div>
  <p id="tw-email-hint" class="text-xs leading-relaxed text-[#4C4F57] dark:text-[#B5B2A8]">
    確認メールの送信先を入力してください（例: name@example.com）
  </p>
  <input
    id="tw-email"
    type="email"
    required
    autocomplete="email"
    inputmode="email"
    placeholder="name@example.com"
    aria-describedby="tw-email-hint tw-email-error"
    class="peer block min-h-11 w-full rounded-[${radius}px] border border-[#8C887E] bg-white px-3 py-2.5 text-base text-[#141519] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2555FF] user-invalid:border-red-700 dark:border-[#636773] dark:bg-[#22262F] dark:text-[#ECEAE2] dark:focus-visible:outline-[#6D93FF] dark:user-invalid:border-red-400"
  />
  <p
    id="tw-email-error"
    role="alert"
    class="hidden rounded border-l-4 border-red-700 bg-red-50 px-2.5 py-2 text-xs font-semibold text-red-700 peer-user-invalid:block dark:border-red-400 dark:bg-red-950/70 dark:text-red-200"
  >
    「@」とドメインを含めて入力してください（例: name@example.com）
  </p>
</div>`;

  const react = `// MIT License · Copyright (c) 2026 Josh Temple
import React, { useId, useState } from 'react';

export interface InlineEmailFieldProps {
  defaultValue?: string;
  disabled?: boolean;
  onValidChange?: (value: string) => void;
}

const EMAIL_RE = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;

export function InlineEmailField({
  defaultValue = '',
  disabled = false,
  onValidChange,
}: InlineEmailFieldProps) {
  const id = useId();
  const [value, setValue] = useState(defaultValue);
  const [touched, setTouched] = useState(false);

  const isEmpty = value.trim().length === 0;
  const isValid = !isEmpty && EMAIL_RE.test(value.trim());
  const showError = touched && !isValid;

  const handleChange = (next: string) => {
    setValue(next);
    if (EMAIL_RE.test(next.trim())) onValidChange?.(next.trim());
  };

  return (
    <div style={{ display: 'grid', gap: ${Math.max(6, Math.round(space * 0.5))}, maxWidth: '30rem', width: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
        <label htmlFor={id} style={{ fontWeight: 700, fontSize: 15 }}>
          メールアドレス / Email address
        </label>
        <span style={{ fontSize: 12, fontWeight: 700, padding: '2px 6px', borderRadius: 4, background: '#FEF2F2', color: '#B91C1C' }}>
          必須
        </span>
      </div>
      <p id={\`\${id}-hint\`} style={{ margin: 0, fontSize: 13, opacity: 0.78 }}>
        確認メールの送信先を入力してください（例: name@example.com）
      </p>
      <input
        id={id}
        type="email"
        required
        disabled={disabled}
        autoComplete="email"
        inputMode="email"
        placeholder="name@example.com"
        value={value}
        aria-invalid={showError || undefined}
        aria-describedby={showError ? \`\${id}-hint \${id}-error\` : \`\${id}-hint\`}
        onBlur={() => setTouched(true)}
        onChange={(e) => handleChange(e.target.value)}
        style={{
          minHeight: 44,
          width: '100%',
          padding: '10px 12px',
          borderRadius: ${radius},
          border: \`1.5px solid \${showError ? '#B91C1C' : isValid && touched ? '#15803D' : '#8C887E'}\`,
          font: 'inherit',
        }}
      />
      {showError && (
        <p id={\`\${id}-error\`} role="alert" style={{ margin: 0, padding: '8px 10px', borderLeft: '3px solid #B91C1C', background: '#FEF2F2', color: '#B91C1C', fontSize: 13, fontWeight: 600 }}>
          {isEmpty
            ? 'メールアドレスを入力してください。'
            : '「@」とドメインを含めて入力してください（例: name@example.com）'}
        </p>
      )}
    </div>
  );
}`;

  return { html, tailwind, react };
}

export function generateInlineValidationPrompt(values: Record<string, number>): string {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);
  return [
    '【1. 目的とコンポーネント構造】',
    'メールアドレス入力欄のリアルタイム検証UIを実装してください。意味的HTML（label / input[type="email" required] / hint段落 / role="alert" エラー段落）を使い、プレースホルダーをラベルの代わりにしないこと。',
    '',
    '【2. デザイントークンと視覚仕様】',
    `CSSカスタムプロパティ（--ui-bg / --ui-surface / --ui-ink / --ui-border / --ui-focus / --ui-error / --ui-success）を定義し、Light / Dark 両対応にしてください。外側余白・基準間隔は ${space}px、入力欄の角丸は ${radius}px、文字コントラストは WCAG AA（4.5:1以上）を満たすこと。`,
    '',
    '【3. インタラクションと全状態仕様】',
    'Default / Focus / Error / Valid / Disabled の5状態を用意してください。初回入力中はエラーを出さず、フォーカス離脱（onBlur / :user-invalid）後に検証し、修正されたら即座にエラーを解除します。色覚に依存しないアイコン（! / ✓）と具体的な修正手順を併記すること。',
    '',
    '【4. レスポンシブ＆日本語組版条件】',
    '360px幅のスマートフォンから1280pxデスクトップまで横はみ出しゼロとし、入力欄の最小高さは44px以上、日本語の長いエラー文も overflow-wrap: anywhere と line-height: 1.6 で自然に折り返すこと。',
    '',
    '【5. アクセシビリティ＆実装制約】',
    'aria-describedby でヒントとエラー文を紐付け、エラー時は aria-invalid="true" と role="alert" を設定。:focus-visible の視認性を確保し、prefers-reduced-motion: reduce ではトランジションを無効化してください。外部UIライブラリは不要です。',
  ].join('\n');
}

export const InlineValidationPreview: React.FC<PatternPreviewProps> = ({
  values,
  theme = 'light',
  state = 'error',
  compare = 'good',
  xray = false,
}) => {
  const space = clamp(values.spacing, 16, 8, 28);
  const radius = clamp(values.radius, 12, 0, 24);
  const [inputValue, setInputValue] = useState('josh@fragmenta');
  const [touched, setTouched] = useState(false);

  const isDark = theme === 'dark';
  const palette = isDark
    ? {
        bg: '#191C22',
        surface: '#22262F',
        ink: '#ECEAE2',
        muted: '#B5B2A8',
        border: '#636773',
        focus: '#6D93FF',
        error: '#FCA5A5',
        errorBorder: '#F87171',
        errorBg: '#3B181B',
        success: '#4ADE80',
        successBg: '#132E21',
        disabledBg: '#1E2128',
        xray: '#6D93FF',
      }
    : {
        bg: '#FAF8F3',
        surface: '#FFFFFF',
        ink: '#141519',
        muted: '#4C4F57',
        border: '#8C887E',
        focus: '#2555FF',
        error: '#B91C1C',
        errorBorder: '#B91C1C',
        errorBg: '#FEF2F2',
        success: '#15803D',
        successBg: '#F0FDF4',
        disabledBg: '#EFECE4',
        xray: '#2555FF',
      };

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const effectiveState =
    touched && state === 'default'
      ? emailRe.test(inputValue.trim())
        ? 'valid'
        : 'error'
      : state;

  const shownValue =
    effectiveState === 'valid'
      ? 'name@example.com'
      : effectiveState === 'default'
        ? ''
        : effectiveState === 'disabled'
          ? 'readonly@example.com'
          : inputValue;

  if (compare === 'bad') {
    return (
      <div
        style={{
          width: '100%',
          maxWidth: '30rem',
          padding: space,
          borderRadius: radius,
          background: palette.bg,
          color: palette.ink,
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div style={{ display: 'grid', gap: 4 }}>
          <input
            type="email"
            aria-label="メールアドレス（悪い例）"
            readOnly
            value="josh@fragmenta"
            placeholder="メールアドレス"
            style={{
              width: '100%',
              height: 32,
              padding: '4px 8px',
              borderRadius: Math.min(radius, 6),
              border: '1px solid #f87171',
              background: palette.surface,
              color: palette.ink,
              fontSize: 13,
            }}
          />
          <p style={{ margin: 0, fontSize: 11, color: '#ef4444', opacity: 0.72 }}>
            無効な値です
          </p>
        </div>
      </div>
    );
  }

  const isError = effectiveState === 'error';
  const isValid = effectiveState === 'valid';
  const isFocus = effectiveState === 'focus';
  const isDisabled = effectiveState === 'disabled';

  const borderColor = isError
    ? palette.errorBorder
    : isValid
      ? palette.success
      : isFocus
        ? palette.focus
        : palette.border;

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '30rem',
        padding: space,
        borderRadius: radius,
        background: palette.bg,
        color: palette.ink,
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
            padding: '1px 4px',
            border: `1px solid ${palette.xray}`,
          }}
        >
          pad {space}px · r {radius}px
        </span>
      )}

      <div style={{ display: 'grid', gap: Math.max(6, Math.round(space * 0.5)) }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <label
            htmlFor="preview-inline-email"
            style={{ fontSize: 15, fontWeight: 700, color: palette.ink }}
          >
            メールアドレス / Email address
          </label>
          <span
            style={{
              fontSize: 11,
              fontWeight: 700,
              padding: '2px 6px',
              borderRadius: 4,
              background: palette.errorBg,
              color: palette.error,
            }}
          >
            必須
          </span>
        </div>

        <p
          id="preview-inline-hint"
          style={{ margin: 0, fontSize: 13, lineHeight: 1.55, color: palette.muted }}
        >
          確認メールの送信先を入力してください（例: name@example.com）
        </p>

        <div style={{ position: 'relative' }}>
          <input
            id="preview-inline-email"
            type="email"
            disabled={isDisabled}
            value={shownValue}
            placeholder="name@example.com"
            aria-invalid={isError || undefined}
            aria-describedby="preview-inline-hint preview-inline-status"
            onChange={(e) => setInputValue(e.target.value)}
            onBlur={() => setTouched(true)}
            style={{
              display: 'block',
              width: '100%',
              minHeight: 44,
              padding: '10px 42px 10px 12px',
              borderRadius: radius,
              border: `1.5px solid ${borderColor}`,
              background: isDisabled ? palette.disabledBg : palette.surface,
              color: isDisabled ? palette.muted : palette.ink,
              fontSize: 16,
              outline: isFocus ? `2.5px solid ${palette.focus}` : undefined,
              outlineOffset: isFocus ? 2 : undefined,
              boxShadow: xray ? `inset 0 0 0 1px ${palette.xray}` : undefined,
            }}
          />

          {(isError || isValid) && (
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                right: 12,
                top: '50%',
                transform: 'translateY(-50%)',
                width: 22,
                height: 22,
                borderRadius: 999,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: isError ? palette.errorBorder : palette.success,
                color: '#FFFFFF',
                fontSize: 12,
                fontWeight: 800,
              }}
            >
              {isError ? '!' : '✓'}
            </span>
          )}

          {xray && (
            <>
              <span
                style={{
                  position: 'absolute',
                  top: -9,
                  left: 8,
                  fontSize: 10,
                  fontFamily: 'ui-monospace, monospace',
                  background: palette.xray,
                  color: '#FFFFFF',
                  padding: '0 5px',
                  borderRadius: 2,
                }}
              >
                Tab 1 · min-h 44px
              </span>
            </>
          )}
        </div>

        {isError && (
          <p
            id="preview-inline-status"
            role="alert"
            style={{
              margin: 0,
              padding: '8px 10px',
              borderLeft: `3px solid ${palette.errorBorder}`,
              borderRadius: 4,
              background: palette.errorBg,
              color: palette.error,
              fontSize: 13,
              fontWeight: 600,
              lineHeight: 1.5,
              outline: xray ? `1px dashed ${palette.xray}` : undefined,
            }}
          >
            「@」とドメインを含めて入力してください（例: name@example.com）
          </p>
        )}

        {isValid && (
          <p
            id="preview-inline-status"
            role="status"
            style={{
              margin: 0,
              padding: '8px 10px',
              borderLeft: `3px solid ${palette.success}`,
              borderRadius: 4,
              background: palette.successBg,
              color: palette.success,
              fontSize: 13,
              fontWeight: 600,
              lineHeight: 1.5,
            }}
          >
            入力形式を確認しました。送信できます。
          </p>
        )}

        {xray && (
          <div
            style={{
              fontSize: 10,
              fontFamily: 'ui-monospace, monospace',
              color: palette.xray,
              display: 'flex',
              flexWrap: 'wrap',
              gap: 8,
              paddingTop: 2,
            }}
          >
            <span>gap: {Math.max(6, Math.round(space * 0.5))}px</span>
            <span>aria-describedby → hint + status</span>
            <span>AA ≥ 4.5:1</span>
          </div>
        )}
      </div>
    </div>
  );
};
