/* Node 22 smoke test: validate the atlas independently of network and browser. */
const fs = require('node:fs');
const path = require('node:path');
const { load: loadTs } = require('./load-data.cjs');
const root = path.resolve(__dirname, '..');
function check(assertion, label) { if (!assertion) throw Error('FAIL atlas: ' + label); }

const { designStyleGroups, designStyles } = loadTs('data/design-styles.ts');
const {
  MIT_TOKEN_HEADER,
  createStylePrompt,
  createStyleCss,
  createBlendedStylePrompt,
  createStyleTokenBundle,
  createStyleTokens,
  getDesignStyleAiPrompt,
} = loadTs('data/design-style-export.ts');
const { designStyleAiPrompts } = loadTs('data/design-style-ai-prompts.ts');
const { styleCompositions, compositionFor, compositionNotes, clampSecondaryWeight } = loadTs('data/design-style-composition.ts');

check(designStyleGroups.length === 5, 'exactly 5 discovery families');
check(designStyles.length === 24, 'exactly 24 example styles');
const ids = designStyles.map(s => s.id);
check(new Set(ids).size === 24, 'unique style ids');
check(designStyles.every(s => /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(s.id)), 'safe identifiers');
check(designStyles.every(s => designStyleGroups.some(g => g.id === s.group)), 'known group');
check(designStyles.every(s => s.name && s.ja && s.summary && s.use), 'named and explained');
check(designStyles.every(s => s.features.length >= 3 && s.avoid.length >= 2), 'features and avoidances');
check(designStyles.every(s => s.tokens.radius >= 0 && s.tokens.borderWidth >= 0), 'bounded radius and borders');
check(designStyles.every(s => ['sans', 'serif', 'mono'].includes(s.tokens.font)), 'fonts');
check(designStyles.every(s => ['none', 'grid', 'dots', 'diagonal', 'gradient'].includes(s.tokens.pattern)), 'background patterns');

check(Object.keys(styleCompositions).length === 24, '24 explicit structural compositions');
check(designStyles.every(s => styleCompositions[s.id] && compositionFor(s) === styleCompositions[s.id]), 'composition for every style');
check(new Set(designStyles.map(compositionFor)).size === 8, 'eight visually different layout grammars');
check(Object.keys(compositionNotes).length === 8, 'layout explanations exist');
check(clampSecondaryWeight(-10) === 0 && clampSecondaryWeight(120) === 100 && clampSecondaryWeight(NaN) === 0, 'blend weights bounded');

check(Object.keys(designStyleAiPrompts).length === 24, '24 structured AI prompt specs');

const prompts = [];
const primaryTokenSets = [];
const imagePrompts = [];
for (const style of designStyles) {
  for (const screen of ['dashboard', 'article']) {
    const prompt = createStylePrompt(style, screen);
    check(prompt.includes(style.name) && prompt.includes(style.ja), 'prompt title: ' + style.id);
    check(prompt.includes(style.features[0]) && prompt.includes(style.avoid[0]), 'prompt criteria: ' + style.id);
    prompts.push(prompt);
  }
  const css = createStyleCss(style);
  check(css.includes(MIT_TOKEN_HEADER), 'legacy CSS MIT header: ' + style.id);
  check(css.includes('.fragmenta-style-' + style.id) && css.includes(style.tokens.background), 'CSS tokens: ' + style.id);
  check(css.includes('--style-text') && css.includes('--style-border-width'), 'CSS content: ' + style.id);

  // Structured AI prompt vocabulary verification
  const aiSpec = getDesignStyleAiPrompt(style);
  check(aiSpec.id === style.id, 'aiSpec id: ' + style.id);
  check(Array.isArray(aiSpec.primaryTokens) && aiSpec.primaryTokens.length >= 4, 'primaryTokens count: ' + style.id);
  check(aiSpec.primaryTokens.every(t => typeof t === 'string' && t.trim().length >= 3), 'primaryTokens non-empty: ' + style.id);
  check(Array.isArray(aiSpec.avoidTokens) && aiSpec.avoidTokens.length >= 3, 'avoidTokens count: ' + style.id);
  check(Array.isArray(aiSpec.guardHints) && aiSpec.guardHints.length >= 2, 'guardHints count: ' + style.id);
  check(aiSpec.uiPromptJa.includes(style.tokens.background) && aiSpec.uiPromptJa.includes(style.tokens.accent), 'uiPromptJa references tokens: ' + style.id);
  check(aiSpec.uiPromptJa.includes(style.tokens.radius + 'px'), 'uiPromptJa references radius: ' + style.id);
  check(typeof aiSpec.imagePromptEn === 'string' && aiSpec.imagePromptEn.length >= 40, 'imagePromptEn present: ' + style.id);
  primaryTokenSets.push(aiSpec.primaryTokens.join('|'));
  imagePrompts.push(aiSpec.imagePromptEn);

  // 3-format MIT-licensed token export verification
  const bundle = createStyleTokenBundle(style);
  check(bundle.css === createStyleTokens(style, 'css'), 'css format dispatch: ' + style.id);
  check(bundle.tailwind === createStyleTokens(style, 'tailwind'), 'tailwind format dispatch: ' + style.id);
  check(bundle.json === createStyleTokens(style, 'json'), 'json format dispatch: ' + style.id);

  check(bundle.css.includes(MIT_TOKEN_HEADER) && bundle.css.includes(':root {'), 'CSS variables MIT & :root: ' + style.id);
  check(bundle.css.includes(style.tokens.background) && bundle.css.includes(style.tokens.accent), 'CSS variables values: ' + style.id);
  check(bundle.tailwind.includes(MIT_TOKEN_HEADER) && bundle.tailwind.includes('@theme {'), 'Tailwind v4 MIT & @theme: ' + style.id);
  check(bundle.tailwind.includes(style.tokens.accent) && bundle.tailwind.includes('--radius-style: ' + style.tokens.radius + 'px'), 'Tailwind v4 values: ' + style.id);
  const parsedJson = JSON.parse(bundle.json);
  check(parsedJson.$metadata?.license === 'MIT', 'JSON MIT license metadata: ' + style.id);
  check(String(parsedJson.$metadata?.copyright || '').includes('Copyright (c) 2026 Josh Temple — MIT License'), 'JSON MIT copyright: ' + style.id);
  check(parsedJson.color?.accent?.$value === style.tokens.accent, 'JSON accent token: ' + style.id);
  check(parsedJson.dimension?.radius?.$value === style.tokens.radius + 'px', 'JSON radius token: ' + style.id);
}
check(new Set(prompts).size === 48, 'screen-specific prompts generated');
check(new Set(primaryTokenSets).size === 24, 'bespoke primaryTokens for all 24 styles');
check(new Set(imagePrompts).size === 24, 'bespoke imagePromptEn for all 24 styles');

const a = designStyles.find(s => s.id === 'swiss');
const b = designStyles.find(s => s.id === 'neo-brutalism');
check(Boolean(a && b), 'reference styles available');
const blend = createBlendedStylePrompt(a, b, 'dashboard', 30);
check(blend.includes(a.name) && blend.includes(b.name), 'both design languages named');
check(blend.includes('70%') && blend.includes('30%'), 'explicit priorities');
check(blend.includes(a.features[0]) && blend.includes(b.features[0]), 'both style features retained');
check(blend.includes(a.avoid[0]) && blend.includes(b.avoid[0]), 'both style constraints retained');
check(blend.includes('CSS値を機械的に補間する指示ではありません'), 'blending limitation clear');
check(createBlendedStylePrompt(a, b, 'dashboard', 0) === createStylePrompt(a, 'dashboard'), '0% equals primary');
check(createBlendedStylePrompt(a, b, 'dashboard', 100) === createStylePrompt(b, 'dashboard'), '100% equals secondary');
check(createBlendedStylePrompt(a, a, 'article', 30) === createStylePrompt(a, 'article'), 'same style not duplicated');
const bDominant = createBlendedStylePrompt(a, b, 'dashboard', 70);
check(bDominant !== blend, 'changing mix changes prompt');
check(bDominant.includes('基調B') && bDominant.includes('補助A'), 'majority B becomes structural base');
check(blend.includes('基調A') && blend.includes('補助B'), 'majority A remains structural base');
for (const style of designStyles) {
  check(createBlendedStylePrompt(style, a, 'article', 30).length > 150, 'mixed prompt for ' + style.id);
}
const page = fs.readFileSync(path.join(root, 'pages/DesignStyles.tsx'), 'utf8');
const specimen = fs.readFileSync(path.join(root, 'components/DesignStyleSpecimen.tsx'), 'utf8');
const details = fs.readFileSync(path.join(root, 'atlas/details.cjs'), 'utf8');
check(page.includes('createBlendedStylePrompt') && page.includes('type="range"') && page.includes('secondaryStyle={secondaryWeight > 50 ? first : second}'), 'mixing controls and preview');
check(page.includes('createStyleTokenBundle') && page.includes('getDesignStyleAiPrompt'), 'DesignStyles.tsx uses 3-format tokens and structured AI prompts');
check(page.includes('Tailwind v4 @theme') && page.includes('W3C JSON') && page.includes('Avoid') && page.includes('Guard'), 'DesignStyles.tsx renders 3-format token tabs and Avoid/Guard chips');
check(details.includes('styleTokensToolkit') && details.includes('stylePromptToolkit'), 'atlas/details.cjs renders static style token and AI prompt toolkits');
check(specimen.includes('compositionFor(style)') && specimen.includes('layoutGrid(shape)'), 'structural layouts driven by style');
check(page.includes('配合した完成CSSを生成する機能はまだありません'), 'mixed CSS not falsely promised');

const app = fs.readFileSync(path.join(root, 'App.tsx'), 'utf8');
const home = fs.readFileSync(path.join(root, 'pages/Home.tsx'), 'utf8');
const browse = fs.readFileSync(path.join(root, 'pages/Browse.tsx'), 'utf8');
check(app.includes('path="/styles"'), 'route registered');
check(home.includes('to="/styles"') && browse.includes('to="/styles"'), 'navigation links');
check(!fs.readFileSync(path.join(root, 'data/definitions.tsx'), 'utf8').includes('design-styles'), '18 pattern registry isolated');

console.log('PASS Design Styles: 24 styles, 8 compositions, 48 single-style prompts, 24 structured AI prompt specs, 72 MIT 3-format token outputs, weighted mixes');
