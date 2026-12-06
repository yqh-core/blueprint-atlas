# JSON Workbench

A runnable, dependency-free JSON formatting utility. It is the first concrete Blueprint Atlas starter kit, not a claim that the wider catalogue is production-verified.

## Run

Open `index.html` in a modern browser, or serve the package folder over local HTTP. The browser runtime is split into `index.html`, `styles.css` and `app.js` so it works under a strict same-origin Content Security Policy. No build step, account, API key or package installation is required.

## Included

- Format JSON with two-space indentation
- Minify JSON
- Validate JSON syntax
- Load a representative sample
- Copy the result
- Clear the workspace
- Responsive two-pane layout with keyboard-visible focus states

## Privacy

Parsing and formatting use the browser's native `JSON.parse` and `JSON.stringify`. The page makes no network requests and does not persist input. Do not interpret this as a security guarantee for every browser extension or host environment.

## Automated browser check

Run the repeatable Chromium acceptance test from the repository root using the steps in [TESTING.md](./TESTING.md). CI runs the same test on pull requests.

## Evidence status

- Source package exists: yes
- Runtime dependency count: zero
- Build pipeline: not required; single static HTML file
- Automated browser test: passed in GitHub Actions Run #11 (Chromium on Ubuntu 24.04)
- Human review: pending
- Real-user evidence: none

See `manifest.json`, `DESIGN.md`, `PROMPT.md` and `LICENSE.md` before adapting or redistributing.
