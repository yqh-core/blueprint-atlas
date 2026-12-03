# Cloudflare Workers Builds — release setup

Updated: 2026-12-03

## Hosting decision

The live Blueprint Atlas project is a **Cloudflare Worker connected to GitHub Workers Builds**, not a Cloudflare Pages project. Its confirmed deployment target is:

- Worker: `blueprint-atlas`
- Repository: `yqh-core/blueprint-atlas`
- Production branch: `main`
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Root directory: `/`
- Current URL: `https://blueprint-atlas.yqhgry.workers.dev`

Keep this workflow. Do not create a second Pages project or switch to Direct Upload.

## Source of truth

- Workers Builds settings (Git repository, branch, build/deploy commands, root directory and build-time variables) are managed by Cloudflare under Worker → Settings → Build.
- Worker runtime/static-asset configuration is committed in `wrangler.jsonc`.
- `wrangler.jsonc` explicitly deploys `./dist`, not the repository root, and points `main` to the small root-level `worker.js` pass-through handler. The handler uses the `ASSETS` binding for unmatched paths; matched static files are served directly by Cloudflare.
- `npm run build` creates all HTML, demo, Markdown, LLM catalogue, sitemap, robots and build-provenance files in `dist/`.

The explicit `assets.directory: "./dist"` setting is important. The repository root contains source files and runnable demo folders, but generated SEO and catalogue endpoints exist only in `dist/`.

## Build-time URL and preview behaviour

Workers Builds injects `WORKERS_CI`, `WORKERS_CI_BRANCH` and `WORKERS_CI_COMMIT_SHA`.

- If `SITE_URL` is configured, the build uses it as the canonical origin.
- If `SITE_URL` is absent in Workers Builds, production falls back to `https://blueprint-atlas.yqhgry.workers.dev`.
- When a non-main `WORKERS_CI_BRANCH` is present, generated public pages receive `noindex,follow` and preview `robots.txt` disallows crawling.
- If a custom production domain is added later, set `SITE_URL` in Workers Builds to that stable origin and redeploy.

Every build writes `BUILD-INFO.txt` with its source commit and branch. The deployed smoke test reads this file so the running artifact can be tied back to a source revision.

## Verification

Run the focused production check from GitHub Actions:

```bash
npm run smoke:deployed -- https://blueprint-atlas.yqhgry.workers.dev
```

It verifies the homepage, methodology, four runnable demos, four manifests, four crawlable detail pages, 12 Markdown records, `llms.txt`, `llms-full.txt`, sitemap, robots and build metadata (31 routes total), plus canonical URLs and same-origin iframe security headers.

The full repository CI remains the code-quality gate. The deployed smoke is a separate production HTTP check; a successful build or a Cloudflare `Ready` status alone is not proof that all generated files are being served.

## 2026-12-03 deployment diagnosis

The first live check returned 200 for the homepage, methodology, four demos and four manifests (10 of the original 30 checks). Generated detail pages, Markdown exports, LLM files and sitemap returned 404; canonical links and robots output also did not match production expectations.

The source build script generates these missing endpoints under `dist/`, while the repository root contains the homepage and runnable demo folders. The response pattern therefore points to the Worker serving source-root assets rather than the generated `dist/` output. Missing `SITE_URL` also explains the absent production canonicals and sitemap.

The remediation is to make the static asset directory explicit in Wrangler configuration and provide a deterministic Workers Builds canonical-origin fallback. Do not mark the deployment accepted until the new production build passes the 31-route smoke check and its `BUILD-INFO.txt` source revision is recorded.

## Release discipline

- Merge one coherent deployment fix only after GitHub CI passes.
- Let Workers Builds deploy `main`; do not trigger a second manual deployment.
- Run one focused online smoke after the production build completes.
- Record the exact source commit, URL, route count and failures in the progress log.
- Do not claim production readiness, external reuse rights or commercial demand without separate evidence.

## Official Cloudflare references

- https://developers.cloudflare.com/workers/ci-cd/builds/configuration/
- https://developers.cloudflare.com/workers/static-assets/
- https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/
- https://developers.cloudflare.com/workers/previews/
