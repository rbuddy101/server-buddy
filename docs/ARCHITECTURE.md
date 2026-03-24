# Architecture Overview

Server Buddy is a classic Electron app with most of the real work performed in the main process and most UI composition handled in modular renderer menus.

## Main process

[`main.js`](../main.js) is the operational center of the app.

- Creates the frameless Electron window.
- Exposes IPC handlers for Windows administration tasks.
- Runs PowerShell and command-line actions for firewall, RDP, update, and system-management flows.
- Manages optional login and Socket.IO connectivity to a legacy remote service.
- Coordinates process watching, Discord alerting, and bandwidth testing.

## Renderer layer

[`renderer/app.js`](../renderer/app.js) bootstraps the UI and loads menu modules from [`renderer/menus/`](../renderer/menus/).

- `security.js`: RDP and firewall workflows.
- `proxytest.js`: proxy-group creation, import, testing, and filtering.
- `apps.js`: process discovery, watch-list management, and termination flows.
- `system.js`: Windows toggles and system info.
- `tools.js`: speed tests and miscellaneous utility actions.
- `settings.js`: nickname, webhook, and alert preferences.

## Persistence model

The app mixes several persistence approaches.

- Environment variables for optional legacy backend integration.
- `localStorage` for user-level UI preferences and some remembered credentials.
- Files under the app directory and `%LOCALAPPDATA%` for IPBan-related state.

## Bundled helper artifacts

The repo includes supporting binaries and assets directly in source control.

- IPBan executables and configs for local firewall support.
- App icons and renderer assets.
- Discord SDK runtime files.

That layout is historically accurate to how the original app was shipped, but it also means the repo should be treated as a preservation artifact rather than a clean modern package.
