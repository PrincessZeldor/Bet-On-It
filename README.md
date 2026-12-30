# Single-phone v6.3.0 — Developer Studio

Read DEVELOPER-STUDIO.md for the configuration update. The following is the existing v6.2.0 gameplay guide.

# Bet On It! · v6.2.0

[Play Bet On It!](https://princesszeldor.github.io/Bet-On-It/)

A pass-the-phone party game for a group or a solo challenge. Choose Original or Pixel Party and play with optional tutorials, music and effects.

## Learning the game

Classic, Beat the Bet, Quickfire and Improv open their illustrated tutorials each time you select it from Home. Swipe or use Back and Next. Enlarge a picture for a closer look. The full-width Skip Tutorial button goes straight to setup or to the Quickfire deck. Quickfire’s optional 18+ checkbox is off by default.

The two sets of guide illustrations are built into app.js. They show example controls with the highlights drawn inside each image. Practice bids and counts use fictional players and never affect a real match.

Each host gets guided play on their first turn in a new game. Skip Guided Playthrough applies to that player. Use Guide this turn from the pause menu to bring it back. Quickfire guides the first card. Choose Customise Game in Classic or Beat the Bet for a separate guided setup. Skip Setup Tutorial leaves all choices intact.

## Passing the phone

Tap an avatar on the names page to change it or choose a player colour. Choosing a colour already in use swaps the two colours. The banner identifies who is in control and who counts. Classic hands over to the next host each round. A revealed topic stays open while guided reading is active. Otherwise it folds into the bidding view after 3.5 seconds. Use the centred button below the card to change views without losing the bid.

## Choose a game

- **Classic** · Choose a difficulty and bid aloud. The highest bidder races the clock while another player counts their answers.
- **Beat the Bet** · Accept a target or double down for higher stakes. Play solo or take turns.
- **Quickfire** · Swipe either way to draw another prompt. Use the timer if you like. You make the rules, we bring the cards.
- **Improv** · Take turns playing scenes, giving clues and doing impressions. Pass freely. There are no scores.
- **Just for Kids** · A grown-up hosts for 1–12 children. Choose Play Together or Friendly Competition. How to Play explains both on the Toybox menu.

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

Beat the Bet suggests five turns each for one to four players and three for larger groups. Change this below the names. The player answers aloud. The judge takes the phone, taps I’m ready and selects the player’s spoken choice. When the countdown ends, read the topic aloud. Tap the card to count different answers or count aloud. Undo corrects a tap. Tap Yes or No to decide the result or swipe right for Yes and left for No. Scores pauses the clock. The result shows the next handover. Only the player scores. Accept earns 2 points on success or loses 1 on a miss. Double Down earns 4 points or loses 2. Follow the named roles for personal cards and Tag Team.

Special cards change a rule for one turn. Optional Wild cards replace bidding or a target with a task. In Classic, use the button under the topic to switch between bidding and the full card.

## Install and play offline

Open the game online first. On iPhone, use Safari’s Share menu and choose Add to Home Screen. On Android, use Install app or Add to Home screen if offered. Allow the first load to finish before playing offline. If you recently updated the game, close older tabs and reopen it online. Check the version in Settings.

## Hosting

This is the ready-to-serve GitHub Pages release. Keep index.html at the publishing root with app.js, sound.js, style.css, manifest.webmanifest, sw.js, the three app icons and the assets directory. No build command is required. Host over HTTPS to enable installation and offline caching.

The game logic and decks are bundled in app.js. Keep both audio scripts and the three Pixel Party WebP sheets in assets/ for online and offline play. The original theme also uses sound.js for effects. Keep avatar filenames in sync with app.js and sw.js. Change the service worker cache version whenever publishing a revised set of assets.

## Just for Kids

Enter nicknames and choose an avatar and age for each child. Each of the 208 topics has targets of two, three or four answers across ages 4–6, 7–9 and 10–12. Hints and example answers are for the adult. Accept other reasonable answers. Use Swap card for an unsuitable prompt. This replaces the current attempt. Finish turn keeps the stars already earned. Skip uses a turn.

In Play Together the rocket goal scales with group size, ages and length. A special task earns the same stars as a full regular turn. Golden Star gives a bonus for a full card. The adventure ends at the goal or the turn limit. Friendly Competition gives everyone the same number of turns, with partial credit rounded to the nearest star out of three. The highest total wins. Use the optional timer, music and challenge controls under Grown-Up Settings.

The family deck is independent of the other modes. Going back to All games returns to the full party menu. This is not a locked child profile. The kids’ roster is kept in memory for this session.

## TV

Use a wide browser with directional keys and Enter for single-screen play. The separate phone controller needs the connected edition running on a computer or web server. Static hosting by itself cannot pair two devices. For private cards use the paired TV view and keep the phone facing the host.
