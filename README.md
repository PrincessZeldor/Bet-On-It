# Bet On It! · v4.1.0

[Play Bet On It!](https://princesszeldor.github.io/Bet-On-It/)

A pass-the-phone party game for a group or a solo challenge. Choose Original or Pixel Party and play with optional tutorials, music and effects.

## Choose a game

- **Classic** · Choose a difficulty and bid aloud. The highest bidder races the clock while another player counts their answers.
- **Beat the Bet** · Accept a target or double down for higher stakes. Play solo or take turns.
- **Quickfire** · Swipe either way to draw another prompt. Use the timer if you like. You make the rules, we bring the cards.
- **Improv** · Take turns playing scenes, giving clues and doing impressions. Pass freely. There are no scores.

Personalised cards use names from setup. In Quickfire they refer to the people around you. Adult prompts are opt-in and intended for adult groups only.

## Install and play offline

Open the game online first. On iPhone, use Safari’s Share menu and choose Add to Home Screen. On Android, use Install app or Add to Home screen if offered. Allow the first load to finish before playing offline. If you recently updated the game, close older tabs and reopen it online. Check the version in Settings.

## Hosting

This is the ready-to-serve GitHub Pages release. Keep index.html at the publishing root with app.js, sound.js, style.css, manifest.webmanifest, sw.js, the three app icons and the assets directory. No build command is required. Host over HTTPS to enable installation and offline caching.

The game logic, decks, theme resources and music are bundled in app.js. The original theme also uses sound.js for effects. Keep avatar filenames in sync with app.js and sw.js. Change the service worker cache version whenever publishing a revised set of assets.
