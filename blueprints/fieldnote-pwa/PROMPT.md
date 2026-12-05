# Build prompt — Fieldnote Offline Worklog

Build an original installable Progressive Web App for field teams that need a dependable local work queue.

## Audience and outcome

For mobile field workers, inspection teams, property/site operations and service coordinators. Help a worker capture the next action quickly, complete a task in the field and keep the worklog accessible when connectivity is unreliable.

## Product requirements

1. A responsive task queue with create, complete, delete, search and status filters.
2. IndexedDB persistence with an explicit data schema and a one-time sample-data seed.
3. A Web App Manifest with name, short name, start URL, scope, standalone display, theme/background colors and 192/512 icons.
4. A same-origin Service Worker that precaches the app shell, supports offline navigation and cleans older versioned caches.
5. A real install flow using beforeinstallprompt where supported and clear browser-menu instructions otherwise.
6. Visible online/offline state, a service-worker update-ready message and an explicit reload action.
7. A local JSON backup export with version and export timestamp.
8. Clear privacy language: local browser storage only, no cloud sync or account.

## Engineering constraints

Use native HTML, CSS, JavaScript, IndexedDB and Service Worker APIs. Do not add a framework, remote runtime, analytics, CDN, API or external font. Keep the Service Worker scope predictable and verify HTTPS/localhost secure-context behaviour. Do not request location or notification permission unless the product scope explicitly changes.

## Acceptance

Verify manifest metadata and icon resources, Service Worker registration and control, install prompt handling, task CRUD, IndexedDB persistence after reload, offline reload after first successful cache population, no remote requests, keyboard/focus and 390px/desktop overflow. Automated browser tests do not prove store acceptance, native app parity or real operational suitability.
