# BI Blueprint (mobile)

An offline, installable web app for **BI Blueprint** — a tool that generates complete dbt
projects (staging → intermediate → marts, tests, docs, Power BI models, scheduling) from a
guided wizard. This is a fully client-side build: it runs in the browser with no server and
persists your work (companies, tasks, tickets, wiki, settings) in the browser's local storage.

## Install it on your phone

1. Open the site link (see **GitHub Pages** below) in **Chrome (Android)** or **Safari (iOS)**.
2. **Android:** tap the ⋮ menu → **Install app** (or **Add to Home screen**).
   **iOS:** tap the Share button → **Add to Home Screen**.
3. Launch it from the new home-screen icon — it opens full-screen and works offline.

## App lock

On first open the app asks you to **set a passcode**. It's stored only as a salted hash on the
device — never in plain text, and never sent anywhere. On a phone (or a PC with Windows Hello /
Touch ID) you can also enable **fingerprint / biometric unlock** under **Settings → Security**.

## GitHub Pages

This repo is meant to be served by GitHub Pages. After enabling Pages (Settings → Pages →
Deploy from branch → `main` / root), the app is available at:

    https://<your-username>.github.io/<repo-name>/

Push an update and the installed app refreshes itself on next launch (a service worker caches it
for offline use).

## Files

| File | Purpose |
|------|---------|
| `index.html` | The entire app (UI + logic + embedded sample data), self-contained |
| `manifest.webmanifest` | Web-app manifest (name, icons, standalone display) — makes it installable |
| `sw.js` | Service worker — offline caching |
| `icon-192.png`, `icon-512.png` | App icons |
| `.nojekyll` | Tells GitHub Pages to serve files as-is (no Jekyll processing) |
