---
lang: en
title: "How to Install SLIT.IO as an App (PWA) on Mobile and Desktop"
description: "SLIT.IO is a PWA: install it on Android, iPhone or desktop to open in one tap and work offline after the first visit. Step by step and troubleshooting."
pubDate: 2026-12-22
author: "SLIT.IO"
tags: ["pwa", "install", "offline", "app", "mobile"]
---

## What is a PWA?

PWA (Progressive Web App) is a website that behaves like an app: it opens in its own window, has an icon on the home screen, works offline after the first load and updates itself. No app store, no APK install, no manual update.

SLIT.IO is a PWA - all the [tools](../../tools/) run in the browser and are cached for offline use.

## Install on Android (Chrome)

1. Open SLIT.IO in Chrome.
2. Tap the menu (⋮) in the top right.
3. Choose **"Install app"** (or "Add to Home screen").
4. Confirm - the icon appears with your apps.

If the option is missing: update Chrome, make sure you are on HTTPS (the site is) and not in incognito mode.

## Install on iPhone/iPad (Safari)

1. Open SLIT.IO in **Safari** (on iOS, other browsers cannot install PWAs).
2. Tap the **Share** button (square with an arrow).
3. Choose **"Add to Home Screen"**.
4. Tap "Add".

The app opens full screen, like a native app.

## Install on desktop (Chrome/Edge)

1. Open the site in the browser.
2. Click the install icon in the address bar (or menu → "Install SLIT.IO").
3. Confirm - it opens in its own window and appears in the start menu/apps.

## Does it work offline?

Yes, after the first visit: the service worker keeps pages and scripts. Tools that depend on AI models (background removal) need the model downloaded once - after that they work offline too.

If a page looks outdated, close and reopen the app: it fetches the new version in the background.

## Update and uninstall

- **Update**: nothing to do - the app updates itself when opened with internet.
- **Uninstall (Android)**: touch and hold the icon → "Uninstall".
- **iPhone**: touch and hold the icon → "Remove app" → "Delete from Home Screen".
- **Desktop**: app icon → menu → "Uninstall".

Uninstalling does not erase your data: recent tool history stays in the browser storage.

## Why install?

- Opens in one tap, no URL typing.
- Full screen, no tab distractions.
- Offline use (handy while traveling or on bad internet).
- No store, no signup, no invasive permissions.

## FAQ

### Is it a "real" app?
It is an installable web app: it runs on the browser engine, but with its own window, icon and cache.

### Does it take much space?
Little - the site cache (a few MB; AI models only if you use those tools).

### Can I install it in any browser?
Chrome/Edge on Android and desktop; Safari on iPhone/iPad. Firefox has partial support.

## Bottom line

Installing SLIT.IO takes 15 seconds and keeps the 35 tools one tap away, even offline. Start at the [home](../../) and pick the method for your device.
