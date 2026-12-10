# Cloudflare Pages Production Deployment Guide (`fragmenta`)

Fragmenta is published as a static site on **Cloudflare Pages** (`https://fragmenta-6ke.pages.dev/`, project name: `fragmenta`, production branch: `main`) via **Direct Upload** with no Git auto-deploy connected (see [`docs/DEPLOYMENT_POLICY.md`](DEPLOYMENT_POLICY.md) and [`docs/DEPLOYMENT.md`](DEPLOYMENT.md)).

## 1. Prerequisites

- **Node.js 22.x** (pinned in `package.json` `engines.node: "22.x"` and `.nvmrc`)
- **Clean Git working tree** checked out at the approved `main` commit SHA
- **Authenticated Wrangler CLI** with access to the Cloudflare account hosting the `fragmenta` Pages project:

```bash
node -v                  # must be v22.x
npx wrangler whoami      # verify active Cloudflare account
```

- **GitHub Actions CI green** on the target release SHA:
  - `CI` (`build` job: `npm ci`, `npm run typecheck`, `npm run build`, pattern artifact & 18-ID manifest verification, headless Chromium `scripts/browser-smoke.mjs`)
  - `Locked dependency security audit` (`audit` job)
  - `Glass Tilt standalone React browser validation` (`glass-tilt` job)

## 2. Reproducible Production Build

Check out the exact approved release commit on `main` and run a clean build:

```bash
git fetch origin main
git checkout origin/main
git rev-parse --short HEAD   # record approved release SHA

npm ci
npm run build
```

### What `npm run build` produces in `dist/`

1. **`prebuild` validations**: `typecheck`, `lint`, `design:verify`, `tools:verify`, `motion:verify`, `catalog:export`, `composition:verify` (36 composition guides + 24 camera angles + 24 pose guides + discovery + regressions), and `catalog:*` checks.
2. **Vite bundle (`vite build`)**: client bundle, CSS, and interactive islands.
3. **Static Atlas generator (`node atlas/build.cjs`)**:
   - Canonical HTML pages for `/`, `/composition`, `/angles`, `/poses`, `/styles`, `/browse`, `/tools`, `/knowledge`, `/collections`, `/guide`, `/licenses`, `/search`, `/404`, and all detail routes.
   - SVG artwork under `dist/art/` (including home covers `art/home/*.svg`, thumbnails, and X-RAY guide overlays).
   - Machine-readable outputs: `dist/sitemap.xml`, `dist/llms.txt`, `dist/catalog/index/*.json`, and per-item JSON exports.
   - Cloudflare Pages control files: `dist/_redirects` and `dist/_headers`.
4. **Post-build integrity check (`node scripts/check-atlas.mjs`)**: validates emitted HTML, links, and assets.

### Optional local preview check

```bash
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

## 3. Cloudflare Pages Direct Upload

Record the previous production deployment ID (for rollback) before uploading:

```bash
npx wrangler pages deployment list --project-name=fragmenta | head -n 15
```

Deploy `dist/` to the `fragmenta` production project:

```bash
npx wrangler pages deploy dist --project-name=fragmenta --branch=main --commit-hash="$(git rev-parse HEAD)"
```

> **Minimal form** (when already on `main` with a clean working tree):
>
> ```bash
> npx wrangler pages deploy dist --project-name=fragmenta
> ```
>
> **Preview upload** (non-production branch, before merging or for stakeholder review):
>
> ```bash
> npx wrangler pages deploy dist --project-name=fragmenta --branch="preview-$(git rev-parse --short HEAD)"
> ```

Always upload the entire `dist/` directory so `dist/_redirects`, `dist/_headers`, `dist/sitemap.xml`, and `dist/art/` stay intact.

## 4. Post-Deploy Verification Checklist

Run these checks against `https://fragmenta-6ke.pages.dev` immediately after Direct Upload completes.

### Core Routes & Visual Checks

- [ ] **`/` (Home)**: Loads HTTP `200`; all 5 exhibit cards render crisp SVG covers (`/art/home/composition.svg`, `angles.svg`, `poses.svg`, `styles.svg`, `browse.svg`), search box works, and light/dark theme toggle functions without flicker.
- [ ] **`/composition`**: Loads HTTP `200`; all 36 curated guides render in 1 page with category/purpose filters; sample detail route (`/composition/C-001`) shows comparison diagram, woodblock example, X-RAY overlay, and AI prompt copy button.
- [ ] **`/angles`**: Loads HTTP `200`; all 24 Camera & Angle entries (`A-001`..`A-024`) render; sample detail route (`/angles/A-001`) renders visible `#2555FF` X-RAY guide paths, comparison diagram, and AI prompt copy.
- [ ] **`/poses`**: Loads HTTP `200`; all 24 Pose & Gesture entries (`P-001`..`P-024`) render; sample detail route (`/poses/P-001`) renders visible `#2555FF` X-RAY guide paths, 3-axis cross-links (`/composition/...`, `/angles/...`), and AI prompt copy.
- [ ] **`/prompt-builder`**: Loads HTTP `200` (once Prompt Builder PR is merged to `main`); interactive 3-axis (Composition × Angle × Pose) prompt assembly and copy controls operate cleanly on desktop and mobile.
- [ ] **`/browse`**: Loads HTTP `200`; all 18 UI patterns render; sample detail route (`/p/glass-tilt`, `/p/inline-validation`) loads live interactive demo and code copy UI.

### Redirects (`dist/_redirects`) & Headers (`dist/_headers`)

Quick automated smoke check with `curl`:

```bash
ORIGIN="https://fragmenta-6ke.pages.dev"

# 1. Core routes return 200
for path in "/" "/composition" "/angles" "/poses" "/prompt-builder" "/browse" "/sitemap.xml" "/llms.txt" "/catalog/index/search.json"; do
  code=$(curl -s -o /dev/null -w "%{http_code}" "${ORIGIN}${path}")
  echo "${code}  ${path}"
done

# 2. _redirects 301 verification
for path in "/ui" "/saved" "/settings" "/composition/c-001" "/ui/glass-tilt" "/a/glass-tilt"; do
  curl -s -I "${ORIGIN}${path}" | awk -v p="$path" 'NR==1{s=$2} tolower($1)=="location:"{l=$2} END{print s, p, "->", l}'
done

# 3. _headers verification (X-Content-Type-Options & CORS on /catalog/*)
curl -s -I "${ORIGIN}/catalog/index/search.json" | grep -iE '^(http/|x-content-type-options|access-control-allow-origin|cache-control):'
```

Expected redirect mappings from `atlas/build.cjs`:
- `/ui` → `/browse` (`301`)
- `/saved` → `/collections` (`301`)
- `/settings` → `/` (`301`)
- `/composition/<lowercase-id>` → `/composition/<UPPERCASE-ID>` (`301`)
- Retired composition IDs → curated 36 target IDs (`301`)
- `/ui/:id` and `/a/:id` → `/p/:id` (`301`)

## 5. Rollback Procedure

If any post-deploy check fails:

1. Record the failing URL, HTTP status, and deployment ID.
2. Open **Cloudflare Dashboard → Workers & Pages → `fragmenta` → Deployments**, locate the previous verified production deployment ID recorded in Section 3, and click **Rollback to this deployment** (or re-checkout the previous verified `main` SHA, run `npm ci && npm run build`, and re-run `npx wrangler pages deploy dist --project-name=fragmenta --branch=main`).
3. Re-run the Section 4 smoke check to confirm recovery.
