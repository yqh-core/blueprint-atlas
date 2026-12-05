# Testing and evidence

The dedicated Playwright Chromium suite verifies:

- App entry, manifest fields and 192/512 icon resources.
- Service Worker registration, scope and controller ownership.
- Install instructions and the `beforeinstallprompt` handling path.
- Task creation, completion, deletion, filtering and search.
- IndexedDB persistence across page reload.
- Local JSON backup content and download.
- Offline reload after the app shell has been cached successfully.
- Online/offline status, no remote requests, no uncaught page errors.
- Mobile and desktop layout overflow, reduced-motion mode and visible primary controls.

Automated tests do not prove Apple/Google store acceptance, native feature parity, multi-device sync, production security or real field-team adoption. Validate the target browsers and operational data policy before deployment.
