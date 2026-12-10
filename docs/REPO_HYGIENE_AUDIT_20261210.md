# Repository Hygiene Audit — 2026-12-10

- **Repository**: `Josh-Temple/Fragmenta`
- **Audit Date**: 2026-12-10 (JST)
- **Base `main` Commit**: `8d2d247` (post PR #93 merge: `feat(poses): Phase 2 Pose & Gesture Atlas`)
- **Mode**: **Read-only audit** — no PRs were closed and no remote branches were deleted during this audit.

## Executive Summary

| Resource | Total | Keep / Merge | Safe to Close / Delete |
| --- | ---: | ---: | ---: |
| Open Pull Requests (pre-swarm) | 16 | 1 (`#90` Dependabot) | 15 (14 superseded/obsolete + 1 completed Draft test `#77`) |
| Remote Branches (pre-swarm) | 93 | 2 (`main`, `#90` head) | 91 (49 merged + 11 closed + 16 orphan + 15 stale open PR heads) |

> **Active Swarm Guardrail**: Any newly opened 2026-12-10 swarm PRs (such as `feat/visual-polish-and-deploy-guide` and sibling worker branches) are **Keep / Merge** and must **not** be deleted by cleanup scripts.

---

## 1. Open Pull Requests Audit (16 PRs)

| PR | Head Branch | Base | Draft | CI Status | Classification | Rationale |
| ---: | --- | --- | :---: | --- | --- | --- |
| **#90** | `dependabot/npm_and_yarn/npm-minor-patch-376853fefd` | `main` | No | PASS (`build`, `audit`, `glass-tilt`) | **(b) Keep / Merge** | Clean Dependabot minor/patch bump (5 packages: `react-router-dom` 7.18.7, `@types/react` 19.3.3, `@vitejs/plugin-react` 6.3.1, `postcss` 8.5.34, `vite` 8.4.1). `MERGEABLE` / `CLEAN`. |
| **#77** | `test/antigravity-remote-verification-20261128` | `main` | Yes | PASS (`build`, `audit`, `glass-tilt`) | **(a) Safe to close** *(optional salvage)* | Nov 28 Antigravity Remote Agents verification test (`AGENTS.md` only, 54 lines). Test complete; close PR or extract `AGENTS.md` into a dedicated docs PR if wanted. |
| **#73** | `design/20261125-site-examples` | `integration/20261114-composition-motion-fa00-b6fb` | No | PASS (Nov 25), `CONFLICTING` | **(a) Safe to close** | Base `#65` already merged (2026-11-29); superseded by Visual Atlas v4 (`#75`, `#76`) and Composition Atlas v2 (`#79`–`#87`). |
| **#43** | `integrate/20261030-styles-guides-locale` | `improve/20261030-pattern-selection-guides` | Yes | FAIL | **(a) Safe to close** | Oct 30 draft integration; superseded by `#44`, `#65`, `#75`. |
| **#42** | `improve/20261030-pattern-selection-guides` | `improve/20261029-styles24-postrelease` | Yes | FAIL | **(a) Safe to close** | Oct 29 draft pattern guides; superseded by `#65`, `#88`, `#89`. |
| **#41** | `improve/20261029-styles24-postrelease` | `main` | Yes | FAIL | **(a) Safe to close** | Oct 29 24-style recipes draft; superseded by `#44` (`feat/20261031-site-motion-styles24`) and `#75`. |
| **#39** | `feature/20261028-locale-draft` | `main` | Yes | FAIL | **(a) Safe to close** | Oct 28 bilingual locale draft; superseded by Japanese-first v4 (`#74`, `#75`) and AI English prompt schema (`#91`–`#93`). |
| **#37** | `integrate/20261027-styles24-art-mix-e` | `main` | Yes | FAIL | **(a) Safe to close** | Oct 27 24-style E acceptance draft; superseded by `#44`. |
| **#35** | `worker-a/20261027-design-styles-art-direction-24` | `main` | Yes | FAIL | **(a) Safe to close** | Oct 27 Worker A draft; superseded by `#44`. |
| **#34** | `wave-20261027-design-styles-b-ai-mix` | `main` | Yes | FAIL | **(a) Safe to close** | Oct 27 Worker B draft; superseded by `#44`. |
| **#22** | `test/postrelease-18-pattern-acceptance-20261019` | `main` | Yes | FAIL | **(a) Safe to close** | Oct 19 18-pattern smoke draft; superseded by merged `#23`. |
| **#19** | `review/fragmenta-rights-copy-ux-20261018` | `integration/fragmenta-release-candidate-20261014` | Yes | FAIL | **(a) Safe to close** | Base `#18` merged; superseded by `#21`, `#88`, `#89`. |
| **#16** | `fix/pr-audit-coverage-and-readonly-ci-20261013` | `integration/reliability-release-closure-20261009` | Yes | `audit` FAIL | **(a) Safe to close** | Base `#11` merged; superseded by `#54`. |
| **#15** | `docs/scoped-pattern-reuse-policy-proposal-20261013` | `integration/reliability-release-closure-20261009` | Yes | PASS (Oct 14) | **(a) Safe to close** | Base `#11` merged; MIT-scoped licensing shipped in `#88` and `#89`. |
| **#9** | `integration/phase1-reliability-20261009` | `main` | Yes | PASS (Oct 8) | **(a) Safe to close** | Oct 8 Phase 1 reliability candidate; superseded by merged `#11`. |
| **#7** | `fix/phase1-pattern-artifact-reliability-20261009` | `main` | No | PASS (Oct 8) | **(a) Safe to close** | Oct 8 Phase 1 C artifact repair; superseded by merged `#11`. |

---

## 2. Remote Branches Audit (93 Branches)

### (b) Keep (2 branches + active 2026-12-10 swarm branches)
- `main` — default production branch (`8d2d247`)
- `dependabot/npm_and_yarn/npm-minor-patch-376853fefd` — head of PR `#90` (delete after merging `#90`)

### (a) Safe to Delete — 49 Already-Merged PR Branches
`chore/night-review-maintenance-20261113` (#51), `chore/repo-hygiene-20261113` (#54), `chore/vercel-production-deployment` (#2), `ci/production-browser-smoke` (#4), `dependabot/github_actions/actions/setup-node-7` (#57), `design/20261126-visual-atlas-v4` (#75), `docs/research-mesh-content-plan-20261024` (#26), `feat/20261031-site-motion-styles24` (#44), `feat/composition-atlas-v2-phase1` (#79), `feat/composition-atlas-v2-phase2a` (#80), `feat/composition-atlas-v2-phase2b` (#81), `feat/composition-atlas-v2-phase2c` (#82), `feat/composition-atlas-v2-phase3` (#83), `feat/design-atlas-layouts-and-mix-20261027` (#33), `feat/design-styles-atlas-22-20261027` (#31), `feat/pattern-usage-guide-20261011` (#14), `feat/pattern-workbench` (#88), `feat/style-compare-collapse-and-svg-polish` (#87), `feat/ten-practical-patterns-20261019` (#20), `feat/v4-architectural-refinement` (#76), `feature/20261031-knowledge-base-ui` (#46), `feature/20261103-composition-guides-24` (#49), `feature/20261114-knowledge-accessibility-sources` (#66), `feature/20261114-knowledge-design-history-sources` (#68), `feature/20261114-knowledge-design-systems-sources` (#67), `feature/20261114-knowledge-information-sources` (#69), `feature/generalize-pattern-gallery` (#1), `fix/20261102-knowledge-browser-ci` (#47), `fix/chromium-smoke-startup-retry` (#5), `fix/composition-atlas-v2-polish` (#85), `fix/composition-theme-svg-ux` (#86), `fix/dev-server-loopback-20261113` (#53), `fix/phase1-product-truthfulness-20261009` (#6), `fix/postcss-advisories-20261010` (#13), `fix/public-review-ja-navigation` (#74), `fix/runtime-entry-browser-smoke` (#3), `fix/strict-typescript-japanese-lang-20261113` (#64), `fix/typescript7-react-types-20261113` (#63), `fix/vite-6.4.6` (#50), `improve/20261029-working-design-tools-discovery` (#40), `improve/20261122-search-and-sources` (#71), `integration/20261114-composition-motion-fa00-b6fb` (#65), `integration/fragmenta-postrelease-18-acceptance-20261020` (#23), `integration/fragmenta-release-candidate-20261014` (#18), `integration/reliability-release-closure-20261009` (#11), `integration/upcoming24-patterns-tools-20261026` (#30), `ops/20261027-controlled-deployments` (#36), `review/postrelease-18-rights-copy-20261019` (#21), `test/glass-tilt-hydrated-on-reconciled-20261009` (#12).

### (a) Safe to Delete — 11 Closed (Unmerged) PR Branches
`chore/lockfile-patch-refresh-20261113` (#62), `dependabot/npm_and_yarn/types/node-26.6.6` (#59), `experiment/morph-canvas-isolated-20261025` (#27), `experiment/tsconfig-strict-measure-20261113` (#52), `feat/design-atlas-mixing-20261027` (#32), `feat/planned-patterns-12-catalog-20261021` (#24), `feat/planned-utility-tools-12-20261026` (#29), `feature/morph-scaffold-20261023` (#25), `fix/phase1-build-reproducibility-20261009` (#8), `fix/tailwind4-dependency-remediation-20261013` (#17), `integration/upcoming12-post-pr26-e-20261025` (#28).

### (a) Safe to Delete — 16 Orphan Branches (No PR, Oct–Nov Experiments)
`content/20261031-linked-ideas-catalog`, `feature/20261104-composition-a-actual-svg-editorial`, `feature/20261104-composition-a-editorial`, `feature/20261104-composition-b-actual-svg-sample-v3`, `feature/20261104-composition-b-visual`, `feature/20261104-composition-b-visual-v2`, `feature/20261104-composition-c-browser-acceptance`, `feature/20261104-composition-c-discovery-audit`, `feature/20261105-composition-a-svg-editorial`, `feature/20261105-composition-c-fullpage-react-evidence`, `feature/20261105-composition-c-react-evidence`, `feature/20261106-composition-c-real-input-acceptance`, `feature/20261106-composition-c-wave7-offline-capture`, `feature/20261106-composition-e-acceptance-staging`, `feature/20261106-composition-wave7-b-diagrams`, `test/glass-tilt-hydrated-20261009`.

### (a) Safe to Delete — 15 Stale Open PR Branches (After Closing PRs)
The head branches of PRs `#7`, `#9`, `#15`, `#16`, `#19`, `#22`, `#34`, `#35`, `#37`, `#39`, `#41`, `#42`, `#43`, `#73`, and `#77` (using `--delete-branch` when closing).

---

## 3. Ready-to-Run `gh` Cleanup Commands

> Review before running. Commands are split into explicit phases so you can execute selectively.

### Step 1: Merge clean Dependabot PR #90

```bash
gh pr merge 90 -R Josh-Temple/Fragmenta --squash --delete-branch
```

### Step 2: Close 14 superseded open PRs (and delete their branches)

```bash
for pr in 73 43 42 41 39 37 35 34 22 19 16 15 9 7; do
  gh pr close "$pr" -R Josh-Temple/Fragmenta \
    --comment "Superseded by merged PRs through #93; closing during 2026-12-10 repository hygiene cleanup." \
    --delete-branch
done
```

Optional — close completed Draft verification PR `#77` (omit if you plan to salvage `AGENTS.md`):

```bash
gh pr close 77 -R Josh-Temple/Fragmenta \
  --comment "Antigravity Remote Agents verification complete; closing Draft test PR." \
  --delete-branch
```

### Step 3: Delete 76 already-merged, closed, and orphan remote branches

```bash
for br in \
  chore/night-review-maintenance-20261113 \
  chore/repo-hygiene-20261113 \
  chore/vercel-production-deployment \
  ci/production-browser-smoke \
  dependabot/github_actions/actions/setup-node-7 \
  design/20261126-visual-atlas-v4 \
  docs/research-mesh-content-plan-20261024 \
  feat/20261031-site-motion-styles24 \
  feat/composition-atlas-v2-phase1 \
  feat/composition-atlas-v2-phase2a \
  feat/composition-atlas-v2-phase2b \
  feat/composition-atlas-v2-phase2c \
  feat/composition-atlas-v2-phase3 \
  feat/design-atlas-layouts-and-mix-20261027 \
  feat/design-styles-atlas-22-20261027 \
  feat/pattern-usage-guide-20261011 \
  feat/pattern-workbench \
  feat/style-compare-collapse-and-svg-polish \
  feat/ten-practical-patterns-20261019 \
  feat/v4-architectural-refinement \
  feature/20261031-knowledge-base-ui \
  feature/20261103-composition-guides-24 \
  feature/20261114-knowledge-accessibility-sources \
  feature/20261114-knowledge-design-history-sources \
  feature/20261114-knowledge-design-systems-sources \
  feature/20261114-knowledge-information-sources \
  feature/generalize-pattern-gallery \
  fix/20261102-knowledge-browser-ci \
  fix/chromium-smoke-startup-retry \
  fix/composition-atlas-v2-polish \
  fix/composition-theme-svg-ux \
  fix/dev-server-loopback-20261113 \
  fix/phase1-product-truthfulness-20261009 \
  fix/postcss-advisories-20261010 \
  fix/public-review-ja-navigation \
  fix/runtime-entry-browser-smoke \
  fix/strict-typescript-japanese-lang-20261113 \
  fix/typescript7-react-types-20261113 \
  fix/vite-6.4.6 \
  improve/20261029-working-design-tools-discovery \
  improve/20261122-search-and-sources \
  integration/20261114-composition-motion-fa00-b6fb \
  integration/fragmenta-postrelease-18-acceptance-20261020 \
  integration/fragmenta-release-candidate-20261014 \
  integration/reliability-release-closure-20261009 \
  integration/upcoming24-patterns-tools-20261026 \
  ops/20261027-controlled-deployments \
  review/postrelease-18-rights-copy-ux-20261019 \
  test/glass-tilt-hydrated-on-reconciled-20261009 \
  chore/lockfile-patch-refresh-20261113 \
  dependabot/npm_and_yarn/types/node-26.6.6 \
  experiment/morph-canvas-isolated-20261025 \
  experiment/tsconfig-strict-measure-20261113 \
  feat/design-atlas-mixing-20261027 \
  feat/planned-patterns-12-catalog-20261021 \
  feat/planned-utility-tools-12-20261026 \
  feature/morph-scaffold-20261023 \
  fix/phase1-build-reproducibility-20261009 \
  fix/tailwind4-dependency-remediation-20261013 \
  integration/upcoming12-post-pr26-e-20261025 \
  content/20261031-linked-ideas-catalog \
  feature/20261104-composition-a-actual-svg-editorial \
  feature/20261104-composition-a-editorial \
  feature/20261104-composition-b-actual-svg-sample-v3 \
  feature/20261104-composition-b-visual \
  feature/20261104-composition-b-visual-v2 \
  feature/20261104-composition-c-browser-acceptance \
  feature/20261104-composition-c-discovery-audit \
  feature/20261105-composition-a-svg-editorial \
  feature/20261105-composition-c-fullpage-react-evidence \
  feature/20261105-composition-c-react-evidence \
  feature/20261106-composition-c-real-input-acceptance \
  feature/20261106-composition-c-wave7-offline-capture \
  feature/20261106-composition-e-acceptance-staging \
  feature/20261106-composition-wave7-b-diagrams \
  test/glass-tilt-hydrated-20261009
do
  gh api -X DELETE "repos/Josh-Temple/Fragmenta/git/refs/heads/${br}"
done
```
