# Blueprint Atlas — source distribution architecture

**Status:** Versioned ZIP/checksum, export verification, Registry install and Agent Skill are implemented as CI-validated prototypes. No public release asset or production download CTA is live yet; the root All Rights Reserved licence blocks external-use claims.

## Objective
Move from a catalogue of live demos and source links to a reproducible package that a developer or coding agent can safely obtain, inspect, install and rebuild.

## Canonical blueprint package
Every release must include:
- manifest with package ID, semantic version, runtime, dependencies, supported routes and limitations
- exact prompt used to generate/build the reference demo, with explicit variable placeholders
- DESIGN.md with tokens, type, spacing, components, motion and responsive rules
- complete source files and setup instructions
- automated test commands and results, desktop/mobile screenshots, browser/runtime metadata
- asset/font/dependency provenance and licence terms
- changelog and SHA-256 checksum

## Distribution order
1. **Versioned ZIP:** implemented as a CI candidate. The package script creates one ZIP per manifest version, SHA-256 sidecar, verifies archive integrity and extracts every package. Publish from an immutable Git commit/tag as a GitHub Release asset.
2. **Export verification:** implemented in CI. Verify checksum, unpack to a clean directory and run the same package browser suite against the exported source. ZIP and repository source must produce equivalent results.
3. **GitHub registry prototype:** implemented as a generated root `registry.json`; CI validates it and uses pinned shadcn CLI 4.23.1 to build the registry and install the Service/Agency package into a clean temporary project. The registry supports arbitrary project files and universal registry items; a public GitHub repository can be used directly without operating a registry server. Validate every file target and clean-install behaviour before advertising it.
4. **Agent Skill:** shipped and CI-validated from the exact checked-out workspace into a clean consumer project. It presents relevant choices, collects project variables, builds in a clean workspace and runs documented checks. It must not bypass the package's licence or entitlement boundary.
5. **Remote MCP:** defer until the catalogue/source API is stable, versioned and safe. Start with read-only search/get-template/get-prompt/get-design/get-source tools.

## Safety and commercial boundaries
- Never show a Download or Install CTA unless a stable, verified asset exists.
- Pin release tags or full commit SHAs; never treat main as a reproducible version.
- Never silently overwrite project files. Offer dry-run/diff and explicit overwrite.
- Include licence and asset provenance in the package. Public repository visibility does not grant commercial rights.
- Do not imply that a demo has a backend, integrations, analytics, payments or live form submission unless implemented and tested.
- Keep automated verification, visual review and real-user evidence as separate states.

## Reference implementations
- shadcn GitHub registries: https://ui.shadcn.com/docs/registry/github
- registry item schema and universal registry items: https://ui.shadcn.com/docs/registry/registry-item-json
- shadcn CLI dry-run/diff/overwrite: https://ui.shadcn.com/docs/cli
- Vercel Skills CLI and version pinning: https://github.com/vercel-labs/skills/blob/main/docs/commands.md
- VibeFather Skill and CLI integration: https://github.com/liyupi/vibefather

## Acceptance criteria
- A release version maps to one immutable source commit.
- ZIP checksum verifies; extracted source passes the same automated package suite.
- Registry install works in a clean project and documents conflict handling.
- Prompt-to-demo reproduction is measured against a reference screenshot and functional checklist.
- No download/install claim exists for unverified assets or unlicensed redistribution.
