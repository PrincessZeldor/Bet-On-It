# Bet On It! · v4.8.0

[Play Bet On It!](https://princesszeldor.github.io/Bet-On-It/)

A pass-the-phone party game for a group or a solo challenge. Choose Original or Pixel Party and play with optional tutorials, music and effects.

## First game

Choose any game to see its illustrated guide. Swipe or tap Next and Back. Skip tutorial and the last page both remember that mode on this device. Closing the guide early leaves it available automatically next time. If storage is blocked, this lasts for the current tab.

In Classic you can practise tapping Sam, entering the example bid and counting pizza toppings. The game renders example screens in an isolated document using the selected theme and captures the relevant controls. The rendered view remains available when image capture is unsupported. Practice has no effect on real scores.

## Help during play

Open How to play from the menu to replay a guide. Use Quick rules from the pause menu during a game. In Improv, tap See an example before Ready. Classic and Beat the Bet offer separate illustrated setup guides the first time you choose Customise game. Quickfire offers an optional adults-only checkbox on its Play screen.

## Choose a game

- **Classic** · Choose a difficulty and bid aloud. The highest bidder races the clock while another player counts their answers.
- **Beat the Bet** · Accept a target or double down for higher stakes. Play solo or take turns.
- **Quickfire** · Swipe either way to draw another prompt. Use the timer if you like. You make the rules, we bring the cards.
- **Improv** · Take turns playing scenes, giving clues and doing impressions. Pass freely. There are no scores.

Personalised cards use names from setup. In Quickfire they refer to the people around you. Adult prompts are opt-in and intended for adult groups only.

## Pacing and scoring

Standard Classic ends when someone reaches 20 or the last scheduled round finishes. The leader wins, with a tiebreaker for tied leaders. The schedule gives everyone the same number of hosting slots if the group plays to the limit. Four players get 12 rounds, eight get 16, and twelve get 24. Custom Classic keeps its selected points goal or Endless without a round limit.

| Classic difficulty | Hit | Miss | Extra answers for one bonus point |
| --- | --- | --- | --- |
| Easy | +2 | −1 | 5 |
| Medium | +3 | −1 | 5 |
| Hard | +4 | −2 | 4 |
| Extreme | +5 | −2 | 3 |

These are normal bids. Follow the card for special scoring. The bonus is worth one point even when the base reward doubles.

Beat the Bet suggests five turns each for one to four players and three for larger groups. Change this below the names. On regular multiplayer turns, the next player counts aloud. Follow the on-screen roles for personal cards and Tag Team. Accept scores +2 or −1. Double Down scores +4 or −2.

## Install and play offline

Open the game online first. On iPhone, use Safari’s Share menu and choose Add to Home Screen. On Android, use Install app or Add to Home screen if offered. Allow the first load to finish before playing offline. If you recently updated the game, close older tabs and reopen it online. Check the version in Settings.

## Hosting

This is the ready-to-serve GitHub Pages release. Keep index.html at the publishing root with app.js, sound.js, style.css, manifest.webmanifest, sw.js, the three app icons and the assets directory. No build command is required. Host over HTTPS to enable installation and offline caching.

The game logic and decks are bundled in app.js. Keep both audio scripts and the three Pixel Party WebP sheets in assets/ for online and offline play. The original theme also uses sound.js for effects. Keep avatar filenames in sync with app.js and sw.js. Change the service worker cache version whenever publishing a revised set of assets.
