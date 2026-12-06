# Blueprint Atlas custom-domain migration

**Canonical hostname:** https://blueprint.digdevbox.com  
**Worker:** `blueprint-atlas`  
**Legacy endpoint:** https://blueprint-atlas.yqhgry.workers.dev

## Repository changes

- `wrangler.jsonc` declares `blueprint.digdevbox.com` as a Cloudflare Worker Custom Domain.
- Build-time canonical URLs, Open Graph URLs, generated machine-readable catalogue links, sitemap and the production `robots.txt` Sitemap directive use the canonical hostname.
- Production online smoke and Preview canonical-origin expectations use the canonical hostname.
- The legacy `workers.dev` endpoint is intentionally retained during the migration window for rollback and diagnosis. It is not the canonical hostname and should not be submitted as the preferred sitemap property.

## Cloudflare activation prerequisites

1. Confirm `digdevbox.com` is an **Active** Cloudflare zone in the same account used by the `blueprint-atlas` Worker deployment.
2. In DNS, check that `blueprint.digdevbox.com` does not already have a conflicting CNAME or an unrelated Worker/Route binding. Do not delete an existing record until its owner and purpose are understood.
3. Cloudflare Custom Domains require an active zone and a Worker. Wrangler's `routes[].custom_domain=true` declaration lets `wrangler deploy` create the DNS record and certificate. Do not create a placeholder CNAME or manually guess a target.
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
- The old workers.dev endpoint still serves the same source during the rollback window, but it is not emitted in canonical metadata or the sitemap.

Then add the canonical URL as a Domain property in Google Search Console (or verify the existing DNS-based domain property), submit `https://blueprint.digdevbox.com/sitemap.xml`, and monitor indexing/canonical selection. Do not use Google's Change of Address tool: this is a hostname move within the same registered domain family, not a move to a new domain property requiring that tool.

## Rollback

If the custom hostname fails production acceptance, restore the prior `workers.dev` canonical origin in the build/smoke configuration and remove the Custom Domain declaration only in a reviewed follow-up. Keep the last known-good Worker deployment intact. Do not point the canonical hostname at an unrelated origin or remove the legacy endpoint before the new hostname is stable.

## Status discipline

A merged Wrangler declaration is not proof that DNS, TLS, deployment or indexing has completed. Record the exact merged SHA, Cloudflare deployment status, custom-domain status, live smoke run and Search Console sitemap submission separately. Never describe the hostname as live until HTTPS and exact-source production smoke pass.
