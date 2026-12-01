# Fragmenta deployment policy

Fragmenta uses manual deployments of reviewed Git revisions to Cloudflare Pages. A commit, pull request, or merge starts the applicable GitHub checks. Production deployment requires separate user approval of the integrated change and exact release SHA.

- Review the built candidate locally with `npm run preview`. When a hosted preview is required, use a reviewed SHA on a non-production branch and confirm the preview's access controls before upload.
- Before a production upload, check the current Pages configuration, approved SHA, applicable CI results, and the previous successful production deployment. Record the build and deployment results.
- Keep the Pages project on Direct Upload with no Git source connected. Changes to the deployment policy require explicit approval.
- If production verification fails, record the failure and use the approved rollback procedure for the previously verified deployment.

See the [deployment guide](DEPLOYMENT.md) for the production URL, build, and upload commands.

The repository retains `vercel.json` for legacy Vercel integration safeguards. Its Git deployment setting applies to Vercel.
