# Agent Skill — Blueprint Atlas

Updated: 2026-12-04

## First adapter

The first agent integration is the lightweight `blueprint-atlas` Agent Skill at `skills/blueprint-atlas/SKILL.md`. It follows the open Agent Skills convention: a directory containing a `SKILL.md` with YAML frontmatter (`name`, `description`) and concise, progressive instructions.

The Skill is intentionally an instruction adapter, not a second package catalogue or a remote execution service. It reads package metadata and documentation already shipped in the repository.

## Shared package contract

- Canonical contract: `schemas/package-manifest.schema.v1.json`.
- Current schema version: `1.0.0`.
- Canonical package identity: `id` + semantic `version`.
- Canonical quality evidence: `evidence.level`; never upgrade a claim without new evidence.
- Canonical rights field: `commercial.commercialLicense`; `not granted` is a hard stop for source reuse.
- ZIP, shadcn Registry and Agent Skill must consume the same package manifest and must not maintain parallel entitlement rules.

## Adapter responsibilities

1. Discover package and inspect all required documentation.
2. Validate schema compatibility and package version.
3. Enforce rights before source reuse.
4. Produce a tailored implementation brief.
5. Run the documented acceptance checks.
6. Return a traceable evidence and limitations report.

## Scope boundaries

- No network API, account, payment, telemetry or background execution is required.
- No MCP server or CLI is introduced in this phase.
- The Skill does not bypass the repository licence or create external-use permission.
- MCP/CLI should be considered only after observable user demand demonstrates a repeated workflow that the Skill and ZIP cannot serve.

## Acceptance

- [x] Agent Skills frontmatter and folder convention are valid.
- [x] The Skill references the versioned manifest schema.
- [x] The Skill blocks source reuse when external rights are not granted.
- [x] It distinguishes automated verification, human review and real-user evidence.
- [x] It does not claim MCP, CLI, payment or production deployment.

Validated in the main CI run 47067084744, which installs the Skill from the exact checked-out workspace into a clean consumer project. The Skill is shipped; MCP and standalone CLI remain deferred.


## Current distribution baseline — 2026-12-04

The same v1.0.0 package manifest contract is used by all ten runnable packages, the ZIP exporter and shadcn Registry. The first Agent Skill is shipped and its clean-consumer installation is CI-verified. All ten packages currently withhold external-use rights. MCP and standalone CLI remain deferred until real repeated user workflows justify another adapter; if introduced, they must consume the existing manifest and fail closed on `commercialLicense: not granted`.
