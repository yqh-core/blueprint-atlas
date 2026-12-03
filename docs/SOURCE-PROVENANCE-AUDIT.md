# Blueprint Atlas — Source and third-party asset audit

Updated: 2026-12-03

## Scope and method

The audit covers the eight runnable package directories under blueprints/, their manifests and package-specific LICENSE.md files, plus the root package manifest/lockfile and the versioned preview asset provenance manifest. Runtime source inspected: package HTML, CSS and browser JavaScript.

The reproducible check is scripts/audit-third-party-assets.mjs, invoked by npm run check. It verifies that every runnable package declares its dependency list, has automated-verification metadata and retains the explicit rights boundary; it scans runtime files for remote font imports, external scripts/stylesheets/images, CSS remote assets, direct remote fetches and WebSockets.

## Findings

### Runtime dependencies

- The root package is a zero-runtime-dependency static site; package-lock.json contains no installed application dependencies.
- All eight runnable package manifests declare an empty dependencies array.
- The package demos use browser-native JavaScript, HTML and CSS. No external icon package or icon font is loaded.
- No remote image or illustration is loaded by the eight runnable packages. Visual artwork is authored in CSS or inline SVG.
- Commerce Storefront previously imported DM Sans and Playfair Display from Google Fonts. That remote import was removed because the production Content Security Policy permits fonts only from the same origin. The package now uses local system sans-serif and Georgia fallbacks; it makes no third-party font request.
- Developer Tool Launch Kit displays example webhook snippets only. The sample host is api.example.test, a reserved testing domain; the demo does not call a real endpoint or send network traffic.

### Preview assets

The eight desktop/mobile WebP previews are browser captures of the actual runnable package interfaces. assets/previews/browser-captures-manifest.json records source workflow run 47110585272, dimensions, byte sizes and accessible descriptions. The images are first-party test evidence, not external stock imagery or third-party product screenshots.

### Rights

All eight package-specific rights notices preserve the repository-wide All Rights Reserved boundary. Each runnable manifest records commercialLicense as not granted. Public browsing, demo access, automated verification and the ability to inspect a repository do not grant permission to copy, modify, redistribute, deploy for a client or resell the source.

The sample fonts that were previously requested from Google Fonts are no longer shipped or requested, so no third-party font binary or OFL notice is required by the current runtime packages.

## Residual limitations

- This is a reproducible source-level inventory, not a legal opinion or a warranty of authorship.
- The audit cannot independently prove the originality of every line of code or every visual design. Maintain author/source records for future imported code.
- Any future dependency, font, icon, image, model, video, sound or code sample must be recorded with its exact upstream URL, version/commit, licence, attribution/notice obligations, local file path and hash before it is merged.
- A commercial licence must be approved separately. Do not publish downloadable source or promise external-use rights while the repository licence remains All Rights Reserved.

## Re-audit trigger

Run the audit whenever a package adds a dependency, remote asset, third-party code, new media, a new package directory or a licence change. CI must fail closed on an undeclared dependency or remote runtime asset.
