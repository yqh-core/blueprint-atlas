# Open-source template reference and category expansion playbook

**Reviewed:** 2026-12-06  
**Project scope:** Blueprint Atlas only.

## 1. Commercial benchmark: VibeFather

The VibeFather template directory snapshot reviewed on 2026-12-06 displayed **423 templates**. Type counts included 177 Landing Pages, 58 E-commerce, 41 Portfolios, 29 Dashboards, 29 SaaS, 28 Interactive Explainers, 26 Interactive Toys, 25 Browser Games, 21 Mobile Apps and 20 Slide Decks. Other visible facets included 120 Lead Generation, 94 Showcasing Work, 93 Bookings & Reservations, 59 Fun & Play, 179 Small Businesses, 239 Minimal, 226 Editorial, 389 Micro-interactions, 222 Scroll Animation and 53 3D/WebGL tags. Counts are overlapping facets, not mutually exclusive product totals. The pricing page showed 423 templates, 1,034 source projects, 15 AI models and 161 Pro prompts; the homepage separately labelled 1,034 as live websites. These are dated vendor-page counters, not independently audited inventory, demand, revenue or conversion evidence.

Its commercial product is more than a gallery:
- Visitors can inspect a live demo and the design direction before choosing a template.
- Prompts and source packages shorten the distance from idea to implementation.
- Commercial and client-work permissions are attached to a paid rights tier, rather than inferred from public demo access.
- Agent Skill, CLI and MCP provide distribution surfaces for coding workflows.
- New catalogue additions sustain subscription value; lifetime access is a separate offer.

Atlas lessons: make the buyer's first interaction concrete; keep demo, source, prompt, design guide and manifest version-aligned; sell a defined deliverable and a clearly scoped right, not merely access to a card grid. Public counts, pricing or claimed token usage do not establish actual revenue or conversion. Do not reuse VibeFather's brand, prompts, screenshots, design or licence wording.

Sources: [VibeFather directory](https://vibefather.ai/templates), [VibeFather overview](https://vibefather.ai/), [VibeFather pricing](https://vibefather.ai/pricing).

## 2. PWA architecture references

These repositories are study references only; no upstream code or media was copied into Fieldnote. Re-check nested licences, dependencies and individual assets before any future adoption.

| Reference | Pinned commit | Declared licence | Useful study area | Atlas decision |
|---|---|---|---|---|
| [vite-pwa/docs](https://github.com/vite-pwa/docs) | `cb8886edb7a398235f5f3b159abfb2b302b746e0` | MIT | Manifest integration, Service Worker lifecycle, offline support, Workbox strategies and update UX | Documentation reference only; no Vite plugin dependency added |
| [GoogleChrome/workbox](https://github.com/GoogleChrome/workbox) | `4ea3138a120fd2c87389b54130e25f47e0fd7089` | MIT | Cache strategies, precaching and Service Worker update patterns | Reference only; Fieldnote uses native Service Worker APIs |
| [web.dev install criteria](https://web.dev/articles/install-criteria) | Living documentation reviewed 2026-12-05 | Documentation | Secure origin, manifest identity, icons, start URL and display mode | Used to define installability checks |

A valid manifest does not guarantee an install prompt. Browser engagement and installation heuristics vary; test on the actual target browser/device matrix.

## 3. Fieldnote PWA architecture

The 11th runnable package is `fieldnote-pwa`, an installable, local-first field task worklog. It deliberately avoids a framework or PWA plugin because Atlas ships static assets through a Cloudflare Worker and the product does not need a build step.

- **App shell:** native HTML/CSS/JS, Web App Manifest and two vector icons with explicit 192/512 sizes.
- **Offline:** a versioned Service Worker precaches the local shell, provides offline navigation fallback and removes obsolete cache versions.
- **Data:** IndexedDB stores tasks in the current browser profile. Create, complete, delete, search, filter and JSON backup export are local operations.
- **Installation:** `beforeinstallprompt` is used when supported; a browser-menu guide covers other flows.
- **Updates:** a waiting Service Worker is surfaced with a deliberate reload action.
- **Privacy boundary:** no account, remote API, cloud sync, geolocation, notifications or analytics. Local data does not move between devices by itself.

The demo does not claim native app-store distribution or team synchronisation. A real multi-user implementation would require identity, authorisation, sync conflict resolution, server backup, retention, privacy and operational support.

## 4. PWA acceptance contract

A PWA is not verified by a manifest file alone. The dedicated Chromium suite checks:
1. Manifest identity, standalone display, start URL/scope and 192/512 icon resources.
2. Service Worker registration, scope and control of the app page.
3. Install-help fallback and the supported `beforeinstallprompt` event path.
4. Task create/complete/delete, search and status filters.
5. IndexedDB persistence after reload and a versioned local JSON export.
6. Offline reload after one successful online visit populates the app-shell cache.
7. No remote requests, no uncaught browser errors and no horizontal overflow on mobile.
8. ZIP/source inventory, Registry installation, product detail route and Preview deployment smoke.

Automation does not prove app-store acceptance, native capability parity, field-team adoption or security suitability for regulated data.

## 5. Template intake and rights

A template URL is a research lead, not permission to import, redistribute or resell. Before adopting source:
- Pin repository owner, URL, exact commit and retrieval date.
- Inspect root/nested licences, dependency licences, attribution and notice requirements.
- Inventory images, icons, fonts, audio, video and data separately.
- Reject no-licence or ambiguous material and non-commercial/no-derivatives sources for commercial distribution.
- Record modified files and preserve upstream notices.
- Keep source provenance separate from Atlas's right to grant external commercial or client-use rights.

All Atlas packages remain All Rights Reserved. Publisher attestation is pending; no commercial or client-delivery entitlement is active.




## 6. Open-source reference families for category expansion

Use these repositories as architecture and workflow study references; do not assume every file, image, font, icon, sample brand or dependency inherits the repository's root licence.

| Buyer category | Reference | Useful study area | Intake condition |
|---|---|---|---|
| SaaS platform / subscription app | [nextjs/saas-starter](https://github.com/nextjs/saas-starter) | Marketing site, authentication, team roles, billing, dashboard and operational wiring | Re-check root and nested licences, Stripe test-mode assumptions, auth defaults and current commit before use |
| SaaS platform / admin product | [mickasmt/next-saas-stripe-starter](https://github.com/mickasmt/next-saas-stripe-starter) | Organisations, RBAC, admin panel, docs, subscriptions and module boundaries | MIT is declared in the repository; still review every asset, dependency and current revision |
| SaaS landing / conversion | [themesberg/landwind](https://github.com/themesberg/landwind) | Clear hero, benefit hierarchy, pricing, FAQ, CTA and responsive section composition | Root MIT licence is declared; audit Flowbite and bundled asset notices separately |
| Full business web presence | [mearashadowfax/ScrewFast](https://github.com/mearashadowfax/ScrewFast) | Astro composition, product pages, blog, docs, i18n, SEO, headers and CI | Root MIT licence is declared; inspect nested assets and version-pinned dependencies |
| Lightweight landing page | [tailwindtoolbox/Landing-Page](https://github.com/tailwindtoolbox/Landing-Page) | Plain HTML/Tailwind page structure and simple customisation | Code MIT is declared; the README separately attributes the hero vector to Freepik, so asset attribution/terms need their own review |

These are not imported Atlas dependencies and are not blanket permission to repackage upstream code. Before any adoption, pin the exact commit and retrieval date, inspect the complete licence tree, produce an asset/dependency inventory, retain notices and record modified files. Keep Atlas's package source hash and rights grant separate from an upstream project's licence.

## 7. Category portfolio and intake order

The live competitor directory suggests that demand-shaped discovery clusters around both *what the site is* and *what the buyer is trying to achieve*. Atlas already covers developer tools, SaaS launch, agency lead generation, commerce, operations dashboards, appointment booking, creative portfolios, configurators, explainers and an offline-first PWA. The next category order is:

1. **Browser Game / Interactive Toy** — a distinct interactive product category, not another landing page. Require original game mechanics and visual assets, keyboard/touch controls, pause/resume/restart, deterministic state tests, reduced-motion support and mobile performance checks.
2. **Slide Deck / Investor Presentation** — buyer-facing narrative structure, reusable slide layouts, accessible export and clear source/design instructions; do not present a static screenshot gallery as a working deck.
3. **Restaurant / Hospitality / Event** — service discovery, menus or programme information, availability/request boundaries, location/contact and mobile-first conversion.
4. **Directory / Marketplace / Community** — only when search, filtering, item detail and data ownership are genuinely implemented; the UI must not imply accounts, payment, moderation or live inventory when absent.

Every intake decision records buyer, job, route map, visual direction, reusable interaction, stack, implementation scope, evidence and rights. Do not inflate the count with alternate colourways or near-duplicate pages. A new item becomes a runnable package only when its source, README, PROMPT, DESIGN, manifest, licence, test evidence, catalogue entry, Registry entry, detail page and real demo are delivered together.
