# Third-Party Notices

This repository preserves a legacy application build and includes third-party materials alongside original Server Buddy source code.

## Important licensing note

The top-level [`LICENSE`](./LICENSE) applies only to material that the repository owner had authority to publish under that license. Bundled third-party binaries, configuration files, documentation, fonts, images, or SDK artifacts may remain subject to their own upstream licenses and terms.

## Known bundled third-party components

- `discord_game_sdk.dll`: Discord Game SDK runtime artifact.
- `ipban32/` and `ipban64/`: IPBan executables, configs, XML docs, and upstream README content.
- Portions of `Assets/`: design assets and fonts with separate provenance that should be reviewed before reuse.

## Reuse guidance

- Treat third-party bundled artifacts as excluded from the top-level CC0 grant unless their upstream license clearly allows your intended use.
- Preserve upstream notices when redistributing third-party files.
- If you plan to ship a fork, replace bundled binaries and assets with copies that you have independently verified and licensed appropriately.
