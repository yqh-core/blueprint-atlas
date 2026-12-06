# Delivery efficiency and CI operating policy

Updated: 2026-12-06

## Objective

Optimise for completed, useful product increments—not commit count, workflow count, or time spent watching Actions. Keep the default path predictable, reproducible and cheap without weakening acceptance.

## Work cadence

1. Read README, CONTINUITY, ROADMAP, PROGRESS, decisions and the active PR before editing.
2. Choose one coherent user-facing slice with explicit scope and acceptance criteria.
3. Research the real user journey and relevant mature products before changing design or copy.
4. Implement product UI, content, responsive states, automated checks and documentation together.
5. Run local/static checks where available. Do not create commits just to trigger CI.
6. Stage all related file changes and push one coherent commit (or the minimum commits needed for reviewability).
7. Let the PR synchronize event start the full CI. Do not manually dispatch a duplicate run while a PR run for the same head is queued or running.
8. Inspect one exact-head result after completion. Fix root causes, then run one new full validation for the changed head.
9. Merge only when the latest PR head has green required checks. Record exact SHA, run URL and outcome.

## One-push Git Data staging for multi-file batches

For a coupled batch spanning code, styles, manifests, schemas, tests, generated registries and progress documents, do not call the Contents API `create_file` / `update_file` once per file. Each operation creates a commit and triggers a PR synchronize event, which cancels obsolete CI/Preview heads and spends runner time without adding final acceptance evidence.

Use one atomic Git Data update:

1. Freeze the entire change set and read the exact current branch head and its base tree SHA.
2. Create one Git blob for each changed file. Record each blob SHA and preserve its path/mode (`100644` for regular files).
3. Create one tree based on the current base tree, containing every changed path/blob.
4. Create one commit with that tree and the exact previous branch head as its parent.
5. Advance the existing PR branch once using a non-force update with `expected_sha` as a lease. If the expected head no longer matches, re-read and reconcile; never force-push over unseen work.
6. Verify the new branch head equals the created commit, then let the normal PR synchronize trigger one exact-head CI and one scope-aware Preview.

Use the Contents API only for genuinely isolated one-file corrections where a complete batch is not practical. Never manually dispatch a duplicate run while the same exact head is queued/running.

PR #83 exposed the cost of per-file commit churn during a multi-file visual/CSP repair. The preferred method is now Git Data staging, not a workflow per file.

## CI topology decisions

- Keep one Ubuntu 24.04 verify job for now. The measured full run is about 1–2 minutes; splitting short sequential suites into a matrix would add runner startup, queue and artifact coordination overhead without evidence that it improves end-to-end time.
- Keep Node 22 as the project runtime and use Node 24-compatible first-party Actions.
- Keep npm ci lockfile-based and cache npm downloads through setup-node.
- Cache pinned npx-installed tools separately (skills@1.10.0, shadcn@4.23.1) and cache the pinned Playwright Chromium browser.
- Install the Agent Skill from the checked-out workspace path, not from main. This verifies the exact PR contents and avoids a remote clone of a different revision.
- Use a single concurrency group keyed by workflow + PR head branch/ref so PR synchronize and manual dispatch for the same branch cancel/replace one another rather than running in parallel.
- Keep cancel-in-progress: true: an older head is obsolete as soon as a newer commit arrives.
- Keep the main-push safety trigger. Do not add broad path filters that can leave required PR checks pending or silently skip meaningful manifest/package changes.
- Do not add a matrix, sharding or separate workflow until timings show a specific bottleneck. Current bottleneck was not runner queueing; it was unnecessary repeated triggering and a browser assertion defect.

## Trigger policy

- Normal path: push one completed batch to the PR branch; GitHub's pull_request synchronize event runs CI automatically.
- Manual workflow_dispatch is recovery-only: use it only when no run exists for the current exact head after the normal trigger has had time to register.
- Never use the all-workflows page as evidence. Confirm repository, workflow, branch and head SHA.
- Never trigger main to validate a PR branch.
- A green run for an older SHA is not evidence for the latest head.
- Avoid polling. Check once after the expected run duration; if it is still running, continue independent product work and inspect later.

## Acceptance layers

- Fast feedback: syntax, unit tests, manifest/schema validation, build and HTTP smoke.
- Integration acceptance: clean-consumer Skill install, package ZIP/checksum/extraction, shadcn Registry clean-project install, Chromium user journeys and desktop/mobile evidence.
- Release acceptance: exact-head green CI, explicit licence/provenance gate, immutable assets/checksums, then verified deployment and post-deploy smoke.
- Green CI proves only the automated checks at the tested SHA. It does not prove user demand, legal rights, production deployment or conversion.

## When to split CI

Split into jobs only if measured duration, resource isolation or failure ownership justifies it. If later split: keep a fast required gate; make expensive browser/package jobs dependent on meaningful changes without leaving required checks indeterminate; use concurrency and artifacts deliberately; compare total wall-clock time and runner minutes before/after.

## Product delivery batch

A commercial-quality slice is not complete when the code compiles. It includes buyer task and competitive rationale; first-screen hierarchy and responsive layout; concise, precise, human copy; functional primary action and useful empty/error/success states; exact deliverables, requirements, limitations and rights; relevant automated tests and evidence; and progress, continuity and roadmap updates.

## External references

- GitHub Actions concurrency: https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency
- Playwright best practices: https://playwright.dev/docs/best-practices
- Playwright retries: https://playwright.dev/docs/test-retries
- DORA trunk-based development: https://dora.dev/capabilities/trunk-based-development/
- DORA working in small batches: https://dora.dev/capabilities/working-in-small-batches/
- Vercel Skills CLI local source support: https://github.com/vercel-labs/skills/blob/main/docs/commands.md

## Cloudflare Workers build and acceptance efficiency

- The production host is a Cloudflare Worker with static assets, configured in `wrangler.jsonc`; use Wrangler as the single deploy/configuration path. Do not describe the live project as Cloudflare Pages.
- GitHub Actions owns the full quality gate: lockfile install, syntax/unit/build/HTTP checks, source ZIP and checksum validation, Registry clean-consumer install, Worker dry-run and Chromium acceptance.
- Cloudflare Workers Builds is the deployment transport, not a second full test runner. Do not duplicate `npm run check` and all browser suites in the Cloudflare build.
- `preview-smoke.yml` runs independently on PR opened/synchronize/reopened/ready-for-review events, uses one concurrency group per PR, resolves the Preview belonging to the exact PR head SHA, then checks deployed build metadata, routes, same-origin framing, canonical URLs, robots/noindex and sitemap policy.
- `online-smoke.yml` runs on main pushes affecting production inputs. For a production-input change it waits for `BUILD-INFO.txt` to report the exact merge SHA before checking the live Worker; acceptance-tooling-only changes test the currently deployed revision without pretending they changed the product.
- Batch changes into one coherent branch update. A single PR synchronize event intentionally starts one full CI run and one independent remote Preview check; these are complementary checks, not duplicate test matrices.
- After merge, trust only the online smoke that confirms the exact deployed source SHA. A green PR CI or a successful Worker build by itself does not prove that the production Worker is serving the new commit.


## Measured correction — 2026-12-03 Actions history

A 30-run snapshot showed full CI generally takes about 60–90 seconds. PR Runs #131–#135 launched within minutes as the branch was updated repeatedly; several obsolete heads were cancelled. Run #135 passed the exact PR head, then Run #136 repeated the full suite on the squash merge commit (~66 seconds). Evidence points to remote commit/push churn and duplicate post-merge validation, not a long queue.

Operating correction:
1. Finish the complete vertical slice before creating the remote commit.
2. Push once; let PR synchronize start CI.
3. Never dispatch manually while the same head has an automatic run.
4. Inspect once after about two minutes; if still running, continue independent planning rather than polling.
5. Inspect failed step logs only. Batch root-cause corrections before the next push.
6. Keep main-push safety until required PR checks and protected-main rules are verified. Branch-protection read returned 403 from the integration; do not assume rules exist.
7. Keep one verify job. Current runtime does not justify matrix/sharding.

The main-push CI remains a safety net. Consider replacing the duplicate full post-merge run with a lightweight main smoke only after a required PR check and protected-main ruleset are verified.


## Playwright cache refinement — 2026-12-03

- Cache both `~/.cache/pip` and `~/.cache/ms-playwright` under the pinned Playwright 1.56.0 Chromium key.
- Install the pinned Python package each fresh runner (using cached wheels), but install/download Chromium only when the cache action reports a miss.
- This preserves the exact browser version used by the four package suites and full-site acceptance; it removes repeated browser-install work on cache hits rather than skipping tests.


## Final CI operating model — PR #18

- One verify job is sufficient for the current project size; measured runtimes do not justify a matrix.
- Cache `~/.cache/pip` and the pinned Playwright Chromium directory. Install the Python package from cached wheels; download Chromium only on a cache miss. Continue executing all package and full-site browser suites on every PR.
- The exact PR head must pass all checks before squash merge. When the squash merge preserves the tested tree, append `[skip ci]` to the merge commit to avoid repeating the same full suite on main. Keep the main-push trigger for direct pushes because branch protection could not be independently verified.
- The biggest historic waste was multiple remote pushes for partial work and duplicate post-merge runs, not runner queue congestion. One complete vertical slice per push is the default.


## Batches 2026-12-03 — PR #19 and PR #20

- PR #19 exact head passed Run #146; machine-readable catalogue merged with `[skip ci]` squash commit to avoid duplicate main validation.
- PR #20 exact head passed Run #147; semantic accessibility smoke merged with `[skip ci]` squash commit.
- Both batches retained the single verify job and all existing package/browser checks. The only failed attempt in PR #19 was a mock deployment fixture missing the newly added text routes; the fixture was corrected in one follow-up commit before the successful exact-head run.
- No workflow polling loop or manual dispatch was used; only one exact-head result was inspected for each final candidate.


## 2026-12-03 — Production acceptance and PR #22

- Production Worker smoke Run #6 passed 31/31 routes; full CI Run #163 passed all package, Registry, Wrangler and Chromium gates on its exact tested SHA.
- The deployed artifact is source 2f7a29a; later smoke-tooling commits did not alter production assets.
- The recent smoke failure sequence was caused by HTML-escaped title assertions and a trigger-path mismatch, not demonstrated runner queue saturation. The fix was followed by one final full CI and one production smoke.
- PR #22 keeps discovery interaction tests inside the existing full-site Playwright suite. No extra workflow/job/dependency/matrix was added.
- Continue one complete vertical slice per PR update. If a second commit is necessary, combine all code/test/docs changes before allowing the final exact-head run; do not manually dispatch duplicate validation.


## Commerce package batch — 2026-12-03

This slice follows the one-vertical-batch rule: package UI, copy, metadata, catalogue integration, registry entry, route/build assertions, browser acceptance and project memory are prepared together before the PR's final validation. The existing single verify job is retained. The new browser suite runs against the ZIP-extracted artifact, validating the same source the package pipeline distributes. No separate workflow or matrix is introduced. Use one exact-head PR run as the gate; avoid manual dispatch and duplicate post-merge CI when the tested tree is unchanged.


## 2026-12-03 — Multi-file delivery and CI gating refinements

- Prepare one coherent vertical slice before opening its PR; avoid running Actions for intermediate local edits.
- Where GitHub Git Data APIs are available, create blobs in bounded batches, one tree and one commit. The contents API commits each file separately; do not use it for large multi-file changes if a single tree commit is practical.
- The final exact-head PR CI is the authoritative pre-merge gate. Do not label package evidence automated-verified until that run passes.
- Do not use generic `[skip ci]` on changes that alter deployed assets: it also suppresses the separate online deployment acceptance workflow. Keep the online smoke after production-input changes.
- After merge, verify both main CI and online deployment acceptance for the exact merge SHA. Docs-only changes may use a targeted no-build path only when the online-smoke path filter is unaffected.


## Scheduling acceptance — 2026-12-03

Booking flows need distinct test boundaries: service selection, date-window rules, disabled slots, timezone disclosure, required guest fields, consent, local/remote confirmation semantics, reset and mobile layout. Do not call a local confirmation a booking. In production, simulate concurrent requests and verify server-side conflict responses; a browser-only suite cannot prove atomic booking correctness.


## Portfolio acceptance — 2026-12-03

Test case-study filtering, keyboard activation, dialog semantics, focus return, content sections, contact validation, local-vs-remote submission boundary, theme preference, mobile navigation, reduced motion and unexpected network requests. Content quality checks must flag fictional claims and require evidence/permission before public client work is published.


## Current measured operating decision — 2026-12-03

Main history after PR #26 shows four documentation commits landing within seconds. CI Runs #199, #200 and #201 were correctly cancelled by branch concurrency; Run #202 completed successfully on final main SHA `217cb7492168521aab39625f5ff42555540747d4`. This is evidence of commit-churn waste, not a slow runner queue: the full verify job remains one cached Ubuntu job and successful runs are approximately 60–90 seconds.

- Reconcile all related docs together and commit the complete handoff update atomically.
- Bundle homepage HTML/CSS, browser acceptance, progress, roadmap and continuity into one feature branch/PR.
- Do not add broad path filters or weaken required PR checks: package docs, manifests and Skills can be release inputs.
- Keep one CI job while it completes in roughly a minute; matrix splitting adds startup and artifact coordination without demonstrated benefit.
- Keep `cancel-in-progress: true`; prevent unnecessary cancellations by batching, not by allowing obsolete heads to consume runners.
- Use manual dispatch only if the exact-head automatic run is missing. Inspect one completed result; do not poll.
- After merge, verify Cloudflare's deployed SHA and run the separate production smoke. Green PR CI is not proof of deployment.

This supersedes older suggestions to split the verify job or introduce broad trigger filters without measurement.


## Latest measured run — 2026-12-03 homepage baseline

The successful main-branch CI run 47062494943 completed in 76 seconds (07:59:17–08:00:33 UTC) on SHA 8c8b3f0. The single verify job ran all package, Registry, Wrangler and Chromium gates. Wrangler dry-run took 10 seconds; the eight package Chromium suites totalled 14 seconds; the full Blueprint Atlas site Chromium suite took 23 seconds; the rest of the pipeline completed in the remaining time with caches warm.

Decision: do not split this pipeline into a matrix or add parallel runners. The measured end-to-end time is already about 76 seconds, and no runner queue bottleneck is evidenced. The practical optimisation remains one complete vertical slice per PR push, avoid obsolete-head churn, and inspect one final exact-head run rather than polling. This is a measured choice, not a permanent prohibition: re-evaluate if package/browser coverage or duration grows materially.


## Process correction from homepage v2

PR #28 was opened before the entire batch was frozen. Subsequent documentation and two browser-discovered corrections caused several obsolete PR synchronize runs to be cancelled. The final exact-head run passed, but this was avoidable churn. For subsequent slices: prepare the feature branch without an open PR; complete code, tests, documentation and static diff review; create one atomic batch commit; only then open the PR and run the full suite once. Fixes found by CI are expected, but do not add unrelated docs commits while a full run is active. Keep cancel-in-progress so obsolete runs do not consume runner time.


## Mobile detail-page slice — 2026-12-03

The detail-page mobile action bar was implemented on a frozen feature branch before opening PR #29. One exact-head CI run passed, followed by one main-branch CI run and one production online acceptance run. This is the preferred operating pattern. The 76-second CI baseline remains sufficient; no matrix or parallel runner split is justified.


## Catalogue quality gate — PR #32

- Added `scripts/validate-catalog-quality.mjs` to the existing `npm run check` chain and syntax validation.
- The gate checks all eight runnable catalogue entries and the four concept-only entries. It enforces product context, demo/source routes, package inventory, task guidance, implementation boundaries, troubleshooting, evidence and rights disclosures.
- No new workflow, job, matrix, runner, browser install or external dependency was introduced. The gate reuses the current Node process and checkout.
- PR #32 exact-head CI Run #219 (`47081092500`) passed, including the catalogue check, all eight package Chromium suites and full-site browser acceptance.
- Keep the current single-job topology. Optimise by removing repeated pushes and stale runs; do not trade away complete acceptance.


## Structured build pack — PR #33

- Added five deterministic, editable artifacts to the existing homepage builder: project brief, sitemap/page plan, design-system direction, agent prompt and QA/release checklist.
- Added five Node unit tests and extended the existing full-site Chromium test to cover tab navigation, edit persistence, copy-one/copy-all, download contents and mobile overflow.
- No new workflow, job, matrix, dependency or browser installation. Exact-head CI Run #224 (`47082829333`) passed the full pipeline.
- The first two exact-head runs exposed a template-literal quoting issue and a case-sensitive assertion; both were fixed before the final green run. The browser harness now strips the catalogue import generically so future named exports do not break the in-memory source bundle.
- Merge uses `[skip ci]` only after the exact tested tree passed; this avoids a duplicate full run on an unchanged squash-merge tree. Production deployment remains a separate gate.


## 2026-12-03 — Latest workflow measurement and batch discipline

- PR #35 exact-head CI Run `47089095418` completed in 117 seconds; post-merge main CI Run `47101362567` completed in approximately 75 seconds; online deployment acceptance Run `47101362525` completed in approximately 66 seconds.
- The structured Build Pack branch produced three failed/superseded attempts and one cancelled attempt before its final green exact-head run. The cause was repeated partial updates and assertion fixes, not a demonstrated need for more parallel jobs.
- Keep the single `verify` job and current concurrency cancellation. Do not add matrices, split workflows or manually dispatch duplicates without timing evidence.
- Batch freeze checklist before the first remote push:
  1. Freeze the user-facing scope and acceptance criteria.
  2. Finish UI, responsive states, copy, package metadata, tests and docs together.
  3. Run syntax/unit/structure/build/HTTP smoke and package checks locally when the runtime is available.
  4. Inspect all changed files and test selectors once; fix obvious assertion drift before pushing.
  5. Push one consolidated implementation commit and let the automatic PR run validate that exact head.
  6. If CI finds a defect, fix the root cause and consolidate demonstrated fixes into one follow-up commit; do not push speculative micro-fixes.
  7. After merge, verify the main CI and the separate deployed online smoke once; record exact SHA and run IDs.
- Documentation-only synchronization may use `[skip ci]` only when no build, route, package, manifest, workflow or runtime input changed. Never use it to bypass product acceptance.
- Continue independent work while a run is active; do not poll cancelled or superseded runs. One result inspection after expected completion is sufficient.


## 2026-12-03 — Screenshot evidence capture fix

- PR #36 exact-head CI Run `47102743691` completed in 110 seconds with all checks green.
- The four newest package checks previously captured screenshots after interactions, which made them unsuitable for product merchandising. They now capture clean desktop/mobile first-use states before any state mutation.
- Existing artifact upload globs already collect all PNGs from each package output directory; no workflow/job changes were required.
- The PR was merged with `[skip ci]` after exact-head validation because only browser-test capture code changed and no deployed assets or routes changed.
- Reuse this rule: screenshot capture must happen before tests mutate state; keep post-interaction screenshots separately named as behavioural evidence.

## Workflow repair lesson — 2026-12-04

PR #64 repaired a corrupted `.github/workflows/online-smoke.yml` shell block. The failure was not runner saturation: a truncated regular expression and displaced YAML/Shell lines had broken manual SHA validation and the push decision. The first repair also contained double-escaped newline sequences; the final workflow uses literal Shell format escapes (`printf '%s\n'`) and an exact 40-character lowercase SHA check.

- Final PR head: `2f23b216bff29e385a721dbd060c9b639c1de460`.
- Exact-head CI: Run #321 (`47298038267`) passed.
- Merge: `c584ad6ed8b161e50954d2f7717f098d466005a1`.
- The workflow includes its own path in the main push filter. A workflow-only change therefore runs online acceptance against the currently deployed build; product/build-input changes still wait for the exact deployed SHA.
- Do not manually dispatch a duplicate online smoke when the push-triggered run exists. Do not treat a PR's Cloudflare preview status as production acceptance.

This is a measured trigger improvement: the full PR CI remains one job; the separate production smoke runs only when deployment inputs or acceptance tooling change.

## Production-smoke marker drift — 2026-12-04

PR #65 deployed the expected product SHA, but online smoke Run #33 initially returned 66/68 because the comparison checks still expected stale copy (`Side-by-side comparison`) and a removed JavaScript identifier (`comparisonDataPath`). The current comparison generator emits `Check fit before features` and calls `fetch("/compare/comparison.json")`; the product route itself was correct.

PR #66 updated the smoke expectations from the canonical generator output and added direct production checks for `/src/app.js` and `/src/catalog.mjs`. Exact-head CI Run #327 passed; the acceptance-only merge triggered Run #34 against the current deployed source, which passed 70/70 routes plus canonical, sitemap, robots and frame policy.

Reusable rule: when a page generator or client bundle changes, update its deployed smoke markers and test fixtures in the same batch. Prefer stable semantic markers and actual data/API wiring over stale marketing copy or implementation identifiers. Include critical client bundles in production smoke so CI evidence covers the deployed user path, not just the HTML shell.

Preflight rule: run `node --check` for changed JavaScript modules, `python -m py_compile` for changed Python checks, YAML/Shell syntax validation for workflow changes, and the relevant unit/smoke suite before pushing whenever a local runtime is available. The PR CI remains the final exact-head gate, not the first syntax parser.


## 2026-12-05 — Current PR #69 exact-head workflow evidence

- CI Run #388 (`47500937089`) passed on PR head `f358cf5e5eedc61ddc7da738d361f91a503c2a33` with one `verify` job; all unit, build, package/registry, ten package Chromium, site browser, ten detail-layout and comparison checks passed.
- Independent Preview acceptance Run #3 (`47500937092`) also passed on the same SHA. It resolved the exact Cloudflare Preview and remotely verified BUILD-INFO, all 70 routes, canonical/sitemap/robots Preview policy and frame/CSP behaviour.
- These two workflows are intentionally separate gates: one validates source/build/package/browser quality; the other validates the actual remote Preview. Do not collapse them into one check or manually rerun either when the exact head is already green.
- The latest run sequence also contained superseded failing/cancelled heads before the final green SHA. This reinforces the existing cause analysis: reduce partial commits and branch-head churn, not test coverage or concurrency protection.
- Keep one full CI verify job, one PR Preview smoke job, SHA-pinned actions, caches and per-branch/per-PR `cancel-in-progress`. Prepare UI, catalogue data, tests, screenshots/evidence and documentation before one consolidated push.


## 2026-12-05 — PWA category delivery

- Built Fieldnote as one vertical slice: runnable UI, installable manifest/icons, Service Worker/offline flow, IndexedDB task data, local export, buyer detail metadata, docs, manifest and Chromium checks.
- No PWA plugin or runtime dependency was added. Vite PWA and Workbox were research references; native browser APIs fit the static Worker delivery model.
- Updated catalogue, comparison, detail route, homepage proof points, Registry, package archive guards, Git-blob inventory, central provenance, deployment smoke and one targeted step in the existing verify job.
- An intermediate source snapshot pins exact package blob IDs. The PR ref advances only after the final Registry and documentation commit is ready.
- Validate only the consolidated exact head. Avoid duplicate manual workflow dispatches.


## 2026-12-06 — Exact-SHA smoke and Worker Preview timing correction

- CI Run `47540587108` on head `77f277f818edd89906f2f2a9425a75b1f4f04d82` passed all **72 Node tests**, and the build generated 15 detail routes (11 runnable + 4 concept briefs) plus an 11-package comparison matrix. The following HTTP Smoke failed only because its expected Fieldnote troubleshooting sentence was compared as raw text while the generated HTML correctly encoded the apostrophe in `browser's` as `&#39;`. The fix compares all product-specific instructional strings using the same HTML-escaping rule as the renderer; no product copy or output security was weakened.
- The earlier exact-SHA Preview run timed out its six-minute comment poll at approximately `16:03:41Z`. Cloudflare's existing PR bot comment was updated at `16:04:19Z` with the exact SHA `7a0b65277985bdf7c367062f5fb5150f0faa368d` and an immutable `workers.dev` deployment URL—about 38 seconds after the resolver had already failed. This is a publication race, not proof that the Worker build failed.
- The Preview resolver now uses two sequential gates: (1) poll GitHub Check Runs for the latest `Workers Builds: ...` check whose `head_sha` exactly equals the requested SHA, and require `completed/success`; (2) poll the PR's Cloudflare bot comment for that exact SHA's HTTPS `workers.dev` deployment URL. Failed or missing builds remain fail-closed. The Preview workflow grants only `checks: read` in addition to its existing read permissions and allows 15 minutes for build publication plus remote smoke.
- Do not start the comment timer before the Cloudflare build completes. Do not accept a stale branch URL or production hostname. Prefer the immutable deployment URL in `deployment_urls` because it identifies the exact tested artifact.
- Cloudflare's current Workers documentation says Preview Builds must be enabled in Worker → Settings → Build → Branch control, and the Preview command must be `npx wrangler preview` (Wrangler 4.135.0+); at least one Preview host (workers.dev or custom domain) must be enabled. The repository's empty `previews: {}` block is valid when no Preview-specific bindings/settings are needed; hostname enablement is an account/dashboard setting, not a guessed Wrangler key. See `docs/CLOUDFLARE-PAGES-SETUP.md`.


## Registry consistency lesson — 2026-12-06

The candidate's HTTP Smoke now passes all 99 local build routes. The next gate, `registry:check`, found that Fieldnote's manifest `summary` and `runtime` had been edited without regenerating the root `registry.json`. The 11 item IDs and each package's file list were already complete; only the generated description/runtime fields were stale.

- Treat `manifest.json` as the package metadata source of truth and `registry.json` as generated output.
- Whenever package metadata or file membership changes, run `npm run registry:generate` in the same development batch, then require `npm run registry:check` to prove byte-for-byte determinism.
- Do not weaken the registry check to compare only package IDs or omit descriptions/runtime fields. The mismatch was a real delivery inconsistency, not a flaky test.
- Keep one full CI run after the consolidated change; the existing verify job already orders source smoke before registry validation and should continue to fail fast.


## Browser acceptance and asynchronous UI state — 2026-12-06

Fieldnote uses IndexedDB and intentionally updates the visible queue only after its write transaction completes. The browser test previously called `.count()` immediately after clicking submit; that tested event dispatch timing rather than the persisted UI state.

- For asynchronous create/update/delete flows, wait for an observable committed state (target card visible/detached, counters updated, expected filtered row count) with a bounded timeout.
- After reload, wait for the persisted row to reappear; after offline reload, wait for the app shell and persisted task collection to hydrate.
- Avoid arbitrary sleeps as a substitute for state assertions. Retain assertions for exact counts, IndexedDB persistence, export contents, offline operation, no remote requests and mobile overflow.
- When any package source file changes, refresh its Git blob SHA and UTF-8 byte count in the package source inventory; update per-package/global totals and the matching provenance reference as one batch. The inventory `sourceCommit`/tree must point to the snapshot commit whose tree contains the changed files.


## Catalogue evolution and sort-test contracts — 2026-12-06

When adding a new catalogue record, review all assertions that encode ordering semantics. The homepage `newest` sort is intentionally driven by descending `added`, not by insertion order or a hardcoded product name. Fieldnote's catalogue sequence (21) exceeds Tracepath (18), so the expected newest entry must change with the catalogue data.

- Keep tests tied to stable product IDs, not only visible titles.
- Assert the expected ordering semantics from source metadata; do not freeze a previous product as first after catalogue growth.
- Do not change product sort behaviour solely to satisfy an outdated test.
- When evidence, catalogue records or products are added, update the buyer journey tests and route/demo smoke in the same batch.


## Remote Service Worker acceptance — 2026-12-06

The Fieldnote Worker is an app-shell cache with versioned cache names, install-time `cache.addAll(SHELL_FILES)`, activation cleanup and `clients.claim()`. Navigation requests use network-first, then cached page/offline fallback; static resources use cache-first; updates use an explicit `SKIP_WAITING` message.

Remote smoke must assert the API actually implemented:
- `caches.open(CACHE_NAME)` and `cache.addAll(SHELL_FILES)` for install-time app-shell caching.
- `self.clients.claim()` for activation handover.
- Navigation request handling and `offline.html` fallback.
- The message-based update contract.

Do not assert a nonexistent shortcut such as `caches.addAll`. The deployed source and unit fixture must use the same expected worker contract. A 404 or missing navigation fallback remains a hard failure.


### Unit fixture parity

A strict remote content assertion can be defeated by a mock fixture that diverges from production syntax even when the behaviour is equivalent. The Service Worker unit fixture now mirrors the same quotes and method structure as the shipped worker. Keep mock route responses semantically and textually aligned with the current built asset when route assertions inspect literal implementation tokens; update both together whenever that asset changes.


## Catalogue-driven browser assertions — 2026-12-06

The comparison page derives its available products from the canonical verified catalogue and writes that inventory to `dist/compare/comparison.json`. Browser acceptance must read that build artifact rather than hard-code the current package count.

- Assert the comparison ID array is non-empty and unique.
- Assert rendered checkbox IDs match the generated package ID array in order.
- Assert the number of runnable demo links matches the same inventory.
- Keep behavioural limits independent of catalogue scale: no more than three selected items, 18 comparison dimensions, selected matrix cells = dimensions × selected products, plus handoff cards, difference-only, zero-selection state, mobile layout and CSP checks.
- A new catalogue item should automatically expand selector/demo assertions without weakening comparison constraints or editing a magic count.

## Exact-SHA Preview URL source and API-token boundary — 2026-12-06

Workers Builds Check Runs expose a Cloudflare Details URL containing the account ID and unique Build UUID. Prefer Cloudflare's documented Get Build API over parsing bot comments: request the build by UUID, compare its commit hash and UUID with the exact GitHub Check Run, require `build_outcome=success`, and accept only its HTTPS `preview_url` when it is not the production hostname. If the preview artifact is not yet available, poll the same Build API record for a bounded interval. Keep the exact-SHA PR-comment method as fallback, not the primary API.

The Cloudflare Builds API requires a user-scoped token, not the Worker Build Token UUID. Store it as the GitHub Actions repository secret `CLOUDFLARE_API_TOKEN`; never echo it. The documented permissions are Workers Builds Configuration: Edit and Workers Scripts: Read. If the token is absent, exact-SHA PR-comment fallback remains active and must fail closed when there is no matching URL. A green Worker Build check alone is not remote HTTP acceptance.

## 2026-12-06 — Measured PR #69 validation and bounded Preview fallback

- The latest full CI verify job completed in about 2 minutes 25 seconds. One Ubuntu job remains the right topology: its sequential checks already passed all 11 package browser suites, 11 detail-page responsive compositions and comparison interactions; splitting them into a matrix would add runners and artifact coordination without reducing measured total time.
- The independent Preview job took about 2 minutes 14 seconds. The Cloudflare Build check completed successfully, but the workflow had no `CLOUDFLARE_API_TOKEN`; its exact-SHA PR-comment fallback then spent roughly 90 seconds polling without finding a URL. The remote HTTP smoke step never started.
- The resolver's default comment fallback is now 10 attempts × 5 seconds (50 seconds), sufficient to cover the previously observed delayed-comment window while bounding an unproductive wait. When configured, the Cloudflare Get Build API remains the preferred URL source. All paths still require exact PR SHA, successful Worker Build and a non-production HTTPS Preview URL; no stale URL fallback is permitted.
- This is a bounded-failure improvement, not a Preview acceptance bypass. Until a token or valid Cloudflare Preview configuration is available, the PR Preview check correctly remains red and PR #69 must not be treated as remotely accepted.
- Normal workflow remains: one coherent batch commit, automatic PR synchronize, one exact-head CI/Preview pair, inspect once. No matrix, manual dispatch, test removal or extra CI workflow was added.


## 2026-12-06 — Inventory-driven browser acceptance

The 11th runnable package correctly changed the homepage inventory from 10 to 11. The full-site browser test still encoded the previous count in several places (total cards, runnable kits, tag results and SaaS category count). Fix the test contract, not the catalogue, by deriving expected totals from the rendered UI:

- Parse the initial result summary for total blueprints.
- Parse the evidence summary for concept and CI-verified totals, and assert their sum equals the total.
- Verify hero proof, stat strip and quality label all match the same inventory.
- After applying a category/tag filter, compare visible cards with the count exposed by that facet; do not freeze a count that naturally changes as new products are added.
- Retain identity assertions for representative products and key interaction outcomes. Dynamic counts must not turn the browser test into a superficial "whatever appeared is correct" test.

This supports category expansion while still detecting disagreement between the catalogue, page copy and filters.


## 2026-12-06 — Browser text-transform and facet-count contracts

CSS text-transform may change the visible text returned by browser automation's `inner_text()`. Browser acceptance that parses visible status summaries must normalize case or use case-insensitive parsing. Do not weaken the assertions: still reconcile total catalogue items against runnable + concept totals, assert hero/stat/quality counts, and compare filtered card counts against the count the facet itself exposes. Avoid hard-coded category counts when the UI already provides an authoritative count.


## 2026-12-06 — Avoid file-by-file commit churn for coupled delivery batches

The commerce/account batch exposed a process inefficiency: successive single-file Contents API commits caused four cancelled/superseded CI runs (#439–#442) before the latest full run. This consumed runner time without adding acceptance evidence.

For future coupled changes:
- Freeze the complete set of code, schema, migration, tests and docs first.
- Fetch each file's current blob, create all replacement blobs, create one tree based on the current branch tree, create one commit and advance the branch once with an expected-head check.
- Let the existing automatic exact-head CI run once; inspect it at the end rather than polling every step.
- If one deterministic defect appears, prepare all related fixes/tests/docs in one follow-up commit.
- Never treat cancelled or older-head CI as proof. No matrix or extra workflow is required; retain the single sequential verify job, package browser coverage and separate Preview gate.

The PR #80 first validation (#443) ran against `86d73db25231b60325bd8da06857a3cb11a33eef`; a follow-up change at `64ff6131d64152d20dc37547ec74e3b25743fc9f` aligned suspended-grant schema and validator and therefore requires its own exact-head validation. It is not covered by #443.
