# Single-phone game v6.3.0 — Developer Studio integration

Upload the entire contents of this archive to your **original single-phone Bet-On-It repository**, replacing matching files. Keep the assets folder. The Developer Studio application itself is included in the separate multiplayer v1.2.0 archive, and is used privately at /studio on that service or with its local launcher.

- The original configuration is included as studio-config.json. It contains the exact supported default game settings and decks. No developer authentication is stored in this public file.
- To apply an offline edition export, replace studio-config.json with the exported file. No app.js edit is required.
- Optional: upload the studio-link.json file downloaded from your private HTTPS Studio's Overview page. After that, new launches try the latest published single-phone version, and retain the last successfully validated remote configuration if the service is offline. The local configuration remains the fallback. The linked Studio does not receive player names, answers or game scores.
- The original service worker is updated to cache the config, schema, link and loader. Existing installed apps may need closing and opening again to pick up the new version. Keep all four files present. If configuration loading or validation fails, the built-in game uses its original defaults.
- New Standard presets reflect the published settings; player-selected custom settings and saved local sound/theme preferences remain available. The game reads settings at launch and never changes mid-round.
- The private Studio controls both repositories separately. It does not add new connected game modes or replace the existing TV package.

See START-HERE.md in the multiplayer archive for the detailed Studio guide.
