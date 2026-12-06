# Blueprint Atlas — Source and third-party asset audit

## Current inventory supersedes historical figures — 2026-12-06

This audit was originally written on 2026-12-03; its ten-package counts below are retained as historical evidence. The current repository has **eleven runnable packages**. The authoritative refreshed inventory is `docs/ASSET-PROVENANCE.md`, `assets/provenance.json` and `assets/package-source-manifest.json`: 141 tracked package files, 499,995 bytes, source snapshot commit `9507846d950199aa5e8a6691fd7166a1e52ad674`, tree `b5621b7435ca97638be5ca8c84a09849d02437dd`. The additional package is Fieldnote PWA.

All eleven package manifests now pin the exact packaged `PROMPT.md` bytes with SHA-256. Historical generation details (model/provider, agent tool/version, clean-project state and manual edits) were not retained for these existing builds; the current manifests say so explicitly. The prompt hash identifies the current brief file only and is not proof of generation causality. Publisher attestation and all external/commercial permissions remain pending/not granted.


Updated: 2026-12-03

## Scope and method

The audit covers the ten runnable package directories under blueprints/, their manifests and package-specific LICENSE.md files, plus the root package manifest/lockfile and the versioned preview asset provenance manifest. Runtime source inspected: package HTML, CSS and browser JavaScript.

The reproducible check is scripts/audit-third-party-assets.mjs, invoked by npm run check. It verifies that every runnable package declares its dependency list, has automated-verification metadata and retains the explicit rights boundary; it scans runtime files for remote font imports, external scripts/stylesheets/images, CSS remote assets, direct remote fetches and WebSockets.

## Findings

### Runtime dependencies

- The root package is a zero-runtime-dependency static site; package-lock.json contains no installed application dependencies.
- All ten runnable package manifests declare an empty dependencies array.
- The package demos use browser-native JavaScript, HTML and CSS. No external icon package or icon font is loaded.
- No remote image or illustration is loaded by the ten runnable packages. Visual artwork is authored in CSS or inline SVG.
- Commerce Storefront previously imported DM Sans and Playfair Display from Google Fonts. That remote import was removed because the production Content Security Policy permits fonts only from the same origin. The package now uses local system sans-serif and Georgia fallbacks; it makes no third-party font request.
- Developer Tool Launch Kit displays example webhook snippets only. The sample host is api.example.test, a reserved testing domain; the demo does not call a real endpoint or send network traffic.

### Preview assets

The eight desktop/mobile WebP preview files are browser captures for four screenshot-backed runnable packages. FORMA Modular Desk Configurator and Tracepath use their actual runnable package routes as live embedded previews rather than static preview images. assets/previews/browser-captures-manifest.json records the static capture source workflow run 47110585272, dimensions, byte sizes and accessible descriptions. The images are first-party test evidence, not external stock imagery or third-party product screenshots.

### Rights

All ten package-specific rights notices preserve the repository-wide All Rights Reserved boundary. Each runnable manifest records commercialLicense as not granted. Public browsing, demo access, automated verification and the ability to inspect a repository do not grant permission to copy, modify, redistribute, deploy for a client or resell the source.

The sample fonts that were previously requested from Google Fonts are no longer shipped or requested, so no third-party font binary or OFL notice is required by the current runtime packages.

## Residual limitations

- This is a reproducible source-level inventory, not a legal opinion or a warranty of authorship.
- The audit cannot independently prove the originality of every line of code or every visual design. Maintain author/source records for future imported code.
- Any future dependency, font, icon, image, model, video, sound or code sample must be recorded with its exact upstream URL, version/commit, licence, attribution/notice obligations, local file path and hash before it is merged.
- A commercial licence must be approved separately. Do not publish downloadable source or promise external-use rights while the repository licence remains All Rights Reserved.

## Re-audit trigger

Run the audit whenever a package adds a dependency, remote asset, third-party code, new media, a new package directory or a licence change. CI must fail closed on an undeclared dependency or remote runtime asset.


## Package-level source trace and approval boundary — 2026-12-04

The current inventory covers ten runnable packages: JSON Workbench, Developer Tool Launch Kit, Micro-SaaS Marketing Kit, Service & Agency Lead Generation Kit, Commerce Storefront, Operations Dashboard, Appointment Booking, Creative Portfolio, FORMA Modular Desk Configurator and Tracepath API Request Lifecycle Explorer.

For all ten packages, the manifest and central ledger currently identify an in-repository source origin, no identified vendored third-party source files, and `publisherAttestation: pending`. This is a repository inspection result, not a verified author-by-author or file-by-file chain of title. Commit authorship, repository ownership and absence of detected vendored files do not independently prove copyright ownership.

Before any external-use release, the publisher must explicitly confirm:
- authorship or permission for every original source file and visual asset;
- any copied/adapted snippets, generated code, templates or third-party contributions not detected by the static inventory;
- trademark, product-name and brand-use rights where relevant;
- the exact licence version and permitted commercial/client-delivery scope.

The CI-only GitHub Actions in the current workflow are pinned to full commit SHAs and checked by `npm run audit:workflows`. Top-level transient npx tools have exact versions, but their complete transitive dependency graph is not locked by the root package lockfile. Treat that as a remaining CI reproducibility risk, not as a runtime dependency or a completed SBOM.

The Agent Skill and Package Schema v1.0.0 remain unchanged. Skill installation, Registry validation and ZIP/checksum generation are technical workflows only; none grants source reuse. Public release assets, commercial downloads and checkout remain disabled until the publisher and licence gates are satisfied.


## Shared asset content identity — 2026-12-05

The central `assets/provenance.json` ledger now records a `gitBlobSha1` for every one of the 11 shared media files: the favicon, Open Graph artwork, screenshot sprite and eight desktop/mobile WebP captures. The CI asset audit recomputes Git's canonical blob object identifier from the raw file bytes (`SHA-1("blob " + byteLength + NUL + content)`) and fails if the stored identity or a declared byte count differs.

This gives each checked-in asset a stable, independently reproducible repository-content identity and detects accidental or unreviewed byte changes. It is a **Git blob SHA-1**, not a SHA-256 artifact checksum, signed provenance attestation, trusted timestamp, upstream source proof or authorship/copyright determination. The SHA-256 checksums generated for distributable package archives remain a separate release-integrity mechanism. Asset hashes identify bytes; they do not confer a licence.

All 11 shared media assets are currently declared first-party and All Rights Reserved. Their source/artifact metadata remains recorded per asset. The eight WebP captures retain their CI run, exact source commit, artifact ID, viewport and byte count. The sprite retains its earlier capture provenance. Publisher authorship attestation remains pending; no third-party rights or commercial permissions are inferred from these hashes.


## Rights-text version identity — 2026-12-05

The central provenance ledger now pins the root `LICENSE` and each of the ten package-specific `LICENSE.md` files using `gitBlobSha1`. CI recomputes each Git blob identifier from the exact raw file bytes and requires the expected root/package rights notices to remain present. This makes accidental edits, omissions and silent drift in legal-status text fail the same source audit as shared media drift.

Package licence notes remain package-specific and are not normalised or overwritten: some call out fictional brands, evaluation boundaries, commercial redistribution, client delivery or resale. The ledger records which exact text is present; it does not interpret or expand the legal meaning of the notes. Any future permission model still requires a versioned licence approved by the rights owner and qualified legal review. No proposed Personal, Commercial, Client, Agency or OEM tier is currently active.


## Package source-file inventory — 2026-12-05

`assets/package-source-manifest.json` contains the exact repository object identities for all **123 tracked files** across the ten runnable package directories, including application source, HTML/CSS, package manifests, prompts, design notes, testing instructions, changelogs, browser tests and package-specific licence files. Each row records its path, package ID, Git mode, byte size and Git blob SHA-1. The snapshot was enumerated from commit `0534c71f0c3439dbb9f6d4192cc180a203e5e8ef` and actual Git tree `176ad3816ddbfa93522be0b4259e05f9cb76ee47`.

The CI audit compares the inventory with the actual package directory file set, rejects duplicate/unsafe/missing/unregistered paths, recalculates every Git blob SHA-1 from raw bytes and checks per-package/total byte counts. A package file add/remove/rename/edit therefore requires an explicit inventory update in the same development batch; CI fails closed if the file catalogue becomes stale.

This provides file-level change traceability for the current repository snapshot. It does not prove who authored a file, whether an unrecorded historical adaptation occurred, or whether the publisher has legal title. The ten package records remain `publisherAttestation: pending`, and external/commercial rights remain not granted.


## Release authorization gate tests — 2026-12-05

A dedicated Node test suite executes `scripts/validate-release-authorization.mjs` inside temporary ten-package fixtures. It verifies rejection when required release metadata or rights-owner approval is missing; publisher authorship is pending; external-use rights are not granted; the licence class is not approved; the manifest and requested licence versions differ; the bundled licence text omits the approved version; or the package set is incomplete. A positive fixture confirms the validator accepts only a complete ten-package set whose publisher, external-use permission, licence class, licence version and bundled licence text all agree.

These positive fixtures test the gate's logic only. They do not modify the actual package manifests or attest that the real Blueprint Atlas packages have received approval. The actual repository remains fail-closed: publisher attestation pending, external use not granted, commercial licence not granted.


## ZIP source-to-archive binding — 2026-12-05

The package archive builder now verifies every package against the central source-file inventory before ZIP creation and again after extraction. For each package it requires exact path-set equality (no extra or missing files), checks byte lengths, and recomputes the canonical Git blob SHA-1 for every file. An archive that merely passes `unzip -t` and its ZIP SHA-256 sidecar is not accepted unless all extracted files also match their inventoried source bytes.

The generated release manifest records the source commit and actual source tree SHA, a global SHA-256 over the ordered source inventory, and a per-package SHA-256 over that package's source inventory records. Those values bind an archive record to the exact source-file list and Git blob identities; they do not grant any copyright or commercial permission. The package licence remains authoritative, and release authorization continues to require explicit publisher attestation and owner approval.


## Evidence-backed rights-owner approval — 2026-12-05

The release gate no longer accepts an arbitrary non-empty approval reference. `BLUEPRINT_RIGHTS_APPROVAL_REFERENCE` must point to an existing regular JSON file under `rights/approvals/` conforming to `schemas/rights-owner-approval.schema.v1.json`. It must contain approved status, owner identity, authority basis, evidence reference, approval timestamp and licence version. The record is bound to the exact ten package IDs and per-package external-use/licence classes; source commit/tree and SHA-256 of the complete source inventory; root/package licence Git blob IDs; and all shared media Git blob IDs. Missing, pending, revoked, expired, malformed, stale or mismatched records fail closed.

The rights approval contract is now schemaVersion 1.1.0 and requires an Ed25519 signature over the canonical record. CI verifies the signature against a repository trust keyring, checks the key fingerprint and approve capability, and verifies any approval-specific revocation records signed by a key with the revoke capability. Marking a signer key revoked disables every approval signed by it. This proves record integrity and possession of a registered key; it does **not** independently establish the signer's identity or legal authority. That must be verified out of band before registering a trusted public key. The keyring and revocation registry currently contain no entries, and no real approval JSON exists. The release gate therefore remains closed; publisher attestation is pending and external/commercial rights remain not granted.


## Release manifest approval binding — 2026-12-05

Formal release workflows pass the already-validated rights approval reference into `scripts/write-release-manifest.mjs`. The generated manifest records the approval ID, reference path, approved timestamp, licence version, SHA-256 and Git blob SHA-1 of the exact approval JSON, and the source inventory binding. The writer rejects pending/malformed approval records and source-inventory mismatches. Routine CI without an approval reference emits `rightsApproval: null` and is not presented as an authorized distribution event.


## Release manifest approval-binding test correction — 2026-12-05

Run #378 identified a temporal-dead-zone error in the optional approved-manifest path: the expected package ID list was declared after the approval branch used it. The inventory-derived package list is now initialized immediately after reading the source manifest and reused by the archive-count and approval-scope checks. The ordinary CI/no-approval manifest path was already passing; this fixes the approved-record fixture path without weakening any checks.


## Signed approval and revocation controls — 2026-12-05

- `schemas/rights-owner-approval.schema.v1.json` is now schemaVersion 1.1.0 and requires an Ed25519 signature bound to the exact record.
- `rights/trust/approval-keyring.json` holds trusted public keys, fingerprints, approve/revoke capabilities, activation and revocation state. The keyring is empty until a real rights owner (or authorised representative) is independently identified and authorised out of band.
- `rights/revocations/registry.json` stores signed approval-specific revocations. A revoked approval ID cannot be reused; a later grant requires a new approval ID and signature. Revoking a signer key invalidates all grants signed by that key.
- `scripts/sign-rights-approval.mjs` and `scripts/revoke-rights-approval.mjs` read private keys from an external path. No private key, real approval or release was generated in this batch.
- Package Manifest Schema v1.0.0, Agent Skill and all ten current package rights remain unchanged. No commercial rights are activated.
