## 2026-12-06 — Stage 3 underway: comparison workspace buyer decision flow

- Opened [Issue #102](https://github.com/yqh-core/blueprint-atlas/issues/102) after production acceptance of Stage 2.
- Audited comparison generator, catalogue data, 18 comparison dimensions, package manifests, desktop/mobile CSS and existing Chromium coverage.
- Confirmed stale literal “ten” copy although comparison data contains 11 runnable packages; confirmed the first three catalogue entries are auto-selected without checking whether they are meaningful alternatives.
- Implementation direction: no arbitrary default selection; show 11-package inventory; expose outcome, best-fit buyer, not-fit context, package contents and demo/source links; distinguish declared runtime dependencies from buyer prerequisites; disclose integration drivers, production handoff and ongoing operator ownership separately.
- Difference-only state gains a live accessible count and explicit zero-difference message. Table cells retain factor/product context; desktop sticky header/row labels and mobile reading flow remain tested.
- Issue #102 remains OPEN pending exact-head CI, exact-SHA Preview, merge and production dual-host acceptance. Commercial boundary unchanged.

## 2026-12-06 — Stage 2 COMPLETE: eleven product-specific buyer-decision journeys

- Opened [Issue #100](https://github.com/yqh-core/blueprint-atlas/issues/100) after Stage 1 homepage buyer-job discovery merged in PR #99.
- Audited all eleven runnable catalogue records, package READMEs/manifests, actual demo behaviour and the detail generator. Existing pages had different hero themes/layouts and real demos, but a common long-page narrative still made different buyer jobs feel too similar.
- Added one canonical `decisionPath` model per runnable package. Each has three product-specific stages with a buyer check, current demo proof and production need. Models cover commerce order authority; creator proof and enquiry; booking slot integrity; operations control plane; JSON transformation/schema boundary; developer activation; subscription fit; agency qualification; configurator constraints; API trace explanation; and offline-first PWA lifecycle.
- The generator renders these data-backed paths; eleven dedicated CSS compositions and responsive rules distinguish the decision layouts. Static and Chromium tests enforce unique model IDs and complete stage evidence.
- Product-specific demo limits are preserved: sample prices/cart, local-only forms, no live calendar or slot reservations, fictional telemetry and case studies, simulated webhooks, browser-only JSON syntax transforms, no hosted SaaS billing, and Fieldnote's local IndexedDB/no-sync boundary.
- No unsupported customer, revenue, adoption, human-review or production-service claims. Stage 3 comparison redesign is separate. Catalogue remains 15 entries (11 runnable + 4 concepts); all runnables remain All Rights Reserved; account/payment/private download/rights-gate activation remains disabled.
- Final acceptance: PR [#101](https://github.com/yqh-core/blueprint-atlas/pull/101) merged as `90450ff81603f5d13cfebc2180850598600b7d56`; exact-head CI [47670342814](https://github.com/yqh-core/blueprint-atlas/actions/runs/47670342814), Preview [47670342825](https://github.com/yqh-core/blueprint-atlas/actions/runs/47670342825), and production dual-host acceptance [47670748780](https://github.com/yqh-core/blueprint-atlas/actions/runs/47670748780) all passed. Production verified 81 routes on both hosts. Issue #100 closed as completed; Stage 3 comparison workspace is next. Full details: [dated Stage 2 progress record](PROGRESS-2026-12-06-DETAIL-DECISIONS.md).

## 2026-12-06 — Theme-aware prompt disclosure control

- Screenshot inspection of the final Prompt evidence panel found the adjacent “View full implementation prompt” disclosure still inherited a pale foreground from dark product theme tokens over a light surface.
- Changed the disclosure summary to use each product's paired `--detail-panel` background and `--detail-ink` foreground, with its theme border and a minimum 44px touch target.
- Added the disclosure summary to desktop/mobile contrast assertions so the prompt control cannot regress on dark or light product themes.
- This fix is isolated to the shared detail-page prompt control; each runnable blueprint retains its own theme palette and composition. Final exact-head CI/Preview are pending.

## 2026-12-06 — Prompt evidence note contrast correction

- The previous final-head CI run passed the full site and all prompt audit/smoke checks, then the detail layout contrast audit found that `.detail-prompt-evidence-note` is also a direct `.detail-section > p` child.
- The dark theme's general direct-section paragraph rule had greater specificity than the initial local note color. Added a targeted high-specificity override for this evidence note while leaving the global contrast audit enabled.
- The note remains explicitly readable on the pale provenance panel; no test is skipped or relaxed. Re-run full CI and Preview on the corrected exact SHA.

## 2026-12-06 — Prompt provenance panel dark-theme contrast fix

- The final PR #87 candidate passed the full-site browser test after its section-driven TOC correction. The 11-detail responsive audit then found that the analytics dark-theme rule had higher specificity than the prompt-evidence panel's initial foreground styles.
- Added theme-aware high-specificity overrides for the provenance heading, explanatory text, kicker and metadata values, preserving the panel's neutral reading surface.
- Added the prompt-evidence kicker to the 4.5:1 text contrast audit alongside heading, explanatory copy, hash, labels and status.
- The exact-SHA Preview already passed; the corrected final head must receive new full CI and Preview before merge.

## 2026-12-06 — Buyer detail navigation made inventory/section driven

- PR #87 initial exact-head CI Run 47630869070 passed package/schema/prompt audit, Registry, Skill and all 11 product Chromium suites; exact-SHA Preview Run 47630869069 passed.
- Full-site Chromium then found one stale fixed-count assertion: the JSON Workbench detail TOC gained the new Prompt provenance link, while the browser test still required exactly 15 links.
- Updated the browser test to validate that TOC hrefs are unique and each resolves to exactly one real section, with explicit assertions for the Prompt provenance link, 64-character SHA-256 and `Not recorded` state. This is stronger than changing 15 to 16 and supports future valid detail sections.
- No product bug or evidence-hash mismatch was reported in the preceding run. The corrected final head must receive a new complete CI/Preview pair.

## 2026-12-06 — Prompt evidence page boundary and historical inventory correction

- Restricted the prompt-generation FAQ and fingerprint section to runnable packages only; concept briefs have no packaged `PROMPT.md` and must not imply a runnable generation record.
- Extended HTTP Smoke so all 11 runnable pages must expose the fingerprint, `not-recorded` status and non-causality disclaimer, while all four concept pages must not expose this evidence.
- Updated asset provenance to the current 11-package / 141-file / 499,995-byte snapshot; the earlier ten-package / 123-file figures remain clearly labelled as dated historical evidence in the separate audit.
- This is the final content-boundary correction before PR creation; full CI and exact-SHA Preview will run once on the final branch head.

## 2026-12-06 — PR #86 guided first-run experience deployed

- PR #86 final head 758b08a1cf9674934cfee4ac4c2220205791b0c5 passed exact-head CI Run 47629494029 and exact-SHA Preview Run 47629493966.
- Visual inspection of the final screenshot artifact 15978619352 confirmed the guided heading is readable on a dark product theme after adding a dedicated neutral reading panel; the contrast audit includes the heading, explanatory text and kicker.
- All 11 runnable product pages now show product-specific ACTION / EXPECTED RESULT tutorial steps after the demo and buyer-fit decision.
- Merged as d0c41b742b89b7bc86d18df5eedf892fe83ed5de. Production Online Deployment Acceptance Run 47629825561 verified that exact merge SHA, 81 routes and canonical/sitemap/robots/frame policy.

## 2026-12-06 — Prompt identity and generation provenance contract (active batch)

- Additive Package Manifest v1.0.0 evidence extension: exact `PROMPT.md` path, SHA-256 fingerprint and explicit generation-provenance state.
- SHA-256 fingerprints were calculated from the current 11 packaged PROMPT.md files; the matching values are present in all 11 package manifests and the source inventory is refreshed against the exact manifest snapshot commit/tree.
- Existing generation metadata is deliberately `not-recorded`. The repository does not retain contemporaneous model/provider, model version, Agent tool/version, clean-project run or manual-change details for current demos. No retrospective prompt-to-output claim is made.
- Generated detail pages show the exact published prompt fingerprint and generation status on runnable packages, with a clear statement that a file hash does not prove generation causality. Concept pages do not show a runnable prompt-provenance section.
- New automated audit recalculates actual PROMPT.md bytes; unit and browser checks cover the 11 manifests and visible detail page state.
- The source inventory is tied to snapshot commit 9507846d950199aa5e8a6691fd7166a1e52ad674 / tree b5621b7435ca97638be5ca8c84a09849d02437dd; 141 files and 499,995 bytes are synchronized, including updated manifest Git blob hashes. CI/Preview are pending on this branch.

## 2026-12-06 — Visual screenshot review: guided-heading contrast correction

- Inspected the real PR #86 CI screenshot artifact, including the JSON Workbench mobile page. The step cards were readable, but the guided-first-run heading inherited a dark-theme surface with a dark foreground and did not meet the visual contrast standard.
- Corrected the heading area into a dedicated neutral reading panel that remains legible across dark and light product art directions.
- Extended desktop/mobile contrast assertions to include the guided heading, explanatory paragraph and kicker; these were omitted from the first test pass.
- The prior exact-head CI and Preview had passed, but this screenshot-led correction changes the final candidate. The updated head must receive fresh exact-head CI and Preview before merge.
- Evidence artifact from the prior candidate is archived as Actions artifact 15978577683 for run 47629122308; it expires 2026-12-20.

## 2026-12-06 — Guided first-run tutorials across all 11 runnable product pages

- Started from merged PR #85 main SHA 59bf94ddf5d49ff9f156e013ef543fe9139089a1; PR #85 exact-head CI Run 47628286997 and exact-SHA Preview Run 47628286932 both passed.
- Added product-specific quickStartResults to all 11 runnable catalogue entries. Every quick-start action now has a paired observable expected result, including local-only, sample-data, offline, checkout, booking and telemetry boundaries.
- Reworked generated detail pages to present a guided first run directly after buyer fit and the real demo, before long-form technical documentation. Each step separates ACTION from EXPECTED RESULT.
- Added responsive step cards while preserving distinct product art direction.
- Strengthened the catalogue quality validator and added unit plus desktop/mobile browser assertions for result parity, readability and placement.
- Updated docs/DETAIL-PAGE-SYSTEM.md and the authoritative continuity handoff. CI/Preview are pending; no production deployment is claimed.
- Rights remain unchanged: All Rights Reserved; no public downloads or commercial-use permissions.

## 2026-12-06 — VibeFather parity audit and buyer-discovery/search batch

- Resumed from main c9834905c9d9259b172e26830746bf951dbdfc45; production runtime remains PR #83 source 45397a0dd5b92241d6f4a1929f6499f1c017650b, with Online Deployment Acceptance Run 47622070398 confirming 81 routes.
- Completed a fresh public-surface review of VibeFather homepage, directory taxonomy, stats, model-comparison page, AI/Skill/MCP/CLI, pricing and its published creation methodology. The current public snapshot distinguishes 1,034 live websites from 423 template records and lists 15 AI models; it also reports 78 head-to-head comparisons and 89 templates built by 3+ models. These are volatile public claims, not verified sales/revenue.
- Added the durable parity playbook at docs/VIBEFATHER-PARITY-PLAYBOOK-2026-12-06.md: current evidence, competitive gap matrix, visual/copy principles, open-source template candidates and licence intake, commercial model sequencing, package growth milestones and software lifecycle policy.
- Search implementation updated so all query words must match across indexed catalogue fields; relevance ranking scores each token. This enables queries such as “offline IndexedDB” where terms live in different metadata fields.
- Catalogue cards now state best-fit audience and primary outcome, show a clear Try demo action only for runnable packages, identify concepts as Concept brief and use an explicit Details action. Updated CSS preserves the Atlas palette and supports narrow layouts.
- Updated search help text, removed the stale static category count and expanded the taxonomy label to include Industry and Stack.
- Added unit/browser assertions for cross-field multi-term search, buyer context, runnable demo URLs and concept boundaries. Full CI and applicable Preview are pending on the resulting PR; no production deployment is claimed.
- CI topology was intentionally retained: one sequential verify job plus separate exact-SHA Preview and production smoke. No measured runner bottleneck justified a matrix or duplicate full suite.
- Rights remain unchanged: all 11 packages are All Rights Reserved; no public source download, commercial-use licence, checkout, account or production D1/R2 activation is enabled.
- Next: finish exact-head automated gates, then continue the individual 11-detail-page visual/editorial pass and prompt-to-demo reproducibility evidence. Do not add catalogue items until they are complete runnable packages.

## 2026-12-06 — Browser inventory helper handles visual text transformation

- CI Run [47546529928](https://github.com/yqh-core/blueprint-atlas/actions/runs/47546529928) on head `7fac8af9c70d7f258517fba4a26598423d28787c` passed 76 Node tests, build/HTTP smoke, source/registry/skill checks and all 11 individual product browser suites, then failed at the new inventory helper because `inner_text()` correctly returned the CSS-transformed uppercase label `SHOWING 15 OF 15 BLUEPRINTS`. The parser expected title case. This is a test helper parsing defect, not a page or catalogue defect.
- The parser now uses case-insensitive regular expressions for both result and evidence summaries. The remaining industry filter count is now read from the facet's own count rather than being fixed at three. All inventory and facet checks remain strict and still compare visible cards to the page's reported counts.
- Preview Run [47546529929](https://github.com/yqh-core/blueprint-atlas/actions/runs/47546529929) confirmed a successful exact-SHA Cloudflare Worker Build, but no exact-SHA PR comment exposed its Preview URL after the bounded 50-second fallback; the Cloudflare API token remains unset, so remote smoke did not run. Do not reuse an older Preview URL. Re-run exact-head validation after this parser correction.

## 2026-12-06 — Make full-site catalogue browser assertions inventory-driven

- On PR #69 head `8a3e885ff077b883a409c1ab01cb35e796ed0f44`, Preview Run [47546167982](https://github.com/yqh-core/blueprint-atlas/actions/runs/47546167982) passed exact-SHA remote smoke: 81 routes, canonical, sitemap, robots and frame policy on the immutable Preview URL `https://092ed985-blueprint-atlas.yqhgry.workers.dev`.
- CI Run [47546167960](https://github.com/yqh-core/blueprint-atlas/actions/runs/47546167960) passed 76 Node tests, the local build/HTTP smoke, schema/catalogue/rights/workflow audits, Worker dry-run, Registry and Skill consumer checks, and all 11 package-specific Chromium suites. Full-site Chromium then failed on an outdated expected homepage counter: `scripts/browser-check.py` still expected 10 runnable packages after the candidate catalogue reached 11.
- The full-site browser test also contained fixed 15-item total assertions and fixed Vite, Lead generation, appointment and SaaS category result counts. These would keep recurring as the catalogue grows.
- Reworked the browser check to derive the total inventory from the visible result summary, reconcile it with runnable + concept counts, and verify the hero/overview/quality proof points against that data. Reset and filter assertions now use the actual catalogue and the relevant facet's reported count. Key product-name assertions remain, so the test continues to validate meaningful content rather than only numbers.
- This is a test-contract repair; no product feature, route or acceptance coverage is removed. The correction is prepared in the next consolidated head; validation is pending.

## 2026-12-06 — Homepage inventory contract and Preview polling efficiency

- Latest inspected PR #69 head before this batch: `9bd228842bd9e3d5a6b0a4f2095935d914595aee`.
- Exact-head CI Run [47543747388](https://github.com/yqh-core/blueprint-atlas/actions/runs/47543747388) passed the complete single verify job: all 11 candidate package Chromium checks, 11 detail-page desktop/mobile compositions, comparison browser acceptance, build/HTTP smoke, source ZIP/SHA checks, Registry install and Agent Skill consumer install.
- Exact-SHA Preview Run [47543747389](https://github.com/yqh-core/blueprint-atlas/actions/runs/47543747389) confirmed a successful Cloudflare Workers Build but did not resolve a Preview URL. `CLOUDFLARE_API_TOKEN` was empty; exact-SHA PR-comment fallback found no matching URL after 18 × 5-second polling. Remote smoke was therefore skipped. This is not a successful Preview acceptance and is not evidence of a product defect.
- The candidate homepage has 15 entries (11 runnable packages + 4 concepts), but hero/overview proof points still said ten. Corrected the featured-preview accessible label, 11/11 verification marker and runnable-source count.
- Catalogue quality validation now reads the homepage and checks that the runnable count, proof marker and concept count match the canonical source inventory. Future package growth can no longer silently leave stale homepage counts.
- Reduced the no-token exact-SHA PR-comment fallback from 18 attempts to 10 at 5 seconds each. This preserves a 50-second window for delayed Cloudflare comments while avoiding another 90-second wait where no comment is emitted. Exact-SHA matching, HTTPS workers.dev validation and fail-closed behaviour remain unchanged.
- Production remains on PR #67 source `8f4005f4016b0c0a85ae6eabbe1b4d38b2dc4e4f`; PR #69 is not deployed. The Preview blocker requires a Cloudflare token/Preview configuration change outside the available GitHub repository interface.
- Validation of the new consolidated commit is pending; use one exact-head Actions cycle and do not manually dispatch duplicates.

## 2026-12-06 — Comparison workspace inventory-driven; Preview URL resolver now supports Cloudflare Builds API

- Exact-head CI Run `47543015750` for `1c3776c3d52bf0db64ca44379fb82d66f6579807` completed **37/37 steps successfully**. It passed 73 Node tests, 99 local HTTP Smoke routes, Registry (11 packages / 139 files), package schema, Worker config, 11 source ZIP/hash checks, release manifest, clean Registry consumer install, Agent Skill install, all 11 product Chromium checks, homepage sort, 11 desktop/mobile detail-page checks and the comparison workspace browser test.
- The comparison test now loads `dist/compare/comparison.json` and asserts a non-empty unique package ID list, checkbox IDs in catalogue order and demo-link parity. The maximum three-item comparison, 18 dimensions, delivery profiles, difference-only, empty state, mobile layout, CSP and console checks remain strict.
- Independent Preview Run `47543015607` failed closed after the exact-SHA `Workers Builds` check succeeded but Cloudflare did not publish a matching PR comment URL. This is a Preview URL discovery issue, not a Worker build failure. The resolver now prefers Cloudflare's Get Build API: parse the Build UUID/account ID from the exact check-run details URL, request `GET /accounts/{account_id}/builds/builds/{build_uuid}`, require matching commit SHA/Build UUID/success outcome, and use the returned HTTPS `preview_url`. Exact-SHA PR-comment fallback remains.
- Preview workflow reads the optional GitHub Actions secret `CLOUDFLARE_API_TOKEN` without echoing it. The documented Cloudflare API token is user-scoped with Workers Builds Configuration: Edit and Workers Scripts: Read, scoped to the account owning the Worker. The fallback polling window was extended and the job timeout set to 20 minutes to cover slower URL publication and remote HTTP acceptance without duplicate workflow dispatches.
- Production remains on PR #67 source SHA `8f4005f4016b0c0a85ae6eabbe1b4d38b2dc4e4f`. PR #69 remains open/unmerged; green CI does not equal Preview acceptance or production deployment.

## 2026-12-06 — Comparison workspace browser assertions now derive package inventory

- Exact-head CI Run `47542467072` for `7e6674677248c9c8b5b9e11fe37a21f3aa2945a5` passed 73 Node tests, the 99-route HTTP Smoke, Registry (11 packages / 139 files), schema, Worker config, ZIP/hash, clean Registry consumer install, Agent Skill install and individual product Chromium suites; homepage ordering and all 11 detail-page desktop/mobile checks also passed.
- The remaining failure was `scripts/comparison-browser-check.py`: it hard-coded ten catalogue checkboxes and ten demo links. The generated `dist/compare/comparison.json` already contained all 11 comparable packages, so the site had correctly rendered Fieldnote while the browser test still encoded the old catalogue size.
- Updated comparison browser acceptance to load the built comparison JSON, require a non-empty unique package-ID list, assert checkbox IDs match that list in order, and assert demo-link count matches the same inventory. The three-item selection limit, 18 dimensions, 54 selected matrix cells, delivery profiles, difference-only filter, empty state, mobile layout, CSP and console-error checks remain strict.
- The exact-SHA Cloudflare Workers Build for `7e6674677248c9c8b5b9e11fe37a21f3aa2945a5` succeeded; its Preview URL resolver was still waiting for the matching deployment comment. No prior-SHA Preview URL is reused.
- No product functionality or acceptance gate was removed. This removes the final fixed catalogue-count assumption from the buyer comparison browser check.

## 2026-12-06 — Match Service Worker unit fixture to deployed navigation contract

- Exact-head CI Run `47542309010` for `a2e32f6b54baf5af7e1c5935f02a9862c8007a7b` passed through build checks until the Node test suite: 72/73 passed. The only failure was the new Fieldnote Service Worker deployment-smoke contract in the unit-test fixture.
- The production Service Worker uses `request.mode==="navigate"`; the mocked `sw.js` string in `test/deploy-smoke.test.js` used single quotes, so the stricter content assertion could not find the exact expression. The fixture now mirrors the real double-quoted expression. Cache install, app-shell resource list, client claim, offline navigation fallback and update-message assertions stay intact.
- The exact-SHA Preview for `a2e32f6b54baf5af7e1c5935f02a9862c8007a7b` was independently checking its own immutable build; this fixture-only correction requires a new CI/Preview run on the next commit. Do not reuse the prior Preview SHA for merge.
- Commercial benchmark note: Framer, Envato and Cruip provide different validated licence/sales patterns; the addendum now records them with official source links. Atlas's current package entitlements stay fail-closed pending rights-owner approval.

## 2026-12-06 — Strengthen Fieldnote Service Worker remote smoke and licensing model benchmark

- Exact-head CI Run `47542101512` for `a7a44343867e7c217b3fad0d89e770691ed8c4b1` was progressing through the full site Chromium stage; its earlier output passed 73 tests, the 99-route local HTTP Smoke, 11-package Registry/schema checks, packaging/hash validation, agent install and per-package browser suites including Fieldnote. The homepage newest-sort assertion was stale (Tracepath 18 vs Fieldnote 21) and has been changed to check Fieldnote's stable ID/title.
- Exact-head Cloudflare Workers Build for `a7a44343867e7c217b3fad0d89e770691ed8c4b1` completed successfully. Cloudflare published immutable Preview `https://8c4c759f-blueprint-atlas.yqhgry.workers.dev`; deployment metadata confirmed the exact source SHA. Remote smoke reached 80/81 routes; only Fieldnote `sw.js` failed because the validator looked for the nonexistent string `caches.addAll`. The real service worker correctly opens the named cache and calls `cache.addAll(SHELL_FILES)`.
- Strengthened the remote assertion to verify the real app-shell cache, install lifecycle, client claim, navigation fetch handling, offline fallback resource and explicit update message. Updated the unit fixture to match the implemented worker API, so local fixture and deployed acceptance enforce the same contract. This preserves meaningful offline verification rather than weakening the check.
- Competitive model research added from official Framer, Envato and Cruip materials: direct creator marketplace sales/referral loops; per-item Regular/Extended end-product licensing; and unlimited-project/client usage with explicit anti-redistribution restrictions. See the dated commercial section in `docs/COMPETITIVE-RESEARCH-ADDENDUM.md`.
- PR #69 remains open and unmerged. Production remains on PR #67 SHA `8f4005f4016b0c0a85ae6eabbe1b4d38b2dc4e4f`; no paid download or external rights grant is active.

## 2026-12-06 — Homepage newest-sort acceptance updated for Fieldnote (validation pending)

- Exact head `5902b9b7063d6bcd766cd6c5dda65e4e1e1302d5` passed 73 Node tests, the 99-route Smoke, Registry (11 packages / 139 files), package schema, Worker config, ZIP/checksum verification, release manifest, Registry consumer install, Agent Skill install, ten package Chromium suites including Fieldnote after its IndexedDB timing correction, and then failed in full-site Chromium at the `newest` sort assertion.
- The catalogue sort is correct: Fieldnote has `added: 21`, Tracepath has `added: 18`, and `filterBlueprints(..., sort:"newest")` orders `added` descending. The browser test still expected the old newest product (Tracepath), a stale assertion left behind after adding Fieldnote.
- Updated the acceptance to assert the first card's stable package ID is `fieldnote-pwa` and its title is `Fieldnote — Offline Worklog`. This tests both the actual product identity and user-visible card label without changing catalogue order.
- CI run `47541787668` and Preview run `47541787703` were for the superseded head; next batch push will cancel the in-flight Preview. Preview resolver had reached the exact-SHA Cloudflare `Workers Builds: blueprint-atlas` check and was waiting for it to complete before it can inspect the PR deployment URL.
- Production remains on PR #67 source `8f4005f4016b0c0a85ae6eabbe1b4d38b2dc4e4f`. PR #69 remains unmerged; no paid/customer rights are granted.

## 2026-12-06 — Fieldnote IndexedDB acceptance timing and source snapshot refresh (validation pending)

- Candidate head `0453df0001b3d883899b00cc74053468c75f0363` passed 73 Node tests, build/99-route Smoke, Registry validation (11 packages / 139 files), Cloudflare Worker config, ZIP/checksum verification, release-manifest generation, clean-consumer Registry install, Agent Skill install and public/internal page boundary checks.
- Desktop/mobile Chromium acceptance passed through the first ten products. Fieldnote's test failed immediately after adding a task: the test read the DOM before the async IndexedDB transaction completed and the application re-rendered. The application deliberately awaits the durable save before updating task counters and cards. The test now waits for the new task card, changed counters, reloaded IndexedDB record, delete detachment and offline reload state; it does not weaken the expected behaviour or add fixed sleeps.
- Updated `blueprints/fieldnote-pwa/browser-check.py` in source snapshot commit `68536c4c43634dd27574f03454cab54fb59371b4` (tree `cf1ede3ed0b597440da128d36d9349e9ec6f3e04`). Refreshed the exact Git blob SHA/byte count in `assets/package-source-manifest.json`, Fieldnote and global byte totals, and matching `assets/provenance.json` commit/tree metadata. File count remains 139; total package bytes are now 486,497.
- The two-stage Preview run on the superseded head was still awaiting the Cloudflare exact-SHA build/deployment comment. The next branch push will cause a fresh Preview validation for the updated head.
- Production remains on PR #67 source `8f4005f4016b0c0a85ae6eabbe1b4d38b2dc4e4f`. PR #69 remains unmerged; package rights remain All Rights Reserved and no external/commercial download is enabled.

## 2026-12-06 — Registry metadata synchronisation (validation pending)

- Candidate head `b25cbc174a3cb4ac023d69c663d1d75880d7f28a` passed the 72 Node tests and the HTTP Smoke suite (99 routes, 15 detail pages and core landmarks). CI Run `47541191336` then failed at `registry:check`, after those checks had passed.
- The failure is isolated to one generated metadata drift: Fieldnote's current package manifest has a newer `summary` and `runtime`, while `registry.json` still contains the previous values. All 11 Registry items exist and every registered file path matches the corresponding package directory; no source file is missing or extra.
- Regenerated the Registry metadata from the current package manifests while preserving the validated file inventory and generator ordering. The Registry remains 11 runnable items; no package count or rights status was changed.
- Restored the complete historical progress log from the previous branch version (810 lines) and retained both 2026-12-06 engineering notes. The current progress file must not be replaced from truncated tool output.
- Preview Run `47541191332` was still running for the superseded candidate head. The new consolidated push will cancel it; the next Preview run must validate the exact updated SHA using the two-stage Workers Builds/PR-comment resolver.
- Production remains on PR #67 source `8f4005f4016b0c0a85ae6eabbe1b4d38b2dc4e4f`. PR #69 remains unmerged; no commercial-use rights or paid distribution are enabled.

## 2026-12-06 — HTML-escaped content assertion and Workers Preview race

- Consolidated correction commit `77f277f818edd89906f2f2a9425a75b1f4f04d82` fixed the stale 10-vs-11 package smoke fixtures and provenance assertion. Exact-head CI Run `47540587108` then passed all 72 Node tests and generated all 15 detail pages / 11 runnable package comparison data, but the later HTTP Smoke step failed at Fieldnote's first troubleshooting answer.
- The troubleshooting answer was present in the rendered page. The HTML renderer correctly escaped the apostrophe in `browser's` to `browser&#39;s`; the smoke test compared raw catalogue text and therefore produced a false negative. Updated the smoke assertion to compare HTML-escaped expected strings for walkthrough, boundaries, troubleshooting and quick-start copy.
- Preview Run `47540587114` started resolving the exact SHA while Cloudflare's Workers Build was still running. On the previous SHA, Cloudflare updated its PR comment approximately 38 seconds after the old six-minute resolver had timed out; the exact SHA comment included a unique `workers.dev` deployment URL. The resolver now waits for the exact-SHA `Workers Builds` check-run to complete successfully, then waits separately for the exact-SHA PR deployment URL. It fails closed on failed/missing checks, wrong commits or invalid hosts.
- Updated Preview workflow permissions with `checks: read` only, and timeout from 12 to 15 minutes so it can cover a slow Cloudflare build and remote HTTP acceptance without launching duplicate workflows.
- Official Cloudflare setup checklist: enable Preview Builds for non-production branches; use `npx wrangler preview` (Wrangler 4.135.0+); enable a Preview host on `workers.dev` or a custom domain. No dashboard-only setting is assumed to have changed.
- New exact-head CI and Preview checks are required before merge. Production remains on PR #67; no PR #69 deployment or licence is claimed.

## 2026-12-06 — PR #69 smoke-test inventory correction (new validation pending)

- Rechecked the exact branch state: production remains on PR #67 source `8f4005f4016b0c0a85ae6eabbe1b4d38b2dc4e4f` (14 catalogue entries, 10 runnable kits); PR #69 is still an unmerged candidate with 15 entries (11 runnable packages + 4 concepts) and 18 comparison dimensions.
- Exact-head CI run `47539148238` on candidate head `7a0b65277985bdf7c367062f5fb5150f0faa368d` failed in `npm run check`, before the packaging/Registry/Chromium steps. The two Node failures were stale deployment-smoke fixtures (10-item fixture versus 11 packages, including missing Fieldnote routes) and a hard-coded ten-package provenance assertion. This was a test-fixture mismatch, not evidence of a production outage or runner queue bottleneck.
- Corrected the smoke fixture to derive package routes and expected route coverage from the same exported deployment inventory; package IDs are checked against the tracked source manifest. Added checks for Fieldnote's offline fallback and both 192/512 SVG icon resources. Provenance assertions now compare inventory/package-summary/provenance ID sets rather than an integer constant.
- Added a fresh dated VibeFather benchmark: 423 template records, multidimensional tag counts, separate homepage/pricing counters (1,034 live websites/source projects), and the public Free/Pro/Lifetime entitlement structure. This is a marketing-page snapshot, not verified traffic or revenue.
- Next exact-head CI and Cloudflare Preview validation must pass before PR #69 can be considered merge-ready. No production deployment, paid download or commercial rights are claimed.

## 2026-12-05 — Mobile App / PWA category expansion (validation pending)

- Added `fieldnote-pwa`, an installable offline-first field worklog with manifest and icons, Service Worker caching, offline fallback, IndexedDB task queue, local JSON backup, install UX and update UX.
- Package contains 16 tracked files, including README, PROMPT, DESIGN, manifest, LICENSE, TESTING, CHANGELOG and a dedicated Playwright Chromium suite.
- No third-party runtime, external font, remote image, analytics or API was added. Vite PWA and Workbox were pinned as architecture references only.
- Integrated catalogue, homepage counts, discovery taxonomy, comparison, product detail route, static build, HTTP smoke, deployment smoke, ZIP/source inventory, Registry, provenance and CI.
- Expected totals: 15 catalogue entries, 11 runnable packages and 4 concepts; comparison remains 18 buyer dimensions.
- Exact-head CI and Cloudflare Preview checks are pending. No production release or customer download is enabled.
- All 11 packages remain All Rights Reserved; publisher attestation is pending.

# Progress Log

## 2026-12-05 — Industry and stack discovery facets

- The active competitor benchmark shows that serious template discovery extends beyond type/use case/role/style/interaction to include industry and stack. Atlas adds five market tags and six implementation-stack tags to the existing canonical catalogue, rather than increasing the product count with filler.
- The five primary buyer-task facets remain visible; Industry and Stack are progressively disclosed, with contextual counts, selected-count feedback and existing AND-filter semantics.
- Added catalog unit tests for tag coverage/counts and cross-facet combinations, plus full-site Chromium acceptance for disclosure behaviour and the Software & SaaS + Vite intersection.
- No AI-model facet was added because package-level model attribution is not currently evidenced. No fabricated usage ranking or popularity count.
- Pre-change baseline: PR #69 head `f358cf5e5eedc61ddc7da738d361f91a503c2a33`, CI Run #388 passed and Preview acceptance Run #3 verified 70 routes. The new batch is not validated until its own exact-head CI and Preview checks complete.

## 2026-12-05 — Release manifest approved-path initialization fix

- Run #378 found that the optional rightsApproval writer branch referenced expectedPackageIds before its later declaration; routine CI/null approval path passed, approved-record fixture failed.
- Moved inventory-derived package IDs immediately after source-inventory parsing and reused the same list for archive counts and approval scope. All approval/fingerprint conditions remain unchanged.
- Next exact-head CI must verify the full valid approval fixture and all previous build/browser gates.


## 2026-12-05 — Rights approval recorded in formal release manifest

- Formal manual release workflows now pass the validated approval JSON path and licence version into release-manifest generation.
- The release manifest records approval ID/reference, approved timestamp/version, approval JSON SHA-256 and Git blob SHA-1, and the source inventory binding.
- Routine CI without approval input writes `rightsApproval: null`; it is not labelled as an authorized release.
- Both manual release workflows now tell maintainers to supply a repository path under `rights/approvals/`, and publish the same checksum/source-manifest artifacts while refusing existing tags.
- Added Node fixture tests for no-approval CI, full approved-reference metadata, and rejection of pending/source-mismatched approval records. No actual rights approval was created; no dispatch/release was performed.


## 2026-12-05 — Evidence-backed rights-owner approval gate

- Replaced the release gate's arbitrary non-empty approval string with a required regular JSON record under `rights/approvals/`, validated against a restrictive schema.
- The record binds owner identity/authority/evidence and approval timestamp to the exact source inventory, root/package licence hashes, shared asset hashes, all ten package IDs and per-package entitlement classes.
- Pending/revoked/expired records, invalid/missing paths, stale fingerprints, mismatched package rights and manifest/licence mismatches fail closed.
- Added a clearly marked pending template, schema, empty approvals-folder README and fixture tests. No real approval JSON was created.
- The record is an auditable human reference, not a cryptographically verified signature; legal authority and underlying evidence still require human/legal review.
- Real package manifests and licences remain unchanged: publisher attestation pending, All Rights Reserved, external/commercial rights not granted.


## 2026-12-05 — ZIP contents bound to package source inventory

- Package archive generation now verifies every source file against the 123-file package source manifest before packaging and verifies the extracted ZIP against the same inventory afterward.
- Archive acceptance requires exact path-set equality, byte-size equality and per-file Git blob SHA-1 equality; a ZIP checksum alone no longer suffices.
- The generated release manifest now records the source commit/tree, global inventory SHA-256 and per-package inventory SHA-256 alongside each ZIP SHA-256.
- This links each distribution artifact to its exact source-file inventory while preserving the distinction between file integrity and licence permission. All rights remain All Rights Reserved; checkout and public source release stay disabled.


## 2026-12-05 — Package source manifest and release gate tests

- Corrected the source snapshot's Git Tree SHA to the actual tree object `176ad3816ddbfa93522be0b4259e05f9cb76ee47`, distinct from the source commit SHA.
- Added Node tests for the 123-file package inventory contract, its ten-package summaries and the unchanged pending/no-commercial-rights state.
- Added isolated ten-package fixture tests for `validate-release-authorization.mjs`: missing release identity/approval, pending authorship, absent external-use permission, unapproved class, version mismatch, missing licence text and incomplete package set all fail; an internally consistent ten-package fixture passes.
- Added syntax checks for both the source/asset audit and release authorization scripts.
- Run #371 (`47481239204`) passed on exact head `4e2818279810244966197a6213171a6673bf93fb`; all package, site, detail, comparison and artifact checks passed, and Cloudflare Preview Build `4667c219-6e75-4dff-ad3d-dffafb648654` succeeded.
- A fixture passing the authorization validator is only a code-path test. Actual packages remain publisher-attestation pending, All Rights Reserved and commercial licence not granted.


## 2026-12-05 — File-level source inventory for all runnable packages

- Added `assets/package-source-manifest.json` with exact Git object identities for all 123 tracked files across ten package folders (appointment-booking: 11 files; commerce-storefront: 11 files; creative-portfolio: 11 files; devtool-launch-kit: 14 files; forma-modular-desk-configurator: 12 files; json-workbench: 9 files; micro-saas-marketing-kit: 15 files; operations-dashboard: 11 files; service-agency-leadgen-kit: 17 files; tracepath-api-lifecycle-explainer: 12 files).
- Each record includes package ID, repository path, Git mode, byte size and Git blob SHA-1; the inventory records source commit/tree snapshot and aggregate byte counts.
- `npm run audit:assets` now checks exact file-set parity, duplicate/path safety, file bytes and Git blob IDs, per-package totals and central-ledger cross-references.
- Intentional package source additions/removals/edits require refreshing the file inventory in the same batch; an unregistered file or stale digest fails CI.
- The inventory traces current repository bytes; it is not authorship proof or legal clearance. Publisher attestation remains pending and external/commercial rights remain closed.


## 2026-12-05 — Root and package licence text pinned

- Added the root `LICENSE` and all ten package-specific `LICENSE.md` files to central provenance with exact Git blob SHA-1 identifiers.
- The asset/source audit now checks each pinned licence file against raw bytes and requires the shared All Rights Reserved/no-permission language to remain present.
- Package-specific rights notes remain unchanged, including fictional-brand warnings and separate commercial/client-delivery/redistribution boundaries.
- Hashes identify exact text revisions; they do not provide legal interpretation, authorship proof or new rights. The proposed Personal/Commercial/Client/Agency/OEM tiers remain drafts only.
- No package licence grant, manifest commercial status, checkout, source release, Package Schema or Agent Skill change.

## 2026-12-05 — Shared asset content identity

- Added a pinned Git blob SHA-1 identity to all 11 shared media records in `assets/provenance.json`: two brand SVGs, the runnable preview sprite and eight browser-captured WebP screenshots.
- `scripts/audit-third-party-assets.mjs` now recomputes the canonical Git blob object SHA-1 from raw file bytes and fails on missing/mismatched identities or changed declared byte sizes.
- The audit describes this accurately as a Git object identity/change detector—not a SHA-256 signature, signed provenance, proof of authorship or licence grant.
- Existing capture lineage remains intact: the eight WebP files record CI Run 233, exact source commit and artifact; the sprite retains its original evidence metadata.
- No third-party assets are newly declared; publisher attestation remains pending and all rights remain All Rights Reserved.

## 2026-12-05 — Post-launch operational ownership added to the buyer journey

- Added tailored `operationalOwnership` records to all ten runnable catalogue entries, covering the real product/business owner and the technical/operational responsibilities after launch.
- Generated detail pages include a dedicated “Who owns it after launch?” section and navigation anchor; machine-readable Markdown product briefs expose the same section.
- Buyer comparison now has 17 grounded dimensions across the existing five decision groups. Selected-kit summaries surface ongoing ownership separately from initial production handoff.
- The comparison Node tests, catalogue quality gate, deployed Smoke fixture and buyer-comparison Chromium assertions were updated for 17 dimensions.
- Run #366 (`47479039557`) passed syntax, unit tests, build/HTTP smoke, package/schema/catalogue/provenance/workflow audits, Worker dry-run, Registry clean-consumer installation and all ten package Chromium suites. The full-site browser test then caught one stale assertion: the detail-page TOC was still expected to contain 13 links after a new ownership link was added. The assertion is corrected to 14 and now checks the new anchor and section content.
- The run produced a 52-file evidence artifact (`15915227345`). The overall run is not green until the amended full-site browser regression passes on the next exact head.
- No new prices, hours, SLAs, managed-service promises, rankings or adoption claims. Package Schema v1.0.0, Agent Skill and all rights states remain unchanged. No merge or production change.

## 2026-12-02 — Repository and commercial operating system
- Verified public repository yqh-core/blueprint-atlas and main source import commit 23db3e9acf061e5977a227606f5c8be3fb4db7c2.
- Researched VibeFather homepage, pricing, agent integrations, terms, template detail and build process; reviewed ThemeForest license scenarios.
- Added reusable operating system, commercial strategy and competitive research addendum.
- Corrected stale continuity and roadmap instructions.
- PR #2 merged as 2f9b5b719570fdda5a26a019e241239f815e0623; GitHub Actions CI passed.

## 2026-12-02 — First runnable JSON Workbench package
- PR #1 merged as e9b1d930bd4439285a0bdd350429672caeef4de5.
- Package includes standalone HTML/CSS/JS, README, PROMPT, DESIGN, manifest, LICENSE note, TESTING guide and browser acceptance test.
- Added Playwright Chromium acceptance tests for sample, format, minify, validate, invalid/empty input, clipboard, clear, keyboard focus, 390px layout, no external requests and no browser errors.
- GitHub Actions Run #11 passed on Ubuntu 24.04: https://github.com/yqh-core/blueprint-atlas/actions/runs/46872910113.
- Updated manifest evidence to automated-verified. Human visual review and real-user evidence remain pending.
- Earlier runs exposed two environment issues (pip cache expected requirements.txt; ubuntu-latest moved to an unsupported OS image for the pinned Playwright release). Fixed by removing pip cache and pinning ubuntu-24.04; the final browser run passed.

## 2026-12-02 — First live package catalogue integration (active branch)
- Branch feat/first-live-blueprint-experience adds JSON Workbench to the catalogue with automated evidence label, live demo and source links.
- Static build now copies the package to /blueprints/json-workbench/.
- HTTP smoke test checks demo route and manifest evidence.
- Card/detail UI surfaces evidence status and direct demo/source actions.
- Updated catalogue unit and browser tests for nine total entries (eight concepts plus one runnable kit).
- Added docs/VISUAL-BENCHMARK.md with VibeFather discovery, visual hierarchy, detail-page and agent-workflow findings.
- Full site CI is running on PR #3; the final workflow also includes the root site Playwright regression.

## 2026-12-02 — Faceted discovery and evidence filters
- PR #4 merged as 12af2267bfa68ff5583b6c1dd799c398909fe606.
- Added 12 curated tags grounded in actual package metadata; selected tags combine with AND semantics.
- Added All / Concept / Automated verified evidence filtering.
- Category, search, sort, tags and evidence filters compose and can be cleared.
- Added unit and browser tests for Lead capture + Booking returning the Local service booking site, and for the single automated-verified JSON Workbench.
- GitHub Actions Run #32 passed: 9 Node tests, 10 HTTP routes, JSON Workbench Chromium acceptance and full-site Chromium regression.

## 2026-12-02 — Cloudflare Pages release readiness
- PR #5 merged as 4080916b3b196c2f2e181ae2034f0e0e117fdd98.
- Added post-deployment HTTP smoke checks for homepage, JSON Workbench demo, package manifest evidence and methodology route; remote HTTP requires HTTPS and requests have bounded timeouts.
- Added 3 Node tests for valid deployment, invalid package evidence and insecure remote URL.
- Added npm run smoke:deployed -- <url>.
- Documented Cloudflare Pages Git integration settings: Node 22, build command npm run check, output dist, production branch main, PR previews.
- GitHub Actions Run #40 passed 12 Node tests, 10 HTTP smoke routes, JSON Workbench browser acceptance and full-site Chromium regression.
- CI now archives desktop and mobile screenshots as a 14-day artifact for visual review.
- Cloudflare Pages project is not connected yet; no production URL is claimed.

## Current limitations
- Eight of twelve catalogue entries remain concepts.
- JSON Workbench validates JSON syntax only; it is not JSON Schema validation.
- No paid license, checkout, accounts, AI calls, paid entitlements, CLI/MCP or production deployment.
- No real user, conversion or revenue evidence.

## Next
Current next: complete the Service & Agency Lead Generation Kit PR with one exact-head CI result; then prioritise prompt-to-demo reproducibility and source export before expanding the catalogue.


## 2026-12-02 — Developer Tool Launch Kit
- Added Hookscope, a four-page developer-tool website package: product landing page, interactive local webhook inspector, quickstart docs, sample pricing and changelog.
- Added README, PROMPT, DESIGN, manifest, license boundary, TESTING and CHANGELOG; no backend, account, payment or commercial license is claimed.
- Integrated the package into the catalogue and static build; added dedicated Chromium checks and extended deployment smoke coverage to 15 routes.
- Fixed actual mobile viewport overflow discovered by browser automation; improved CI reliability by using Playwright Chromium installation without redundant apt dependency installation.
- GitHub Actions Run #55 passed: 13 Node tests, 15 HTTP smoke routes, JSON Workbench Chromium acceptance, four-page Hookscope Chromium acceptance and full-site Chromium regression; desktop/mobile evidence artifact uploaded.
- Package manifest and catalogue now record automated-verified. Human visual review and real-user validation remain pending.
- PR #6 is open and ready for merge: https://github.com/yqh-core/blueprint-atlas/pull/6.


## 2026-12-02 — Developer Tool Launch Kit merged; CI cadence corrected

- PR #6 merged by squash as `071735ac98f533385839c5eabca0e7f023ebcac0`.
- Exact PR head `e35023c3086bd18b91f48e237776ab9a7d1200e2` passed CI Run `46883116409`; one verify job completed in approximately 64 seconds. The preceding full run #55 recorded 13 Node tests, 15 HTTP routes and all three Chromium suites.
- The PR's recent Actions history showed repeated cancelled runs on superseded commit heads. This is consistent with excessive push/commit frequency, not evidence by itself of runner queue saturation.
- CI is already a single verification job with one Node install, one Python/Playwright setup and three browser suites. Keep this topology; it is not worth splitting into more workflows or adding matrices for the current repository size.
- New operating rule: finish a coherent feature batch before updating the remote branch; make one consolidated implementation commit, open one PR, and wait for one exact-head CI result. If a fix is needed, consolidate all demonstrated fixes into one follow-up commit. Never poll cancelled/superseded runs.
- Concurrency remains PR-scoped with `cancel-in-progress: true`, which correctly cancels stale heads when a new head is genuinely pushed. Do not disable cancellation or weaken the gates.
- Next product slice: Micro-SaaS Marketing Kit. Cloudflare Pages Git integration remains an external authorization/release task; no production deployment is claimed.


## 2026-12-02 — Micro-SaaS Marketing Kit vertical slice

- Added SignalDesk, an original five-page SaaS marketing package: product landing page, interactive workflow preview, pricing, quickstart, changelog and privacy/data-handling scaffold.
- The demo has three selectable customer-feedback themes, supporting sample quotes, dynamic mention counts and a local-only priority state. It does not claim a backend or send/store user data.
- Pricing switch updates all three illustrative plan prices; quickstart copy, responsive navigation and explicit sample/legal boundaries are included.
- Integrated the kit into catalogue, build output, route/content smoke checks and full-site browser regression; added dedicated Chromium acceptance.
- Added README, implementation prompt, design system, manifest, licence boundary, testing guide and changelog.
- Exact-head PR CI Run 46901394560 passed and PR #7 merged; human visual review and real-user evidence remain separate.


## 2026-12-02 — Micro-SaaS Marketing Kit merged

- PR #7 merged by squash as `b217e33ed5f390ff4ef20ef4b8983cedef600b90`.
- Exact PR head `b621399bfb4443c5045e49fc2944faed2221046b` passed GitHub Actions Run `46901394560` (single `verify` job). Node tests, build/HTTP smoke, JSON Workbench, Hookscope, Micro-SaaS browser acceptance and full-site Chromium regression all passed.
- Third runnable package now merged. No production deploy, human visual review or real-user evidence is claimed.

## 2026-12-02 — Service & Agency Lead Generation Kit merged

- Added Northline Studio, a seven-page editorial service-agency website: homepage, services, work, process, pricing, about and contact.
- Added filterable concept case studies, package selector, short qualified enquiry form, clear scope/deliverable language and local-only success feedback.
- All portfolio projects, brand, pricing and service claims are explicitly fictional examples; no fabricated client proof, address, credential or results are used.
- Integrated catalogue, build output, HTTP smoke and dedicated Chromium acceptance, including mobile screenshots.
- Added reusable service-site method notes based on current agency-site research. Exact-head PR CI is the release gate.


## 2026-12-02 — P4 source distribution prototype (active PR candidate)

- Added generated root `registry.json` with one universal shadcn registry item per runnable package and explicit safe target paths.
- Added registry generator and validator; static build and HTTP smoke now verify the registry is present and contains all four packages.
- Added ZIP + SHA-256 packaging for all four kits, archive integrity checks and clean extraction. CI runs each package browser suite against the extracted ZIP source, not merely the repository folders.
- Added pinned shadcn CLI 4.23.1 validation: build registry, dry-run install and clean-project install of the Service/Agency kit.
- Added tag-triggered GitHub Release workflow for shared package versions. No release tag/assets or public download CTA have been published yet.
- Exact-head PR CI remains the release gate. Public downloads will be linked only after a stable release asset and checksum are verified.


## 2026-12-02 — P1 source distribution merged; P2 visual/product experience batch

- PR #11 merged by squash as `c76293bdb69ee30774dab8ae846d5622c03187d9`.
- Exact PR head `2f79e4022d9b934bbea981327cfd23664f147af2` passed Actions Run #76 (`46907020253`), including Node/syntax/tests/build/HTTP smoke, four versioned ZIP + SHA-256 packages, archive extraction, shadcn 4.23.1 dry-run + clean-project install, four package Chromium suites, full-site Chromium regression and desktop/mobile evidence upload.
- Added Playwright Chromium cache. Run #76 completed successfully; cache benefit still needs comparison across repeat runs, not claimed from one sample.
- Public GitHub Release assets are not yet created: the release workflow exists, but this GitHub integration has no tag/release creation action. No download CTA is shown until a real immutable asset and checksum are available.
- P2 branch: `feat/blueprint-visual-product-experience`. Updated homepage metrics and evidence copy; added real-browser screenshot metadata for all four runnable kits; improved runnable-kit detail with runtime requirements and linked package files; retained CSS layout studies only for concept cards.
- Extended JSON Workbench and SignalDesk Chromium acceptance to capture desktop/mobile package screenshots; CI uploads all four kits' screenshot evidence. Screenshot assets must be materialised from the successful CI artifact into `assets/previews/` before merging this visual batch.
- Research update: VibeFather's product advantage is the end-to-end chain (live demo, exact prompt, DESIGN.md, source ZIP, commercial rights, agent Skill/MCP/CLI); SaaSFrame contributes real-screen taxonomy and user-flow research; Framer and Cruip show strong template discovery, preview, stack variants and clear product packaging. These are design/process references, not assets to copy.


## PR #12 — P2 visual/product experience

- PR #12 opened: https://github.com/yqh-core/blueprint-atlas/pull/12
- Branch: `feat/blueprint-visual-product-experience`; head at PR creation `7366e79ddc31100b7f766486fffb73ed253891bb`.
- Homepage counts/proof copy are corrected for 12 total blueprints and four runnable kits; concept CSS previews are labelled as layout studies.
- Four runnable package records now expose real screenshot paths, exact package contents and static-runtime guidance. Detail views link to package README, prompt, design system, manifest, licence, test guide and changelog.
- JSON Workbench and SignalDesk browser acceptance now generate desktop/mobile screenshot evidence; CI uploads screenshots from all four kits.
- Reusable product quality playbook and fresh competitor research added.
- Not merged; screenshot assets and final exact-head CI are outstanding.


### PR #12 — screenshot assets and detail verification added
- Added one optimised SVG sprite containing actual screenshots of the four runnable demos; source capture provenance is recorded in `assets/previews/README.md`.
- Card and detail views use the correct sprite crop; concept cards retain clearly labelled layout studies.
- Build now requires the screenshot asset. Full-site Chromium acceptance checks all four screenshot styles and verifies all seven direct source-document links for JSON Workbench.
- Updated user-facing evidence label to “CI verified”; catalogue filter and result summary use concise, accurate wording.
- Exact PR #12 head after this batch: pending final branch inspection. CI status has not yet been observed for this PR.


### PR #12 validation correction
- First full PR run #87 (commit `230f56b83d084cf9c7103727f81522cd4c1eac14`) passed syntax/tests/build/HTTP smoke, all four ZIP + SHA-256 checks, clean shadcn registry install, and all four package Chromium suites.
- The full-site browser check failed on a stale test expectation: it still expected the previous wording `automated-verified` after the UI was correctly changed to `CI-verified`. This was a test assertion mismatch, not a product/browser failure.
- Corrected the assertion, added actual SVG image decode verification, regenerated all four preview captures from Run #87 using pinned Playwright 1.56.0 / Chromium 141.0.7390.37, and adjusted card screenshot layout to fill the preview area.
- Final exact-head validation is pending; do not merge until it passes.


### PR #12 Run #90 — second stale assertion corrected
- Run #90 passed syntax/tests/build/HTTP smoke, all four ZIP + SHA-256 package checks, clean shadcn registry install, all four package browser suites, and screenshot sprite decode prerequisites.
- Full-site browser suite stopped at the same evidence-summary assertion, which still required the word `built` even though the accurate UI summary omits a zero-valued built category (`8 concepts · 4 CI-verified kits`).
- Corrected the test to assert the two meaningful categories, not a zero-count label. No product code change was required.
- One final exact-head CI is required before PR #12 can merge.


### PR #12 — rights clarity and Actions runtime modernization
- Run #91 passed all earlier stages and all four package browser suites; the full-site test exposed a strict-mode locator issue because the seven new package-document links plus source link all matched `a[href*="github.com"]`. Changed the assertion to inspect the first package link explicitly.
- Surfaced the root All Rights Reserved boundary and package-specific no-external-use status in every runnable-kit detail; linked the root licence and retained package LICENSE.md links.
- Added a dedicated licensing matrix. No package currently grants external personal, client-work, commercial, redistribution or resale rights.
- Upgraded first-party GitHub Actions to Node 24-compatible majors: checkout@v7, setup-node@v7, setup-python@v7, cache@v6, upload-artifact@v6. Node project runtime remains pinned to 22.
- Final exact-head CI is pending; do not merge until all checks pass.


### P1/P5 rights packaging safeguard
- Found that package LICENSE.md files referred to the root All Rights Reserved licence, but the root text was not included inside each standalone ZIP/registry payload.
- Bundled the exact root licence text into all four package LICENSE.md files.
- Updated package generation to fail if a package licence does not contain the root licence text. This makes ZIP and registry deliveries self-contained on rights terms.


### PR #12 Run #101 — final rights assertion correction
- Run #101 passed syntax/tests/build/HTTP smoke, package ZIP + SHA-256 verification (including root licence self-containment), clean registry installation, and all four package Chromium suites.
- The full-site browser test reached the rights disclosure assertion. The test lowercased the DOM text but compared it with a capitalised search string, so the assertion was case-inconsistent; the UI text itself is present.
- Corrected the assertion to lowercase both sides and include the observed text in any failure message. No product-code change was needed.
- One final exact-head CI remains before merge.


## 2026-12-02 — PR #12 merged; P2/P3 foundation complete

- PR #12 merged to main by squash: `bf00cc12a171d154948c79eb383440b1b3f8a758`.
- Final exact-head CI Run #102 (`46915136819`) passed: syntax/tests/build/HTTP smoke; four ZIP + SHA-256 package checks; shadcn registry dry-run and clean-project install; public/internal-document boundary; all four package Chromium suites; full-site desktop/mobile Chromium regression; evidence upload.
- Evidence artifact ID `15624392521` includes desktop/mobile full-site screenshots, methodology screenshots, four package desktop/mobile captures, versioned ZIPs and SHA-256 sidecars.
- P2 complete: homepage metrics/proof copy corrected; four runnable cards use real pinned-CI screenshots; concept cards are labelled as layout studies; responsive library/detail presentation improved.
- P3 foundation complete: detail pages show runtime, package contents, direct documentation/source links, evidence, limitations and rights status.
- Reusable docs added/updated: `docs/PRODUCT-QUALITY-PLAYBOOK.md`, `docs/LICENSING-MATRIX.md`, competitive research addendum, operating system, commercial strategy, roadmap and continuity.
- All four package LICENSE.md files bundle the exact root All Rights Reserved text. Package generation fails if any package omits it. Registry and JSON manifest state commercial rights are not granted.
- CI modernised to Node 24-compatible Actions majors (checkout@v7, setup-node@v7, setup-python@v7, cache@v6, upload-artifact@v6). Node project runtime remains 22. Pinned Playwright Chromium cache hit restored ~267 MB in roughly 3 seconds.
- Remaining P1 gate: no immutable GitHub Release/tag assets published; current repository integration has GET-only release/ref access, and external-use rights have not been granted.
- P4 Skill/MCP/CLI and P5 paid offer/payment remain deferred until stable release assets and a legally approved external-use licence exist.


## 2026-12-02 — First Agent Skill and shared package schema

- Added the first lightweight Agent Skill at `skills/blueprint-atlas/SKILL.md`; it follows the Agent Skills directory and YAML frontmatter convention and does not introduce a remote service.
- Added `schemas/package-manifest.schema.v1.json` (v1.0.0) as the common metadata contract for catalogue, ZIP, shadcn Registry and future agent adapters.
- Added dependency-free manifest/Skill validation in `scripts/validate-package-manifests.mjs`; wired `npm run package:schema:check` into the existing `npm run check` CI path without adding a new workflow or parallel job.
- Hardened `.github/workflows/release-blueprints.yml`: first-party actions upgraded to Node 24-compatible majors; schema validation required; release blocked while any package has no approved external-use licence.
- Added `docs/AGENT-SKILL.md` and draft licence tier proposal for Personal, Commercial Single-Project, Client Delivery, Agency and Extended/OEM.
- Rights remain All Rights Reserved / not granted. The tier proposal is not an operative licence; no public release or paid CTA is enabled. Owner decisions and qualified legal review remain required.
- CI pending on this coherent branch. Next gate is one exact-head PR run; do not poll superseded runs.


## 2026-12-02 — PR #13 merged; Agent Skill and schema verified

- PR #13 merged to main: `dacc2275c6f61fa72b91d033b35a74cfa09eaedd`.
- Exact-head GitHub Actions Run #108 (`46917776352`) passed. The single verify job completed every stage, including all package and full-site Chromium suites and browser evidence upload.
- First Agent Skill and shared package schema v1.0.0 are now in main.
- The package contract validator is included in the existing `npm run check`; no additional workflow, matrix or parallel job was introduced.
- Release workflow now blocks while external-use licence is not granted. Draft tier proposal covers Personal, Commercial Single-Project, Client Delivery, Agency and Extended/OEM; it is not an operative licence.
- Next gate is owner approval and legal/provenance review. Release assets, download CTA, MCP/CLI and payment remain gated by the decisions recorded in `docs/CONTINUITY.md`.


## 2026-12-02 — Commercial product experience: Agent onboarding and shareable blueprints

- Refreshed live competitor research: VibeFather homepage and /ai integration journey, public integration repository, SaaSFrame, Framer Marketplace, Cruip and Vercel Skills CLI.
- Added `docs/COMMERCIAL-SITE-BENCHMARK.md`, documenting competitor strengths, product gaps, staged priorities and reusable design/delivery rules.
- Added homepage Agent Skill onboarding with exact `npx skills add` command, install steps, Skill source link and copy-command interaction. Linked from desktop/mobile navigation and footer.
- Added shareable detail links: each blueprint dialog can copy a URL with `?blueprint=<id>`; loading that URL opens the corresponding blueprint detail.
- Extended full-site Playwright regression for Agent Skill onboarding, install command copy, share-link copy and direct deep-link loading.
- CI topology unchanged: one verify job; no new matrix or redundant workflow. Exact-head PR validation pending.
- Rights and release remain explicit blockers: root All Rights Reserved, no external-use licence grant and no immutable public Release assets.


## 2026-12-02 — Dedicated crawlable blueprint detail pages

- Added a static generator for `/blueprint/<id>/` pages using the canonical catalogue and prompt builder.
- Generated detail pages include unique title/description/Open Graph metadata, JSON-LD CreativeWork, outcome, audience, conversion path, feature list, page map, runtime, quick start, full prompt, source docs, evidence, rights, risks, variables, FAQ and related blueprints.
- Four automated-verified runnable packages are indexable. Eight concept briefs are noindex until built; they are explicitly labelled as non-runnable.
- Added full-page links to the homepage detail dialog.
- Added HTTP smoke coverage for all 12 detail routes and browser coverage for desktop/mobile rendering, prompt copy, share copy, evidence/indexability and no overflow.
- Optional `SITE_URL` controls canonical tags and sitemap/robots output. No canonical domain is invented while production hosting remains unverified.
- Added reusable `docs/DETAIL-PAGE-SYSTEM.md`; expanded competitor research with VibeFather detail-page and pricing observations.


## 2026-12-02 — Consolidated PR #15 validation setup

- PR #14 was superseded and closed; its complete Agent Skill onboarding and shareable-link changes are retained in PR #15.
- The first browser run exposed a strict Playwright locator collision because both the Agent section wrapper and its copy button shared the `agent-copy` class. The test now targets the actual `data-copy-command` button.
- A workflow file edit briefly produced malformed YAML in an intermediate branch head; the CI workflow was rebuilt from the known-good main version and the clean-consumer Skill install plus test-only `SITE_URL` checks were re-added.
- Current PR #15 exact-head CI is pending after the workflow correction. No merge until the complete single-job verification passes.


## 2026-12-02 — PR #16 consolidated release candidate

- PR #16 is the active candidate against main; PR #14 and PR #15 are closed as superseded, with their implementation retained.
- The final workflow definition was reconstructed from the known-good main workflow and includes the pinned Skills CLI clean-install check plus a test-only `SITE_URL` for sitemap/canonical validation.
- Waiting for an exact-head PR check on commit after the final workflow correction; do not merge without a complete green verify job.


## 2026-12-02 — PR #17 active release candidate

- PR #17 is the sole active candidate against main; PR #14, #15 and #16 are closed as superseded. The consolidated implementation is retained in PR #17.
- Current branch: `feat/blueprint-atlas-final`.
- The workflow is valid and includes `workflow_dispatch`, clean Skills CLI installation, test-only `SITE_URL`, generated sitemap/canonical validation, all 12 detail-route smoke checks and full-site Playwright coverage.
- No Actions run/check has yet been observed for PR #17's current head. Do not merge until the exact head has a complete green verify job. If automatic PR triggering remains unavailable, use Actions → CI → Run workflow on this branch.


## 2026-12-02 — SEO smoke assertion correction

- The generated 12-page build and all 15 existing unit tests passed in the first consolidated CI attempt.
- HTTP smoke caught one escaping mismatch: the Service & Agency title is correctly HTML-escaped as `&amp;`, while the test compared raw ampersand text. The assertion now compares the escaped HTML title. This is a test expectation correction; no product metadata is being weakened.
- Re-run the exact current PR #17 head and require the full site browser suite and clean Skill installer to pass before merge.


## 2026-12-03 — CI efficiency and exact-head correctness batch

- Active PR remains #17, branch feat/blueprint-atlas-final; latest known head before this batch: cc185dd761b7c935fdb1cb5b55331b7980439649.
- The prior manual run #122 tested the earlier head and failed in the site Chromium test at the Agent Skill copy assertion. The test was updated to observe fresh clipboard writes; no post-fix CI result has yet been confirmed.
- Root cause of wasted Actions usage was partly operating cadence: commits/manual runs were triggered too often, including one accidental main run. The measured CI duration was about 1m24s, so there is no evidence that queueing or a long single job is the primary bottleneck.
- Workflow improvements in this batch: PR and manual dispatch share a branch-keyed concurrency group; newer heads cancel obsolete runs; pinned npx tools receive a version-keyed cache; Skill installation uses the checked-out PR workspace rather than main, ensuring the actual proposed Skill is tested.
- Kept the single Ubuntu 24.04 verify job, pinned Node/Action versions, Chromium cache and main safety trigger. No matrix, sharding or broad path filters were added.
- Added docs/DELIVERY-EFFICIENCY.md as the reusable batch-first delivery and CI policy.
- Validation still required: one full exact-head PR CI after this consolidated commit. Do not manually dispatch if GitHub already created the PR synchronize run.


## 2026-12-03 — Detail-page usability batch (in progress)
- Added stable anchor targets and an "On this page" index across the long-form blueprint detail route.
- Desktop navigation is sticky; tablet/mobile navigation becomes a compact responsive grid.
- Added a one-click copy action for the Agent Skill install command on each detail page, with the existing accessible feedback status.
- Extended Chromium acceptance to check anchor navigation and the exact copied install-command prefix.
- This batch improves scanability and task completion without changing the warm editorial design language or overstating concept evidence.


## 2026-12-03 — Homepage first-screen proof batch
- Replaced the decorative hero mockup with a responsive collage of four real browser-captured kit previews.
- Each preview links to its dedicated detail route and includes a concise product/category label.
- Proof overlay is limited to supported facts: four runnable source kits and Chromium-checked browser captures.
- Added desktop/tablet/mobile styling and browser assertions for all four destination links and preview tiles.
- Design principle: show genuine product output above the fold, not a fake screenshot or unsupported traction metric.


## 2026-12-03 — Product terminology and competitor research refinement
- Detail-page evidence badge wording corrected from "Automated verified" to "CI verified", matching the actual automated evidence level.
- Agent onboarding copy now names the "Blueprint Atlas Agent Skill" without implying an open-source licence grant.
- Refreshed the VibeFather benchmark against its current homepage, representative template detail page and pricing page; recorded dated counts, tier inclusions, alternate-build/variable pattern, prompt/DESIGN exposure and FAQ coverage.


## 2026-12-03 — P3 catalogue and demo-conversion batch (active PR #17)

- Fixed four missing commas in the four runnable catalogue records; syntax, unit tests, build, HTTP smoke, ZIP/SHA, Registry installation and all four package Chromium suites passed in Actions Run #131.
- Run #131 exposed a full-site browser failure in the Agent Skill copy action; the handler is now bound directly to the explicit `[data-copy-command]` button. Run #133 verified that fix and all package suites, then exposed a case-sensitive test assertion: the visible status label is intentionally uppercased by CSS, so the browser check now normalizes the rendered text before comparing it.
- P3 implementation: relevance-ranked search, live category/tag facet counts, disabled zero-result options, clear-search/clear-all controls, live demo iframe on runnable detail pages, taxonomy chips and related products ranked by shared needs.
- Run #131 is not a green release gate because the final full-site browser acceptance failed. The next coherent head must pass the complete exact-head workflow.


## P3 exact-head follow-up — 2026-12-03

- Run #133 passed syntax, unit tests, build/HTTP smoke, package archives, clean Registry install, public-page boundary checks and all four package Chromium suites.
- The remaining full-site failure was only the test comparing title-case `CI verified` against the browser-rendered uppercase `CI VERIFIED`; the assertion now checks the visible label case-insensitively.
- Contextual tag counts now respect the active category. Related recommendations require a shared need tag or the same category; shared evidence level alone is not treated as relevance.
- Awaiting one final full CI result on the corrected exact PR head.


## CI harness follow-up — Run #134

- Run #134 passed all checks through the four standalone package Chromium suites.
- Full-site browser acceptance reached the crawlable detail-page checks and failed because the clipboard mock was registered with `add_init_script` before `set_content`; that setup path did not reliably install the stub for the injected document.
- The browser test now installs the secure-context and clipboard stub directly after `set_content`, matching the already-passing homepage test pattern. This is a test-harness correction, not a product clipboard defect.
- Cloudflare Pages build configuration was also made leaner: Pages runs `npm run build` to produce `dist`; GitHub Actions remains responsible for the full verification suite.


## Merged release checkpoint — 2026-12-03

- PR #17 merged into `main`: `991d44cb16066ad10108065efab89c3e2ddf3685`.
- Exact PR head `a603d5ce2359689383de69e3dc543716724dc7dd` passed CI Run #135 (`47004989629`), including full-site Chromium acceptance and all four package browser suites.
- P1–P3 complete: Agent Skill/detail-page baseline merged; four runnable detail pages expanded; catalogue discovery and embedded demo conversion shipped.
- P4 not released: All Rights Reserved remains active pending owner-approved licence terms and qualified review.
- P5 not deployed: Cloudflare Pages Git integration and production smoke remain outstanding.
- P6 not validated: no real paid-intent signal; no checkout built.


## 2026-12-03 — CI evidence and batch-cadence correction

- Reviewed recent Actions history: Runs #131–#135 followed rapid PR-head updates; superseded heads were cancelled. Full CI typically completed in ~60–90 seconds.
- Run #135 passed the exact PR head. Run #136 repeated the full suite on the squash merge commit (~66 seconds). This is push churn and duplicate post-merge validation, not demonstrated queue saturation.
- Keep the single verify job, pinned caches and concurrency cancellation. Adopt one complete vertical slice per remote push. Main-push safety remains until branch protection is verified.
- Four package manifests now reference the exact successful Run #135, tested source commit and verification timestamp rather than stale or pending test notes.
- Current catalogue batch introduces five grouped buyer-task facets, with grounded tags, contextual counts and AND matching.


## 2026-12-03 — CI harness diagnosis and P5 hardening

- Run #137 passed clean Skill install, Node syntax/unit/build/HTTP smoke, ZIP/SHA, clean shadcn registry install, internal-document boundary and all four package Chromium suites. Full-site browser acceptance failed at the initial 12-card render.
- Root cause: `scripts/browser-check.py` strips the application import in its inline test harness using a hard-coded import string. The catalogue UI import had changed to include `taxonomyGroups`, but the harness still stripped the old import. The browser test therefore executed an unresolved import and rendered no cards. This is a browser harness drift, not a product filtering failure.
- Corrected the harness to strip the canonical current import and to report page errors before the first render assertion.
- P5 review found two real release issues: a global `X-Frame-Options: DENY` / `frame-ancestors 'none'` blocked same-origin demo iframes; the sitemap omitted the homepage and methodology page and root pages had no canonical.
- P5 build now uses stable `SITE_URL` for canonical metadata and sitemap; preview builds are noindex/disallowed via `CF_PAGES_BRANCH`. Production deployed smoke covers 30 routes plus canonical, sitemap, robots and frame policy.


## 2026-12-03 — Run #138 test-fixture correction

- The first full deploy-smoke contract test passed, including all four demos/manifests/detail routes, six canonical URLs, sitemap, robots and same-origin frame headers.
- The negative test intended to prove that an unverified manifest is rejected failed earlier because its fake JSON Workbench demo response omitted the newly required same-origin frame headers. The deployment validator correctly stopped at that earlier security assertion.
- Updated the negative fixture to include the required frame headers so the test reaches and verifies the intended bad-manifest rejection. No production behavior change.


## 2026-12-03 — Browser fixture selector alignment

- While the next exact-head CI was running, source inspection confirmed the JSON Workbench's actual H1 is “Make JSON make sense.” rather than the product name. The iframe acceptance now waits for the real H1 and asserts its task-oriented copy, avoiding a false timeout.
- This remains a test-only selector correction; the actual iframe URL and package page are still exercised.


## 2026-12-03 — Run #141 catalogue acceptance alignment

- All core checks, package archive/registry checks, and four standalone package Chromium suites passed.
- Full-site browser acceptance reached the existing multi-filter scenario and failed because the old test still clicked the pre-taxonomy labels `Lead capture` and `Booking`, which are no longer rendered as facet labels.
- Updated the acceptance scenario to the new buyer-facing terms `Lead generation` (four matching products) and `Book appointments` (one intersection: the local booking concept). This preserves the intended AND-filter test.


## 2026-12-03 — CI cache efficiency

- CI remains one Ubuntu 24.04 verify job with concurrency cancellation.
- Refined Playwright caching: pip wheel cache + pinned Chromium cache; browser download runs only on cache miss. The Python package remains installed on each fresh runner, and all Chromium suites still execute.
- This is a measured, low-risk optimisation; no tests were removed and no matrix was added.


## 2026-12-03 — Run #143 browser-context separation

- Core checks, package archives/registry and all four package Chromium suites passed.
- Full-site browser acceptance reached the detail page but the copy-link assertion did not observe the clipboard value after changing the test from `set_content` to a routed `goto` context.
- Separated the two concerns: keep the established `set_content` fixture for copy/prompt/skill interactions, and use a dedicated routed browser page solely to verify that the same-origin live-demo iframe loads the real JSON Workbench H1. This avoids coupling clipboard stubs to iframe navigation.


## 2026-12-03 — PR #18 merged and verified

- PR #18 merged to `main` at `7bb2f1924b23def809affc722b066f9b65923342`.
- Exact PR head `bf14d2c688144a3601f8345d0d2adccf44d352a0` passed full CI Run #144 (`47012287215`): clean install, syntax/unit/build/smoke, ZIP/SHA, Registry consumer install, public/internal boundary, all four package Chromium suites and full-site Chromium acceptance.
- Shipped grouped buyer-task taxonomy, contextual counts/AND filters, same-origin live-demo iframe verification, canonical/sitemap/robots generation and 30-route deployment smoke.
- CI now caches pip wheels and pinned Chromium; Chromium installation is skipped on cache hit. No test suites were removed.
- Squash merge used `[skip ci]` because the exact PR tree had already passed Run #144; this avoids a redundant full main-push run while preserving the main-push safety workflow for direct pushes.
- P4 rights, P5 Cloudflare connection/production URL and P6 real buyer evidence remain outstanding.


## 2026-12-03 — Agent-readable catalogue distribution

- Added a generated plain-text interface inspired by the public interoperability pattern used by VibeFather: `/llms.txt`, `/llms-full.txt` and `/blueprint/<id>.md` for all 12 catalogue entries.
- The generator reuses `src/catalog.mjs` and `buildBlueprintPrompt()`; no parallel hand-maintained catalogue was created.
- Machine-readable output distinguishes four automated-verified runnable packages from eight concept briefs, and includes evidence, technical boundaries, source/demo availability and All Rights Reserved notices.
- Extended build assertions, local HTTP smoke and deployed smoke to cover the new text endpoints.
- No MCP, CLI, hosted API, commercial licence or production deployment is implied.


## 2026-12-03 — Accessibility baseline

- Added semantic accessibility smoke assertions to the existing full-site Chromium acceptance suite; no extra workflow, job or third-party package.
- Covered homepage, open blueprint dialog, runnable detail, concept detail and methodology: accessible names, labelled controls, image alt attributes, navigation labels, main landmark and visible H1 count.
- PR #20 merged as `c39b7813c3452c195a5f31f12257003edd969b73`; exact head `e7dc15097f226e1d71da105ebc189de019d1e5d0` passed full CI Run #147. This does not replace manual keyboard/screen-reader or WCAG contrast review.


## 2026-12-03 — Agent-readable and accessibility batches merged

- PR #19 merged as `3e60bf810f8c7100617bfd785761ef8da9dc4e36`; exact head passed full CI Run #146 (`47022207845`). Machine-readable catalogue: `/llms.txt`, `/llms-full.txt` and 12 per-blueprint Markdown endpoints.
- PR #20 merged as `c39b7813c3452c195a5f31f12257003edd969b73`; exact head passed full CI Run #147 (`47022558746`). Semantic accessibility smoke is now part of the existing full-site Chromium suite.
- Both PRs used the existing single CI job; squash merge commits used `[skip ci]` to avoid repeating already-passed full validation on identical trees.


## 2026-12-03 — Production release acceptance closed

- PR #21 merged with explicit Cloudflare Worker static-asset configuration.
- Production URL: https://blueprint-atlas.yqhgry.workers.dev.
- Online deployment acceptance Run #6 (47039441078) passed 31/31 routes, canonical URLs, sitemap, robots and same-origin iframe policy.
- Full CI Run #163 (47039441126) passed syntax, unit/build/smoke, Wrangler dry-run, package ZIP/SHA/extraction, Registry clean-project install, four package browser suites and full-site browser suite.
- The deployed artifact reports source commit 2f7a29aa1661dc7a17b50553d186a010b8361f4b. Later main commits through 58fb59d changed test/workflow wiring only.

## 2026-12-03 — P1 discovery refinement started

- PR #22: https://github.com/yqh-core/blueprint-atlas/pull/22
- Whole-card activation opens the detail dialog without stealing clicks from nested controls.
- Added Ctrl+K / Cmd+K search focus and text selection; retained / shortcut.
- Extended the existing Playwright site suite for card-surface and keyboard behavior.
- No new Actions workflow, job, dependency or matrix. Exact-head CI pending; do not mark merged or deployed until checks pass.


## 2026-12-03 — Commerce storefront vertical slice

- Promoted the commerce concept into the fifth runnable package, FORMA Objects Commerce Storefront.
- Added original editorial retail UI, six sample products, collection filters, price sorting, finish variants, cart drawer, quantity updates and subtotal.
- Checkout remains an explicit hosted-provider integration boundary; no payment data, order creation, inventory, tax or fulfilment is claimed.
- Added package README, build prompt, design system, manifest, repository licence bundle, testing guide and changelog.
- Added dedicated Playwright Chromium acceptance to the existing single CI job; ZIP/SHA and extracted-source validation remain in the same pipeline.
- Added catalogue detail walkthrough, technical boundaries, troubleshooting, registry entry and local/deployed smoke routes.
- Automated evidence is provisional until exact-head CI passes; human visual review and real-user evidence remain separate.


## 2026-12-03 — Commerce storefront production verification

- PR #23 merged as `d5c3bbb44ab61a61749f953d5a2db6c7c201e6c2`.
- Exact PR head `756861dd3269dc140404b7206ce10bf5345937e5` passed CI Run #175.
- Main CI Run #176 passed and online deployment acceptance Run #8 passed against the merged revision.
- The fifth runnable package is now part of the production build: `/blueprints/commerce-storefront/`; catalogue detail ID remains `commerce-store`.
- This is automated verification of a static demo, not evidence of live inventory, payment, fulfilment, human usability or demand.


## 2026-12-03 — Operations Dashboard vertical slice in progress

- Promoted `analytics-dashboard` into the sixth runnable package, `operations-dashboard`, titled Northstar Operations Dashboard.
- This is an in-product admin console, not a marketing landing page: service health, KPI trends, incident triage, record detail, local acknowledgement, activity, report views and CSV export.
- Includes deterministic sample data, explicit no-auth/no-backend boundaries, local-only actions, dark theme, command palette and responsive off-canvas navigation.
- Dedicated Playwright Chromium acceptance is integrated into the existing single CI job. Exact-head CI and production deployment acceptance are pending.
- Next P3 work after this package: booking system, then portfolio. Improve the Atlas shell's own technical visual identity in a separate, measured visual-system batch.


## 2026-12-03 — Operations dashboard production verification

- PR #24 merged as `41eb5ec9b9711b826fb884ff6bf3ec754d623585`.
- Exact PR head `859d4083697610b86eb8b8966dafeb9b766c7b87` passed CI Run #183.
- Main CI Run #184 and online deployment acceptance Run #9 are the post-merge verification gates.
- Sixth runnable package: `/blueprints/operations-dashboard/`; catalogue detail ID `analytics-dashboard`.
- The demo is an operations console with deterministic fictional data; no auth, RBAC, telemetry, alerting, audit backend or persistence is claimed.


## 2026-12-03 — Appointment Booking vertical slice in progress

- Promoted `local-booking` into the seventh runnable package, Stillpoint Studio Appointment Booking.
- Guest flow: service choice → date → sample available time → guest details/consent → local request preview.
- Added service duration/fee, disabled sample slots, local time-zone label, validation, summary, reset and keyboard-dismissible confirmation dialog.
- The local confirmation explicitly does not create a real appointment, send an email, check a calendar or process payment.
- Dedicated Playwright Chromium acceptance is integrated into the existing single CI job. Exact-head CI and production deployment acceptance are pending.
- Next P3 product: Portfolio. The Atlas shell's own technical visual identity remains a separate design-system batch.


## 2026-12-03 — Appointment Booking production verification

- PR #25 merged as `e521493d711c031bd92e803a4ae9cc854526ac65`.
- Exact PR head `99f8e6b30e2d8902ac62ab667083d074e4e3a768` passed CI Run #189.
- Main CI Run #190 and online deployment acceptance Run #10 passed against the merge SHA.
- Seventh runnable package is live at `/blueprints/appointment-booking/`; catalogue detail ID `local-booking`.
- The demo ends at a local request preview. No calendar, email, payment or persistent booking is connected.


## 2026-12-03 — Creative Portfolio vertical slice in progress

- Promoted `creator-portfolio` into the eighth runnable package, Aster Studio Creative Portfolio.
- Includes six structured fictional case studies, Digital/Identity/Editorial filters, keyboard-operable detail drawer, services, about, theme toggle, mobile nav and validated local enquiry preview.
- Fictional projects are explicitly labelled concept work. No client logos, testimonials, awards, revenue or performance results are fabricated.
- Dedicated Playwright Chromium acceptance is integrated into the existing single CI job. Exact-head CI and production deployment acceptance are pending.
- After this slice, all four requested P3 product types will have runnable packages. Next priority is the Atlas platform's own visual-system upgrade, followed by read-only MCP/CLI design and the licensing gate.


## 2026-12-03 — P3 vertical-slice milestone complete

- PR #24 Operations Dashboard merged: `41eb5ec9b9711b826fb884ff6bf3ec754d623585`.
- PR #25 Appointment Booking merged: `e521493d711c031bd92e803a4ae9cc854526ac65`.
- PR #26 Creative Portfolio merged: `ada83cf708832070f88575599521d21679c5e711`.
- Creative Portfolio exact PR head `df9864227fbbc990cc52e771d3ae669dd1da0ab9` passed PR CI Run #197.
- Merge SHA `ada83cf708832070f88575599521d21679c5e711` passed main CI Run #198 and online deployment acceptance Run #11.
- Eight runnable packages are now represented in the generated shadcn registry: JSON Workbench, Hookscope, Micro-SaaS Marketing Kit, Service/Agency Lead Generation Kit, Commerce Storefront, Operations Dashboard, Appointment Booking and Creative Portfolio.
- P3's four target product types (SaaS Dashboard, Ecommerce Storefront, Booking System and Portfolio) now have runnable demos, package documentation and dedicated Chromium acceptance in the existing CI job.
- Evidence boundary: these are automated checks of deterministic local/static demos. They do not prove production authentication, real integrations, human usability, customer demand, revenue or third-party redistribution rights.
- Next: improve Blueprint Atlas' own homepage/catalogue visual system and detail-page conversion experience; then specify read-only MCP/CLI contracts. Licensing/paid distribution remains gated on provenance and rights review.


## 2026-12-03 — Competitor strategy and catalogue quality contract

- PR #31 merged at `6a644a1775a9d60e39d761d1f95a2205322152a5`; exact-head CI Run #217 (`47080565368`) passed. Added the competitor gap and execution plan for VibeFather, Framer and Relume; reconciled README, root handoff, roadmap and authoritative continuity.
- Competitor direction: VibeFather's discovery → live demo → prompt/design/source → agent handoff → rights path; Framer's live preview and clear template merchandising; Relume's brief → sitemap → wireframe → style guide workflow. Atlas should differentiate with runnable, inspectable packages and reproducible evidence, not inflated counts.
- PR #32 merged at `00ad221ddfeade2809a8bd25431c64fc303018d5`; exact-head CI Run #219 (`47081092500`) passed. Added `scripts/validate-catalog-quality.mjs` to `npm run check`, enforcing the content contract for all eight runnable packages and preventing concept entries from advertising runnable demos/source packages.
- CI topology unchanged: one `verify` job, no new workflow/matrix. The added check runs in the existing Node validation step. No site asset changed and no deployment is implied.
- Product next slice: turn the browser-local brief builder into a structured build pack with project brief, sitemap, design-system direction, agent prompt and release checklist. Keep it deterministic, transparent and free of unclaimed AI generation.


## 2026-12-03 — Workflow-first discovery refinement (in PR)

- Added four direct, outcome-led entry cards for the four newer runnable packages: Commerce Storefront, Operations Dashboard, Appointment Booking and Creative Portfolio.
- The cards sit between the library introduction and search controls, complementing the four real browser-captured hero previews without pretending the remaining kits have screenshot evidence in the hero.
- Each card links to its existing crawlable detail route and describes only interactions already present in that package. The booking card explicitly says request preview; the commerce card says local cart flow.
- Added full-site Chromium assertions for all four routes, labels and link order. Existing responsive overflow and accessibility checks remain the release gates.
- This batch is pending exact-head CI; do not mark the change shipped or deployed until the PR check and production acceptance are recorded.


## 2026-12-03 — Workflow-first homepage discovery shipped

- PR #35, `Improve homepage discovery with workflow-first kit entry points`, merged by squash as `4479699b63dc812c311dbe08add862adbc531009`.
- The four new task cards surface Commerce (Sell online), Operations (Run operations), Booking (Take bookings) and Portfolio (Show your work) before the full catalogue controls.
- Each card links to its existing crawlable product detail route. Copy explicitly distinguishes local cart behaviour, sample operations data and appointment request preview from production integrations.
- Added responsive styling, reduced-motion handling and Chromium assertions for the exact four routes, labels and order.
- Exact PR-head CI Run `47089095418` passed. Post-merge main CI Run `47101362567` passed all package and site browser checks; production online acceptance Run `47101362525` passed on the same merge SHA.
- No new dependency, workflow, job, matrix or external request was introduced. The existing single-job CI and separate production smoke remain intact.
- Current catalogue remains 12 entries: 8 runnable packages and 4 concept briefs. No public download asset, commercial licence, checkout, user adoption or revenue claim is introduced.


## 2026-12-03 — Clean initial-state package preview evidence

- PR #36 merged as `b7eb906af01cdfc022837f7a5d72610386866c40`; exact tested head `85b27dd96f1d97e1c03e40b4ff7d79020403410b`.
- CI Run `47102743691` passed in 110 seconds. Existing full-page interaction screenshots remain unchanged.
- Four package browser checks now capture desktop screenshots immediately after first load and mobile screenshots before opening menus or changing state.
- New evidence artifact `15716516484` contains clean Commerce, Operations, Booking and Portfolio desktop/mobile previews. Review confirmed the desktop captures show first-use product states, not open carts, settings routes, confirmation dialogs or export toasts.
- No new dependency, job, matrix or public website asset was added. PR #36 merged with `[skip ci]` after exact-head CI because it changed only browser acceptance capture code.
- Next implementation slice: integrate optimized screenshots into the four homepage task cards and add Chromium image-load assertions.


## 2026-12-04 — Buyer comparison, source audit and CSP-safe release gate
- PR #49 merged the buyer comparison workspace for all eight runnable kits, generated from the canonical catalogue, plus the repeatable third-party asset audit.
- PR #50 merged as `a6ac96f97c0e564db8ffd3e508ae71e23e9437fb`; exact-head CI Run `47145212075` (Run #265) passed with CSP-enforced Chromium acceptance, same-origin comparison JS/JSON assets and selection/accessibility/responsive checks.
- CI efficiency: removed the duplicate full verification run on main push; required PR verification and deliberate manual dispatch remain. No matrix expansion or weakened tests.
- Production deployment of `a6ac96f` has not yet been independently confirmed. Do not mark the comparison route production-accepted until the online smoke verifies deployed source SHA, `/compare/`, its JS/JSON assets, canonical URL and sitemap.
- Catalogue remains 12 entries (8 runnable kits, 4 concept briefs). All eight detail pages still need a consolidated buyer-copy/onboarding pass; route existence is not equivalent to completed onboarding quality.
- Added `docs/PRODUCT-CONFIGURATOR-BRIEF.md` as the acceptance baseline for the ninth runnable package: a real rule-driven modular desk configurator with live SVG preview, integer-cent price calculation, compatibility validation, local variant comparison and versioned export.
- All package rights remain All Rights Reserved; no external-use, commercial/client-delivery, redistribution or resale permission is granted.


## 2026-12-04 — Buyer-first detail page vertical slice
- PR #51 merged at `018d6d5294402c2aa467bd56a51425880271c850`; exact-head CI Run `47146881893` passed.
- The first product-experience batch is now in progress on `feat/buyer-first-detail-pages`.
- All eight runnable detail pages receive explicit best-fit / non-fit guidance, prerequisites, first-run steps, functional demo walkthroughs, precise technical boundaries and product-specific production integration checklists.
- Generator labels distinguish demo functionality from future build scope; runtime dependency statements are grounded in manifests (zero declared third-party runtime dependencies).
- Browser acceptance now checks all eight generated detail pages for buyer decision sections, production handoff, navigation, prerequisites, accessibility semantics and mobile overflow. Existing real-preview checks remain for the four packages with dedicated screenshots.
- This is a PR branch pending full CI. No merge, deployment or live-page acceptance is claimed.


## 2026-12-04 — Eight buyer-first detail pages released
- PR #52 merged as `ecba9d3c0dfc403c9577586c6c1325aa2d281eb5`.
- Added product-specific best-fit and non-fit guidance, runtime prerequisites, accurate runtime dependency status, clearer demo-versus-build wording and production handoff checklists for all eight runnable packages.
- Extended browser acceptance to all eight generated detail pages, checking decision sections, TOC links, prerequisites, production handoff, accessibility semantics and 390px mobile overflow. Existing real-preview checks remain in place.
- Extended deployed smoke to require buyer-fit and production-handoff sections on all eight runnable detail routes.
- Exact-head full CI Run `47150327668` passed on `880677e44edda33064447e373e05202a4f117b16`.
- Production online acceptance Run `47150770441` confirmed the exact deployed merge SHA `ecba9d3c0dfc403c9577586c6c1325aa2d281eb5`, 54 routes, canonical URLs, sitemap, robots and same-origin demo framing.
- Next: complete source and third-party asset provenance/licence audit; Product Configurator follows.


## 2026-12-04 — Complete source and third-party asset provenance audit (in progress)
- Added per-package provenance declarations to all eight runnable manifests and formalised the provenance object in Package Manifest Schema v1.0.0.
- Added the central machine-readable inventory assets/provenance.json and human-readable docs/ASSET-PROVENANCE.md.
- Expanded the repeatable asset gate to scan package HTML/CSS/JS, shared SVG assets, local resource references, direct network calls, remote fonts, dependency declarations, rights notices and committed screenshot provenance/byte sizes.
- Corrected preview evidence: the eight committed WebP captures originate from CI Run #233, commit c304140ab1a561f7788d865a68cc2604959fe582, artifact 15722985302; old README language was stale.
- Static inventory found zero package runtime dependencies, zero bundled font files, zero third-party icon packages and no third-party image files inside packages. Shared preview images are CI browser screenshots; favicon/OG artwork is in-repository vector material.
- Root and package licences remain All Rights Reserved; commercial/client-delivery/redistribution rights remain not granted. Publisher authorship attestation remains pending.
- CI-only tools and their declared licences are inventoried; transitive npx dependency locking and full-SHA pinning of GitHub Actions remain explicit future supply-chain hardening tasks.
- PR branch is pending full CI; no merge or production deployment is claimed.


## 2026-12-04 — FORMA Modular Desk Configurator (ninth package candidate)
- Added a browser-only configurator package with no external runtime dependencies or third-party assets.
- Pure core module provides typed options, compatibility validation, integer-minor-unit itemised pricing, deterministic versioned snapshots and field-level comparison.
- UI provides live SVG material/dimension/frame/accessory updates, disabled options with reasons, invalid-state price suppression, local-only two-variant save/compare, JSON/text download and clipboard feedback.
- Added seven Node unit tests and package documentation; integrated the new package into the canonical catalogue.
- In progress: full-site count/route updates, Chromium end-to-end acceptance, ZIP/Registry packaging, screenshot evidence and production smoke. The branch is not yet merged or deployed.


## 2026-12-04 — FORMA Modular Desk Configurator released to production
- PR #54 merged as `8c7ad594770b0f304701c275b8d68d4f022b8ce6`.
- Exact-head full CI Run `47158422903` passed: Node tests, static build and HTTP smoke, schema/catalogue/provenance/asset audit, Worker dry-run, nine runnable package ZIP/SHA-256 archives, shadcn Registry clean-consumer install, nine package Chromium suites, full-site browser regression and comparison CSP acceptance.
- Production online acceptance Run `47226486300` confirmed the deployed source SHA exactly matched the merge SHA and passed **61 routes**, canonical URLs, sitemap, robots and same-origin frame policy.
- Production catalogue is now 13 entries: nine runnable packages and four concept briefs. FORMA is the ninth runnable package.
- No commercial-use, client-delivery, redistribution or resale rights were granted; all package rights remain All Rights Reserved. No live inventory, supplier quote, order or payment integration is claimed.
- Next product research is recorded in Issue #55: Tracepath Interactive API Request Lifecycle Explainer for technical B2B SaaS, DevTools and cloud-infrastructure teams.


## 2026-12-04 — Tracepath Interactive Explainer implementation

- Added Tracepath — API Request Lifecycle Explorer as the tenth runnable package and fourteenth catalogue entry.
- Implemented five deterministic request branches, scenario-driven SVG routing, inspectable trace navigation, illustrative latency waterfall and versioned JSON/text exports.
- Added buyer-facing package documentation, manifest, rights notice, provenance, Node tests and dedicated Chromium acceptance; integrated the catalogue, detail route, Registry, ZIP/SHA-256, build, smoke and CI.
- All Rights Reserved remains active. Full exact-head CI, human visual review, buyer validation and production deployment acceptance remain separate gates.


## 2026-12-04 — Tracepath production release completed

- PR #57 merged: `850c656ad6b04b0ca2c6c25d4431d3f2ee50a310`.
- Exact-head full CI Run `47234214805`: success. All ten package Chromium checks, site browser regression, comparison CSP, Node tests, build/smoke, package archives and Registry clean-consumer install passed.
- Production online acceptance Run `47234463346`: success; exact deployed SHA verified across 68 routes, canonical URLs, sitemap, robots and same-origin frame policy.
- Production catalogue: 14 entries (10 runnable packages, 4 concepts). Tracepath is live.
- No third-party runtime dependencies or external assets added. All Rights Reserved remains in force; publisher authorship attestation remains pending.


## 2026-12-04 — Package Schema and rights alignment

- Replaced the stale conceptual schema note with the actual canonical `schemas/package-manifest.schema.v1.json` v1.0.0 contract. Clarified catalogue projection versus portable package manifest, evidence vocabulary, provenance fields, rights semantics, ZIP/Registry/Agent Skill adapters and migration rules.
- Updated the rights matrix from eight to ten runnable packages, adding FORMA Modular Desk Configurator and Tracepath. All ten remain All Rights Reserved with `commercialLicense: not granted`.
- Updated Agent Skill and commercial strategy documentation: the Skill is shipped and CI-verified; MCP/CLI remain deferred until repeated real workflows justify them; payment remains blocked on approved rights and buyer evidence.
- Marked FORMA's ninth-package brief as released and production-verified.
- Next development focus: inspect and refine all ten buyer journeys and the comparison workspace against the now-complete package catalogue. Do not add another product or payment system until real buyer feedback and rights clearance justify it.


## 2026-12-04 — Buyer journey, comparison and Agent handoff hardening

- Reviewed the current production baseline and all ten runnable package manifests. The existing catalogue-quality gate already requires buyer fit/non-fit, prerequisites, guided demo steps, technical boundaries, troubleshooting and production handoff for each runnable kit.
- Updated generated product details to read declared runtime dependencies, data handling and manifest schema version from each package's own \`manifest.json\`; generated Markdown product exports carry the same facts. This removes the previous hardcoded dependency statement and keeps buyer-facing engineering facts aligned with the portable package contract.
- Extended full-site Chromium buyer-detail coverage to all ten runnable kits, including Tracepath, and asserted that dependency and data-handling facts appear on every runnable detail page at mobile and desktop widths.
- Rebuilt the comparison model around five buyer decision groups and 16 grounded dimensions. It now consumes package manifest dependencies, data handling, limitations and commercial permission alongside canonical catalogue buyer-fit, demo, capability and production-handoff facts.
- Upgraded \`/compare/\` with per-package fit/non-fit summaries, grouped engineering matrix, "Show differences only", explicit integration-cost caveats and rights disclosure. Kept all executable JavaScript and JSON same-origin for strict CSP compatibility.
- Expanded comparison unit and Chromium coverage for ten selectable packages, 16 matrix dimensions, manifest-backed facts, differences-only mode, selection caps, empty states, CSP, keyboard labels and mobile overflow.
- Reworked the Agent Skill into a complete buyer-task selection and traceable implementation handoff. It fails closed on ungranted rights and explicitly separates package discovery from source reuse.
- Added \`docs/BUYER-VALIDATION-PLAN.md\`: 8–12 interview protocol, task-based demo observation, evidence levels E0–E4 and paid-pilot decision rules. This is a research protocol only; no buyer interview, purchase or revenue is claimed.
- Updated the comparison and Agent distribution guides. Publisher authorship attestation remains pending; all ten package rights remain All Rights Reserved and \`commercialLicense: not granted\`.
- CI policy remains one full PR validation per current head with superseded runs cancelled. No extra manual workflow dispatch, test sharding or quality-gate bypass is introduced.

## 2026-12-04 — Online acceptance workflow repair and live preview slice

- Inspected PR #64 and found the online smoke workflow's manual SHA-validation shell block had been truncated, with the production-build decision and final smoke steps displaced. The first repair exposed a second issue: double-escaped newline sequences in the `printf` and file-matcher expressions.
- Corrected the workflow on the PR branch; final exact head `2f23b216bff29e385a721dbd060c9b639c1de460` passed CI Run #321 (`47298038267`) and PR #64 merged as `c584ad6ed8b161e50954d2f7717f098d466005a1`.
- The repair preserves strict 40-character SHA validation and separates production build inputs from acceptance-tool-only changes. The workflow now self-triggers when its own YAML changes, so workflow-only edits receive an online acceptance run against the current deployed build.
- Workflow repair did not change product code or production deployment. Product source remains PR #57 merge `850c656ad6b04b0ca2c6c25d4431d3f2ee50a310`.
- Started `feat/complete-interactive-kit-previews`: FORMA and Tracepath will use their actual package routes as live homepage and detail-hero previews rather than CSS-simulated artwork. Added a catalogue preview-mode contract, responsive iframe presentation, real-package Chromium assertions, Tracepath HTTP smoke coverage and reusable preview guidance.
- At the time of this entry the feature branch was not yet merged; PR #65 later merged and its production deployment was verified in the follow-up entry below.

- PR #65 initial exact-head CI Run #322 failed at the syntax/build gate because the new FORMA catalogue property lacked a separating comma. The syntax issue was corrected before the next exact-head run; the same consolidated update also added the live preview to the quick-detail modal and a browser assertion for it.

## 2026-12-04 — Live preview release and production acceptance repair

- PR #65 merged as `03961259bc674dbba07d264f4f75d1ba9e18f890`. Exact-head CI Run #324 (`47302530064`) passed all ten package browser suites, the Blueprint Atlas homepage browser suite and buyer comparison interactions.
- Product result: FORMA and Tracepath use real same-origin package routes in homepage cards, quick-detail modal and detail-page hero. The two former CSS-style runnable preview treatments are removed from buyer-facing paths. The catalogue quality gate requires a runnable package to have a real screenshot or live interactive preview.
- Online acceptance Run #33 confirmed the deployed source SHA `03961259bc674dbba07d264f4f75d1ba9e18f890`, but reported 66/68 because two comparison-route assertions still expected obsolete strings from an older generated page. The production comparison page was not broken: its current generator emits `Check fit before features` and fetches `/compare/comparison.json`.
- PR #66 updated the smoke assertions to match the canonical page generator and expanded production coverage to include `/src/app.js` and `/src/catalog.mjs`. Exact-head CI Run #327 (`47303484547`) passed; PR #66 merged as `5216abe9fe05a848ff89e44928a4e6220f3689a8`.
- Production online acceptance Run #34 (`47303800935`) passed 70 routes plus canonical URLs, sitemap, robots and frame policy. BUILD-INFO confirmed deployed product source `03961259bc674dbba07d264f4f75d1ba9e18f890`. PR #66 changed only acceptance tooling; no extra product deployment was needed.
- The comparison smoke now validates the current generated UI and its real JSON data request; deployed smoke also confirms the live-preview renderer and canonical catalogue fields are present in production.


## 2026-12-04 — Second-pass product experience shipped

- PR #67 merged as `8f4005f4016b0c0a85ae6eabbe1b4d38b2dc4e4f`.
- Exact-head CI Run #47325297482 passed the full validation suite: syntax, Node tests, build/HTTP smoke, Registry, package schema, catalogue quality, continuous provenance audit, Worker dry-run, ZIP/SHA verification, all ten package Chromium suites, full-site browser acceptance and comparison interaction acceptance.
- All ten runnable detail pages now have distinct product-level art-direction themes derived from their own catalogue visual briefs. The real demo routes, product-specific copy, boundaries, and rights disclosures remain intact.
- Comparison selected-product summaries now surface runtime, manifest-declared dependencies, production handoff task count and manifest-backed data handling before the full 16-dimension matrix.
- Continuous provenance checks now detect drift between package manifests and the central ledger for source origin, publisher attestation, runtime dependencies and third-party asset inventory. Central source-origin entries were normalized to the package manifests.
- Production online acceptance Run #47325603095 passed 70 routes plus canonical URLs, sitemap, robots and frame policy. The deployed source SHA is `8f4005f4016b0c0a85ae6eabbe1b4d38b2dc4e4f`.
- No new products were added. Package Schema v1.0.0 and Agent Skill remain stable; MCP/CLI remain deferred. All ten packages remain All Rights Reserved, publisher attestation remains pending, and commercial use, checkout and paid source distribution remain disabled.


## 2026-12-04 — Buyer decision comparison clarity (PR #69 follow-up)

- Exact PR #69 head `73dda6d4e323d46ff001767944669a426ae83271` passed CI Run #350 (`47345186600`): the single `verify` job completed Node, build, package archive/checksum, Registry consumer, ten package Chromium, ten detail-page desktop/mobile and comparison browser checks.
- Comparison summary separates **package dependencies** (what the package declares), **buyer prerequisites** (what the buyer must prepare or provide), and **production integration** (work required to connect real services and operate safely). The matrix preserves these as separate build-requirement and production-integration dimensions.
- Added Chromium assertions for the three separate summary fields and the production integration checklist. No scores, hours, costs or unsupported claims are introduced.
- Package Schema v1.0.0 and Agent Skill unchanged. All ten packages remain All Rights Reserved; external-use, commercial use, client delivery and redistribution remain ungranted. No release workflow was dispatched.
- Cloudflare PR preview had an earlier failed build on an intermediate commit and no deployment. Exact-head CI success is not treated as preview or production acceptance; confirm a fresh preview build after this follow-up and run deployed online smoke only after a verified deployment.


## 2026-12-04 — PR #69 buyer decision batch: exact-head CI passed, Cloudflare build blocked

- Active PR: https://github.com/yqh-core/blueprint-atlas/pull/69; branch `feat/detail-structure-comparison-supply-chain`; exact head `743b200c66d2cff5395e0506cac1b02720b45e0b`.
- GitHub Actions CI Run #352 (`47346701068`) completed successfully. Its single `verify` job passed syntax/tests/build/HTTP smoke, schema/catalogue/provenance/workflow audits, Worker dry-run, all ten package Chromium suites, the full-site browser suite, ten product detail desktop/mobile layout checks, buyer-comparison CSP/interaction checks, ZIP/SHA-256 packaging, clean Registry consumer installation and evidence upload (78 files).
- Detail layout audit: ten distinct product identities, eight computed desktop grid compositions and 20 responsive screenshots. The full-site Chromium suite reported ten buyer-fit/production-handoff detail journeys and no horizontal overflow or page errors. The comparison browser suite asserts 10 selectable kits, 16 comparison dimensions, 3 selected-product summaries and separate package dependencies, buyer prerequisites and production integration fields; differences-only, selection limits, empty state and 390px layout are exercised.
- **Cloudflare gate is not green:** Cloudflare Workers Builds check run `145088523403` for this exact head failed (build ID `6f5b4d74-9e7a-4e42-837e-a0b27ba49cd8`). The check has no annotations or diagnostic text and produced no preview/deployment URL. The earlier Cloudflare PR comment refers to an older commit and is not evidence for this head. Do not merge or claim online acceptance.
- The CI Wrangler dry-run succeeded but does not test Cloudflare's remote Workers Builds configuration, credentials, Preview command or actual deployment. The current production baseline remains PR #67 merge `8f4005f4016b0c0a85ae6eabbe1b4d38b2dc4e4f`; production online acceptance Run `47325603095` verified that exact deployed SHA across 70 routes. It does not validate PR #69.
- Next gate: inspect Cloudflare Workers > blueprint-atlas > Deployments > View Build History for build `6f5b4d74-9e7a-4e42-837e-a0b27ba49cd8`; resolve the actual remote build/preview failure, rerun against the unchanged exact PR head where possible, verify a preview URL and run the deployed smoke against its exact source SHA. If the Cloudflare project is configured for production-branch-only builds, enable and configure Worker Previews / `npx wrangler preview` before treating the PR preview gate as satisfied. This account-level setting cannot be inspected or changed through the connected GitHub repository tools.
- No production deploy, merge, public release or commercial authorization was performed. Package Schema v1.0.0 and Agent Skill remain unchanged; all ten packages remain All Rights Reserved and `commercialLicense: not granted`.


## 2026-12-05 — consolidated buyer, dependency and rights-governance batch

- Baseline exact-head CI Run #380 (`47485292327`) passed on commit `64a753c6fbdf3ffdecab36f2b0467a2905a583c1`, including expanded runtime asset/network audit coverage for published site modules and the Worker.
- This PR batch adds per-run npm npx/Python dependency graph and declared-licence snapshots to the CI evidence artifact; it does not claim those transient graphs are a committed immutable lock.
- Rights approval moves to schema 1.1.0 with Ed25519 signatures, an explicit trusted public-key registry, signed approval-specific revocation records and emergency signer-key revocation. The keyring and registry remain empty; no real approval or private key is committed.
- Ten runnable products receive product-specific integration cost drivers; the comparison matrix moves from 17 to 18 dimensions. No hours, dollar costs, demand or customer results are fabricated.
- The new exact PR HEAD must pass full CI before this batch is considered verified. PR #69 remains open/unmerged and production unchanged.


## 2026-12-06 — Commercial release contract hardening

- PR #69 merged to main as `d203fad6bc8339661c4e669a7f6fb1cd8a60a921`; production online acceptance Run #47547295700 verified the exact deployed SHA across 81 routes, canonical URLs, sitemap, robots and frame policy. Production catalogue is 15 entries (11 runnable packages + 4 concepts).
- Commercial release review found stale ten-package assumptions in the Ed25519 approval validator, approval JSON Schema and tests after Fieldnote PWA became package eleven. Reworked approval validation to derive the exact package ID set from `assets/package-source-manifest.json`, compare it to the `blueprints/` directory, and verify every package summary/file path/byte count before checking approval fingerprints and entitlements.
- Relaxed the approval JSON Schema from a fixed ten-ID enum/count to generic package-slug validation. Runtime authorization still binds the signed approval to the exact current inventory; schema flexibility does not grant new package rights.
- Updated the authorization fixture to eleven packages and added contract tests that assert inventory parity and a single canonical, manual-only, main-only, rights-gated public release workflow.
- Removed the duplicate `release-blueprints.yml` publisher workflow. `release-packages.yml` is now the only workflow that can create public GitHub Release assets.
- Added Fieldnote to the licensing matrix and clarified that the earlier provenance review is a historical ten-package snapshot; the current package-source manifest is authoritative.
- Added `docs/COMMERCIAL-ENTITLEMENT-ARCHITECTURE.md`: staged monetization model, package/version-bound entitlements, webhook/idempotency requirements, refunds/revocation, and private paid delivery. Public GitHub Release assets are not suitable as paid-download access control.
- No package rights were granted, no key was registered, no public release was created, and no payment/account/download service was enabled. All 11 packages remain All Rights Reserved; publisher attestation is pending.


## 2026-12-06 — Entitlement and payment-event contracts

- PR #71 merged as `12d0db1f36572ae91a84c62fb13cfecf9353cdac`; exact-head CI Run #47586653311 and exact-SHA Preview Run #47586653175 passed. Preview verified 81 routes and policy endpoints; the batch did not change Worker runtime assets, so production remains on the previously verified product SHA.
- Added `schemas/entitlement-grant.schema.v1.json` for server-issued, package/version/licence-bound grants, explicit use permissions, project/seat scopes, expiry, and optional order/payment provenance.
- Added `validateEntitlementGrant()` and fail-closed structural validation to the entitlement evaluator. The evaluator still does not authenticate issuers, issue grants, process payments or persist orders.
- Added `schemas/payment-event.schema.v1.json` for normalized provider event metadata, payload digests and processing status. Future persistence must enforce a unique `(provider, eventId)` key and must not store webhook secrets or raw payment payloads in the grant record.
- Added tests for malformed grants, unsupported schema versions, permission boundaries, project/seat scope consistency, payment reference tuple and the schema contracts.
- PR #72 is the active implementation batch; no account, checkout, payment provider, public source release or paid entitlement has been activated.

- Optimized PR Preview acceptance with a tested runtime-input classifier: exact-SHA Cloudflare Preview smoke is required when site/blueprint/asset/Worker/build inputs change; docs, rights governance, tests and other non-runtime PRs skip remote Preview while retaining full CI. This prevents a non-deployable documentation/tooling batch from failing solely because Cloudflare did not publish a Preview URL.


## 2026-12-06 — D1 commerce ledger preparation

- PR #72 merged as `b7f4d6e82776fd66f0396fed412fdd2179ae58f1`; exact-head CI Run #47587528923 passed 91 Node tests, build/HTTP smoke, Worker dry-run, ZIP/SHA verification, clean Registry/Skill consumer installs, all 11 package Chromium suites, homepage, responsive detail compositions and comparison acceptance. Preview Run #47587448851 succeeded with an explicit non-runtime skip.
- Added `migrations/0001_commerce_ledger.sql` as an unapplied Cloudflare D1 migration for orders, normalized payment events and entitlement grants.
- Database constraints enforce unique provider/event IDs, immutable order price/package snapshots, immutable grant scope, and a grant-to-paid-order match on licensee/package/version/licence.
- Added in-memory SQLite migration tests for idempotency, paid-order prerequisites, scope mismatch, immutable snapshots, event digest and invalid order state.
- The migration is not applied; no D1 binding, account service, payment provider, checkout or paid download endpoint is active. All 11 packages remain All Rights Reserved pending rights-owner attestation.
- PR #73 is the active migration-review batch; exact-head CI is required. Remote Preview is scoped out because this migration and its tests do not change deployed Worker/build inputs.


## 2026-12-06 — D1 ledger migration merged

- PR #73 merged as `2b63d6631292dab5af4387f63e36cc1b42fc1914` after exact-head CI Run #47587895861 passed. The in-memory SQLite tests verified event idempotency, immutable order snapshots, paid-order grant binding, immutable grant scope and database constraints.
- PR Preview Run #47587895867 passed with a deliberate non-runtime skip; the migration does not change deployed Worker/build inputs.
- The migration remains unapplied. No D1 database/binding, account service, payment provider, checkout, grant issuer or paid download endpoint is active.
- Current hard blockers are genuine rights-owner attestation and seller/payment operations decisions (legal entity, supported payout jurisdiction, tax/refund obligations and provider). Engineering must not bypass these gates.
\n\n## 2026-12-06 — Private source delivery authorization contract\n\n- Added `schemas/source-artifact.schema.v1.json` for immutable, version-bound archive metadata: package/version/licence, source commit, content-addressed private object key, SHA-256, byte size and availability state. The schema intentionally has no public or signed URL field.\n- Added the distinct `sourceDownload` entitlement capability. Archive retrieval is not conflated with personal use, commercial use or client-delivery rights.\n- Added `validateSourceArtifact()` and `authorizeSourceDownload()`. Authorization checks the authenticated licensee, active server-issued grant, approved package rights, exact package/version/licence match and available artifact; success returns only an opaque private object key and integrity metadata.\n- Added regression coverage for unsafe/public URLs, path traversal, content-key mismatch, unknown fields, wrong licensee, wrong package/version, missing permission, unapproved rights and withdrawn/staged artifacts.\n- No authentication service, D1 binding, R2 bucket, signed URL, public source release or payment flow was enabled. The helper is an authorization decision boundary, not a complete delivery service.\n- Work is on `feat/private-source-delivery-contract`; exact-head CI and review remain pending.\n
## 2026-12-06 — VibeFather detail audit and PR #80 merge

- Merged PR #80 as d7cc74b616080b82973cb262f321c54b304565e1 from exact head 7df1b194c118121d8ce17e6c7a06781f2da64993. CI #451 / Run 47613562353 passed. Preview #59 / Run 47613579707 completed with the deliberate non-runtime scope skip; this is not a remote deployment test.
- PR #80 closes the engineering slice for owner-scoped data access, trusted opaque licensee identity contract, refund/dispute/chargeback lifecycle, append-only audit/download evidence, outbox recovery, per-account rate limit and private R2 checksum/metadata adapters. No production D1/R2/auth/payment/download route was enabled.
- Performed a dated public-surface benchmark of VibeFather homepage, templates/tags, detail/design handoff, AI/Skill/MCP/CLI, compare/benchmark, pricing, terms and creation methodology. Full findings and URLs are maintained in docs/COMMERCIAL-BENCHMARK-AND-EXECUTION-2026-12-06.md.
- Key public snapshot: VibeFather displayed 423 template records, 1,034 source projects, 15 AI models and 161 Pro prompts; its homepage separately displayed 1,034 live websites. Facet counts overlap and must not be summed. Pricing/counters are volatile snapshots, not Atlas targets or demand evidence.
- Atlas production baseline remains 15 catalogue entries: 11 runnable packages + 4 concepts. Foundations include multi-axis discovery, real demos, 18-dimension comparison, Package Schema, Skill, Registry, ZIP/SHA, provenance audit and comprehensive browser verification. Main gaps are catalogue breadth, deeper product-specific detail merchandising, multi-model/case comparison, MCP/CLI, published source delivery and actual commercial permissions.
- Next product batch: homepage first-impression/discovery UX; buyer-focused, individually composed 11 detail pages; convert/retire the four concepts then expand by distinct use cases; MCP/CLI over the shared Package Schema. Keep commerce activation behind rights and seller/legal gates.
- CI discipline unchanged: one sequential exact-head PR verify job; cancel superseded heads; separate exact-SHA Preview only for runtime/build inputs; no matrix or repeated polling without measured evidence.
- Direct pixel-by-pixel Worker comparison remains unverified because the live Atlas Worker could not be rendered via the available browser inspection path. Use captured desktop/mobile Chromium evidence in the next visual batch; do not claim a visual pass from CI success alone.
## 2026-12-06 — Issue #82 resolved: detail contrast, mobile layout and strict-CSP demo shipped

- PR [#83](https://github.com/yqh-core/blueprint-atlas/pull/83) merged to main as `45397a0dd5b92241d6f4a1929f6499f1c017650b` from exact code head `4ade9f58296b8ab155abb63bc53c31e1ea8713d4`.
- Exact-head CI #460 / Run [47621805239](https://github.com/yqh-core/blueprint-atlas/actions/runs/47621805239) passed. Preview #68 / Run [47621805411](https://github.com/yqh-core/blueprint-atlas/actions/runs/47621805411) passed. Online Deployment Acceptance #38 / Run [47622070398](https://github.com/yqh-core/blueprint-atlas/actions/runs/47622070398) passed against the exact deployed source SHA.
- Production smoke confirmed deployed source `45397a0dd5b92241d6f4a1929f6499f1c017650b`, 81 routes, canonical origin, sitemap, robots and same-origin frame policy at https://blueprint-atlas.yqhgry.workers.dev.
- Fixed low-contrast secondary text across distinct dark/light detail themes; strengthened affected light theme `--detail-muted` tokens while preserving their hues and art direction. Added Fieldnote PWA design tokens, its own hero composition and a <=760px single-column layout to eliminate mobile horizontal overflow.
- Split JSON Workbench inline CSS/JS into same-origin `styles.css` and `app.js`; strict CSP remains unchanged and no `unsafe-inline` permission was added. Updated build, archive and Registry source coverage and synchronized package source/provenance inventories (141 files total).
- Detail-browser acceptance now discovers generated runnable routes from build output, measures composited text contrast at desktop and mobile (minimum 4.5:1), checks horizontal overflow and exercises the actual JSON Workbench iframe assets and formatter interactions. Full Chromium suite also rechecked all 11 packages and buyer comparison interactions.
- CI attempts #453–#459 correctly exposed package-inventory/provenance mismatch, Registry omissions, contrast specificity and Fieldnote overflow. Those root causes were fixed; final exact-head CI #460 passed. Issue [#82](https://github.com/yqh-core/blueprint-atlas/issues/82) is closed as completed.
- This was a UI/runtime quality correction only. It did not activate authentication, D1/R2 production bindings, payment processing, commercial rights or paid downloads. All 11 runnable packages remain All Rights Reserved pending publisher attestation and approved rights.
- Process improvement: future multi-file batches must use Git Data blobs + one tree + one commit + one lease-checked ref update, rather than creating a separate Contents API commit for each file. This keeps related work in one coherent PR head and avoids cancelled/superseded CI runs.
