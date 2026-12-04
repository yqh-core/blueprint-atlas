# Agent distribution — Blueprint Atlas

Updated: 2026-12-04

## Current shipped interface

The repository ships one lightweight Agent Skill at \`skills/blueprint-atlas/SKILL.md\`. CI installs it into a clean Claude Code consumer project from the exact checkout. The Skill uses the canonical package manifest v1.0.0 and is designed for discovery, buyer-fit evaluation, evidence review and traceable handoff.

The Skill is not an API, MCP server, CLI, package licence or source-use entitlement.

## Canonical contract

All distribution adapters must consume:
- \`schemas/package-manifest.schema.v1.json\`
- \`blueprints/<id>/manifest.json\`
- the package's README, PROMPT, DESIGN, TESTING, CHANGELOG and LICENSE files.

Catalogue data may enrich buyer-facing copy, but may not override manifest identity, version, runtime, dependencies, evidence, provenance or rights. Unknown schema versions and missing rights must fail closed.

## Agent workflow

1. Discover current repository baseline and package inventory.
2. Compare likely candidates by buyer fit, prerequisites, capabilities, integration work, evidence and limitations.
3. Read manifest and package documentation before describing a kit as runnable.
4. Check rights before copying or adapting source. Current rights are All Rights Reserved; commercial permission is not granted.
5. Prepare an implementation brief only after a valid licence is supplied.
6. Verify the resulting project and return a traceable handoff.

See \`skills/blueprint-atlas/SKILL.md\` for operational instructions.

## Why MCP and CLI remain deferred

Do not add interfaces to satisfy a competitor feature checklist. A new networked interface adds versioning, compatibility, security, abuse, uptime, support and rights-enforcement work.

MCP becomes justified only when repeated, evidenced agent workflows require live package discovery or structured retrieval that the current website, repository and Skill cannot handle reliably. CLI becomes justified only when users repeatedly need scripted local package operations beyond the existing ZIP/Registry flow.

Before either is approved, collect:
- Repeated task examples and user roles.
- Required operations and least-privilege permissions.
- Expected request volume and latency.
- Authentication, rate-limit, logging and privacy model.
- Compatibility/versioning and deprecation policy.
- Rights enforcement and source-delivery threat model.
- Maintenance owner and measurable support benefit.

Both adapters must consume the same versioned manifest and never invent or broaden licence rights.

## Commercial boundary

The ten runnable packages currently declare \`commercial.commercialLicense: not granted\` in their package manifests. Skill installation, GitHub visibility, Registry installation, ZIP creation and checksums do not grant reuse permission. No purchase CTA, checkout or paid download is live.
