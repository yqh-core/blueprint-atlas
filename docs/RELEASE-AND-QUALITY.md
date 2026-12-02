# Release and quality gates

## Release philosophy

Ship quickly, but never equate "CI green" with "ready for customers". Automated checks are the repeatable floor; visual, accessibility, security, licensing and product-task review remain necessary.

## Required checks for every release

### Build and code
- Clean dependency install from lockfile.
- Syntax/type/lint checks appropriate to the stack.
- Unit tests for business logic and package schema.
- Production build succeeds.
- No secrets or local-only paths in output.
- No unexpected runtime dependencies or unpinned critical dependencies.

### Browser and UX
- Core user task passes in Chromium on desktop and mobile widths.
- Keyboard navigation and visible focus work.
- Dialogs, menus and forms have accessible names and correct focus behavior.
- Empty, loading, error and success states are covered.
- No horizontal overflow at 320/360/390/768/1280/1440 CSS px.
- Images have dimensions/alt text and are optimized.
- Reduced-motion preference is respected.

### Web quality
- Unique title/description and canonical URL per indexable page.
- Sitemap and robots rules match actual published routes.
- Semantic headings, landmarks and links.
- Structured data only when truthful and eligible.
- Basic performance budget recorded (LCP/INP/CLS where measurable).
- No broken internal links or missing assets.

### Package evidence
Each verified blueprint contains:
- prompt.md and DESIGN.md
- README with prerequisites and run/build/deploy steps
- source and lockfile
- manifest of dependencies, fonts, images and licences
- screenshots at declared viewport sizes
- automated test output and command
- human visual/accessibility review with date
- known limitations and version history

### Release decision
Release only when all blocking checks pass. Document non-blocking issues and owner/target. If a provider or third-party integration is unavailable, mark it unavailable rather than mocking a success.

## Current MVP verification

The local MVP check command is `npm run check`:
- JS syntax checks
- 6 Node tests
- 33 HTML ID/application-selector structure checks
- static build
- 8 HTTP smoke checks

A separate Playwright browser harness was previously used for catalogue search/filter/detail/brief download, mobile navigation, methodology route and horizontal overflow. Re-run after meaningful UI changes. Browser screenshots are evidence snapshots, not proof of production use.

## Deployment
- Preview before production.
- Deploy only from the intended GitHub branch.
- Verify the actual production URL after deployment.
- Keep rollback instructions and deployment commit recorded.
