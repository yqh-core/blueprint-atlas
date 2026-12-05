# Cloudflare Workers Builds — release setup

Updated: 2026-12-06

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


## Pull request Preview acceptance — Workers Builds

The PR acceptance workflow does not deploy production. It resolves the Cloudflare deployment attached to the **exact PR head SHA**, then runs the HTTP/CSP/canonical/sitemap/robots smoke against that immutable `workers.dev` deployment URL.

The resolver is intentionally two-stage:

1. Read GitHub Check Runs for the exact SHA and wait for the latest `Workers Builds: ...` check to become `completed/success`.
2. Only after that check succeeds, read the PR comments until Cloudflare publishes a `workers.dev` URL whose embedded commit hash exactly matches the expected SHA. Never accept a URL from an earlier branch revision or the production hostname.

This ordering is required because Cloudflare can finish the Worker deployment and update its PR comment after the build check has completed. The previous six-minute comment-only poll expired about 38 seconds before the exact-SHA deployment comment was updated, even though the comment then contained a valid immutable deployment URL.

### Dashboard prerequisites

Verify these settings in Cloudflare Worker → Settings → Build → Branch control:

- Preview Builds are enabled for non-production branches.
- The Preview command is `npx wrangler preview` (Worker Previews requires Wrangler 4.135.0 or later).
- At least one Preview host is enabled: `workers.dev` Preview URLs or a custom domain configured for Preview traffic.
- The Preview host is reachable by the repository's remote smoke runner. Preview URLs are public by default unless Cloudflare Access is configured.

The committed `wrangler.jsonc` contains `"previews": {}`. Cloudflare documents this as valid when there are no Preview-specific variables or bindings. It is not a substitute for enabling a Preview hostname in the dashboard. Do not add undocumented configuration keys or change production `npx wrangler deploy` settings to compensate for a missing Preview host.

Official references (checked 2026-12-06):
- https://developers.cloudflare.com/workers/previews/
- https://developers.cloudflare.com/workers/previews/configuration/
- https://developers.cloudflare.com/workers/ci-cd/builds/build-branches/
- https://developers.cloudflare.com/workers/ci-cd/builds/troubleshoot/
- https://developers.cloudflare.com/workers/previews/examples/

## Preferred exact-SHA Preview URL resolution through Workers Builds API

The Preview Smoke workflow first waits for the GitHub Check Run named `Workers Builds: blueprint-atlas` for the exact PR head SHA. Its `details_url` includes the Cloudflare Build UUID and account ID. The workflow then calls Cloudflare's documented Get Build endpoint:

`GET /client/v4/accounts/{account_id}/builds/builds/{build_uuid}`

The resolver accepts `preview_url` only when the API response's commit SHA and Build UUID match the expected Check Run, `build_outcome` is `success`, and the URL is HTTPS and not the production Worker hostname. This avoids relying on delayed Cloudflare PR-comment updates. If the API token is unavailable, the resolver falls back to Cloudflare's PR comment but still requires the exact 40-character commit SHA.

### GitHub Actions secret

For deterministic Preview URL lookup, add a repository Actions secret named `CLOUDFLARE_API_TOKEN` containing a **user-scoped** Cloudflare API token. Cloudflare's current Builds API documentation requires these account permissions:

- `Workers Builds Configuration: Edit`
- `Workers Scripts: Read`

Scope the token's Account Resources to the account that owns the Blueprint Atlas Worker. Do not use the separate Worker Build Token UUID as this API credential; it is only for the build system to deploy the Worker. The Preview job reads the secret without printing or persisting it. The account ID and Build UUID are derived from the authenticated Check Run's Cloudflare details URL.

If this secret is not configured, exact-SHA PR-comment fallback remains active; the workflow fails closed when Cloudflare has not published a matching Preview URL. No guessed host or previous deployment URL is accepted.

Official references (checked 2026-12-06):
- https://developers.cloudflare.com/workers/ci-cd/builds/api-reference/
- https://developers.cloudflare.com/api/resources/workers/subresources/builds/methods/get/