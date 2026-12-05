# Fieldnote — Offline Worklog

A mobile-first, installable Progressive Web App for capturing field tasks and keeping a simple work queue available without a network connection.

## Run locally

Serve this directory from a secure context. For local development:

```sh
python -m http.server 8080
```

Open `http://127.0.0.1:8080`. Install prompts require browser-specific criteria; Chrome prompts are not guaranteed to appear immediately. Use the browser menu's **Install app** or **Add to Home Screen** option where available.

## What works

- Installable web-app manifest with standalone display and 192/512 vector icons.
- Service Worker app-shell precache, offline navigation fallback and versioned cache cleanup.
- IndexedDB task storage, create/complete/delete actions and search/filter.
- Local JSON backup export.
- Online/offline status and a browser installation-help dialog.
- A waiting service-worker update banner with an explicit reload action.
- Responsive desktop/mobile layouts, visible focus and reduced-motion support.

## Data and security boundaries

Tasks are stored in IndexedDB in the current browser profile. They are not transmitted to a server, synchronised across devices or shared with a team. Export a JSON backup before clearing browser storage or changing devices. The starter does not include authentication, roles, cloud sync, remote APIs, geolocation or push notifications.

## Production handoff

Serve over HTTPS and retain the Service Worker within the app's route scope. Replace the sample tasks and brand copy. Define a server-side sync model only if a real multi-device requirement exists; it needs authentication, conflict resolution, retention, encryption and privacy review. Confirm install behaviour on target browsers and operating systems.

## Rights

All Rights Reserved. No external-use, commercial-use, client-delivery, redistribution or resale permission is granted.
