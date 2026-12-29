# Bet On It! · v4.7.0

[Play Bet On It!](https://princesszeldor.github.io/Bet-On-It/)

A pass-the-phone party game for a group or a solo challenge. Choose Original or Pixel Party and play with optional tutorials, music and effects.

## First game

Tap **New here? Start Classic** and choose **Deal first card**. The first group defaults to four players. Change the count for 2–12 people or teams and add names if you like. The first player reads an Easy topic aloud. Everyone bids, then someone other than the highest bidder counts the answers. The clock waits until you confirm the bid.

This is a scored Classic game with 30-second turns and Easy to Hard cards. The shortcut leaves Extreme, personal prompts, 18+ cards, modifiers and Wild tasks off. Use **Full setup & detailed rules** to bring your names into regular Classic. The guide switch on the shortcut applies to this game and its rematches.

## Passing the phone

With tutorials on, each Classic host gets help on their first turn. The red “I’m not new · Skip guide” button hides the guide for that host without skipping their card. Other hosts still get their own introduction. Tap Show tutorial to bring it back. A rematch resets the host list. The Classic tutorial switch in full setup and the guide checkbox in Quick Start still work.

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
