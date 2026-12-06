# Progress — VibeFather parity audit and responsive product evidence

**Date:** 2026-12-06  
**Repository:** yqh-core/blueprint-atlas  
**Main base:** aa91c1640e60f3e4cf107d1a06614cbcdcfae9ec (PR #91 merged)  
**Working branch:** feat/real-demo-previews-benchmark-refresh-2026-12-06

## Delivered in this batch

- Added responsive source selection to the four screenshot-led product previews that already have provenance-pinned desktop/mobile browser captures:
  - Commerce Storefront
  - Creative Portfolio
  - Appointment Booking
  - Operations Dashboard
- The homepage product cards now use the mobile capture at a viewport width of 760px or below. Generated detail pages use the matching mobile capture and natural image ratio.
- Static capture labels now say “BROWSER CAPTURE”. The three true interactive iframe demos retain the “INTERACTIVE DEMO” label and existing sandbox/permissions.
- Strengthened catalogue validation: paired desktop/mobile assets, local asset existence and screenshot-position CSS rules are checked.
- Added the dated competitor audit, a supply-expansion sequence, rights-aware commercial model and one-batch engineering discipline to repository documentation.

## Evidence and current baseline

- Main PR #91 merge SHA: aa91c1640e60f3e4cf107d1a06614cbcdcfae9ec.
- PR #91 exact-head CI Run #478 (47644426691) succeeded.
- Preview for PR #91 succeeded; post-merge acceptance Run 47644835365 succeeded and verified the deployed 81-route baseline.
- Atlas catalogue remains 15 entries: 11 runnable + 4 concepts. This batch does not inflate the catalogue.
- Four screenshot-led products select responsive desktop/mobile evidence; four additional products retain their existing real browser-capture sprite; three retain live interactive previews.
- No API route, Worker business logic, production binding, database migration activation, account, checkout or licence grant is added by this batch.

## Competitor facts and honest positioning

The 2026-12-06 public VibeFather snapshot shows 423 catalogue templates, 1,034 source projects/live websites, 161 Pro prompts, 15 AI models, Free/Pro/Lifetime tiers and Skill/MCP/CLI interfaces. These figures represent different measures. Atlas is materially behind on catalogue depth, model/build variants, agent-native surfaces, active commercial entitlements and proven demand.

Atlas has a strong engineering foundation—schema, package provenance, clean-consumer registry checks, ZIP/checksum verification, Agent Skill and multi-dimension comparison—but those do not make it commercially equivalent to VibeFather. No paid source permission or revenue is claimed.

## Verification still required for this branch

The next exact-head PR CI must run after the consolidated code/docs commit. It must verify syntax, tests, generated pages, build/smoke, catalogue, package schema, asset provenance/rights, detail layout, registry consumer, ZIP integrity, browser acceptance and Wrangler dry-run. Because catalogue rendering and detail-preview generation changed, Preview is in scope. Production deployment remains gated on PR merge and the post-merge route acceptance workflow.

