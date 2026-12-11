# Fragmenta

**A visual design atlas for comparing examples, composing prompts and reusing web patterns.**

**Pattern license:** Exported pattern implementation code and its example text are available under MIT. Preserve the copyright and permission notice in copies. This grant excludes the site application and third-party dependencies.

Fragmenta began as a CSS and JavaScript animation gallery. It now uses the same preview-and-copy workflow for motion, microinteractions, visual styles, component treatments, layouts, and text or visual effects.

The project is intentionally more than an inspiration board. Each gallery item should become a reproducible browser implementation that users can preview, inspect, adapt, and take away as code or an AI-ready prompt.

## Production

Fragmenta is a UI design reference with illustrated composition guides, design styles, interactive UI patterns, and practical tools.

- Public site: [fragmenta-6ke.pages.dev](https://fragmenta-6ke.pages.dev/)
- Host: Cloudflare Pages, project `fragmenta`
- Source: this repository, production branch `main`
- Build: Node.js 22, `npm ci`, then `npm run build` to generate `dist/`
- Release: manual Direct Upload of an approved revision

See the [deployment guide](docs/DEPLOYMENT.md) and [deployment policy](docs/DEPLOYMENT_POLICY.md).

## Current capabilities

The app supports:

- live browser previews for animated and static patterns
- top-level browsing across Motion, Interaction, Styles, Components, Layouts, and Text & Effects
- tag and text search
- English/Japanese keyword search across the 30 patterns, 24 design styles, and 2 working tools
- a local-only color contrast checker with WCAG 2.2 AA/AAA thresholds and CSS export
- a local-only Japanese typography playground with editable sample text and scoped CSS export
- adjustable parameters
- generated implementation code
- generated AI prompts
- performance, accessibility, and responsive guidance
- collections and best-practice guidance
- a technical implementation guide with code format, parameter tips, integration steps, and host-page checks for the original eighteen examples
- three bilingual walkthroughs for loading states, decorative cards, and editorial content
- pause controls for Skeleton, Glitch Text, and Glass Tilt in Details and their copied output
- English and Japanese editorial samples with parameters isolated to each instance

The home page links six visual intentions to search results and editable combinations. Future ideas are grouped separately. Two of the original twelve tool ideas are implemented; ten remain planned. The former empty Saved and Settings routes redirect to Collections and Home. See [the tools guide](docs/TOOLS.md) for scope and verification.

Current examples include the original animation set plus:

- **Warm Neo-Brutalist Editorial** — a reusable visual style with warm paper tones, heavy type, outlined surfaces, and offset shadows
- **Editorial Split Layout** — a responsive metadata-rail and reading-column layout

## Current implementation

- `atlas/build.cjs` materializes the HTML documents, sitemap and item JSON. The canonical collection has 36 compositions, 24 camera angles and 24 poses. The 84 retired composition IDs redirect to curated entries.
- `atlas/catalog.cjs` separates public editorial state from the source planning record. All 180 knowledge entries have drafts. Their sources do not certify every claim. The 24 typography and color comparisons are illustrative.
- `index.tsx` loads the current client. React hydrates the islands in `atlas/widgets.tsx`. The legacy router in `App.tsx` does not own production routes. Retain shared page modules used by those islands.
- `atlas/prompt.mjs` builds text in four modes. The optional art direction is an interpretation, not a reproduction guarantee. Image comparisons use local object URLs. Prompt URLs contain the subject. Saved items use local storage and can be exported to JSON.
- Build checks cover catalog consistency and prompt text. To run browser checks after building, generate fixtures with `node scripts/pattern-artifacts.cjs` and `node scripts/pattern-manifest.cjs`, start `npm run preview`, then run `CHROME_BIN=/path/to/chromium node scripts/browser-smoke.mjs`. Exclude `dist/pattern-fixtures` from release uploads.

## Architecture direction

The original `AnimationDefinition` model has been generalized to `PatternDefinition`. Compatibility aliases remain so the original animation entries can migrate incrementally rather than through a rewrite.

New entries should primarily consist of:

1. a pattern definition;
2. a live preview;
3. generated code;
4. an AI prompt;
5. accessibility, performance, and responsive notes where relevant.

The general pattern route is `/p/:id`. The original `/a/:id` route remains supported for compatibility.

## Product direction

The canonical product direction is documented in [`docs/PRODUCT_DIRECTION.md`](./docs/PRODUCT_DIRECTION.md).

The guiding question is:

> Does this help someone turn a visual or interaction idea into a reusable web implementation?

See [`docs/CONTENT_PLAN.md`](./docs/CONTENT_PLAN.md) for the current content gaps, selection rationale, and acceptance requirements.

## Run locally

**Prerequisite:** Node.js 22

```bash
npm ci
npm run dev
```

Production build:

```bash
npm run build
```

## Current stack

- React
- TypeScript
- Vite
- React Router
- Tailwind CSS compiled at build time with PostCSS

## Original AI Studio project

The original AI Studio version remains available here:

https://ai.studio/apps/drive/1uJLAuPEgNAGCtksgP7BBwyuN_sue_Ee2

## 用途から選び、AIに判断材料を渡す

構図ガイドでは「孤独感」などの目的を選ぶか、その言葉を検索すると対応する構図を比較できます。詳細画面の「指示文をコピー」で、選んだ目的、注意点、実際の案で確かめること、代案、出典の対象範囲をまとめて渡せます。デザインスタイル、UIパターン、知識ベース各項目にも「AIに渡す判断材料をコピー」があります。利用者の目的や実際の画像を添えて、適用条件に合うかを確認できます。

ビルドで生成される `/llms.txt` から、`/knowledge/composition-guides.json`、`/knowledge/style-guides.json`、`/knowledge/pattern-guides.json`、`/knowledge/ideas.json` を参照できます。用途の助言は編集下書きで、各資料の対象範囲や内容の確認状況も収録しています。
