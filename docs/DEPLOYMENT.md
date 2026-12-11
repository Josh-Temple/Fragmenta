# Deployment

[Fragmenta production](https://fragmenta-6ke.pages.dev/) is public on Cloudflare Pages. The Pages project is `fragmenta`, and its production branch is `main`. [GitHub](https://github.com/Josh-Temple/Fragmenta) hosts the source, pull requests, and CI.

## Build and review

Check out the exact candidate SHA in a clean working tree using Node.js 22.

```sh
npm ci
npm run build
npm run preview
```

The build runs the repository's validation scripts and writes the static site to `dist/`. Review key interactions in the built site on desktop and mobile. GitHub CI also runs browser smoke tests.

The build generates the sitemap, canonical HTML, machine-readable catalog, and Cloudflare Pages redirects in `dist/`. Clean URLs such as `/p/:id` and legacy hash URLs are supported. Upload the entire directory to preserve redirects and assets.

## Manual production release

Follow the [deployment policy](DEPLOYMENT_POLICY.md) before uploading. The Pages project uses Direct Upload and has no Git source connected.

1. Verify the current Pages project and production branch, the approved SHA, and the previous successful production deployment for rollback.
2. Select **Deploy Cloudflare Pages** on main and supply the approved full SHA as `approved_sha`. The manual workflow rejects a mismatch, rebuilds, runs browser acceptance, excludes fixtures and fails if credentials are unavailable. A green build alone does not establish a live release. For a CLI upload, use a clean checkout of that same approved SHA, run the same checks, move `dist/pattern-fixtures` outside the release directory, and use the project account.

   ```sh
   npx wrangler pages deploy dist --project-name fragmenta --branch main --commit-hash "$(git rev-parse HEAD)"
   ```

3. Check that Pages reports a successful production deployment with the approved SHA. Open the public alias and verify the home page, a direct detail URL, and the sitemap. Record the deployment ID and results.

Cloudflare's [Direct Upload documentation](https://developers.cloudflare.com/pages/get-started/direct-upload/) covers deployment from the CLI and dashboard.
