# Blueprint Atlas custom-domain migration

**Canonical hostname:** https://blueprint.digdevbox.com  
**Worker:** `blueprint-atlas`  
**Legacy endpoint:** https://blueprint-atlas.yqhgry.workers.dev

## Repository changes

- `wrangler.jsonc` declares `blueprint.digdevbox.com` as a Cloudflare Worker Custom Domain.
- Build-time canonical URLs, Open Graph URLs, generated machine-readable catalogue links, sitemap and the production `robots.txt` Sitemap directive use the canonical hostname.
- Production online smoke and Preview canonical-origin expectations use the canonical hostname.
- The legacy `workers.dev` endpoint is enabled explicitly via `workers_dev: true` and has now passed post-build exact-source production acceptance. It is an operational rollback/diagnostic hostname, not the canonical hostname. The earlier PR #92 error 1042 is historical and was resolved by PR #94.

## Cloudflare activation prerequisites

1. Confirm `digdevbox.com` is an **Active** Cloudflare zone in the same account used by the `blueprint-atlas` Worker deployment.
2. In DNS, check that `blueprint.digdevbox.com` does not already have a conflicting CNAME or an unrelated Worker/Route binding. Do not delete an existing record until its owner and purpose are understood.
3. Cloudflare Custom Domains require an active zone and a Worker. Wrangler's `routes[].custom_domain=true` declaration lets `wrangler deploy` create the DNS record and certificate. To retain the `workers.dev` alias at the same time, set the top-level `workers_dev: true` explicitly; with `routes` present and the setting omitted, Wrangler infers `false`. Do not create a placeholder CNAME or manually guess a target. To publish Git PR Preview URLs on `workers.dev` as well, set top-level `preview_urls: true` explicitly. Preview URLs are a separate toggle from the production `workers.dev` route; omitting this field does not necessarily re-enable a previously disabled Preview URL setting. Confirm that the Worker has at least one Preview host enabled.
4. Deploy the merged main revision using the repository's established Cloudflare Worker deployment path, or run the pinned Wrangler version from an authenticated environment with the correct Cloudflare account selected.
5. Wait for the Custom Domain and TLS certificate to become Active before announcing the hostname.

Cloudflare documentation: [Custom Domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) and [Wrangler configuration](https://developers.cloudflare.com/workers/wrangler/configuration/).

## Production acceptance

Run the existing online deployment acceptance against the exact deployed main SHA. It must verify:

- `https://blueprint.digdevbox.com/` returns the current deployed `BUILD-INFO.txt` source SHA.
- All product, comparison, demo, Markdown, registry, asset and metadata routes return expected status/content types.
- Canonical tags and sitemap `<loc>` entries use only `https://blueprint.digdevbox.com`.
- `robots.txt` allows production crawling and advertises `https://blueprint.digdevbox.com/sitemap.xml`.
- Same-origin demo iframe and CSP/frame headers remain valid.
- The old `workers.dev` endpoint must return HTTPS successfully and its `BUILD-INFO.txt` must match the same deployed source SHA. Verify its expected routes before declaring the rollback endpoint restored; it must not be emitted in canonical metadata or the sitemap.

Then add the canonical URL as a Domain property in Google Search Console (or verify the existing DNS-based domain property), submit `https://blueprint.digdevbox.com/sitemap.xml`, and monitor indexing/canonical selection. Do not use Google's Change of Address tool: this is a hostname move within the same registered domain family, not a move to a new domain property requiring that tool.

## Rollback

If the custom hostname fails production acceptance, restore the prior `workers.dev` canonical origin in the build/smoke configuration and remove the Custom Domain declaration only in a reviewed follow-up. Keep the last known-good Worker deployment intact. Do not point the canonical hostname at an unrelated origin or remove the legacy endpoint before the new hostname is stable.

## Status discipline

A merged Wrangler declaration is not proof that DNS, TLS, deployment or indexing has completed. Record the exact merged SHA, Cloudflare deployment status, custom-domain status, live smoke run and Search Console sitemap submission separately. Never describe the hostname as live until HTTPS and exact-source production smoke pass.


## 2026-12-06 — Post-PR #92 observed status

- Canonical custom domain: `https://blueprint.digdevbox.com`; user-confirmed Active with HTTPS.
- Production source revision: `1cff9484a7dc3deb9589611370fc45cec6258e34`, exact match in `BUILD-INFO.txt`.
- Production Smoke recorded 80/81 routes. The only mismatch was Cloudflare clean-URL handling of Fieldnote's `.html` path: HTTP 307 to the extensionless path, which returns HTTP 200. The page itself is available; the prior Smoke route table incorrectly expected HTTP 200 from the `.html` URL.
- Legacy `workers.dev`: user observed error 1042 after the PR #92 deployment. The Wrangler config had `routes[].custom_domain=true` but omitted `workers_dev`; this runbook does not claim that alias is currently usable.
- The follow-up repair keeps the canonical Custom Domain and explicitly enables `workers_dev: true`. Production restoration remains pending until exact-source Smoke passes on both hostnames.


## 2026-12-06 — Explicit Preview URL configuration

- PR #94's first exact-head Cloudflare Build succeeded, but the Cloudflare GitHub comment reported `No Preview URL was reported` and `Preview URL unavailable`. The remote Preview Smoke therefore had no URL to test.
- Cloudflare documents the production `workers.dev` route and Preview URLs as separate settings. This Worker now sets both top-level `workers_dev: true` and `preview_urls: true`; the latter explicitly enables the `workers.dev` Preview URLs used by the PR Preview workflow.
- The 150-second exact-SHA bot-comment fallback addresses late comments only. It does not substitute for an enabled Preview host. Acceptance still requires Cloudflare to report a safe HTTPS Preview URL and the remote smoke to pass.

## 2026-12-06 — Automated dual-host acceptance

The main custom hostname is canonical; the legacy `workers.dev` endpoint is recovery-only and must emit canonical tags and Sitemap URLs pointing to the custom hostname. The production online Smoke now has two independent stages:

1. `DEPLOY_SMOKE_MODE=production npm run smoke:deployed -- https://blueprint.digdevbox.com`
2. `DEPLOY_SMOKE_MODE=alias PRODUCTION_ORIGIN=https://blueprint.digdevbox.com npm run smoke:deployed -- https://blueprint-atlas.yqhgry.workers.dev`

Both stages enforce the exact deployed source SHA when the push changes runtime inputs, all expected routes and content types, canonical pages, sitemap, robots and same-origin demo policy. The alias stage additionally confirms the `workers.dev` hostname does not leak into canonical metadata.


## 2026-12-06 — Final post-build dual-host acceptance

- PR #94 merged as `20619980d59b309ffe6bbb880900bf9b000d0a7e` and applied `workers_dev: true` plus `preview_urls: true` through the Cloudflare Worker build.
- PR #95 merged as `26d54ef1a34d4ba3eb6adf5b2b7ee8110218abf9` and added an independent alias Smoke mode, production dual-host workflow, exact SHA resolution and Preview-scope regression.
- Cloudflare Workers Build for PR #95 main commit succeeded (Build UUID `875ffc56-cd98-472e-8db3-e19f973de60c`).
- Online Deployment Acceptance Run `47659998913`, attempt 2, ran after that Build completed and passed on both production hosts.
- Exact deployed source SHA on both hosts: `26d54ef1a34d4ba3eb6adf5b2b7ee8110218abf9`.
- `https://blueprint.digdevbox.com`: 81/81 routes passed, with production canonical URLs, sitemap, crawlable robots policy, CSP/frame headers and Fieldnote extensionless URL / `.html` redirect.
- `https://blueprint-atlas.yqhgry.workers.dev`: 81/81 routes passed against the same SHA; canonical pages and sitemap still point only to `https://blueprint.digdevbox.com`.
- The legacy alias is restored and operational as a rollback/diagnostic hostname. Do not use it in canonical metadata, Sitemap URLs or Google Search Console as the canonical property.
- No manual DNS change was required. No Search Console submission or indexing claim is made.
