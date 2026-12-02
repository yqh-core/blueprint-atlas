# Runnable kit preview asset provenance

Asset: `runnable-kits.svg`

This SVG is a 2×2 sprite containing four real browser-rendered screenshots. The site crops each quadrant with CSS; the SVG is a transport container, not a hand-drawn mockup.

| Quadrant | Package | Source capture | Viewport |
|---|---|---|---|
| Top left | JSON Workbench | Local Chromium capture from the versioned v0.1.0 package extracted from Actions Run #76; Playwright 1.57.0, system Chromium | 1440×1000 |
| Top right | Developer Tool Launch Kit (Hookscope) | GitHub Actions Run #76 artifact, Playwright 1.56.0 | 1440×1000 |
| Bottom left | Micro-SaaS Marketing Kit (SignalDesk) | Local Chromium capture from the versioned v0.1.0 package extracted from Actions Run #76; Playwright 1.57.0, system Chromium | 1440×950 |
| Bottom right | Service & Agency Lead Generation Kit (Northline Studio) | GitHub Actions Run #76 artifact, Playwright 1.56.0 | 1440×1000 |

Package source and checksum evidence: GitHub Actions Run #76, exact PR #11 head `2f79e4022d9b934bbea981327cfd23664f147af2`.

The JSON Workbench and SignalDesk screenshots were captured by loading the exact package HTML/CSS/JavaScript into Chromium; no product UI was redrawn. The PR #12 browser checks now also capture all four screenshots using the pinned Playwright 1.56.0 CI environment. Replace these initial preview captures with that single-version CI artifact if the final run produces materially different rendering.

These screenshots show the initial desktop viewport, not the complete site and not proof of usability, production deployment, conversion or real-user validation. Dedicated browser acceptance tests verify interactions separately.
