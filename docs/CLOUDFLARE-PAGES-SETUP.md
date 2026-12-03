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
| Build command | npm run build |
| Build output directory | dist |
| Environment variable | NODE_VERSION = 22 |
| Environment variable | SITE_URL = canonical origin (set after the first Pages URL is created; see below) |

6. Enable preview deployments for pull requests and feature branches.
7. Complete the initial deployment and record the generated Pages URL in the project handoff.
8. Add a custom domain only after the generated Pages URL passes the smoke checks and DNS is ready.

## Why this build command

Use `npm run build` on Cloudflare Pages. The repository's build script assembles the static site and generated blueprint detail routes into `dist`; this is the only output Pages needs to publish.

GitHub Actions is the quality gate and already runs the complete `npm run check` suite, package ZIP/SHA verification, clean Registry installation and Playwright Chromium acceptance before merge. Running that same full suite again inside every Pages preview deployment would duplicate work without adding a new test environment. Keep the deployment build small and deterministic; use the repository's `npm run smoke:deployed` command after the first production deployment and after meaningful production releases.

Cloudflare's current Pages build documentation lists `npm run build` and `dist` for Vite projects. Git integration also creates preview deployments for pull requests and branch pushes, so continue to send one coherent product batch per push rather than triggering previews for each tiny edit.

Official references:
- https://developers.cloudflare.com/pages/configuration/build-configuration/
- https://developers.cloudflare.com/pages/configuration/git-integration/
- https://developers.cloudflare.com/pages/configuration/preview-deployments/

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


## Canonical origin, sitemap and preview indexing

After the first Pages deployment generates its URL, set the Pages environment variable `SITE_URL` to the canonical site origin (scheme + hostname only, no trailing slash or path). Use the generated `https://<project>.pages.dev` origin initially if no custom domain is ready. When a custom domain is attached, change `SITE_URL` to that canonical origin and redeploy.

Set `SITE_URL` in both Production and Preview environments. For previews, the Pages-provided `CF_PAGES_BRANCH` value causes the build to:
- retain canonical links pointing to the production origin;
- add `noindex,follow` to public HTML routes;
- generate a `robots.txt` that disallows crawling of the preview deployment.

For the production branch `main`, the build generates:
- canonical URLs for the homepage, methodology page and all blueprint detail pages;
- a sitemap containing the homepage, methodology page and the four automated-verified detail pages only (concept briefs remain noindex and are excluded);
- a production `robots.txt` that allows crawling and references the canonical sitemap.

Do not set `SITE_URL` to the unique preview deployment URL. That URL changes per preview and would create unstable canonical URLs. Use the stable production origin in both environments.

## Same-origin live demo embedding

Blueprint detail pages embed the runnable package route in an iframe. The global Pages headers therefore use `X-Frame-Options: SAMEORIGIN` and CSP `frame-ancestors 'self'`. This permits the Atlas detail page to embed its own demo while continuing to block cross-origin framing. Do not restore `DENY` or `frame-ancestors 'none'` globally; those policies silently break the embedded demo.

The deployed smoke now checks 30 routes: homepage, methodology, four demos, four manifests, four crawlable detail pages, sitemap, robots, `/llms.txt`, `/llms-full.txt` and all 12 per-blueprint Markdown endpoints. It also checks each canonical URL, the six-entry sitemap, the production robots directive and same-origin frame headers.
