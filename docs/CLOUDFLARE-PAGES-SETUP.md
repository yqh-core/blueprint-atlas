# Cloudflare Pages — release setup

Updated: 2026-12-02

## Decision

Use **Cloudflare Pages Git integration**, not Direct Upload/Wrangler Direct Upload. This matches the project's static-site architecture and the existing Cloudflare-first hosting preference.

Cloudflare's current Pages documentation says Git integration provides automatic branch deployments, preview URLs for pull requests, and GitHub deployment status checks. It also warns that a Git-integrated Pages project cannot later be switched to Direct Upload. Choose the integration mode deliberately.

Official references:
- https://developers.cloudflare.com/pages/configuration/git-integration/
- https://developers.cloudflare.com/pages/configuration/git-integration/github-integration/
- https://developers.cloudflare.com/pages/get-started/git-integration/

## One-time dashboard setup

1. Open Cloudflare Dashboard → Workers & Pages.
2. Create a Pages application and choose **Connect to Git** (not Direct Upload).
3. Authorize/install the Cloudflare Workers & Pages GitHub App for the GitHub account that owns this repository. Restrict repository access to yqh-core/blueprint-atlas where possible.
4. Select repository: yqh-core/blueprint-atlas.
5. Configure build settings:

| Setting | Value |
|---|---|
| Framework preset | None |
| Production branch | main |
| Root directory | / |
| Build command | npm run check |
| Build output directory | dist |
| Environment variable | NODE_VERSION = 22 |

6. Enable preview deployments for pull requests and feature branches.
7. Complete the initial deployment and record the generated Pages URL in the project handoff.
8. Add a custom domain only after the generated Pages URL passes the smoke checks and DNS is ready.

## Why this build command

npm run check executes:
- Node syntax checks
- Node unit tests
- HTML/selector structure checks
- Static build into dist
- HTTP smoke checks for 15 routes, including JSON Workbench and Developer Tool Launch Kit pages and manifests
- Internal-document publication boundary checks

GitHub Actions additionally runs the Playwright Chromium package test and full-site browser regression. The merge process requires those checks to pass before code reaches main. Cloudflare Pages then rebuilds the merged main branch.

The Pages build does not need Python or Playwright; browser tests remain in GitHub Actions to keep the static deployment build lightweight and deterministic.

## Post-deployment verification

After Cloudflare publishes the site, run:

```bash
npm run smoke:deployed -- https://YOUR-PAGES-URL
```

The script checks:
- Homepage returns 200 and the Blueprint Atlas title.
- JSON Workbench live demo and manifest return 200 with automated-verified evidence.
- Developer Tool Launch Kit landing page, quickstart, pricing, changelog and manifest return 200 with automated-verified evidence.
- Build methodology page returns 200.
- Remote deployment uses HTTPS.

The script has Node unit tests for both successful and failing deployment responses.

## Release discipline

- Merge to main only after GitHub Actions CI passes.
- Cloudflare Pages Git integration will deploy main automatically; PR branches receive preview deployments.
- Verify the preview URL for significant UI changes before merging.
- After the first production deployment, run the deployed smoke test and record the exact URL, deployment commit and result in PROGRESS.md.
- If a deployment fails, keep the last successful deployment live and fix the cause before retrying.
- Do not add a Wrangler Direct Upload workflow to this repository; it conflicts with the selected Git integration mode.

## Current status

The repository now contains a post-deployment smoke command and this setup guide. A Cloudflare Pages project is not yet connected or verified from this session, so no production URL or deployment is claimed. The one-time Cloudflare dashboard connection and build-setting confirmation remain outstanding.
