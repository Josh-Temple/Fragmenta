import { styleSelectionBrief } from './design-style-guidance';
import type { DesignStyle } from './design-styles';
import {
  MIT_TOKEN_HEADER,
  createStyleCssVariables,
  createStyleTailwindTheme,
  createStyleJsonTokens,
  createStyleTokenBundle,
  getDesignStyleAiPrompt,
  type TokenFormat,
  type DesignStyleTokenBundle,
  type DesignStyleAiPromptSpec,
} from './design-style-ai-prompts';

export {
  MIT_TOKEN_HEADER,
  createStyleCssVariables,
  createStyleTailwindTheme,
  createStyleJsonTokens,
  createStyleTokenBundle,
  getDesignStyleAiPrompt,
  type TokenFormat,
  type DesignStyleTokenBundle,
  type DesignStyleAiPromptSpec,
};

export type DemoScreen = 'dashboard' | 'article';

const fontValues = {
  sans: 'Arial, "Noto Sans JP", sans-serif',
  serif: 'Georgia, "Noto Serif JP", serif',
  mono: '"Courier New", monospace',
};

export const designFont = (style: DesignStyle): string => fontValues[style.tokens.font];

export const createStyleTokens = (style: DesignStyle, format: TokenFormat): string => {
  if (format === 'css') return createStyleCssVariables(style);
  if (format === 'tailwind') return createStyleTailwindTheme(style);
  return createStyleJsonTokens(style);
};

export const createStylePrompt = (style: DesignStyle, screen: DemoScreen): string => [
  '日本語の' + (screen === 'dashboard' ? 'Webダッシュボード' : '記事サイト') + 'を「' + style.name + '（' + style.ja + '）」の方向性でデザインしてください。',
  styleSelectionBrief(style),
  'デザインの意図: ' + style.summary + '。',
  '重視する特徴: ' + style.features.join('、') + '。',
  '参考色・形: 背景 ' + style.tokens.background + '、面 ' + style.tokens.surface +
    '、文字 ' + style.tokens.text + '、アクセント ' + style.tokens.accent +
    '、角丸 ' + style.tokens.radius + 'px、線幅 ' + style.tokens.borderWidth + 'px。',
  '避けたい表現: ' + style.avoid.join('、') + '。',
  '既存ブランドや特定サイトの画面を丸ごとコピーせず、オリジナルの構成・文言を用いてください。',
  '日本語の折り返し、モバイル画面、十分なコントラスト、フォーカス表示、キーボード操作を確認してください。',
  'この指定は様式の方向性を伝えるもので、公式デザインシステム準拠やアクセシビリティ認証を意味しません。',
].join('\n');

export const createStyleCss = (style: DesignStyle): string => {
  const t = style.tokens;
  return [
    MIT_TOKEN_HEADER,
    '/* ' + style.name + ': illustrative design tokens, not a complete UI implementation */',
    '.fragmenta-style-' + style.id + ' {',
    '  --style-bg: ' + t.background + ';',
    '  --style-surface: ' + t.surface + ';',
    '  --style-text: ' + t.text + ';',
    '  --style-muted: ' + t.muted + ';',
    '  --style-accent: ' + t.accent + ';',
    '  --style-border: ' + t.border + ';',
    '  --style-border-width: ' + t.borderWidth + 'px;',
    '  --style-radius: ' + t.radius + 'px;',
    '  --style-shadow: ' + t.shadow + ';',
    '  background: var(--style-bg);',
    '  color: var(--style-text);',
    '  font-family: ' + designFont(style) + ';',
    '}',
    '.fragmenta-style-' + style.id + ' .surface {',
    '  color: var(--style-text);',
    '  background: var(--style-surface);',
    '  border: var(--style-border-width) solid var(--style-border);',
    '  border-radius: var(--style-radius);',
    '  box-shadow: var(--style-shadow);',
    '}',
    '/* Test contrast and focus states against actual content. */',
  ].join('\n');
};

/**
 * A/B percentages express design priorities in the AI brief, not pixel-accurate mixing.
 * Existing single-style briefs and their CSS token export stay unchanged.
 */
export function createBlendedStylePrompt(primary: DesignStyle, secondary: DesignStyle, screen: DemoScreen, secondaryWeight: number): string {
  if (primary.id === secondary.id) return createStylePrompt(primary, screen);
  const weight = Number.isFinite(secondaryWeight) ? Math.max(0, Math.min(100, Math.round(secondaryWeight))) : 0;
  if (weight === 0) return createStylePrompt(primary, screen);
  if (weight === 100) return createStylePrompt(secondary, screen);
  const main = weight > 50 ? secondary : primary;
  const detail = weight > 50 ? primary : secondary;
  const mainName = weight > 50 ? 'B' : 'A';
  const detailName = weight > 50 ? 'A' : 'B';
  return [
    '日本語の' + (screen === 'dashboard' ? 'Webダッシュボード' : '記事サイト') + 'を、2つのデザイン系統を組み合わせて制作してください。',
    'A: ' + primary.name + '（' + primary.ja + '） ' + (100 - weight) + '%。',
    'B: ' + secondary.name + '（' + secondary.ja + '） ' + weight + '%。',
    '基調' + mainName + 'の構造と情報設計: ' + main.summary + '。特徴: ' + main.features.join('、') + '。',
    '補助' + detailName + 'から取り入れる要素: ' + detail.features.join('、') + '。',
    '優先規則: 本文・見出しの階層、情報の順序、操作の明快さは比率の高い' + mainName + 'を基本に保ち、' + detailName + 'はアクセント色、質感、輪郭、装飾などへ選択的に取り入れます。',
    '避ける表現: Aでは ' + primary.avoid.join('、') + '。Bでは ' + secondary.avoid.join('、') + '。',
    styleSelectionBrief(primary),
    styleSelectionBrief(secondary),
    'Aの参考トークン: 背景 ' + primary.tokens.background + '、文字 ' + primary.tokens.text + '、線幅 ' + primary.tokens.borderWidth + 'px。',
    'Bの参考トークン: アクセント ' + secondary.tokens.accent + '、角丸 ' + secondary.tokens.radius + 'px、影 ' + secondary.tokens.shadow + '。',
    '上記の比率はデザイン要素の採用優先度の目安です。CSS値を機械的に補間する指示ではありません。調和しない要素は無理に混ぜず、可読性を優先してください。',
    '他社の画面やロゴを複製せず独自に制作し、日本語の折返し・モバイル幅・キーボード操作・十分な文字コントラストを検証してください。',
    'この指定は様式の解釈であり、公式デザインシステム準拠やアクセシビリティ認証ではありません。',
  ].join('\n');
}
