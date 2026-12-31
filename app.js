"use strict";
const pixelSheets=["assets/menu.webp","assets/choose.webp","assets/winners.webp"];
const pixelCSS="/* sprite(sheet,x,y,width,height) is compiled to responsive background coordinates. */\n@font-face{font-family:BlockParty;src:url(data:font/woff;base64,d09GRgABAAAAAAhkAAoAAAAAU1AAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAABPUy8yAAABZAAAAC4AAABgRWRF+WNtYXAAAAG4AAAAVQAAAG4BrAI7Z2x5ZgAAAmwAAASiAABNbO8ExXZoZWFkAAAA9AAAADYAAAA2MJcJbmhoZWEAAAEsAAAAIAAAACQG2ALjaG10eAAAAZQAAAAkAAAAsnReBzhsb2NhAAACEAAAAFwAAABcx2zcOW1heHAAAAFMAAAAGAAAACAAdAEabmFtZQAABxAAAACYAAABCHF75Phwb3N0AAAHqAAAALoAAAHUb+deMwABAAAAAQAAj0soA18PPPUAAwRMAAAAAOdYYjUAAAAA51hiNQAsAAACpAPAAAAAAwACAAAAAAAAeJxjYGRgYGH7v4uBgekCgw6DDtMSBqAICtABAF0aA8J4nGNgZGBg0GWUYHBjAAEmBjQAAA3cAJB4nGNgZprNOIGBlYGFgTBgRObYAwGQUmCIYmH7v4uBgYWNwQ1NvQIDAwDW6gTlAAB4nGP8wsDAGMfAwHSBQQcfZvyAX54UTIxZjALYxRh0AAgJKel4nGNgYGBiYGBgBmIRIMkIplkYooC0ABCCxBUZtBn0GSwZrBjsGaL+/weKKABFdBkMwCKOIJH/f4H4zf9P/1/8Pwg0QwCsGwEYGdQYNIF6tAAFIhHdAAAAAAAAAAAAASICJgLcA/4EugVwBm4HrghlCUcKgws0DK4OFQ83EBERWBJ4EzQT5RUlFmIX6hkpGjYa8xwVHMwdiB5EHzcf8yDTIYciiyNrJAskzCVSJX8mMCZtJrZ4nO1cO2gUQRj+JgcmmECKEFMomuAjix4qLBpBUFHQwsLCwsLCgIUHFhYWCgoGLAxYWFh4YMBCwcLCwsIDCwUFCwsLCwMWFgoWFhYWHkhON/fY9+zOvzuv1QzMzC23e3v3/9///Y+ZPexFHRh6VHuFGoYxinFMYAobsQVbMYtd2AMXcziIwziGEziJUziNMziLcziPC7iIS7iMK7iGG7iJW7iNO7iLe7iPB3iIx3iCp3iG53iBl4C7z52c8fp2ZfMMp8v5nHqLjbRWFsuPQ1fTO+HaNmt2GkGfNtmwUymGPNyo1as0fAyNrLQjna7XRSnXdrt+HGyWgoNMfc9K6emfvxTTX2CXAm1gl5p0AK28LctuzPB/KbuUzvlmbTSCIWP2Kuf8OtePhu0yrvt+T7HdWK+A3OXwHlnuXA60UNaViU3cSbd/negsx7eJMJjDmrmjOV/I1f1+bT7yNd7iHd7jAz5WKc+hzVbkP/mjdpzxWo/n2Rvb42Fu3BTNMf2+LBAOd5bTL1YnbOxQYu2Z0nd95qbPZbWzxBxPyEFv+N622RIYrFBaQokWM3bSC8d1mvU+BUO0+xRj7CZzgtGHheMd+2Or0+gOPg4GWOsfB2dErguBLHSPKjB1FSoX6V0oExJo6gSMo0Ys+xM+4wu+4Tt+4Cd+4Tf+sBob1hGj9SzWVfY6QJebOWuK6TwicIpMA6QyZ5U+0ifL2YPXcMgKzBf0bmXndMzKnaV4P4Exku2G0cuaodFpksaKoXqt4iyeiS9F42ejFWerVgq3SceQ1CqonFViTpO6OqivooYDxrxYlwfyPAElj6JEWnp4wvE8RzsxBvF7ODfj+KDY9G8xRrzp9ULmqgJymEhC9l9R1uLiR3GmT63i8SsDHJ2m6yPsZ4L3/OiDvw6nbb+CJLnPkL29nFo4GyOWUjzLSa3JqJOwsdppVWJ12mxFDF+l1S5D+IszAj8mpFXGTM8+4yQr7t0oMbc+9v8g77gVdbZ+bZmNsnE2waZ68WP2SmAUqepqxaaznxiztkIrRwNE++xasI6sKieyEO95zeZV1Lw8Js7QPHvRyfTkNZIIOydXUpcVkLppzPkN2K0FfeRMwJa4gJtJ6PLz5qChbZU9novTjrn1lKxV9t7uiJbIS94GOHWCX1u7Ea+aWZH3WViJtXU3I0+PiT0yBXYzRjbYhfrgfXXCtu3ZDKr0Cc9mBNroHYfP0F5Dtq0+TJc7uT5sh9wVP6dRPFpM2k2ZXb95M7vOoaLADyUsSmi/b9qgTJtcLVtmXVQWFLEujuWYfQpKyb4LWXGeHN2UituEdBbzVhpjMntWz4plTvmrZ5YkSpV5WlDt58iwpXb5a43lPTr5sojPUqDj1Cgw/iRvVf6pBJtW9YevJfRXYF9huc7dN5jTEj9+vrz4MC0N/wSfk+dbiuE83fdw/E1JLJcXva+CDZ4GFjwNHCFpAHlVFHq01esJKfL2t3QasRMXystiHerMk8VQVBaYoNUeWPKb6Psnhmxs5x8LcgahCp3JIbIasL7HxCwdx8Ism8aOOXceW7UgzwfwLQhznLvViBy9kLg9m09+o7862+h2AAB4nG2MuwqDQBBFjw8MSSBFCKktrAP+wpLGSvEPRBYLRWFZAzb59ozrghaZgdkz995Z4MKXgLUCrm6uFXKSbeOIu/TG8SGTyG0mbhCfRXny8hxy4+05kkTtOT5kEh581DC1fVo1xi617uahMUrbciysM5ye74hiYKKlJ6WiwWBZ5HdNxyzeqijZLCUjhbz7xZ7P/6k/gk4mqXicfY/JTkJBFAUpQFEccMBZVFQGUZNnX67DEgf+xY07/18Ti62ddCrpRVWfWr32/7n/vQ3qNGiyxDItVlilzRrrbLBJhy222WGXLnvsc8AhRxxzwik9zjjngj6XXHHNgCEjxtww4Za71vfXZ1VNH2SRIacy5aN8ks/yRc7kq3yT7/JDzv+YlbSf9tN+2k/7aT/tp/20n/ZDb+gNvaE39Ibe0Bt6Q2/oLQuP/y7uK+4qi3f3xewHyLZfkwAA) format(\"woff\");font-display:swap}\n#partyContent #vaultKey{touch-action:manipulation;user-select:none;-webkit-user-select:none;min-height:44px;background:transparent!important;color:#c1d5ff!important;letter-spacing:1.6px;font:700 12px Arial!important;border:0!important;box-shadow:none!important}\n#themeVault{padding:16px 0 0;text-align:center;border-top:1px solid #7281ad}\n#themeVault[hidden],.pixel-podium{display:none}\n.vault-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}\n#themeVault .vault-grid button{display:grid;gap:8px;align-content:start;padding:8px;font:bold 15px Arial}\n#themeVault .vault-grid button[aria-pressed=true]{outline:3px solid #ffdc53;outline-offset:1px}\n#themeVault i{display:grid;place-items:center;height:60px;border-radius:6px;background:linear-gradient(140deg,#553795,#11172e);color:#ffd651;font:900 32px Arial}\n#themeVault [data-skin=pixel] i{background:linear-gradient(#238cf2,#83e7ff);text-shadow:0 3px #be5500,0 5px #090f36;-webkit-text-stroke:1px #080f32}\n#partyContent #vaultStatus{font-size:14px;margin:14px auto 0}\n\nbody.pixel-party{\n --pp-menu:url(SHEET0);--pp-choose:url(SHEET1);--pp-winners:url(SHEET2);\n --pp-ink:#080e31;--pp-night:#18296c;--pp-cream:#fff8df;--pp-gold:#ffda35;\n --pp-font:BlockParty,\"Arial Black\",Arial,sans-serif;\n --pp-outline:1px 0 #070b28,-1px 0 #070b28,0 -1px #070b28,0 2px #070b28,1px 2px #070b28,-1px 2px #070b28;\n --pp-slab:inset 0 3px #ffffff42,inset 3px 0 #ffffff17,inset -3px -4px #03074938,0 4px #090f38;\n --pp-blue:linear-gradient(#168aff,#0054e0);\n --pp-green:linear-gradient(#41d80b,#09a32a);\n --pp-red:linear-gradient(#ff5144,#ed1430);\n --pp-yellow:linear-gradient(#ffe44e,#ffb314);\n --pp-panel:linear-gradient(155deg,#293f90,#15245d);\n background:#308ef5;isolation:isolate;overflow-x:hidden;\n padding:max(12px,env(safe-area-inset-top)) max(12px,env(safe-area-inset-right)) max(14px,env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left));\n}\n#pixelSky{position:fixed;inset:0;pointer-events:none;z-index:-1;background:linear-gradient(#218af4,#86e5fa);overflow:hidden;contain:strict}\n#pixelSky i{position:absolute;left:0;max-width:330px;animation:ppDrift linear infinite;will-change:transform}\n#pixelSky svg{display:block;width:100%;height:auto}\n@keyframes ppDrift{from{transform:translateX(104.1667vw)}to{transform:translateX(-100%)}}\nbody.party-still #pixelSky i{animation-play-state:paused;will-change:auto}\n@media(prefers-reduced-motion:reduce){#pixelSky i{animation-play-state:paused;will-change:auto}}\n.pixel-party .app-shell{background:none;min-height:calc(100svh - 32px)}\n.pixel-party .screen{--accent:#ffdd4d;--gold:#ffdf4a;--bo-panel:var(--pp-panel);--surface:var(--pp-panel);--face:var(--pp-panel);--soft:#ecf5ff;--line:#081134}\n.pixel-party :is(.screen,dialog) :is(h1,h2,h3),.pixel-party :is(#roundDisplay,#stageBeat,#stageHeadline,#answerCount,#timerDisplay,#tieClock,#passBeat,#swipeTimerDisplay,#ccTime,#winnerName,#ccWinner,#passName,#noticeTitle,#tieTask,#answerCaption,#resultPoints,#winnerScore,#bidName,.bo-nav strong){\n font-family:var(--pp-font)!important;font-style:normal!important;font-weight:400!important;font-synthesis:none;letter-spacing:0!important;line-height:1.18!important;text-transform:uppercase;text-shadow:var(--pp-outline)!important;overflow-wrap:anywhere\n}\n.pixel-party .screen h1::before,.pixel-party #roundScorePanel h2::before{content:none!important}\n.pixel-party :is(.screen,dialog) :is(button,input,select,summary):focus-visible{outline:3px solid white!important;outline-offset:3px}\n.pixel-party :is(.screen,dialog) button:not(.cycle-avatar):not(#vaultKey){\n --paint:var(--pp-blue);background:var(--paint)!important;border:3px solid var(--pp-ink)!important;\n border-radius:10px!important;box-shadow:var(--pp-slab)!important;color:var(--pp-cream)!important;\n text-transform:uppercase;text-shadow:var(--pp-outline)!important;font-family:var(--pp-font)!important;font-weight:400!important;\n font-synthesis:none;letter-spacing:.015em!important;font-style:normal!important;line-height:1.25!important;\n text-decoration:none!important;touch-action:manipulation;overflow-wrap:anywhere;transition:filter .12s,translate .12s;\n}\n.pixel-party :is(.screen,dialog) button:not(:disabled):active{translate:0 3px;filter:brightness(.94)}\n.pixel-party :is(.screen,dialog) :is(button.primary-btn,.go-play,.resume,#helpContinue,#ruleNext,#noticeOK,#callBid,#tieGo,#ccYes,#ccAgain,#swipeStartTimerBtn,#startTimerBtn,#continueNextRoundBtn,#playAgainBtn){--paint:var(--pp-green)!important}\n.pixel-party :is(.screen,dialog) :is(#ccNo,#finishRoundBtn,#swipeEndTurnBtn,.danger,#wordFlag[aria-pressed=true]){--paint:var(--pp-red)!important}\n.pixel-party :is(.screen,dialog) :is(button.selected,button[aria-pressed=true],#raiseBet,#tieCount,#addAnswer,.finish,#bidPlus){--paint:var(--pp-yellow)!important;color:var(--pp-ink)!important;text-shadow:none!important}\n.pixel-party :is(.screen,dialog) :is(.go-custom,button.text-btn,.turn-help,#rulePrev,#ccChange,#skipCardBtn,#editBidPlayer,.q-times button:not(.selected),#helpBack,.player-turn-btn,.classic-theme-btn:not(.selected),.start-nav button,#partyClose){\n --paint:var(--pp-panel)!important\n}\n.pixel-party :is(.screen,dialog) :is(.go-custom,#passReady,#raiseBet,#editBidPlayer,#ccChange,#helpBack,.turn-help,.classic-theme-btn,.player-turn-btn,#vaultKey,[data-skin],#partyMore){\n font-family:Arial,sans-serif!important;font-weight:800!important;text-transform:none;text-shadow:none!important;line-height:1.3!important\n}\n.pixel-party .screen :is(button.text-btn,.turn-help,#skipCardBtn,#editBidPlayer,#ccChange,#reviewWin){padding:9px 14px!important;margin-block:10px!important;min-height:42px}\n.pixel-party .screen :is(.setup-surface,.setup-panel,.options-panel,.confirmation-panel,.screen-heading,.bidding-panel,#challengePanel,#roundScorePanel,#roundResultPanel,#scoreboardPanel,.winner-card,.cc-player,#ccResults>.cc-card,#handover,.tie-shell article,.match-highlights:not(:empty)),\n.pixel-party :is(#modeHelp,#partyPanel,#boPause,#turnNotice,#ruleReader,.modal-content){\n background:var(--pp-panel)!important;border:4px solid var(--pp-ink)!important;border-radius:15px!important;box-shadow:var(--pp-slab)!important;color:#fff8e6!important\n}\n.pixel-party :is(.screen,dialog) :is(select,input:not([type=checkbox],[type=range],[type=radio])){\n background:#0c1945!important;border:2px solid #5272c3!important;border-radius:7px!important;color:white!important;box-shadow:inset 0 3px #070e2f!important\n}\n.pixel-party :is(.screen,dialog) :is(summary,.section-label,.eyebrow){color:#ffe66e!important}\n.pixel-party :is(.screen,dialog) :is(.player-setup-item,.confirmation-item,.confirm-player,.score-player,#finalStandingsList>*,#partyList article,.match-highlights article,.advanced-option-block){border-radius:8px!important;background:#101d54!important;border:2px solid #080f36!important;color:white}\n.pixel-party .screen :is(.score-player.rank-1,#finalStandingsList>:first-child){color:#ffdc45!important;border-color:#ffc617!important}\n.pixel-party .screen :is(.screen-actions,.celebration-actions,.q-controls,.cc-grid,.start-nav,.timer-controls,.player-turn-choices){gap:12px!important}\n.pixel-party .screen :is(.start-nav button,.bo-nav button,.turn-help){font-size:clamp(11px,3.3vw,15px)!important}\n.pixel-party .mode-setup header h1,.pixel-party .tie-shell>h1{color:#ffdd36!important;text-shadow:0 4px #e65900,0 7px var(--pp-ink),2px -2px var(--pp-ink),-2px -2px var(--pp-ink)!important}\n.pixel-party .mode-setup header small,.pixel-party :is(#swipeHint,#swipeTimerMessage,#ccFeedback,#tieInfo,#tieSeries,#tieScores,#matchReason,.party-version){color:var(--pp-ink)!important;font-weight:900!important;text-shadow:0 1px #ffffff4f}\n.pixel-party .winner-card #matchReason{color:white!important;text-shadow:none}\n.pixel-party .screen :is(.setup-surface,.setup-panel,.options-panel,.confirmation-panel){padding:clamp(14px,4.6vw,23px)!important}\n.pixel-party .mode-setup .setup-note{color:#f3f8ff}\n.pixel-party :is(#partyPanel,.modal-content) .party-bar{background:#10205c;border-bottom:3px solid #080f32}\n.pixel-party #partyPanel .party-bar h2{font-size:clamp(16px,5vw,22px)}\n.pixel-party dialog::backdrop{background:#071d529c!important;backdrop-filter:blur(4px)}\n.pixel-party #modeHelp label b,.pixel-party #modeHelp label b::before{border-radius:5px;border:2px solid var(--pp-ink)}\n.pixel-party #modeHelp input:checked+b{background:#71f255}\n.pixel-party #ruleReader article{background:#123588;border-radius:9px;box-shadow:inset 0 3px #467ff7}\n.pixel-party #ruleTrack i{border-radius:0;height:9px}\n.pixel-party #turnSpot .spot-tip,.pixel-party #turnSpot .spot-tip::before{background:#132565;border-color:#ffda30;border-radius:6px}\n.pixel-party #turnSpot .spot-ring{border-radius:12px;border:3px solid #ffed42}\n.pixel-party #turnSpot .spot-read{border-radius:7px;box-shadow:0 3px #ac6005}\n.pixel-party #bidStage{background:radial-gradient(ellipse at center,#2474d7,#102268)!important}\n.pixel-party #stageTerms{border-radius:8px;border:3px solid #0a1039;box-shadow:var(--pp-slab)}\n.pixel-party :is(#stageName,#stageExtra,#stageCategory){text-shadow:var(--pp-outline);color:white}\n.pixel-party #turnNotice[data-kind=special]{background:linear-gradient(#8027cf,#36177a)!important;border-color:#ffdb34!important}\n.pixel-party .screen :is(.special-banner,#offerRule:not(:empty)){background:#562696!important;border:3px solid #ffde28!important;border-radius:9px!important}\n\n/* Menu uses independent native buttons, each with its own artwork. */\n.pixel-party #screenWelcome #partyHome {position:relative;max-width:clamp(280px,58svh,480px);width:100%;margin:auto}\n.pixel-party #screenWelcome.active {padding-bottom:0;min-height:calc(100svh - 32px);display:flex;align-items:center}\n.pixel-party #partyHome .party-brand p,.pixel-party #partyHome .party-top span,.pixel-party #partyHome footer [data-party-panel=settings]{display:none}\n.pixel-party #partyHome .party-top {justify-content:space-between}\n.pixel-party #partyHome .party-brand h1 {color:#ffd241;white-space:normal}\n.pixel-party #partyHome .party-copy small,.pixel-party #partyHome .party-copy span,.pixel-party #partyHome .party-copy b{display:none}\n.pixel-party #partyHome .party-copy strong{font:400 clamp(18px,5vw,25px) var(--pp-font);letter-spacing:0}\n.pixel-party #partyHome nav button.party-mode{min-height:74px;animation:none}\n.pixel-party #partyHome footer{gap:10px}\n.pixel-party #partyHome .party-version{font-size:10px;letter-spacing:1px;margin:6px auto 0}\n.pixel-party.pixel-art-ready #partyHome .party-top{position:absolute;inset:0 3% auto;height:auto;z-index:2;pointer-events:none}\n.pixel-party.pixel-art-ready #partyHome :is(.party-top button,nav button.party-mode,footer button){\n position:relative;min-width:0;min-height:0;padding:0;box-shadow:none!important;border:none!important;background:transparent!important;\n color:transparent!important;text-shadow:none!important;overflow:hidden;font-size:0!important;border-radius:10px!important;\n}\n.pixel-party.pixel-art-ready #partyHome :is(.party-top button,nav button,footer button)>*,\n.pixel-party.pixel-art-ready #partyHome .party-top button{width:18%;aspect-ratio:1;pointer-events:auto;margin-top:3%;min-height:44px}\n.pixel-party.pixel-art-ready #partyHome #partySound[aria-label=\"Restore audio\"]::after{content:\"\";position:absolute;width:86%;height:8%;background:#ff4143;rotate:-45deg;border:2px solid #060c33;border-radius:6px}\n.pixel-party.pixel-art-ready #partyHome nav{gap:0;grid-template-columns:100%}\n.pixel-party.pixel-art-ready #partyHome nav .party-mode:before{content:none}\n.pixel-party.pixel-art-ready #partyHome nav button.party-mode{width:100%;height:auto;margin:0}\n.pixel-party.pixel-art-ready #partyHome :is(nav button.party-mode,footer button)::after{content:\"\";display:block;width:100%;flex:none}\n.pixel-party.pixel-art-ready #partyHome [data-game-mode=classic]::after{aspect-ratio:992/301;background-image:var(--pp-menu);background-repeat:no-repeat;background-size:100% auto;background-position:0% 41.1993769470405%}\n.pixel-party.pixel-art-ready #partyHome [data-game-mode=challenge]::after{aspect-ratio:992/299;background-image:var(--pp-menu);background-repeat:no-repeat;background-size:100% auto;background-position:0% 64.5412130637636%}\n.pixel-party.pixel-art-ready #partyHome [data-game-mode=swipe]::after{aspect-ratio:992/261;background-image:var(--pp-menu);background-repeat:no-repeat;background-size:100% auto;background-position:0% 85.27190332326283%}\n.pixel-party.pixel-art-ready #partyHome footer{display:grid;grid-template-columns:1fr 1fr;gap:0;margin:0}\n.pixel-party.pixel-art-ready #partyHome footer button{display:block;width:100%}\n.pixel-party.pixel-art-ready #partyHome footer [data-party-panel=guide]::after{aspect-ratio:496/183;background-image:var(--pp-menu);background-repeat:no-repeat;background-size:200% auto;background-position:0% 99.14407988587732%}\n.pixel-party.pixel-art-ready #partyHome footer [data-party-panel=library]::after{aspect-ratio:496/183;background-image:var(--pp-menu);background-repeat:no-repeat;background-size:200% auto;background-position:100% 99.14407988587732%}\n@media(max-height:500px){.pixel-party #screenWelcome #partyHome{max-width:320px}}\n@media(forced-colors:active){#pixelSky{display:none}}\n\n/* Mode headers, difficulty picker, topic cards and live controls. */\nbody.pixel-party .screen .bo-nav{padding:4px 0 0;background:none;border:0;gap:8px;grid-template-columns:minmax(0,1fr) minmax(0,2.1fr) minmax(0,1fr);margin-bottom:20px}\n.pixel-party .bo-nav>:is(div,strong),.pixel-party #passTarget{\n background:var(--pp-yellow)!important;border:3px solid var(--pp-ink)!important;\n color:var(--pp-ink)!important;box-shadow:var(--pp-slab);border-radius:11px;padding:8px 3px;text-shadow:none!important\n}\n.pixel-party #screenPlay #roundDisplay{color:white;font-size:clamp(16px,5vw,23px)}\n.pixel-party .bo-nav #matchProgress{color:#0a0e2d;font-weight:900}\n.pixel-party .bo-nav #ccRound{color:#080e31;font-weight:900}\n.pixel-party .bo-nav :is(#ccMode,#swipeTitle){font-size:clamp(12px,3.8vw,18px)!important;text-shadow:none!important}\n.pixel-party #screenPlay #cardHint:has(+ #classicCardPicker:not(:empty)){\n margin:clamp(18px,7svh,78px) auto 18px;font-size:0;line-height:0;letter-spacing:0;color:white\n}\n.pixel-party #screenPlay #cardHint:has(+ .four-levels:not(:empty)){margin-top:12px}\n.pixel-party #screenPlay #cardHint:not(:empty)::before{\n display:block;content:attr(data-host);background:var(--pp-panel);border:3px solid var(--pp-ink);color:#fffce3;\n border-radius:9px;padding:8px 12px;width:fit-content;max-width:100%;margin:0 auto 14px;box-shadow:var(--pp-slab);\n font:400 clamp(15px,4.6vw,23px)/1.2 var(--pp-font);text-shadow:var(--pp-outline)\n}\n.pixel-party #screenPlay #cardHint:not(:empty)::after{content:\"Pick a card\";font:400 clamp(25px,9vw,44px)/1.2 var(--pp-font);color:#ffdc2f;text-shadow:var(--pp-outline)}\n.pixel-party.pixel-art-ready #screenPlay #cardHint:not(:empty){padding-top:min(21vw,104px);position:relative}\n.pixel-party.pixel-art-ready #screenPlay #cardHint:not(:empty)::after{display:block;content:\"\";width:96%;margin:auto;aspect-ratio:890/164;background-image:var(--pp-choose);background-repeat:no-repeat;background-size:111.46067415730337% auto;background-position:50% 44.936708860759495%}\n.pixel-party.pixel-art-ready #screenPlay #cardHint:not(:empty)::before{position:relative}\n.pixel-party #screenPlay #classicCardPicker{grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(5px,1.8vw,10px);padding:0 2px}\n.pixel-party #screenPlay #classicCardPicker.four-levels{grid-template-columns:repeat(2,minmax(0,1fr));gap:13px}\n.pixel-party :is(.choice-easy,[data-difficulty=Easy]){--level:#07b530;--edge:#83ff58;--base:#006721}\n.pixel-party :is(.choice-medium,[data-difficulty=Medium]){--level:#0075f7;--edge:#64c6ff;--base:#003396}\n.pixel-party :is(.choice-hard,[data-difficulty=Hard]){--level:#f51a37;--edge:#ff8792;--base:#ac052d}\n.pixel-party :is(.choice-extreme,[data-difficulty=Extreme]){--level:#9128e3;--edge:#e5a6ff;--base:#511089}\n.pixel-party #screenPlay #classicCardPicker button.classic-choice-card,\n.pixel-party .screen :is(#activeCard,#ccCard,#swipeActiveCard)[data-difficulty]{\n border-radius:14px!important;border:4px solid var(--pp-ink)!important;background:linear-gradient(160deg,var(--level) 45%,var(--base) 132%)!important;\n box-shadow:inset 0 5px var(--edge),inset 4px 0 #ffffff35,inset -4px -6px var(--base),0 4px var(--pp-ink)!important;\n color:#fff9e3!important\n}\n.pixel-party #screenPlay #classicCardPicker button.classic-choice-card{\n display:flex;flex-direction:column;justify-content:center;align-items:center;min-height:clamp(128px,38vw,204px);height:auto;padding:16px 3px;gap:10px;\n}\n.pixel-party #screenPlay #classicCardPicker.four-levels button.classic-choice-card{min-height:120px;padding:12px 4px;gap:6px}\n.pixel-party #screenPlay #classicCardPicker button.classic-choice-card strong{font-size:0;line-height:1;text-shadow:none}\n.pixel-party #screenPlay #classicCardPicker button.classic-choice-card strong::before{content:attr(data-stars);color:#ffdf21;font:900 clamp(18px,6.6vw,34px)/1 Arial;-webkit-text-stroke:1px #080e31;text-shadow:0 3px #8c4900,0 4px #0a0f33;letter-spacing:-.08em}\n.pixel-party #screenPlay #classicCardPicker button.choice-easy strong::before{font-size:clamp(27px,10vw,50px)}\n.pixel-party #screenPlay #classicCardPicker button.choice-medium strong::before{font-size:clamp(22px,8vw,42px)}\n.pixel-party #screenPlay #classicCardPicker button.classic-choice-card span:first-child{\n order:3;color:#0a1039;background:#fff0ac;border:2px solid var(--pp-ink);border-radius:7px;padding:5px 3px;font:400 clamp(11px,3.3vw,17px)/1.2 var(--pp-font);text-shadow:none;width:92%\n}\n.pixel-party #screenPlay #classicCardPicker button.classic-choice-card span:last-child{font:400 clamp(13px,4.3vw,22px)/1.2 var(--pp-font);letter-spacing:0;color:#fffbdf}\n.pixel-party #screenPlay .card-shadow{display:none}\n.pixel-party .screen :is(#swipeCardTheme,#ccCounter,#ccType,#categoryBadge,#ccRule,#cardInstruction,#ccTask){color:white!important;text-shadow:var(--pp-outline);font-weight:800!important}\n.pixel-party .screen :is(#categoryBadge,#ccLevel,#qLevel){color:#fff!important;background:#0a153f!important;border:2px solid #070c32!important;border-radius:6px!important}\n.pixel-party .screen :is(#categoryDisplay,#swipeCardContent,#ccTitle){font:400 clamp(22px,6.5vw,32px)/1.2 var(--pp-font)!important;text-transform:uppercase;letter-spacing:0!important;color:#fffbe8!important;text-shadow:var(--pp-outline)!important;overflow-wrap:anywhere}\n.pixel-party #screenPlay.challenge-live-layout #categoryDisplay{font-size:clamp(18px,5.6vw,26px)!important}\n.pixel-party #screenPlay #timerDisplay::before,.pixel-party #screenPlay #timerDisplay::after,.pixel-party :is(#qTrack,#ccTrack,.judge-meter){border-radius:2px;height:12px}\n.pixel-party :is(#ccTrack,#qTrack,.judge-meter){position:relative;background:#0a1435}\n.pixel-party :is(#ccTrack,#qTrack,.judge-meter)::after{content:\"\";position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 calc(10% - 3px),#090e31 calc(10% - 3px) 10%)}\n.pixel-party :is(#ccClock,#qClock){background:#101943;border:2px solid #050a25;border-radius:8px;padding:8px 10px}\n.pixel-party #screenPlay #addAnswer{--paint:var(--pp-yellow)!important}\n.pixel-party #screenPlay #addAnswer.judge-hit{--paint:var(--pp-green)!important}\n.pixel-party #screenPlay :is(#answerCount,#answerCaption){color:white!important}\n.pixel-party #screenPlay #answerFill{background:#99fa26}\n.pixel-party #screenPlay #answerCaption{font-size:13px}\n.pixel-party .screen :is(#passName,#ccWinner,#winnerName){font-size:clamp(23px,7.4vw,36px)!important}\n.pixel-party #screenChallengeCards #passReady,.pixel-party #screenChallengeCards #raiseBet{padding:12px 8px;white-space:pre-line}\n.pixel-party #screenChallengeCards #passReady::first-line,.pixel-party #screenChallengeCards #raiseBet::first-line{font:400 18px/1.5 var(--pp-font);text-transform:uppercase}\n.pixel-party .screen :is(#passAvatar,.cc-player img,.player-setup-avatar){border-radius:10px;border:3px solid #0a1031;background:#6aceff}\n.pixel-party.pixel-art-ready #screenPlay #cardHint i{display:block;position:absolute;top:0;left:50%;transform:translateX(-50%);width:min(30vw,149px);aspect-ratio:304/211;background-image:var(--pp-choose);background-repeat:no-repeat;background-size:326.3157894736842% auto;background-position:48.54651162790697% 22.472727272727273%}\n.pixel-party .pixel-podium{display:flex;align-items:end;justify-content:center;gap:3px;margin:12px auto 24px;padding-top:clamp(94px,34vw,165px);max-width:430px}\n.pixel-party .pixel-podium>div{--medal:#ff9340;flex:1;max-width:45%;min-width:0;position:relative;text-align:center;padding:5px 2px 13px;color:white;background:var(--medal);box-shadow:var(--pp-slab);border:3px solid #060c32;border-radius:11px;text-shadow:var(--pp-outline);text-transform:uppercase;overflow-wrap:anywhere}\n.pixel-party .pixel-podium>div[data-rank=\"2\"]{--medal:#a9b7ec;padding-top:17px}\n.pixel-party .pixel-podium>div[data-rank=\"1\"]{--medal:#ffbe09;padding-top:28px}\n.pixel-party .pixel-podium>div:nth-child(2){order:-1}\n.pixel-party .pixel-podium :is(strong,b,span){display:block;font:400 clamp(12px,3.8vw,18px)/1.25 var(--pp-font)}\n.pixel-party .pixel-podium b{font-size:clamp(24px,8vw,38px)}\n.pixel-party .pixel-podium strong{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-bottom:4px}\n.pixel-party .pixel-podium i{position:absolute;bottom:100%;left:50%;transform:translateX(-50%);width:80%;max-width:106px}\n.pixel-party .pixel-podium .pet-0{width:107%;max-width:152px;aspect-ratio:406/352;background-image:var(--pp-winners);background-repeat:no-repeat;background-size:244.33497536945814% auto;background-position:52.73037542662116% 25.790754257907544%;clip-path:polygon(0 0,100% 0,100% 100%,15% 100%,14% 92%,0 79%)}\n.pixel-party .pixel-podium .pet-1{aspect-ratio:240/232;background-image:var(--pp-winners);background-repeat:no-repeat;background-size:413.3333333333333% auto;background-position:15.292553191489361% 42.49815225424982%;clip-path:polygon(0 0,75% 0,100% 38%,100% 65%,87% 70%,87% 94%,62% 96%,61% 92%,54% 92%,54% 100%,27% 100%,17% 93%,17% 79%,0 74%)}\n.pixel-party .pixel-podium .pet-2{aspect-ratio:195/187;background-image:var(--pp-winners);background-repeat:no-repeat;background-size:508.71794871794873% auto;background-position:82.55959849435382% 45.493562231759654%;clip-path:polygon(0 0,100% 0,100% 85%,91% 87%,91% 100%,5% 100%,5% 86%,0 82%)}\n.pixel-party .winner-card .winner-trophy{display:none}\n.pixel-party #screenCelebration .winner-card{padding:18px 12px}\n.pixel-party #screenCelebration #winnerScore{color:#ffdc2f}\n.pixel-party .match-highlights:not(:empty){padding:12px;margin:16px auto}\n@media(max-height:705px){\n .pixel-party #screenPlay #cardHint:has(+ #classicCardPicker:not(:empty)){margin-top:16px}\n .pixel-party .screen .bo-nav{margin-bottom:13px}\n .pixel-party #screenPlay #activeCard{padding:13px}\n}\n@media(max-width:350px){\n .pixel-party .screen :is(#passReady,#raiseBet,#ccNo,#ccYes,.q-controls button){font-size:12px!important}\n .pixel-party #screenPlay #classicCardPicker button.classic-choice-card{padding-inline:1px;border-width:3px!important}\n .pixel-party #screenPlay #classicCardPicker button.classic-choice-card span:first-child{font-size:10px}\n .pixel-party #screenPlay #classicCardPicker button.classic-choice-card span:last-child{font-size:12px}\n .pixel-party #screenPlay #classicCardPicker button.choice-hard strong::before{font-size:18px}\n}\n.pixel-party #screenPlay #activeCard :is(.card-topline,.card-bottomline){display:none!important}\n.pixel-party #screenPlay #cardStackContainer:has(#activeCard[data-difficulty]){height:auto;max-height:none;overflow:visible}\n.pixel-party #screenPlay #activeCard[data-difficulty]{position:relative;inset:auto;max-height:none;height:auto}\n.pixel-party #screenPlay #classicCardPicker .classic-choice-card{overflow:visible}\n.pixel-party :is(#screenPlay,#screenSwipe,#screenChallengeCards) button{min-width:0}\n.pixel-party #partyPanel :is(.rule-link, #testCue, #partyMore){font:800 16px/1.3 Arial!important;text-transform:none}\n.pixel-party #partyPanel #themeVault button[data-skin][aria-pressed=true]{color:#091036!important;text-shadow:none!important}\n.pixel-party #partyPanel #themeVault button:focus-visible{outline:3px dashed #fff!important;outline-offset:3px!important}\n.pixel-party #screenPlay #timerDisplay::after{border-radius:0}\n.pixel-party .screen .bo-nav :is(#classicHome,#swipeHomeBtn,#challengeHomeBtn,#showScoreboardBtn,#undoCard){padding:4px 2px}\n".replace(/SHEET([0-2])/g,(_,i)=>pixelSheets[i]);
const pictures={"scores":["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"Arial, sans-serif\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#101b39\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">CLASSIC   /   FIRST TO 20</text><rect x=\"30\" y=\"39\" width=\"300\" height=\"26\" rx=\"6\" fill=\"#4a371a\" stroke=\"#ffda61\" stroke-width=\"2\"/><text x=\"56\" y=\"58\" fill=\"white\" text-anchor=\"middle\" font-size=\"14\">#1</text><text x=\"91\" y=\"58\" fill=\"#e0aaff\" text-anchor=\"start\" font-size=\"17\">Troy</text><text x=\"304\" y=\"58\" fill=\"white\" text-anchor=\"end\" font-size=\"17\">20</text><rect x=\"30\" y=\"70\" width=\"300\" height=\"26\" rx=\"6\" fill=\"#203661\" stroke=\"#334c78\" stroke-width=\"2\"/><text x=\"56\" y=\"89\" fill=\"white\" text-anchor=\"middle\" font-size=\"14\">#2</text><text x=\"91\" y=\"89\" fill=\"#87c8ff\" text-anchor=\"start\" font-size=\"17\">Gabriella</text><text x=\"304\" y=\"89\" fill=\"white\" text-anchor=\"end\" font-size=\"17\">17</text><rect x=\"30\" y=\"101\" width=\"300\" height=\"26\" rx=\"6\" fill=\"#203661\" stroke=\"#334c78\" stroke-width=\"2\"/><text x=\"56\" y=\"120\" fill=\"white\" text-anchor=\"middle\" font-size=\"14\">#3</text><text x=\"91\" y=\"120\" fill=\"#76f4cc\" text-anchor=\"start\" font-size=\"17\">Chad</text><text x=\"304\" y=\"120\" fill=\"white\" text-anchor=\"end\" font-size=\"17\">12</text><rect x=\"30\" y=\"132\" width=\"300\" height=\"26\" rx=\"6\" fill=\"#203661\" stroke=\"#334c78\" stroke-width=\"2\"/><text x=\"56\" y=\"151\" fill=\"white\" text-anchor=\"middle\" font-size=\"14\">#4</text><text x=\"91\" y=\"151\" fill=\"#ffb379\" text-anchor=\"start\" font-size=\"17\">Sharpay</text><text x=\"304\" y=\"151\" fill=\"white\" text-anchor=\"end\" font-size=\"17\">10</text><rect x=\"25\" y=\"34\" width=\"310\" height=\"36\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"12\"/></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"monospace\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#143688\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">CLASSIC   /   FIRST TO 20</text><rect x=\"30\" y=\"39\" width=\"300\" height=\"26\" rx=\"2\" fill=\"#4a371a\" stroke=\"#ffda61\" stroke-width=\"2\"/><text x=\"56\" y=\"58\" fill=\"white\" text-anchor=\"middle\" font-size=\"14\">#1</text><text x=\"91\" y=\"58\" fill=\"#e0aaff\" text-anchor=\"start\" font-size=\"17\">Troy</text><text x=\"304\" y=\"58\" fill=\"white\" text-anchor=\"end\" font-size=\"17\">20</text><rect x=\"30\" y=\"70\" width=\"300\" height=\"26\" rx=\"2\" fill=\"#203661\" stroke=\"#334c78\" stroke-width=\"2\"/><text x=\"56\" y=\"89\" fill=\"white\" text-anchor=\"middle\" font-size=\"14\">#2</text><text x=\"91\" y=\"89\" fill=\"#87c8ff\" text-anchor=\"start\" font-size=\"17\">Gabriella</text><text x=\"304\" y=\"89\" fill=\"white\" text-anchor=\"end\" font-size=\"17\">17</text><rect x=\"30\" y=\"101\" width=\"300\" height=\"26\" rx=\"2\" fill=\"#203661\" stroke=\"#334c78\" stroke-width=\"2\"/><text x=\"56\" y=\"120\" fill=\"white\" text-anchor=\"middle\" font-size=\"14\">#3</text><text x=\"91\" y=\"120\" fill=\"#76f4cc\" text-anchor=\"start\" font-size=\"17\">Chad</text><text x=\"304\" y=\"120\" fill=\"white\" text-anchor=\"end\" font-size=\"17\">12</text><rect x=\"30\" y=\"132\" width=\"300\" height=\"26\" rx=\"2\" fill=\"#203661\" stroke=\"#334c78\" stroke-width=\"2\"/><text x=\"56\" y=\"151\" fill=\"white\" text-anchor=\"middle\" font-size=\"14\">#4</text><text x=\"91\" y=\"151\" fill=\"#ffb379\" text-anchor=\"start\" font-size=\"17\">Sharpay</text><text x=\"304\" y=\"151\" fill=\"white\" text-anchor=\"end\" font-size=\"17\">10</text><rect x=\"25\" y=\"34\" width=\"310\" height=\"36\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"2\"/></svg>"],"names":["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"Arial, sans-serif\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#101b39\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">WHO’S PLAYING?</text><rect x=\"19\" y=\"46\" width=\"155\" height=\"46\" rx=\"11\" fill=\"#202f55\" stroke=\"#76f4cc\" stroke-width=\"2\"/><circle cx=\"45\" cy=\"69\" r=\"14\" fill=\"#76f4cc\"/><text x=\"45\" y=\"75\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">1</text><text x=\"112\" y=\"75\" fill=\"#76f4cc\" text-anchor=\"middle\" font-size=\"18\">Chad</text><rect x=\"185\" y=\"46\" width=\"155\" height=\"46\" rx=\"11\" fill=\"#202f55\" stroke=\"#87c8ff\" stroke-width=\"2\"/><circle cx=\"211\" cy=\"69\" r=\"14\" fill=\"#87c8ff\"/><text x=\"211\" y=\"75\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">2</text><text x=\"278\" y=\"75\" fill=\"#87c8ff\" text-anchor=\"middle\" font-size=\"18\">Gabriella</text><rect x=\"19\" y=\"106\" width=\"155\" height=\"46\" rx=\"11\" fill=\"#202f55\" stroke=\"#e0aaff\" stroke-width=\"2\"/><circle cx=\"45\" cy=\"129\" r=\"14\" fill=\"#e0aaff\"/><text x=\"45\" y=\"135\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">3</text><text x=\"112\" y=\"135\" fill=\"#e0aaff\" text-anchor=\"middle\" font-size=\"18\">Troy</text><rect x=\"185\" y=\"106\" width=\"155\" height=\"46\" rx=\"11\" fill=\"#202f55\" stroke=\"#ffb379\" stroke-width=\"2\"/><circle cx=\"211\" cy=\"129\" r=\"14\" fill=\"#ffb379\"/><text x=\"211\" y=\"135\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">4</text><text x=\"278\" y=\"135\" fill=\"#ffb379\" text-anchor=\"middle\" font-size=\"18\">Sharpay</text><rect x=\"14\" y=\"41\" width=\"165\" height=\"56\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"12\"/></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"monospace\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#143688\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">WHO’S PLAYING?</text><rect x=\"19\" y=\"46\" width=\"155\" height=\"46\" rx=\"2\" fill=\"#202f55\" stroke=\"#76f4cc\" stroke-width=\"2\"/><circle cx=\"45\" cy=\"69\" r=\"14\" fill=\"#76f4cc\"/><text x=\"45\" y=\"75\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">1</text><text x=\"112\" y=\"75\" fill=\"#76f4cc\" text-anchor=\"middle\" font-size=\"18\">Chad</text><rect x=\"185\" y=\"46\" width=\"155\" height=\"46\" rx=\"2\" fill=\"#202f55\" stroke=\"#87c8ff\" stroke-width=\"2\"/><circle cx=\"211\" cy=\"69\" r=\"14\" fill=\"#87c8ff\"/><text x=\"211\" y=\"75\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">2</text><text x=\"278\" y=\"75\" fill=\"#87c8ff\" text-anchor=\"middle\" font-size=\"18\">Gabriella</text><rect x=\"19\" y=\"106\" width=\"155\" height=\"46\" rx=\"2\" fill=\"#202f55\" stroke=\"#e0aaff\" stroke-width=\"2\"/><circle cx=\"45\" cy=\"129\" r=\"14\" fill=\"#e0aaff\"/><text x=\"45\" y=\"135\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">3</text><text x=\"112\" y=\"135\" fill=\"#e0aaff\" text-anchor=\"middle\" font-size=\"18\">Troy</text><rect x=\"185\" y=\"106\" width=\"155\" height=\"46\" rx=\"2\" fill=\"#202f55\" stroke=\"#ffb379\" stroke-width=\"2\"/><circle cx=\"211\" cy=\"129\" r=\"14\" fill=\"#ffb379\"/><text x=\"211\" y=\"135\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">4</text><text x=\"278\" y=\"135\" fill=\"#ffb379\" text-anchor=\"middle\" font-size=\"18\">Sharpay</text><rect x=\"14\" y=\"41\" width=\"165\" height=\"56\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"2\"/></svg>"],"level":["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"Arial, sans-serif\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#101b39\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">CHOOSE A DIFFICULTY</text><rect x=\"14\" y=\"47\" width=\"76\" height=\"105\" rx=\"11\" fill=\"#1b3156\" stroke=\"#76f4cc\" stroke-width=\"2\"/><text x=\"52\" y=\"70\" fill=\"#76f4cc\" text-anchor=\"middle\" font-size=\"13\">+2 PTS</text><text x=\"52\" y=\"112\" fill=\"#76f4cc\" text-anchor=\"middle\" font-size=\"32\">★</text><text x=\"52\" y=\"138\" fill=\"#76f4cc\" text-anchor=\"middle\" font-size=\"14\">Easy</text><rect x=\"99\" y=\"47\" width=\"76\" height=\"105\" rx=\"11\" fill=\"#1b3156\" stroke=\"#ffda61\" stroke-width=\"2\"/><text x=\"137\" y=\"70\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"13\">+3 PTS</text><text x=\"137\" y=\"112\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"32\">★</text><text x=\"137\" y=\"138\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">Medium</text><rect x=\"184\" y=\"47\" width=\"76\" height=\"105\" rx=\"11\" fill=\"#1b3156\" stroke=\"#ff9eae\" stroke-width=\"2\"/><text x=\"222\" y=\"70\" fill=\"#ff9eae\" text-anchor=\"middle\" font-size=\"13\">+4 PTS</text><text x=\"222\" y=\"112\" fill=\"#ff9eae\" text-anchor=\"middle\" font-size=\"32\">★</text><text x=\"222\" y=\"138\" fill=\"#ff9eae\" text-anchor=\"middle\" font-size=\"14\">Hard</text><rect x=\"269\" y=\"47\" width=\"76\" height=\"105\" rx=\"11\" fill=\"#1b3156\" stroke=\"#e0aaff\" stroke-width=\"2\"/><text x=\"307\" y=\"70\" fill=\"#e0aaff\" text-anchor=\"middle\" font-size=\"13\">+5 PTS</text><text x=\"307\" y=\"112\" fill=\"#e0aaff\" text-anchor=\"middle\" font-size=\"32\">★</text><text x=\"307\" y=\"138\" fill=\"#e0aaff\" text-anchor=\"middle\" font-size=\"14\">Extreme</text><rect x=\"9\" y=\"42\" width=\"86\" height=\"115\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"12\"/></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"monospace\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#143688\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">CHOOSE A DIFFICULTY</text><rect x=\"14\" y=\"47\" width=\"76\" height=\"105\" rx=\"2\" fill=\"#1b3156\" stroke=\"#76f4cc\" stroke-width=\"2\"/><text x=\"52\" y=\"70\" fill=\"#76f4cc\" text-anchor=\"middle\" font-size=\"13\">+2 PTS</text><text x=\"52\" y=\"112\" fill=\"#76f4cc\" text-anchor=\"middle\" font-size=\"32\">★</text><text x=\"52\" y=\"138\" fill=\"#76f4cc\" text-anchor=\"middle\" font-size=\"14\">Easy</text><rect x=\"99\" y=\"47\" width=\"76\" height=\"105\" rx=\"2\" fill=\"#1b3156\" stroke=\"#ffda61\" stroke-width=\"2\"/><text x=\"137\" y=\"70\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"13\">+3 PTS</text><text x=\"137\" y=\"112\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"32\">★</text><text x=\"137\" y=\"138\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">Medium</text><rect x=\"184\" y=\"47\" width=\"76\" height=\"105\" rx=\"2\" fill=\"#1b3156\" stroke=\"#ff9eae\" stroke-width=\"2\"/><text x=\"222\" y=\"70\" fill=\"#ff9eae\" text-anchor=\"middle\" font-size=\"13\">+4 PTS</text><text x=\"222\" y=\"112\" fill=\"#ff9eae\" text-anchor=\"middle\" font-size=\"32\">★</text><text x=\"222\" y=\"138\" fill=\"#ff9eae\" text-anchor=\"middle\" font-size=\"14\">Hard</text><rect x=\"269\" y=\"47\" width=\"76\" height=\"105\" rx=\"2\" fill=\"#1b3156\" stroke=\"#e0aaff\" stroke-width=\"2\"/><text x=\"307\" y=\"70\" fill=\"#e0aaff\" text-anchor=\"middle\" font-size=\"13\">+5 PTS</text><text x=\"307\" y=\"112\" fill=\"#e0aaff\" text-anchor=\"middle\" font-size=\"32\">★</text><text x=\"307\" y=\"138\" fill=\"#e0aaff\" text-anchor=\"middle\" font-size=\"14\">Extreme</text><rect x=\"9\" y=\"42\" width=\"86\" height=\"115\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"2\"/></svg>"],"topic":["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"Arial, sans-serif\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#101b39\"/><rect x=\"22\" y=\"16\" width=\"316\" height=\"83\" rx=\"16\" fill=\"#183d50\" stroke=\"#76f4cc\" stroke-width=\"2\"/><text x=\"180\" y=\"42\" fill=\"#76f4cc\" text-anchor=\"middle\" font-size=\"14\">FOOD &amp; DRINK   /   EASY</text><text x=\"180\" y=\"79\" fill=\"white\" text-anchor=\"middle\" font-size=\"26\">Pizza toppings</text><rect x=\"53\" y=\"116\" width=\"254\" height=\"40\" rx=\"11\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"53\" y=\"113\" width=\"254\" height=\"40\" rx=\"11\" fill=\"#ffda61\" stroke=\"#ffda61\" stroke-width=\"2\"/><text x=\"180\" y=\"138.78\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">Tap for bidding</text><rect x=\"48\" y=\"108\" width=\"264\" height=\"50\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"12\"/></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"monospace\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#143688\"/><rect x=\"22\" y=\"16\" width=\"316\" height=\"83\" rx=\"2\" fill=\"#183d50\" stroke=\"#76f4cc\" stroke-width=\"2\"/><text x=\"180\" y=\"42\" fill=\"#76f4cc\" text-anchor=\"middle\" font-size=\"14\">FOOD &amp; DRINK   /   EASY</text><text x=\"180\" y=\"79\" fill=\"white\" text-anchor=\"middle\" font-size=\"26\">Pizza toppings</text><rect x=\"53\" y=\"116\" width=\"254\" height=\"40\" rx=\"2\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"53\" y=\"113\" width=\"254\" height=\"40\" rx=\"2\" fill=\"#ffda61\" stroke=\"#ffda61\" stroke-width=\"2\"/><text x=\"180\" y=\"138.78\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">Tap for bidding</text><rect x=\"48\" y=\"108\" width=\"264\" height=\"50\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"2\"/></svg>"],"bid":["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"Arial, sans-serif\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#101b39\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">WHO’S BIDDING? · 20s</text><rect x=\"19\" y=\"46\" width=\"155\" height=\"46\" rx=\"11\" fill=\"#202f55\" stroke=\"#76f4cc\" stroke-width=\"2\"/><circle cx=\"45\" cy=\"69\" r=\"14\" fill=\"#76f4cc\"/><text x=\"45\" y=\"75\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">1</text><text x=\"112\" y=\"75\" fill=\"#76f4cc\" text-anchor=\"middle\" font-size=\"18\">Chad</text><rect x=\"185\" y=\"46\" width=\"155\" height=\"46\" rx=\"11\" fill=\"#202f55\" stroke=\"#87c8ff\" stroke-width=\"2\"/><circle cx=\"211\" cy=\"69\" r=\"14\" fill=\"#87c8ff\"/><text x=\"211\" y=\"75\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">2</text><text x=\"278\" y=\"75\" fill=\"#87c8ff\" text-anchor=\"middle\" font-size=\"18\">Gabriella</text><rect x=\"19\" y=\"106\" width=\"155\" height=\"46\" rx=\"11\" fill=\"#202f55\" stroke=\"#e0aaff\" stroke-width=\"2\"/><circle cx=\"45\" cy=\"129\" r=\"14\" fill=\"#e0aaff\"/><text x=\"45\" y=\"135\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">3</text><text x=\"112\" y=\"135\" fill=\"#e0aaff\" text-anchor=\"middle\" font-size=\"18\">Troy</text><rect x=\"185\" y=\"106\" width=\"155\" height=\"46\" rx=\"11\" fill=\"#202f55\" stroke=\"#ffb379\" stroke-width=\"2\"/><circle cx=\"211\" cy=\"129\" r=\"14\" fill=\"#ffb379\"/><text x=\"211\" y=\"135\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">4</text><text x=\"278\" y=\"135\" fill=\"#ffb379\" text-anchor=\"middle\" font-size=\"18\">Sharpay</text><rect x=\"14\" y=\"101\" width=\"165\" height=\"56\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"12\"/></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"monospace\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#143688\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">WHO’S BIDDING? · 20s</text><rect x=\"19\" y=\"46\" width=\"155\" height=\"46\" rx=\"2\" fill=\"#202f55\" stroke=\"#76f4cc\" stroke-width=\"2\"/><circle cx=\"45\" cy=\"69\" r=\"14\" fill=\"#76f4cc\"/><text x=\"45\" y=\"75\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">1</text><text x=\"112\" y=\"75\" fill=\"#76f4cc\" text-anchor=\"middle\" font-size=\"18\">Chad</text><rect x=\"185\" y=\"46\" width=\"155\" height=\"46\" rx=\"2\" fill=\"#202f55\" stroke=\"#87c8ff\" stroke-width=\"2\"/><circle cx=\"211\" cy=\"69\" r=\"14\" fill=\"#87c8ff\"/><text x=\"211\" y=\"75\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">2</text><text x=\"278\" y=\"75\" fill=\"#87c8ff\" text-anchor=\"middle\" font-size=\"18\">Gabriella</text><rect x=\"19\" y=\"106\" width=\"155\" height=\"46\" rx=\"2\" fill=\"#202f55\" stroke=\"#e0aaff\" stroke-width=\"2\"/><circle cx=\"45\" cy=\"129\" r=\"14\" fill=\"#e0aaff\"/><text x=\"45\" y=\"135\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">3</text><text x=\"112\" y=\"135\" fill=\"#e0aaff\" text-anchor=\"middle\" font-size=\"18\">Troy</text><rect x=\"185\" y=\"106\" width=\"155\" height=\"46\" rx=\"2\" fill=\"#202f55\" stroke=\"#ffb379\" stroke-width=\"2\"/><circle cx=\"211\" cy=\"129\" r=\"14\" fill=\"#ffb379\"/><text x=\"211\" y=\"135\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">4</text><text x=\"278\" y=\"135\" fill=\"#ffb379\" text-anchor=\"middle\" font-size=\"18\">Sharpay</text><rect x=\"14\" y=\"101\" width=\"165\" height=\"56\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"2\"/></svg>"],"field":["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"Arial, sans-serif\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#101b39\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">TROY   /   WINNING BID</text><rect x=\"50\" y=\"47\" width=\"51\" height=\"45\" rx=\"11\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"50\" y=\"44\" width=\"51\" height=\"45\" rx=\"11\" fill=\"#273d6c\" stroke=\"#5977ab\" stroke-width=\"2\"/><text x=\"75.5\" y=\"72.28\" fill=\"white\" text-anchor=\"middle\" font-size=\"17\">−</text><rect x=\"259\" y=\"47\" width=\"51\" height=\"45\" rx=\"11\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"259\" y=\"44\" width=\"51\" height=\"45\" rx=\"11\" fill=\"#273d6c\" stroke=\"#5977ab\" stroke-width=\"2\"/><text x=\"284.5\" y=\"72.28\" fill=\"white\" text-anchor=\"middle\" font-size=\"17\">+</text><rect x=\"114\" y=\"47\" width=\"132\" height=\"45\" rx=\"11\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"114\" y=\"44\" width=\"132\" height=\"45\" rx=\"11\" fill=\"#273d6c\" stroke=\"#5977ab\" stroke-width=\"2\"/><text x=\"180\" y=\"74.32\" fill=\"white\" text-anchor=\"middle\" font-size=\"23\">0</text><rect x=\"50\" y=\"111\" width=\"260\" height=\"44\" rx=\"11\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"50\" y=\"108\" width=\"260\" height=\"44\" rx=\"11\" fill=\"#ffda61\" stroke=\"#ffda61\" stroke-width=\"2\"/><text x=\"180\" y=\"135.78\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">BET ON IT!</text><rect x=\"109\" y=\"39\" width=\"142\" height=\"55\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"12\"/></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"monospace\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#143688\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">TROY   /   WINNING BID</text><rect x=\"50\" y=\"47\" width=\"51\" height=\"45\" rx=\"2\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"50\" y=\"44\" width=\"51\" height=\"45\" rx=\"2\" fill=\"#273d6c\" stroke=\"#5977ab\" stroke-width=\"2\"/><text x=\"75.5\" y=\"72.28\" fill=\"white\" text-anchor=\"middle\" font-size=\"17\">−</text><rect x=\"259\" y=\"47\" width=\"51\" height=\"45\" rx=\"2\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"259\" y=\"44\" width=\"51\" height=\"45\" rx=\"2\" fill=\"#273d6c\" stroke=\"#5977ab\" stroke-width=\"2\"/><text x=\"284.5\" y=\"72.28\" fill=\"white\" text-anchor=\"middle\" font-size=\"17\">+</text><rect x=\"114\" y=\"47\" width=\"132\" height=\"45\" rx=\"2\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"114\" y=\"44\" width=\"132\" height=\"45\" rx=\"2\" fill=\"#273d6c\" stroke=\"#5977ab\" stroke-width=\"2\"/><text x=\"180\" y=\"74.32\" fill=\"white\" text-anchor=\"middle\" font-size=\"23\">0</text><rect x=\"50\" y=\"111\" width=\"260\" height=\"44\" rx=\"2\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"50\" y=\"108\" width=\"260\" height=\"44\" rx=\"2\" fill=\"#ffda61\" stroke=\"#ffda61\" stroke-width=\"2\"/><text x=\"180\" y=\"135.78\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">BET ON IT!</text><rect x=\"109\" y=\"39\" width=\"142\" height=\"55\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"2\"/></svg>"],"lock":["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"Arial, sans-serif\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#101b39\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">TROY   /   WINNING BID</text><rect x=\"50\" y=\"47\" width=\"51\" height=\"45\" rx=\"11\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"50\" y=\"44\" width=\"51\" height=\"45\" rx=\"11\" fill=\"#273d6c\" stroke=\"#5977ab\" stroke-width=\"2\"/><text x=\"75.5\" y=\"72.28\" fill=\"white\" text-anchor=\"middle\" font-size=\"17\">−</text><rect x=\"259\" y=\"47\" width=\"51\" height=\"45\" rx=\"11\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"259\" y=\"44\" width=\"51\" height=\"45\" rx=\"11\" fill=\"#273d6c\" stroke=\"#5977ab\" stroke-width=\"2\"/><text x=\"284.5\" y=\"72.28\" fill=\"white\" text-anchor=\"middle\" font-size=\"17\">+</text><rect x=\"114\" y=\"47\" width=\"132\" height=\"45\" rx=\"11\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"114\" y=\"44\" width=\"132\" height=\"45\" rx=\"11\" fill=\"#273d6c\" stroke=\"#5977ab\" stroke-width=\"2\"/><text x=\"180\" y=\"74.32\" fill=\"white\" text-anchor=\"middle\" font-size=\"23\">10</text><rect x=\"50\" y=\"111\" width=\"260\" height=\"44\" rx=\"11\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"50\" y=\"108\" width=\"260\" height=\"44\" rx=\"11\" fill=\"#ffda61\" stroke=\"#ffda61\" stroke-width=\"2\"/><text x=\"180\" y=\"135.78\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">BET ON IT!</text><rect x=\"45\" y=\"103\" width=\"270\" height=\"54\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"12\"/></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"monospace\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#143688\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">TROY   /   WINNING BID</text><rect x=\"50\" y=\"47\" width=\"51\" height=\"45\" rx=\"2\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"50\" y=\"44\" width=\"51\" height=\"45\" rx=\"2\" fill=\"#273d6c\" stroke=\"#5977ab\" stroke-width=\"2\"/><text x=\"75.5\" y=\"72.28\" fill=\"white\" text-anchor=\"middle\" font-size=\"17\">−</text><rect x=\"259\" y=\"47\" width=\"51\" height=\"45\" rx=\"2\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"259\" y=\"44\" width=\"51\" height=\"45\" rx=\"2\" fill=\"#273d6c\" stroke=\"#5977ab\" stroke-width=\"2\"/><text x=\"284.5\" y=\"72.28\" fill=\"white\" text-anchor=\"middle\" font-size=\"17\">+</text><rect x=\"114\" y=\"47\" width=\"132\" height=\"45\" rx=\"2\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"114\" y=\"44\" width=\"132\" height=\"45\" rx=\"2\" fill=\"#273d6c\" stroke=\"#5977ab\" stroke-width=\"2\"/><text x=\"180\" y=\"74.32\" fill=\"white\" text-anchor=\"middle\" font-size=\"23\">10</text><rect x=\"50\" y=\"111\" width=\"260\" height=\"44\" rx=\"2\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"50\" y=\"108\" width=\"260\" height=\"44\" rx=\"2\" fill=\"#ffda61\" stroke=\"#ffda61\" stroke-width=\"2\"/><text x=\"180\" y=\"135.78\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">BET ON IT!</text><rect x=\"45\" y=\"103\" width=\"270\" height=\"54\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"2\"/></svg>"],"count":["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"Arial, sans-serif\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#101b39\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">TROY PLAYS    /    CHAD COUNTS</text><rect x=\"53\" y=\"51\" width=\"254\" height=\"69\" rx=\"11\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"53\" y=\"48\" width=\"254\" height=\"69\" rx=\"11\" fill=\"#76f4cc\" stroke=\"#76f4cc\" stroke-width=\"2\"/><text x=\"180\" y=\"88.28\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\"></text><text x=\"180\" y=\"82\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"29\">0 / 10</text><text x=\"180\" y=\"105\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"15\">Tap once per valid answer</text><text x=\"180\" y=\"153\" fill=\"white\" text-anchor=\"middle\" font-size=\"15\">↶  Undo</text><rect x=\"48\" y=\"43\" width=\"264\" height=\"79\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"12\"/></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"monospace\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#143688\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">TROY PLAYS    /    CHAD COUNTS</text><rect x=\"53\" y=\"51\" width=\"254\" height=\"69\" rx=\"2\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"53\" y=\"48\" width=\"254\" height=\"69\" rx=\"2\" fill=\"#76f4cc\" stroke=\"#76f4cc\" stroke-width=\"2\"/><text x=\"180\" y=\"88.28\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\"></text><text x=\"180\" y=\"82\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"29\">0 / 10</text><text x=\"180\" y=\"105\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"15\">Tap once per valid answer</text><text x=\"180\" y=\"153\" fill=\"white\" text-anchor=\"middle\" font-size=\"15\">↶  Undo</text><rect x=\"48\" y=\"43\" width=\"264\" height=\"79\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"2\"/></svg>"],"count1":["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"Arial, sans-serif\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#101b39\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">TROY PLAYS    /    CHAD COUNTS</text><rect x=\"53\" y=\"51\" width=\"254\" height=\"69\" rx=\"11\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"53\" y=\"48\" width=\"254\" height=\"69\" rx=\"11\" fill=\"#76f4cc\" stroke=\"#76f4cc\" stroke-width=\"2\"/><text x=\"180\" y=\"88.28\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\"></text><text x=\"180\" y=\"82\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"29\">1 / 10</text><text x=\"180\" y=\"105\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"15\">Tap once per valid answer</text><text x=\"180\" y=\"153\" fill=\"white\" text-anchor=\"middle\" font-size=\"15\">↶  Undo</text><rect x=\"48\" y=\"43\" width=\"264\" height=\"79\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"12\"/></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"monospace\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#143688\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">TROY PLAYS    /    CHAD COUNTS</text><rect x=\"53\" y=\"51\" width=\"254\" height=\"69\" rx=\"2\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"53\" y=\"48\" width=\"254\" height=\"69\" rx=\"2\" fill=\"#76f4cc\" stroke=\"#76f4cc\" stroke-width=\"2\"/><text x=\"180\" y=\"88.28\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\"></text><text x=\"180\" y=\"82\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"29\">1 / 10</text><text x=\"180\" y=\"105\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"15\">Tap once per valid answer</text><text x=\"180\" y=\"153\" fill=\"white\" text-anchor=\"middle\" font-size=\"15\">↶  Undo</text><rect x=\"48\" y=\"43\" width=\"264\" height=\"79\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"2\"/></svg>"],"count2":["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"Arial, sans-serif\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#101b39\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">TROY PLAYS    /    CHAD COUNTS</text><rect x=\"53\" y=\"51\" width=\"254\" height=\"69\" rx=\"11\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"53\" y=\"48\" width=\"254\" height=\"69\" rx=\"11\" fill=\"#76f4cc\" stroke=\"#76f4cc\" stroke-width=\"2\"/><text x=\"180\" y=\"88.28\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\"></text><text x=\"180\" y=\"82\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"29\">2 / 10</text><text x=\"180\" y=\"105\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"15\">Tap once per valid answer</text><text x=\"180\" y=\"153\" fill=\"white\" text-anchor=\"middle\" font-size=\"15\">↶  Undo</text><rect x=\"48\" y=\"43\" width=\"264\" height=\"79\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"12\"/></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"monospace\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#143688\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">TROY PLAYS    /    CHAD COUNTS</text><rect x=\"53\" y=\"51\" width=\"254\" height=\"69\" rx=\"2\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"53\" y=\"48\" width=\"254\" height=\"69\" rx=\"2\" fill=\"#76f4cc\" stroke=\"#76f4cc\" stroke-width=\"2\"/><text x=\"180\" y=\"88.28\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\"></text><text x=\"180\" y=\"82\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"29\">2 / 10</text><text x=\"180\" y=\"105\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"15\">Tap once per valid answer</text><text x=\"180\" y=\"153\" fill=\"white\" text-anchor=\"middle\" font-size=\"15\">↶  Undo</text><rect x=\"48\" y=\"43\" width=\"264\" height=\"79\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"2\"/></svg>"],"count3":["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"Arial, sans-serif\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#101b39\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">TROY PLAYS    /    CHAD COUNTS</text><rect x=\"53\" y=\"51\" width=\"254\" height=\"69\" rx=\"11\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"53\" y=\"48\" width=\"254\" height=\"69\" rx=\"11\" fill=\"#76f4cc\" stroke=\"#76f4cc\" stroke-width=\"2\"/><text x=\"180\" y=\"88.28\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\"></text><text x=\"180\" y=\"82\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"29\">3 / 10</text><text x=\"180\" y=\"105\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"15\">Tap once per valid answer</text><text x=\"180\" y=\"153\" fill=\"white\" text-anchor=\"middle\" font-size=\"15\">↶  Undo</text><rect x=\"48\" y=\"43\" width=\"264\" height=\"79\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"12\"/></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"monospace\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#143688\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">TROY PLAYS    /    CHAD COUNTS</text><rect x=\"53\" y=\"51\" width=\"254\" height=\"69\" rx=\"2\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"53\" y=\"48\" width=\"254\" height=\"69\" rx=\"2\" fill=\"#76f4cc\" stroke=\"#76f4cc\" stroke-width=\"2\"/><text x=\"180\" y=\"88.28\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\"></text><text x=\"180\" y=\"82\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"29\">3 / 10</text><text x=\"180\" y=\"105\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"15\">Tap once per valid answer</text><text x=\"180\" y=\"153\" fill=\"white\" text-anchor=\"middle\" font-size=\"15\">↶  Undo</text><rect x=\"48\" y=\"43\" width=\"264\" height=\"79\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"2\"/></svg>"],"won":["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"Arial, sans-serif\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#101b39\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">TROY   /   TARGET HIT</text><text x=\"180\" y=\"64\" fill=\"white\" text-anchor=\"middle\" font-size=\"23\">10 answers</text><text x=\"180\" y=\"100\" fill=\"#76f4cc\" text-anchor=\"middle\" font-size=\"27\">+2 points</text><rect x=\"59\" y=\"121\" width=\"242\" height=\"38\" rx=\"11\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"59\" y=\"118\" width=\"242\" height=\"38\" rx=\"11\" fill=\"#ffda61\" stroke=\"#ffda61\" stroke-width=\"2\"/><text x=\"180\" y=\"142.78\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">NEXT ROUND →</text><rect x=\"85\" y=\"66\" width=\"190\" height=\"45\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"12\"/></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"monospace\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#143688\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">TROY   /   TARGET HIT</text><text x=\"180\" y=\"64\" fill=\"white\" text-anchor=\"middle\" font-size=\"23\">10 answers</text><text x=\"180\" y=\"100\" fill=\"#76f4cc\" text-anchor=\"middle\" font-size=\"27\">+2 points</text><rect x=\"59\" y=\"121\" width=\"242\" height=\"38\" rx=\"2\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"59\" y=\"118\" width=\"242\" height=\"38\" rx=\"2\" fill=\"#ffda61\" stroke=\"#ffda61\" stroke-width=\"2\"/><text x=\"180\" y=\"142.78\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">NEXT ROUND →</text><rect x=\"85\" y=\"66\" width=\"190\" height=\"45\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"2\"/></svg>"],"half":["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"Arial, sans-serif\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#101b39\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">SPECIAL CARD · THIS TURN ONLY</text><text x=\"180\" y=\"69\" fill=\"white\" text-anchor=\"middle\" font-size=\"25\">Half Time</text><rect x=\"49\" y=\"88\" width=\"262\" height=\"42\" rx=\"11\" fill=\"#253966\" stroke=\"#5977ab\" stroke-width=\"2\"/><text x=\"180\" y=\"116\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"17\">30 seconds → 15 seconds</text><text x=\"180\" y=\"155\" fill=\"#76f4cc\" text-anchor=\"middle\" font-size=\"15\">Bid as usual</text><rect x=\"44\" y=\"83\" width=\"272\" height=\"52\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"12\"/></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"monospace\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#143688\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">SPECIAL CARD · THIS TURN ONLY</text><text x=\"180\" y=\"69\" fill=\"white\" text-anchor=\"middle\" font-size=\"25\">Half Time</text><rect x=\"49\" y=\"88\" width=\"262\" height=\"42\" rx=\"2\" fill=\"#253966\" stroke=\"#5977ab\" stroke-width=\"2\"/><text x=\"180\" y=\"116\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"17\">30 seconds → 15 seconds</text><text x=\"180\" y=\"155\" fill=\"#76f4cc\" text-anchor=\"middle\" font-size=\"15\">Bid as usual</text><rect x=\"44\" y=\"83\" width=\"272\" height=\"52\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"2\"/></svg>"],"lightning":["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"Arial, sans-serif\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#101b39\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">SPECIAL CARD · THIS TURN ONLY</text><text x=\"180\" y=\"69\" fill=\"white\" text-anchor=\"middle\" font-size=\"25\">Lightning</text><rect x=\"49\" y=\"88\" width=\"262\" height=\"42\" rx=\"11\" fill=\"#253966\" stroke=\"#5977ab\" stroke-width=\"2\"/><text x=\"180\" y=\"116\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"17\">30 seconds → 15 seconds</text><text x=\"180\" y=\"155\" fill=\"#76f4cc\" text-anchor=\"middle\" font-size=\"15\">Lower target</text><rect x=\"44\" y=\"83\" width=\"272\" height=\"52\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"12\"/></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"monospace\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#143688\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">SPECIAL CARD · THIS TURN ONLY</text><text x=\"180\" y=\"69\" fill=\"white\" text-anchor=\"middle\" font-size=\"25\">Lightning</text><rect x=\"49\" y=\"88\" width=\"262\" height=\"42\" rx=\"2\" fill=\"#253966\" stroke=\"#5977ab\" stroke-width=\"2\"/><text x=\"180\" y=\"116\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"17\">30 seconds → 15 seconds</text><text x=\"180\" y=\"155\" fill=\"#76f4cc\" text-anchor=\"middle\" font-size=\"15\">Lower target</text><rect x=\"44\" y=\"83\" width=\"272\" height=\"52\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"2\"/></svg>"],"wild":["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"Arial, sans-serif\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#101b39\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">WILD CARD · MEMORY</text><text x=\"180\" y=\"69\" fill=\"white\" text-anchor=\"middle\" font-size=\"23\">Market Bag</text><rect x=\"19\" y=\"88\" width=\"322\" height=\"42\" rx=\"11\" fill=\"#253966\" stroke=\"#5977ab\" stroke-width=\"2\"/><text x=\"180\" y=\"115\" fill=\"#76f4cc\" text-anchor=\"middle\" font-size=\"19\">Pear, bread, milk, beans</text><text x=\"180\" y=\"155\" fill=\"white\" text-anchor=\"middle\" font-size=\"15\">Memorise in 6 seconds</text><rect x=\"14\" y=\"83\" width=\"332\" height=\"52\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"12\"/></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"monospace\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#143688\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">WILD CARD · MEMORY</text><text x=\"180\" y=\"69\" fill=\"white\" text-anchor=\"middle\" font-size=\"23\">Market Bag</text><rect x=\"19\" y=\"88\" width=\"322\" height=\"42\" rx=\"2\" fill=\"#253966\" stroke=\"#5977ab\" stroke-width=\"2\"/><text x=\"180\" y=\"115\" fill=\"#76f4cc\" text-anchor=\"middle\" font-size=\"19\">Pear, bread, milk, beans</text><text x=\"180\" y=\"155\" fill=\"white\" text-anchor=\"middle\" font-size=\"15\">Memorise in 6 seconds</text><rect x=\"14\" y=\"83\" width=\"332\" height=\"52\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"2\"/></svg>"],"target":["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"Arial, sans-serif\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#101b39\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">GABRIELLA’S TURN</text><text x=\"180\" y=\"50\" fill=\"#e0aaff\" text-anchor=\"middle\" font-size=\"15\">Judge · Troy</text><text x=\"180\" y=\"81\" fill=\"white\" text-anchor=\"middle\" font-size=\"17\">Can Gabriella name</text><text x=\"180\" y=\"126\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"39\">6</text><text x=\"180\" y=\"156\" fill=\"white\" text-anchor=\"middle\" font-size=\"16\">in 30 seconds?</text><rect x=\"140\" y=\"86\" width=\"80\" height=\"50\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"12\"/></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"monospace\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#143688\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">GABRIELLA’S TURN</text><text x=\"180\" y=\"50\" fill=\"#e0aaff\" text-anchor=\"middle\" font-size=\"15\">Judge · Troy</text><text x=\"180\" y=\"81\" fill=\"white\" text-anchor=\"middle\" font-size=\"17\">Can Gabriella name</text><text x=\"180\" y=\"126\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"39\">6</text><text x=\"180\" y=\"156\" fill=\"white\" text-anchor=\"middle\" font-size=\"16\">in 30 seconds?</text><rect x=\"140\" y=\"86\" width=\"80\" height=\"50\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"2\"/></svg>"],"pass":["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"Arial, sans-serif\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#101b39\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">PASS THE PHONE TO</text><text x=\"180\" y=\"68\" fill=\"#e0aaff\" text-anchor=\"middle\" font-size=\"30\">Troy</text><text x=\"180\" y=\"99\" fill=\"white\" text-anchor=\"middle\" font-size=\"17\">Gabriella plays. You judge.</text><rect x=\"55\" y=\"119\" width=\"250\" height=\"38\" rx=\"11\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"55\" y=\"116\" width=\"250\" height=\"38\" rx=\"11\" fill=\"#ffda61\" stroke=\"#ffda61\" stroke-width=\"2\"/><text x=\"180\" y=\"140.78\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">I’m ready</text><rect x=\"113\" y=\"33\" width=\"134\" height=\"48\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"12\"/></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"monospace\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#143688\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">PASS THE PHONE TO</text><text x=\"180\" y=\"68\" fill=\"#e0aaff\" text-anchor=\"middle\" font-size=\"30\">Troy</text><text x=\"180\" y=\"99\" fill=\"white\" text-anchor=\"middle\" font-size=\"17\">Gabriella plays. You judge.</text><rect x=\"55\" y=\"119\" width=\"250\" height=\"38\" rx=\"2\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"55\" y=\"116\" width=\"250\" height=\"38\" rx=\"2\" fill=\"#ffda61\" stroke=\"#ffda61\" stroke-width=\"2\"/><text x=\"180\" y=\"140.78\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">I’m ready</text><rect x=\"113\" y=\"33\" width=\"134\" height=\"48\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"2\"/></svg>"],"risk":["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"Arial, sans-serif\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#101b39\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">POINTS FOR GABRIELLA</text><rect x=\"16\" y=\"39\" width=\"328\" height=\"50\" rx=\"11\" fill=\"#ffda61\" stroke=\"#ffda61\" stroke-width=\"2\"/><text x=\"180\" y=\"59\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"16\">Accept · Name 6</text><text x=\"180\" y=\"79\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"14\">Win 2 points · Lose 1 point</text><rect x=\"16\" y=\"104\" width=\"328\" height=\"52\" rx=\"11\" fill=\"#a31943\" stroke=\"#ff7991\" stroke-width=\"2\"/><text x=\"180\" y=\"125\" fill=\"white\" text-anchor=\"middle\" font-size=\"16\">Double Down · Name 8</text><text x=\"180\" y=\"145\" fill=\"white\" text-anchor=\"middle\" font-size=\"14\">Win 4 points · Lose 2 points</text><rect x=\"11\" y=\"99\" width=\"338\" height=\"62\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"12\"/></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"monospace\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#143688\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">POINTS FOR GABRIELLA</text><rect x=\"16\" y=\"39\" width=\"328\" height=\"50\" rx=\"2\" fill=\"#ffda61\" stroke=\"#ffda61\" stroke-width=\"2\"/><text x=\"180\" y=\"59\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"16\">Accept · Name 6</text><text x=\"180\" y=\"79\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"14\">Win 2 points · Lose 1 point</text><rect x=\"16\" y=\"104\" width=\"328\" height=\"52\" rx=\"2\" fill=\"#a31943\" stroke=\"#ff7991\" stroke-width=\"2\"/><text x=\"180\" y=\"125\" fill=\"white\" text-anchor=\"middle\" font-size=\"16\">Double Down · Name 8</text><text x=\"180\" y=\"145\" fill=\"white\" text-anchor=\"middle\" font-size=\"14\">Win 4 points · Lose 2 points</text><rect x=\"11\" y=\"99\" width=\"338\" height=\"62\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"2\"/></svg>"],"beat":["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"Arial, sans-serif\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#101b39\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">NAME 6   /   30 SEC</text><rect x=\"20\" y=\"42\" width=\"320\" height=\"54\" rx=\"11\" fill=\"#253966\" stroke=\"#5977ab\" stroke-width=\"2\"/><text x=\"180\" y=\"77\" fill=\"white\" text-anchor=\"middle\" font-size=\"24\">Fast food chains</text><rect x=\"20\" y=\"118\" width=\"223\" height=\"39\" rx=\"11\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"20\" y=\"115\" width=\"223\" height=\"39\" rx=\"11\" fill=\"#273d6c\" stroke=\"#5977ab\" stroke-width=\"2\"/><text x=\"131.5\" y=\"139.94\" fill=\"white\" text-anchor=\"middle\" font-size=\"16\">3 / 6 · Tap to count</text><rect x=\"254\" y=\"118\" width=\"86\" height=\"39\" rx=\"11\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"254\" y=\"115\" width=\"86\" height=\"39\" rx=\"11\" fill=\"#273d6c\" stroke=\"#5977ab\" stroke-width=\"2\"/><text x=\"297\" y=\"139.94\" fill=\"white\" text-anchor=\"middle\" font-size=\"16\">Undo</text><rect x=\"15\" y=\"110\" width=\"233\" height=\"49\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"12\"/></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"monospace\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#143688\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">NAME 6   /   30 SEC</text><rect x=\"20\" y=\"42\" width=\"320\" height=\"54\" rx=\"2\" fill=\"#253966\" stroke=\"#5977ab\" stroke-width=\"2\"/><text x=\"180\" y=\"77\" fill=\"white\" text-anchor=\"middle\" font-size=\"24\">Fast food chains</text><rect x=\"20\" y=\"118\" width=\"223\" height=\"39\" rx=\"2\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"20\" y=\"115\" width=\"223\" height=\"39\" rx=\"2\" fill=\"#273d6c\" stroke=\"#5977ab\" stroke-width=\"2\"/><text x=\"131.5\" y=\"139.94\" fill=\"white\" text-anchor=\"middle\" font-size=\"16\">3 / 6 · Tap to count</text><rect x=\"254\" y=\"118\" width=\"86\" height=\"39\" rx=\"2\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"254\" y=\"115\" width=\"86\" height=\"39\" rx=\"2\" fill=\"#273d6c\" stroke=\"#5977ab\" stroke-width=\"2\"/><text x=\"297\" y=\"139.94\" fill=\"white\" text-anchor=\"middle\" font-size=\"16\">Undo</text><rect x=\"15\" y=\"110\" width=\"233\" height=\"49\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"2\"/></svg>"],"verdict":["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"Arial, sans-serif\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#101b39\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">GABRIELLA’S TURN</text><text x=\"180\" y=\"78\" fill=\"white\" text-anchor=\"middle\" font-size=\"21\">Troy, did Gabriella name 6?</text><rect x=\"20\" y=\"110\" width=\"150\" height=\"42\" rx=\"11\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"20\" y=\"107\" width=\"150\" height=\"42\" rx=\"11\" fill=\"#ff98a9\" stroke=\"#ff98a9\" stroke-width=\"2\"/><text x=\"95\" y=\"133.78\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">← No</text><rect x=\"190\" y=\"110\" width=\"150\" height=\"42\" rx=\"11\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"190\" y=\"107\" width=\"150\" height=\"42\" rx=\"11\" fill=\"#76f4cc\" stroke=\"#76f4cc\" stroke-width=\"2\"/><text x=\"265\" y=\"133.78\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">Yes →</text><rect x=\"185\" y=\"102\" width=\"160\" height=\"52\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"12\"/></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"monospace\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#143688\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">GABRIELLA’S TURN</text><text x=\"180\" y=\"78\" fill=\"white\" text-anchor=\"middle\" font-size=\"21\">Troy, did Gabriella name 6?</text><rect x=\"20\" y=\"110\" width=\"150\" height=\"42\" rx=\"2\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"20\" y=\"107\" width=\"150\" height=\"42\" rx=\"2\" fill=\"#ff98a9\" stroke=\"#ff98a9\" stroke-width=\"2\"/><text x=\"95\" y=\"133.78\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">← No</text><rect x=\"190\" y=\"110\" width=\"150\" height=\"42\" rx=\"2\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"190\" y=\"107\" width=\"150\" height=\"42\" rx=\"2\" fill=\"#76f4cc\" stroke=\"#76f4cc\" stroke-width=\"2\"/><text x=\"265\" y=\"133.78\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">Yes →</text><rect x=\"185\" y=\"102\" width=\"160\" height=\"52\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"2\"/></svg>"],"payoff":["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"Arial, sans-serif\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#101b39\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">BET BEATEN!</text><text x=\"180\" y=\"60\" fill=\"#87c8ff\" text-anchor=\"middle\" font-size=\"25\">Gabriella</text><text x=\"180\" y=\"88\" fill=\"#76f4cc\" text-anchor=\"middle\" font-size=\"20\">+2 points</text><text x=\"180\" y=\"110\" fill=\"white\" text-anchor=\"middle\" font-size=\"15\">Troy plays · Chad judges</text><rect x=\"41\" y=\"127\" width=\"278\" height=\"35\" rx=\"11\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"41\" y=\"124\" width=\"278\" height=\"35\" rx=\"11\" fill=\"#ffda61\" stroke=\"#ffda61\" stroke-width=\"2\"/><text x=\"180\" y=\"147.28\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">Next turn</text><rect x=\"36\" y=\"119\" width=\"288\" height=\"45\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"12\"/></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"monospace\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#143688\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">BET BEATEN!</text><text x=\"180\" y=\"60\" fill=\"#87c8ff\" text-anchor=\"middle\" font-size=\"25\">Gabriella</text><text x=\"180\" y=\"88\" fill=\"#76f4cc\" text-anchor=\"middle\" font-size=\"20\">+2 points</text><text x=\"180\" y=\"110\" fill=\"white\" text-anchor=\"middle\" font-size=\"15\">Troy plays · Chad judges</text><rect x=\"41\" y=\"127\" width=\"278\" height=\"35\" rx=\"2\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"41\" y=\"124\" width=\"278\" height=\"35\" rx=\"2\" fill=\"#ffda61\" stroke=\"#ffda61\" stroke-width=\"2\"/><text x=\"180\" y=\"147.28\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">Next turn</text><rect x=\"36\" y=\"119\" width=\"288\" height=\"45\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"2\"/></svg>"],"ranks":["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"Arial, sans-serif\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#101b39\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">FINAL SCORES</text><rect x=\"30\" y=\"39\" width=\"300\" height=\"26\" rx=\"6\" fill=\"#4a371a\" stroke=\"#ffda61\" stroke-width=\"2\"/><text x=\"56\" y=\"58\" fill=\"white\" text-anchor=\"middle\" font-size=\"14\">#1</text><text x=\"91\" y=\"58\" fill=\"#87c8ff\" text-anchor=\"start\" font-size=\"17\">Gabriella</text><text x=\"304\" y=\"58\" fill=\"white\" text-anchor=\"end\" font-size=\"17\">8</text><rect x=\"30\" y=\"70\" width=\"300\" height=\"26\" rx=\"6\" fill=\"#203661\" stroke=\"#334c78\" stroke-width=\"2\"/><text x=\"56\" y=\"89\" fill=\"white\" text-anchor=\"middle\" font-size=\"14\">#2</text><text x=\"91\" y=\"89\" fill=\"#e0aaff\" text-anchor=\"start\" font-size=\"17\">Troy</text><text x=\"304\" y=\"89\" fill=\"white\" text-anchor=\"end\" font-size=\"17\">6</text><rect x=\"30\" y=\"101\" width=\"300\" height=\"26\" rx=\"6\" fill=\"#203661\" stroke=\"#334c78\" stroke-width=\"2\"/><text x=\"56\" y=\"120\" fill=\"white\" text-anchor=\"middle\" font-size=\"14\">#3</text><text x=\"91\" y=\"120\" fill=\"#76f4cc\" text-anchor=\"start\" font-size=\"17\">Chad</text><text x=\"304\" y=\"120\" fill=\"white\" text-anchor=\"end\" font-size=\"17\">4</text><rect x=\"30\" y=\"132\" width=\"300\" height=\"26\" rx=\"6\" fill=\"#203661\" stroke=\"#334c78\" stroke-width=\"2\"/><text x=\"56\" y=\"151\" fill=\"white\" text-anchor=\"middle\" font-size=\"14\">#4</text><text x=\"91\" y=\"151\" fill=\"#ffb379\" text-anchor=\"start\" font-size=\"17\">Sharpay</text><text x=\"304\" y=\"151\" fill=\"white\" text-anchor=\"end\" font-size=\"17\">2</text><rect x=\"25\" y=\"34\" width=\"310\" height=\"36\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"12\"/></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"monospace\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#143688\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">FINAL SCORES</text><rect x=\"30\" y=\"39\" width=\"300\" height=\"26\" rx=\"2\" fill=\"#4a371a\" stroke=\"#ffda61\" stroke-width=\"2\"/><text x=\"56\" y=\"58\" fill=\"white\" text-anchor=\"middle\" font-size=\"14\">#1</text><text x=\"91\" y=\"58\" fill=\"#87c8ff\" text-anchor=\"start\" font-size=\"17\">Gabriella</text><text x=\"304\" y=\"58\" fill=\"white\" text-anchor=\"end\" font-size=\"17\">8</text><rect x=\"30\" y=\"70\" width=\"300\" height=\"26\" rx=\"2\" fill=\"#203661\" stroke=\"#334c78\" stroke-width=\"2\"/><text x=\"56\" y=\"89\" fill=\"white\" text-anchor=\"middle\" font-size=\"14\">#2</text><text x=\"91\" y=\"89\" fill=\"#e0aaff\" text-anchor=\"start\" font-size=\"17\">Troy</text><text x=\"304\" y=\"89\" fill=\"white\" text-anchor=\"end\" font-size=\"17\">6</text><rect x=\"30\" y=\"101\" width=\"300\" height=\"26\" rx=\"2\" fill=\"#203661\" stroke=\"#334c78\" stroke-width=\"2\"/><text x=\"56\" y=\"120\" fill=\"white\" text-anchor=\"middle\" font-size=\"14\">#3</text><text x=\"91\" y=\"120\" fill=\"#76f4cc\" text-anchor=\"start\" font-size=\"17\">Chad</text><text x=\"304\" y=\"120\" fill=\"white\" text-anchor=\"end\" font-size=\"17\">4</text><rect x=\"30\" y=\"132\" width=\"300\" height=\"26\" rx=\"2\" fill=\"#203661\" stroke=\"#334c78\" stroke-width=\"2\"/><text x=\"56\" y=\"151\" fill=\"white\" text-anchor=\"middle\" font-size=\"14\">#4</text><text x=\"91\" y=\"151\" fill=\"#ffb379\" text-anchor=\"start\" font-size=\"17\">Sharpay</text><text x=\"304\" y=\"151\" fill=\"white\" text-anchor=\"end\" font-size=\"17\">2</text><rect x=\"25\" y=\"34\" width=\"310\" height=\"36\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"2\"/></svg>"],"deck":["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"Arial, sans-serif\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#101b39\"/><rect x=\"22\" y=\"21\" width=\"316\" height=\"136\" rx=\"16\" fill=\"#183d50\" stroke=\"#76f4cc\" stroke-width=\"2\"/><text x=\"180\" y=\"49\" fill=\"#76f4cc\" text-anchor=\"middle\" font-size=\"14\">FOOD &amp; DRINK   /   EASY</text><text x=\"180\" y=\"96\" fill=\"white\" text-anchor=\"middle\" font-size=\"26\">Pizza toppings</text><text x=\"180\" y=\"133\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"16\">←   Swipe either way   →</text><rect x=\"44\" y=\"58\" width=\"272\" height=\"53\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"12\"/></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"monospace\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#143688\"/><rect x=\"22\" y=\"21\" width=\"316\" height=\"136\" rx=\"2\" fill=\"#183d50\" stroke=\"#76f4cc\" stroke-width=\"2\"/><text x=\"180\" y=\"49\" fill=\"#76f4cc\" text-anchor=\"middle\" font-size=\"14\">FOOD &amp; DRINK   /   EASY</text><text x=\"180\" y=\"96\" fill=\"white\" text-anchor=\"middle\" font-size=\"26\">Pizza toppings</text><text x=\"180\" y=\"133\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"16\">←   Swipe either way   →</text><rect x=\"44\" y=\"58\" width=\"272\" height=\"53\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"2\"/></svg>"],"swipe":["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"Arial, sans-serif\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#101b39\"/><rect x=\"22\" y=\"21\" width=\"316\" height=\"136\" rx=\"16\" fill=\"#183d50\" stroke=\"#76f4cc\" stroke-width=\"2\"/><text x=\"180\" y=\"49\" fill=\"#76f4cc\" text-anchor=\"middle\" font-size=\"14\">FOOD &amp; DRINK   /   EASY</text><text x=\"180\" y=\"96\" fill=\"white\" text-anchor=\"middle\" font-size=\"26\">Things in a fridge</text><text x=\"180\" y=\"133\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"16\">←   Swipe either way   →</text><rect x=\"51\" y=\"105\" width=\"258\" height=\"42\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"12\"/></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"monospace\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#143688\"/><rect x=\"22\" y=\"21\" width=\"316\" height=\"136\" rx=\"2\" fill=\"#183d50\" stroke=\"#76f4cc\" stroke-width=\"2\"/><text x=\"180\" y=\"49\" fill=\"#76f4cc\" text-anchor=\"middle\" font-size=\"14\">FOOD &amp; DRINK   /   EASY</text><text x=\"180\" y=\"96\" fill=\"white\" text-anchor=\"middle\" font-size=\"26\">Things in a fridge</text><text x=\"180\" y=\"133\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"16\">←   Swipe either way   →</text><rect x=\"51\" y=\"105\" width=\"258\" height=\"42\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"2\"/></svg>"],"clock":["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"Arial, sans-serif\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#101b39\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">TIMER   /   SECONDS</text><rect x=\"25\" y=\"46\" width=\"94\" height=\"37\" rx=\"11\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"25\" y=\"43\" width=\"94\" height=\"37\" rx=\"11\" fill=\"#87c8ff\" stroke=\"#87c8ff\" stroke-width=\"2\"/><text x=\"72\" y=\"67.28\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">30 sec</text><rect x=\"133\" y=\"46\" width=\"94\" height=\"37\" rx=\"11\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"133\" y=\"43\" width=\"94\" height=\"37\" rx=\"11\" fill=\"#273d6c\" stroke=\"#5977ab\" stroke-width=\"2\"/><text x=\"180\" y=\"67.28\" fill=\"white\" text-anchor=\"middle\" font-size=\"17\">45 sec</text><rect x=\"241\" y=\"46\" width=\"94\" height=\"37\" rx=\"11\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"241\" y=\"43\" width=\"94\" height=\"37\" rx=\"11\" fill=\"#273d6c\" stroke=\"#5977ab\" stroke-width=\"2\"/><text x=\"288\" y=\"67.28\" fill=\"white\" text-anchor=\"middle\" font-size=\"17\">60 sec</text><text x=\"180\" y=\"106\" fill=\"white\" text-anchor=\"middle\" font-size=\"14\">Customise times</text><rect x=\"61\" y=\"121\" width=\"238\" height=\"37\" rx=\"11\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"61\" y=\"118\" width=\"238\" height=\"37\" rx=\"11\" fill=\"#ffda61\" stroke=\"#ffda61\" stroke-width=\"2\"/><text x=\"180\" y=\"142.28\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">Start timer</text><rect x=\"56\" y=\"113\" width=\"248\" height=\"47\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"12\"/></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"monospace\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#143688\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">TIMER   /   SECONDS</text><rect x=\"25\" y=\"46\" width=\"94\" height=\"37\" rx=\"2\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"25\" y=\"43\" width=\"94\" height=\"37\" rx=\"2\" fill=\"#87c8ff\" stroke=\"#87c8ff\" stroke-width=\"2\"/><text x=\"72\" y=\"67.28\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">30 sec</text><rect x=\"133\" y=\"46\" width=\"94\" height=\"37\" rx=\"2\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"133\" y=\"43\" width=\"94\" height=\"37\" rx=\"2\" fill=\"#273d6c\" stroke=\"#5977ab\" stroke-width=\"2\"/><text x=\"180\" y=\"67.28\" fill=\"white\" text-anchor=\"middle\" font-size=\"17\">45 sec</text><rect x=\"241\" y=\"46\" width=\"94\" height=\"37\" rx=\"2\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"241\" y=\"43\" width=\"94\" height=\"37\" rx=\"2\" fill=\"#273d6c\" stroke=\"#5977ab\" stroke-width=\"2\"/><text x=\"288\" y=\"67.28\" fill=\"white\" text-anchor=\"middle\" font-size=\"17\">60 sec</text><text x=\"180\" y=\"106\" fill=\"white\" text-anchor=\"middle\" font-size=\"14\">Customise times</text><rect x=\"61\" y=\"121\" width=\"238\" height=\"37\" rx=\"2\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"61\" y=\"118\" width=\"238\" height=\"37\" rx=\"2\" fill=\"#ffda61\" stroke=\"#ffda61\" stroke-width=\"2\"/><text x=\"180\" y=\"142.28\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">Start timer</text><rect x=\"56\" y=\"113\" width=\"248\" height=\"47\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"2\"/></svg>"],"games":["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"Arial, sans-serif\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#101b39\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">CHOOSE YOUR GAMES</text><rect x=\"18\" y=\"49\" width=\"154\" height=\"41\" rx=\"11\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"18\" y=\"46\" width=\"154\" height=\"41\" rx=\"11\" fill=\"#e0aaff\" stroke=\"#e0aaff\" stroke-width=\"2\"/><text x=\"95\" y=\"72.28\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">Sound Effects</text><rect x=\"186\" y=\"49\" width=\"155\" height=\"41\" rx=\"11\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"186\" y=\"46\" width=\"155\" height=\"41\" rx=\"11\" fill=\"#e0aaff\" stroke=\"#e0aaff\" stroke-width=\"2\"/><text x=\"263.5\" y=\"72.28\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">Tiny clues</text><rect x=\"49\" y=\"112\" width=\"262\" height=\"42\" rx=\"11\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"49\" y=\"109\" width=\"262\" height=\"42\" rx=\"11\" fill=\"#ffda61\" stroke=\"#ffda61\" stroke-width=\"2\"/><text x=\"180\" y=\"135.78\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">Start Improv</text><rect x=\"44\" y=\"104\" width=\"272\" height=\"52\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"12\"/></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"monospace\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#143688\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">CHOOSE YOUR GAMES</text><rect x=\"18\" y=\"49\" width=\"154\" height=\"41\" rx=\"2\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"18\" y=\"46\" width=\"154\" height=\"41\" rx=\"2\" fill=\"#e0aaff\" stroke=\"#e0aaff\" stroke-width=\"2\"/><text x=\"95\" y=\"72.28\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">Sound Effects</text><rect x=\"186\" y=\"49\" width=\"155\" height=\"41\" rx=\"2\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"186\" y=\"46\" width=\"155\" height=\"41\" rx=\"2\" fill=\"#e0aaff\" stroke=\"#e0aaff\" stroke-width=\"2\"/><text x=\"263.5\" y=\"72.28\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">Tiny clues</text><rect x=\"49\" y=\"112\" width=\"262\" height=\"42\" rx=\"2\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"49\" y=\"109\" width=\"262\" height=\"42\" rx=\"2\" fill=\"#ffda61\" stroke=\"#ffda61\" stroke-width=\"2\"/><text x=\"180\" y=\"135.78\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">Start Improv</text><rect x=\"44\" y=\"104\" width=\"272\" height=\"52\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"2\"/></svg>"],"roles":["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"Arial, sans-serif\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#101b39\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">SOUND EFFECTS</text><text x=\"96\" y=\"75\" fill=\"white\" text-anchor=\"middle\" font-size=\"16\">Actor</text><text x=\"264\" y=\"75\" fill=\"white\" text-anchor=\"middle\" font-size=\"16\">Makes noises</text><rect x=\"20\" y=\"107\" width=\"152\" height=\"48\" rx=\"11\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"20\" y=\"104\" width=\"152\" height=\"48\" rx=\"11\" fill=\"#76f4cc\" stroke=\"#76f4cc\" stroke-width=\"2\"/><text x=\"96\" y=\"133.78\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">Chad</text><rect x=\"187\" y=\"107\" width=\"152\" height=\"48\" rx=\"11\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"187\" y=\"104\" width=\"152\" height=\"48\" rx=\"11\" fill=\"#87c8ff\" stroke=\"#87c8ff\" stroke-width=\"2\"/><text x=\"263\" y=\"133.78\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">Gabriella</text><rect x=\"182\" y=\"99\" width=\"162\" height=\"58\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"12\"/></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"monospace\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#143688\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">SOUND EFFECTS</text><text x=\"96\" y=\"75\" fill=\"white\" text-anchor=\"middle\" font-size=\"16\">Actor</text><text x=\"264\" y=\"75\" fill=\"white\" text-anchor=\"middle\" font-size=\"16\">Makes noises</text><rect x=\"20\" y=\"107\" width=\"152\" height=\"48\" rx=\"2\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"20\" y=\"104\" width=\"152\" height=\"48\" rx=\"2\" fill=\"#76f4cc\" stroke=\"#76f4cc\" stroke-width=\"2\"/><text x=\"96\" y=\"133.78\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">Chad</text><rect x=\"187\" y=\"107\" width=\"152\" height=\"48\" rx=\"2\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"187\" y=\"104\" width=\"152\" height=\"48\" rx=\"2\" fill=\"#87c8ff\" stroke=\"#87c8ff\" stroke-width=\"2\"/><text x=\"263\" y=\"133.78\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">Gabriella</text><rect x=\"182\" y=\"99\" width=\"162\" height=\"58\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"2\"/></svg>"],"scene":["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"Arial, sans-serif\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#101b39\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">SOUND EFFECTS   /   YOUR PROMPT</text><text x=\"180\" y=\"91\" fill=\"white\" text-anchor=\"middle\" font-size=\"27\">A creaky door</text><text x=\"180\" y=\"128\" fill=\"#76f4cc\" text-anchor=\"middle\" font-size=\"16\">Chad acts. Gabriella makes noises.</text><rect x=\"53\" y=\"53\" width=\"254\" height=\"54\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"12\"/></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"monospace\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#143688\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">SOUND EFFECTS   /   YOUR PROMPT</text><text x=\"180\" y=\"91\" fill=\"white\" text-anchor=\"middle\" font-size=\"27\">A creaky door</text><text x=\"180\" y=\"128\" fill=\"#76f4cc\" text-anchor=\"middle\" font-size=\"16\">Chad acts. Gabriella makes noises.</text><rect x=\"53\" y=\"53\" width=\"254\" height=\"54\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"2\"/></svg>"],"secret":["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"Arial, sans-serif\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#101b39\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">SECRET ANSWER</text><text x=\"180\" y=\"69\" fill=\"white\" text-anchor=\"middle\" font-size=\"27\">UMBRELLA</text><text x=\"180\" y=\"105\" fill=\"#ff98a9\" text-anchor=\"middle\" font-size=\"14\">DO NOT SAY</text><text x=\"180\" y=\"142\" fill=\"#ff98a9\" text-anchor=\"middle\" font-size=\"19\">rain    wet    storm    dry</text><rect x=\"46\" y=\"110\" width=\"268\" height=\"48\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"12\"/></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"monospace\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#143688\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">SECRET ANSWER</text><text x=\"180\" y=\"69\" fill=\"white\" text-anchor=\"middle\" font-size=\"27\">UMBRELLA</text><text x=\"180\" y=\"105\" fill=\"#ff98a9\" text-anchor=\"middle\" font-size=\"14\">DO NOT SAY</text><text x=\"180\" y=\"142\" fill=\"#ff98a9\" text-anchor=\"middle\" font-size=\"19\">rain    wet    storm    dry</text><rect x=\"46\" y=\"110\" width=\"268\" height=\"48\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"2\"/></svg>"],"swap":["<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"Arial, sans-serif\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#101b39\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">END YOUR TURN</text><rect x=\"26\" y=\"47\" width=\"308\" height=\"42\" rx=\"11\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"26\" y=\"44\" width=\"308\" height=\"42\" rx=\"11\" fill=\"#ffda61\" stroke=\"#ffda61\" stroke-width=\"2\"/><text x=\"180\" y=\"70.78\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">Done  ·  Next is Gabriella</text><rect x=\"16\" y=\"109\" width=\"174\" height=\"43\" rx=\"11\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"16\" y=\"106\" width=\"174\" height=\"43\" rx=\"11\" fill=\"#273d6c\" stroke=\"#5977ab\" stroke-width=\"2\"/><text x=\"103\" y=\"132.6\" fill=\"white\" text-anchor=\"middle\" font-size=\"15\">New card for Chad</text><rect x=\"200\" y=\"109\" width=\"144\" height=\"43\" rx=\"11\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"200\" y=\"106\" width=\"144\" height=\"43\" rx=\"11\" fill=\"#273d6c\" stroke=\"#5977ab\" stroke-width=\"2\"/><text x=\"272\" y=\"132.6\" fill=\"white\" text-anchor=\"middle\" font-size=\"15\">Pass to Gabriella</text><rect x=\"11\" y=\"101\" width=\"184\" height=\"53\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"12\"/></svg>","<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 176\" width=\"720\" height=\"352\" font-family=\"monospace\" font-weight=\"bold\"><rect width=\"360\" height=\"176\" fill=\"#143688\"/><text x=\"180\" y=\"27\" fill=\"#ffda61\" text-anchor=\"middle\" font-size=\"14\">END YOUR TURN</text><rect x=\"26\" y=\"47\" width=\"308\" height=\"42\" rx=\"2\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"26\" y=\"44\" width=\"308\" height=\"42\" rx=\"2\" fill=\"#ffda61\" stroke=\"#ffda61\" stroke-width=\"2\"/><text x=\"180\" y=\"70.78\" fill=\"#101931\" text-anchor=\"middle\" font-size=\"17\">Done  ·  Next is Gabriella</text><rect x=\"16\" y=\"109\" width=\"174\" height=\"43\" rx=\"2\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"16\" y=\"106\" width=\"174\" height=\"43\" rx=\"2\" fill=\"#273d6c\" stroke=\"#5977ab\" stroke-width=\"2\"/><text x=\"103\" y=\"132.6\" fill=\"white\" text-anchor=\"middle\" font-size=\"15\">New card for Chad</text><rect x=\"200\" y=\"109\" width=\"144\" height=\"43\" rx=\"2\" fill=\"#080f23\" stroke=\"#080f23\" stroke-width=\"2\"/><rect x=\"200\" y=\"106\" width=\"144\" height=\"43\" rx=\"2\" fill=\"#273d6c\" stroke=\"#5977ab\" stroke-width=\"2\"/><text x=\"272\" y=\"132.6\" fill=\"white\" text-anchor=\"middle\" font-size=\"15\">Pass to Gabriella</text><rect x=\"11\" y=\"101\" width=\"184\" height=\"53\" fill=\"none\" stroke=\"#ffdd52\" stroke-width=\"3\" rx=\"2\"/></svg>"]};
"use strict";
const STUDIO=globalThis.BOI_CONFIG?.edition==="offline"?globalThis.BOI_CONFIG:null;
const releaseVersion="7.3.0";
const DEV=STUDIO?.settings||{"classic":{"enabled":true,"goal":20,"roundBudget":12,"seconds":30,"specials":25,"wilds":10,"personal":true,"personalChance":15,"extreme":true,"wildWin":3,"wildLoss":1,"bonus":1,"bonusGaps":[5,5,4,3],"win":[2,3,4,5],"loss":[1,1,2,2],"modifiers":["double","risk","fast","extra","team","lock","ban","sudden","blind","steal","duel"],"countdown":3,"bonusSeconds":10},"beat":{"enabled":true,"rounds":5,"largeRounds":3,"seconds":30,"specials":15,"wilds":10,"personal":true,"personalChance":15,"extreme":true,"acceptWin":2,"acceptLoss":1,"doubleWin":4,"doubleLoss":2,"raisePercent":33,"bonusSeconds":10,"countdown":3,"modifiers":["Lightning","Time Bonus","Sudden Death","Tag Team"],"negative":true},"quickfire":{"enabled":true,"times":[30,45,60],"swipeThreshold":100,"personalInterval":6,"autoTimer":false,"swipeAnimation":350},"improv":{"enabled":true,"soloSeconds":30,"pairSeconds":60,"countdown":3,"cueInterval":10},"kids":{"enabled":true,"rounds":5,"timer":false,"seconds":30,"targets":[2,3,4],"surprises":true,"grown":true,"raceStars":3},"appearance":{"easy":"#63edbd","medium":"#ffba67","hard":"#ff8799","extreme":"#cd94ff","custom":false,"background":"#0c1024","surface":"#202e54","button":"#ffda60","radius":16,"textScale":100,"skin":"original"},"audio":{"music":true,"effects":true,"volume":35,"effectVolume":65,"motion":true,"menuTrack":"menu","classicTrack":"classic","quickTrack":"swipe","beatTrack":"challenge","roundTrack":"round"},"tutorials":{"automatic":true,"guided":true,"customTour":true,"tip_pick":"","tip_choose":"","tip_bid":"","tip_live":"","tip_score":"","tip_special":"","tip_act":"","tip_judge":"","tip_offer":"","tip_quick":"","tip_result":"","tip_setup":""}};
function studioRows(name){return STUDIO?.cards[name]?.filter(c=>c.enabled!==false);}
function studioSet(target,name){const rows=studioRows(name);if(rows)target.splice(0,target.length,...rows);}
function studioPacks(){
 if(!STUDIO)return;
 const regular=[],adult=[];
 STUDIO.cards.packs.forEach((p,i)=>{
  const pack={name:p.theme,icon:p.icon,colour:p.colour,cards:{Easy:[],Medium:[],Hard:[],Extreme:[]}};
  studioRows("topics").filter(c=>c.pack===i).forEach(c=>pack.cards[c.difficulty].push(c.title));
  (p.adult?adult:regular).push(pack);
 });
 CATEGORIES.splice(0,CATEGORIES.length,...regular);ADULT.splice(0,ADULT.length,...adult);
}
function studioTheme(){
 const a=DEV.appearance;
 if(!a.custom)return;
 const style=document.createElement("style");
 style.id="studioTheme";
 style.textContent=`body:not(.pixel-party){background:${a.background}!important}body:not(.pixel-party) .screen :is(.setup-surface,#activeCard,#swipeActiveCard,#ccCard,.modal-box){background:${a.surface}!important;border-radius:${a.radius}px!important}body:not(.pixel-party) :is(.primary-btn,.go-play,.party-mode){border-radius:${a.radius}px!important}body:not(.pixel-party) :is(.primary-btn,.go-play){background:${a.button}!important;color:#10152c!important}body:not(.pixel-party) :is(#categoryDisplay,#swipeCardContent,#ccTitle,#actTitle){font-size:clamp(20px,${7*a.textScale/100}vw,${36*a.textScale/100}px)!important}.pixel-party :is(#screenPlay,#screenSwipe,#screenChallengeCards,#screenImprov) :is(#activeCard,#swipeActiveCard,#ccCard,#actPanel){background:${a.surface}!important}.pixel-party :is(.primary-btn,.go-play){background:${a.button}!important;color:#142136!important}.pixel-party :is(#categoryDisplay,#swipeCardContent,#ccTitle,#actTitle){font-size:clamp(20px,${6*a.textScale/100}vw,${34*a.textScale/100}px)!important}`;
 document.head.appendChild(style);
}


"use strict";
const CATEGORIES = [{"name":"Around the World","icon":"🌍","colour":"#5ddac6","cards":{"Easy":["Countries","European cities","Languages","US states","Things in a suitcase","Places to stay overnight","Beach activities","Things at an airport","Famous landmarks","Cities in Britain","Countries with beaches","Holiday souvenirs","Modes of transport","Things on a campsite","Islands","Cities with famous landmarks","Things marked on a theme park map","Things in a hotel room","Places to buy food at an airport","Things you take on a plane"],"Medium":["African countries","Currencies","Countries with red on their flag","International airlines","Landmarks in London","Places to visit in Italy","Things you might see in Paris","Countries containing the letter U","Things you can order at a hotel reception","Things you see on a train platform","Things you see on a sightseeing bus","Things people wear in the snow","Things that travel on water","Things you can do in a national park","Things you see at a harbour","Islands people visit on holiday","Things you take to the beach","Cities in Asia","Things you can see from a beach","Spanish holiday destinations","Countries with mountains","Things a train passes on a journey","Things you buy at a campsite"],"Hard":["Cities you can spell without an A","Countries beginning with A","Things in a hotel that cost extra","Things you might cross on a bridge","British seaside towns","Countries with five letters or fewer","Famous buildings in films","Things that can delay a flight","Things you buy in a duty-free shop","Things you see in a desert","Holiday items starting with B, M or S","Things on a cruise ship","Things sold at a train station","Countries with blue on their flag","Things you hear at an airport","Cities with a beach","Things written on a passport","Cities in the USA"],"Extreme":["Holiday destinations ending in a vowel","Countries beginning with S","Countries ending in A","Holiday activities starting with S","Cities beginning with L","Countries without the letter E","Things at an airport with a four-letter name","Things in a suitcase with no A in the name"]}},{"name":"Screen Time","icon":"🎬","colour":"#ff92af","cards":{"Easy":["Disney films","Animated characters","TV comedies","Film stars","Superheroes","TV presenters","Things in a cinema","Film villains","Reality shows","Cartoons","Action films","Christmas films","Films with animals","Cooking shows","Fictional families","Things in a superhero costume","Film genres","TV game shows","TV police shows","Animals in Disney films"],"Medium":["Films set on a ship or boat","Animated sidekicks","Horror films","Film directors","Fictional schools","Films based on books","Sci-fi TV shows","Films with sequels","Movie robots","Actors who played superheroes","Fictional pubs or cafés","Musical films","Films set in space","Films featuring time travel","Films named after a character","Movie monsters","Talent shows","TV shows set in hospitals","Name films starring Tom Hanks","Name films starring Jim Carrey","Name films starring Will Smith","Name films starring Dwayne Johnson","Name films starring Adam Sandler","Name films starring Eddie Murphy","Name characters from The Simpsons","Name characters from Harry Potter","Name characters from Toy Story","Name characters from The Lion King","Name characters from Friends","Name characters from Shrek","British sitcoms"],"Hard":["Films with numbers in their titles","Actors who played real people","Films set in London","Animated films outside Disney","Film remakes","Films set on islands","Film characters who wear a mask","Films with a wedding scene","TV shows with a family in the title","Actors who have played a villain","Actors in action films","Films with a place in the title","Animated animals that talk","Name films starring Jennifer Aniston","Name films starring Leonardo DiCaprio","Name films starring Sandra Bullock","Name films starring Julia Roberts","Name films starring Jack Black","Name films starring Harrison Ford","Name films starring Cameron Diaz","Name films starring Tom Cruise","Name films starring Ryan Reynolds","Name films starring Emma Watson","Name films starring Keanu Reeves","Name films starring Will Ferrell","Name films directed by Steven Spielberg","Name films directed by Tim Burton","Name characters from The Office (US)","Name characters from The Avengers","Name characters from The Incredibles","Name characters from The Big Bang Theory","Name characters from Finding Nemo","Name characters from The Wizard of Oz"],"Extreme":["Films about winning a competition","Films based on children’s books","Name films directed by Christopher Nolan","Name films directed by Quentin Tarantino","Name films directed by Martin Scorsese","Name films directed by James Cameron","Name films directed by Alfred Hitchcock","Films with a colour in the title"]}},{"name":"On Repeat","icon":"🎧","colour":"#c79aff","cards":{"Easy":["Singers","Bands","Musical instruments","Music genres","Places to hear music","Songs about love","Things at a concert","Pop stars","Songs to dance to","Rappers","Songs with names in the title","Karaoke favourites","Songs from films","Instruments you blow into","Things at a festival","Things a singer uses on stage","British singers or bands","American singers or bands","Percussion instruments","Things sold at a band’s merchandise stand"],"Medium":["Artists with one-word names","Rock bands","Girl groups","Songs with colours in the title","String instruments","Christmas songs","Bands or solo acts with numbers in their names","DJs","Music festivals","Songs that mention a place in the lyrics","Bands fronted by women","Musical theatre shows","Songs with animals in their titles","Artists who also act","Instruments in a rock band","Instruments with keys","Singers from countries outside the UK and USA","Things in a drum kit","Name songs by Taylor Swift","Name songs by Queen","Name songs by ABBA","Name songs by The Beatles","Name songs by Ed Sheeran","Name songs by Rihanna","Songs recorded as duets"],"Hard":["Singers who left a group","Artists with stage names","Songs featuring a day of the week","Bands with an animal in their name","Name songs by Elton John","Songs with a place in the title","Film theme songs","Bands that play at festivals","Jobs in the music industry","Name songs by Eminem","Name songs by Adele","Name songs by Oasis","Name songs by Bruno Mars","Name songs by Lady Gaga","Name songs by Beyoncé","Name songs by Michael Jackson","Name songs by Coldplay","Name songs by Elvis Presley","Name songs by Katy Perry","Name songs by Justin Bieber","Name songs by Ariana Grande","Name songs by Britney Spears","Songs with a weather word in the title","Name songs by Spice Girls","Songs with a number in the title","Songs mentioning food in the title"],"Extreme":["Name songs by Dua Lipa","Name songs by Harry Styles","Name songs by Fleetwood Mac","Name songs by The Killers","Bands with a colour in their name","Name songs by One Direction","Name songs by George Michael","Songs with a question in the title","Name songs by David Bowie"]}},{"name":"Game On","icon":"🏆","colour":"#80df88","cards":{"Easy":["Sports","Football clubs","Olympic events","Sports equipment","Ball games","Famous athletes","Things at a stadium","Water sports","Team sports","Sportswear brands","Actions a referee or umpire takes","Sports played outdoors","Reasons to stop a match","Things in a gym","Sports or games with a net","Things fans shout","Sports played indoors","Types of places where people play sport","Things a goalkeeper wears","Exercises you can do at home"],"Medium":["Sports where the fastest time wins","Tennis players","Winter Olympic events","Combat sports","Football managers","Events in athletics","Sports that use wheels","Rugby teams","NBA teams","Football competitions","Boxers","Sports with judges","Sports that use a stick or bat","Sports involving cars or bikes","Sports you can play in a park","Sports that use gloves","English football stadiums","Sports played at the Summer Olympics","Things on a golf course","Sports played on sand"],"Hard":["Women's international footballers","Things used in tennis","Positions in a football team","Cities with football clubs","Equipment used by swimmers","Things you see at a racecourse","Countries that play in the football World Cup","Name footballers who have played for Real Madrid","Things used in cricket","Sports where players aim at a target","Name footballers who have played for Barcelona","Things worn by cyclists","Sports where people perform to music","Name footballers who have played for England","Name footballers who have played for Manchester United","Name footballers who have played for Liverpool","Name footballers who have played for Arsenal","Name footballers who have played for Chelsea","Name footballers who have played for Manchester City"],"Extreme":["Football clubs named after a city","Sports played without shoes","Name footballers who have played for Tottenham Hotspur","Name footballers who have played for France","Name footballers who have played for Brazil","Name footballers who have played for Spain"]}},{"name":"Food Fight","icon":"🍔","colour":"#ffac60","cards":{"Easy":["Fruit","Vegetables","Pizza toppings","Ice cream flavours","Sandwich fillings","Breakfast foods","Sweets","Takeaway dishes","Cakes","Soft drinks","Foods eaten with your hands","Things in a fridge","Crisp flavours","Cooking utensils","Things on toast","Biscuits","Foods served hot","Red foods","Things on a barbecue","Things you’d dip in chocolate"],"Medium":["Foods beginning with C","Types of cheese","Herbs and spices","Foods that grow underground","Italian dishes","Baked goods","Foods made with eggs","Indian dishes","Salad ingredients","Types of bread","Foods served on a stick","Foods made from potatoes","Japanese dishes","Foods with a filling","Soups","Seafood dishes","Cooking techniques","Types of beans","Things you can pickle","Name menu items sold at McDonald’s","Name menu items sold at KFC","Name menu items sold at Greggs","Name menu items sold at Subway","Meats used as pizza toppings"],"Hard":["French desserts","Cuts of meat","Edible seeds","Types of chilli","Middle Eastern dishes","Foods ending in E","Foods kept in jars","Foods with place names in their names","Fruits that grow on trees","Types of food on a vegetarian menu","Foods served in British pubs","Sauces you put on chips","Pasta shapes","Foods with double letters","Name menu items sold at Nando’s","Name menu items sold at Costa Coffee","Name menu items sold at Starbucks","Name menu items sold at Burger King","Name menu items sold at Domino’s","Foods sold in tins"],"Extreme":["Vegetables with exactly six letters","Takeaway dishes containing rice","Cheeses beginning with C or M","Pasta dishes starting with S or P","Vegetables with no letter A or E"]}},{"name":"How Things Work","icon":"🧠","colour":"#85baff","cards":{"Easy":["Things in space","School subjects","Body parts","Things that float","Shapes","Things powered by electricity","Things made of metal","Things that produce light","Weather words","Jobs in a hospital","Things that grow in a garden","Things that measure time","Things that melt","Objects with magnets","Things that spin","Things that make a bang","Things you use to fix a bike","Jobs that involve making things","Things with buttons","Things that make heat","Things in a wash bag","Things passengers do on a long flight"],"Medium":["Dinosaurs","Things that make bubbles","Things people used before electricity","Things measured in minutes","Things people used before cars","People who wear a uniform at work","Things tested at a hospital","Things found at a castle","Things worn by royalty","Materials used to make jewellery","Things with numbers on them","Things powered by sunlight","Body parts that bend","Things with switches","Things you can recharge","Things that stretch","Things that use water","Things you can freeze","Things you measure with a ruler","Body parts above the shoulders","Things that protect your body","Things seen through a magnifying glass","Things that fly without wings"],"Hard":["Objects made of copper or steel","Things you see in the night sky","Things shaped like a tin can","Things astronauts wear","Things kept behind glass in museums","Things that set off an alarm","Things built out of stone","Tools with handles","Things with a thermostat","Things you can control with a remote","Things that need oil to work","Machines used to lift things","Kitchen items with blades","Things that show a temperature","Things with an engine but no wheels","Things that switch on when you move","Parts of a smartphone","Things with a digital display"],"Extreme":["Household items with a motor and a plug","Machines with a screen and a keypad","Things with both a battery and a speaker","Battery-powered objects with a screen","Machines with a door and a motor","Electrical items with five-letter names","Electrical gadgets beginning with S"]}},{"name":"Absolutely Random","icon":"🤪","colour":"#ff8ac6","cards":{"Easy":["Things that smell bad","Things that wobble","Noisy things","Things that roll","Things that stick together","Things you can squeeze","Things that go pop","Things with holes","Things you can bounce","Things that get tangled","Things that come in pairs","Things that are slimy","Things that tickle","Things in a junk drawer","Things with wheels","Things you can juggle","Things that drip","Things you can wave","Things that squeak","Types of headwear"],"Medium":["Things on a bed","Things in a picnic basket","Objects with a face or dial","Things used in races","Places to keep spare keys","Waterproof clothing","Things carried by postal workers","Foods you can toast","Things in a hiking backpack","Things you wind up","Things with a zip","Things you can inflate","Things with stripes","Things you open with a key","Things that can rust","Things with a handle","Things that come on a roll","Things that come in a tube","Things you shake before using","Things that buzz","Things with a lid","Things made from rubber","Things you fold","Things with feathers","Things found in a laundry basket","Items removed from blocked drains"],"Hard":["Things that are both round and noisy","Things with laces","Things made from both wood and fabric","Things that have both numbers and letters","Things you can roll up","Objects with a built-in mirror","Things you can see through","Things with a warning label","Things with a padlock","Things with a rubber grip","Things that come in sheets","Things people wear in pairs","Things fastened with a buckle"],"Extreme":["Waterproof objects you can fold","Things with wheels beginning with C","Things with handles starting with S","Things with a zip and a strap","Five-letter names of things you can fold"]}},{"name":"Everyday Chaos","icon":"🏠","colour":"#ffd86b","cards":{"Easy":["Kitchen items","Bathroom items","Things you wear","Things in a supermarket","Garden tools","Things in your bag","Bedroom furniture","Things in a classroom","Chores","Things people lose","Things on a desk","Things in a car","Things you plug in","Things you buy every week","Things in a wardrobe","Things in a park","Things you clean","Things in a toolbox","Things in a street","Things a vacuum cleaner picks up","Things on the floor"],"Medium":["Things people forget to charge","Things with expiry dates","Reasons the doorbell rings","Things under a sofa","Reasons neighbours complain","Things you might borrow","Things with replaceable batteries","Things that need ironing","Things you run out of at the worst moment","Jobs around the house nobody wants","Things people leave on trains","Things you keep in the freezer","Things you can recycle","Things on a noticeboard","Things people do before breakfast","Things you hear when calling a business","Places to keep shoes","Items on a bathroom shelf","Things you replace every year","Things labelled with a name at school","Things sold with an instruction manual"],"Hard":["Household objects with springs","Things in a kitchen without handles","Jobs to do before moving house","Things with adjustable settings","Things a landlord might inspect","Things with hidden compartments","Reasons to return a parcel","Things people buy in refill packs","Things people own but never use","Objects with both glass and metal","Things that are shared in a block of flats","Items in a first aid kit","Things you can unlock with a code","Things people clean in a bathroom","Things with a plug in the kitchen","Things in a bedside table","Items with a wash label"],"Extreme":["Household objects with exactly two syllables","Things in a hallway beginning with S","Things with a lid and a printed date","Chores beginning with S","Things on a desk starting with P","Kitchen utensils with six letters"]}},{"name":"Chronically Online","icon":"📱","colour":"#6ccffc","cards":{"Easy":["Phone apps","Things people post photos of","Emojis","Websites","Things you can buy online","Things people unbox","Things people search for","Things on a phone screen","Reasons to send a message","Things you can stream","Things that go viral","Things you can do on a laptop","Things you can order for delivery","Things in a group chat","Types of online adverts","Things people review","Online games","Types of video on YouTube","Details on a social media profile","Things you can do on a phone without internet","Shopping apps","Ways to contact someone online"],"Medium":["Internet slang","Famous memes","Video creators","Online shopping sites","Social media platforms","Apps for editing photos or videos","Podcast titles","Ways to finish an email","Things in a morning routine video","Places with terrible Wi-Fi","Things you can change in a photo editor","Symbols you can type on a keyboard","Things people share in short videos","Products advertised by influencers","Online platforms for chatting with friends","Topics discussed in online forums","Things you can do in a video call","Parts of an email","Things in a phone settings menu","Things you can download","Places you can use public Wi-Fi","Kinds of online tutorial","Things you can do in a messaging app"],"Hard":["Things people put behind a paywall","Tools for creators","Things people include in a username","Common text abbreviations","Ways to communicate before smartphones","Things attached to emails","Things found on a search results page","Buttons on a web browser","Reasons a post gets reported","Words that appear on social media buttons","Types of emoji face","Reasons a video call cuts out","Apps that use a location","Sites for booking a holiday","Things a phone can scan","Symbols on a phone status bar","Types of post on a social network"],"Extreme":["Apps with a single word as their name","Apps with blue logos","Apps with a face in the logo","Apps with a green logo","Four-letter names of apps","Websites beginning with A"]}},{"name":"Throwback","icon":"📼","colour":"#ffada2","cards":{"Easy":["Playground games","Childhood toys","School dinner foods","Fairy tales","Things in a school bag","Party games","Things at a funfair","Children's books","Things at a sleepover","Things in a school stationery cupboard","Things in a sweet shop","Childhood fears","Birthday party themes","Things at a school disco","Things kids collect","Board games","Things you traded at school","Cartoons shown before 2010","Things found in a grandparent’s photo album","Things in a playground","Games played with a ball at school","Things carried by a teacher"],"Medium":["2000s pop stars","1990s films","TV shows watched after school","Toys with batteries","Things in a video rental shop","Things in a 1990s bedroom","Retro fashion trends","Things people used to send by post","Songs from school assemblies","Classic arcade games","Things at a seaside arcade","Characters from children’s books","Things you did on a family road trip","Things people used before smartphones","Consoles sold before 2010","Ways to listen to music before streaming","Names of fairy tale characters","Sweets sold in pick and mix","Things you did at break time","Things in a pencil case","School clubs","Things printed in a school yearbook"],"Hard":["1980s bands","Old mobile phone brands","Things replaced by phone apps","TV shows with puppets","Things you had to rewind","Songs from the 1990s","Clothes popular in the 2000s","British children’s TV programmes","Characters on cereal boxes","Shops on a traditional high street","Games played before computers","TV shows with a live audience","Things you could find in a school computer room","Characters on children’s TV","Things in an old record shop","Childhood toys made of wood","Things you find in a school hall","Handheld games"],"Extreme":["Toys with names starting with B or S","Children’s programmes with an animal in the title","Songs from animated films","Video games with a number in the title","Cartoon characters whose names begin with B","Films with a child’s name in the title"]}},{"name":"Wild Things","icon":"🦁","colour":"#a4dc76","cards":{"Easy":["Animals","Birds","Pets","Insects","Sea creatures","Animals with fur","Flowers","Animals on a farm","Animals with tails","Animals that swim","Things in a forest","Nocturnal animals","Things in a pond","Animals that fly","Animals you might see in a garden","Animals with spots","Animals with claws","Animals you can recognise by their sound","Animals smaller than a shoebox","Things found in the sea","Farm birds","Types of tree"],"Medium":["African animals","Reptiles","Animals that lay eggs","Birds of prey","Animals that live underground","Animals with stripes","Wild animals in Britain","Animals that eat fish","Animals that live in groups","Animals from Australia","Animals with shells","Poisonous or venomous animals","Creatures with more than six legs","Animals with horns or antlers","Animals that migrate","Types of shark","Dog breeds","Animals living in deserts","Animals with long necks","Animals with wings that are not birds"],"Hard":["Flightless birds","Extinct animals","Animals that climb trees to find food","Animals beginning with C","Freshwater fish","Animals with camouflage","British garden birds","Animals found in the Arctic","Animals that can travel on land and in water","Animals found in trees","Animals that sleep through winter","Sea animals with fins","Animals that change colour","Things birds eat","Animals with a colour in their name","Animals with a pouch","Animals with flippers","Animals seen on safari","Animals with a mane"],"Extreme":["Animals with exactly five letters","Animals with a double letter in their name","Animals with six letters and no A","Birds with four-letter names","Animals ending in Y","Animals with two-word names","Names for baby animals"]}},{"name":"Press Start","icon":"🎮","colour":"#a892ff","cards":{"Easy":["Video game titles","Video game characters","Game consoles","Things a player collects","Game villains","Things in a fantasy world","Things in a gaming setup","Ways to lose a life in a game","Games on phones","Things a player can ride","Things hidden in treasure chests","Game genres","Things that restore health in games","Things you can customise in a game","Enemies in a platform game","Places in an adventure game","Obstacles in racing games","Multiplayer video games","Sports you can play in video games","Things in a castle in a game","Game controllers","Things in a football game","Power-ups in video games"],"Medium":["PlayStation games","PC games","Fighting game characters","Games with crafting","Racing games","Pokémon species","Games with a survival mode","Games based on films","Games with open worlds","Games featuring robots","Games where you play as an animal","Puzzle games","Games featuring dragons","Games with split-screen play","Games with character creation","Companies that make video games","Things you can build in a game","Things you can unlock in a game","Games made by Nintendo","Building materials in video games","Games with a sequel"],"Hard":["Games set in space","Strategy games","Games with fishing","Games adapted for TV or film","Name characters from the Mario Kart games","Games where you can build a home","Name characters from the Super Mario games","Name characters from the Sonic games","Name characters from Pokémon","Name characters from the Zelda games","Name characters from the Grand Theft Auto games","Games where you fly","Games with a non-human hero","Games that feature a dog","Games with a story mode","Games you control with your body","Named locations in video games","Games played with a joystick","Things you spend coins on in games","Games where you can buy a vehicle"],"Extreme":["Name characters from the Street Fighter games","Name characters from the Mortal Kombat games","Name characters from the Animal Crossing games","Games with a colour in the title"]}},{"name":"Money Talks","icon":"💸","colour":"#73d8aa","cards":{"Easy":["High street shops","Clothing brands","Car brands","Expensive hobbies","Things on a shopping list","Fast food chains","Things people save up for","Jobs","Things on sale at Christmas","Things you rent","Things in a shopping centre","Things you buy second-hand","Phone brands","Things sold at markets","Places to spend pocket money","Things people buy on impulse","Things people insure","Items sold at a pound shop","Ways to earn money","Shops selling food","Bills paid monthly"],"Medium":["Designer labels","Supermarket chains","Banks","Chocolate brands","Companies with red logos","Coffee chains","Brands named after people","Things sold in vending machines","Things you pay for by the hour","Ways to raise money for charity","Subscription services","Brands with animals in their logos","Products advertised by celebrities","Things sold at auction","Ways to pay in a shop or online","Things kept in a wallet","Offers seen on supermarket shelves","Things sold in a petrol station","Things shops put behind a locked display case","Types of insurance","Things you can pay for in instalments","Things sold in a charity shop"],"Hard":["Brands with initials as names","Things you pay a deposit for","Companies that make both clothes and shoes","Products with famous mascots","Brands with green logos","Businesses with loyalty schemes","Brands with a place in their name","Things sold under a supermarket’s own brand","Watch brands","Things sold in packs of ten or more","Things printed on a shop receipt","Chocolate bars with nuts in them","Competing brands of fizzy drinks","Items sold at a car dealership","Things sold by weight","Things you pay to repair","Shoe brands","Car brands with a badge showing an animal","Brands of household appliances"],"Extreme":["Clothing brands with a person’s name in them","Shops with one-word names starting with S","Brands with a crown or a star in the logo","Car models starting with F or C","Shops with a colour in the name","Brands beginning with the letter R"]}},{"name":"Word Play","icon":"💬","colour":"#83d2ff","cards":{"Easy":["Words starting with S","Words ending in T","Words for colours","Words starting with B","Four-letter words","Words describing feelings","Words beginning with a vowel","Words ending in ING","Words for sounds","Words that rhyme with cat, dog or fish","Words with double letters","Words describing people","Words with three letters","Words you see on signs","Words ending in Y","Words that mean big","Things you can read","Words describing height","Words for actions","Two-syllable words"],"Medium":["Words starting with SH","Words ending in LY","Pairs of opposites","Compound words","Words with a silent letter","Words that rhyme with light","Words starting with TR","Words containing Q","Words beginning and ending with the same letter","Words ending in TION","Words with no E","Words beginning with UN","Words describing how food tastes","Words that rhyme with cake","Words containing PH","Words ending in ER","Words with a double L","Words that mean fast","Words with a double T","Three-syllable words","Word pairs that sound the same but have different spellings"],"Hard":["Words with a silent first letter","Words containing X","Words containing both Z and E","Words ending in OUS","Words ending in MENT","Six-letter words starting with C","Words with a double S","Words ending in two vowels","Words ending in a double L","Words with three different vowels","Words beginning with CH","Words you can spell using the letters in BREAKFAST","Words starting with KN","Five-letter words ending in T","Things you can spell with three letters","Words starting with two consonants","Words that rhyme with blue","Words with double O in the middle","Four-syllable words","Words that read the same backwards","Words that rhyme with air"],"Extreme":["Words with Y as their only vowel","Five-letter words beginning with a vowel","Words ending in ABLE","Six-letter words with no repeated letters","Words that start and end in S","Words starting with a silent W"]}},{"name":"Out & About","icon":"🎲","colour":"#ffbb62","cards":{"Easy":["Things to do on a rainy day","Reasons to celebrate","Places for a surprise party","Places to store a suitcase","Things on a tropical island","Types of live entertainment","Things kept in a museum","Outdoor activities for children","Things made from cardboard","Things you see at a birthday party","Places to go at the weekend","Things to do in a park","Places to take children","Things at a swimming pool","Places to buy lunch","Things at a zoo","Things you need for a walk","People who work outdoors","Things in a town centre","Things on a pavement","Things you queue for","Places you buy tickets for","Things in a public garden","Things at a bus stop","Places you can sit outside","Things you take on a day trip","Jobs in tourism"],"Medium":["Foods sold from an ice cream van","Rooms in a house","Places you use a towel","Things to do at the seaside on a rainy day","Animals in a pet shop","Places open on Sundays","Things in a leisure centre","Things at a bowling alley","Things you see on a parade float","Things in a public library","Types of public transport","Things you can do at a holiday park","Things you take to an outdoor cinema","Places you can walk a dog","Things in a skate park","Types of fairground ride","Things at a train station","Places with free entry","Things on a pier","Types of outdoor event"],"Hard":["Ways to cross a river","Things inside an aquarium","Places with a ticket machine","Things sold at a car boot sale","Things in a public square","Things on a walking trail","Things you see in a nature reserve","Places with a gift shop","Things in a hotel lobby","Things you need to go fishing","Things in a changing room","Things at a village fair","Places with a reception desk","Things you can rent by the hour","Things at a wedding venue","Free outdoor activities"],"Extreme":["Outdoor objects beginning with B","Things in a park with five letters","Places ending in the word station","Things at the seaside beginning with S","Activities that require a helmet"]}}];
"use strict";
const ADULT = [{"name":"After Hours","icon":"🍻","colour":"#ffb550","cards":{"Easy":["Things in a pub","Cocktails","Nightclub songs","Things on a bar menu","Late-night snacks","Things people spill","Drinks served with ice","Fancy dress ideas","Things in a beer garden","Things lost on a night out","Drinks brands","Places to go after dinner","Decorations at an adults-only birthday party","Jobs at a nightclub","Types of beer","Places to buy a drink","Party food","Things on a dance floor","Spirits sold in pubs","Things a taxi driver uses"],"Medium":["Things in a hotel minibar","Things a stag party might wear","Ways to meet a date on a night out","Things left in a coat pocket after a party","Things to tidy up after a house party","Things a DJ uses","Bar equipment","Cocktail mixers","Drinks served in a bottle","Things at a karaoke night","Jobs in a bar","Types of glassware","Pub games","Drinks served hot","Music styles you might hear at a gig","Things in a nightclub cloakroom"],"Hard":["Pub names involving animals","Songs played at school discos","Beer brands","Cocktail garnishes","Cider brands","Drinks made with rum","Things you book for a hen party","Types of wine","Names of drinking games","Things at a comedy club"],"Extreme":["Pub names containing a colour","Cocktails made with vodka","Drinks with a place in the name","Pub names with a royal title","Cocktails with a fruit in the name","Drinks beginning with C"]}},{"name":"Red Flags","icon":"🚩","colour":"#ff7489","cards":{"Easy":["First date locations","Ways to find a date online or in person","Things exes leave behind","Things couples argue about","Things in a dating profile","Pet names for partners","Things to share as a couple","Things couples do on holiday","Settings on a dating app","Things people wear on a first date","Valentine’s Day gifts","Topics people discuss on a first date","Activities at a singles event","Places to get married","Types of flowers in a bouquet","Things in a wedding photo","People at a wedding","Things sold in a florist’s shop","Honeymoon destinations"],"Medium":["Foods served at a romantic meal","Things people return after a break-up","Things couples keep from their wedding day","Things couples buy when moving in together","Things to take on a first date","Types of dating profile photo","Wedding traditions","Dating apps or websites","Songs played at weddings","Types of wedding transport","Wedding cake flavours","Things couples hire for a wedding","Reasons couples move home","Romantic films","TV dating shows","Jobs at a wedding"],"Hard":["Famous fictional couples","Romantic comedies set in a city","Films about a wedding","Things printed on a wedding invitation","Flowers given on Valentine’s Day","Things people book for a honeymoon","Songs with love in the title","TV shows about weddings"],"Extreme":["Songs with heart in the title","Films with love in the title","Wedding items beginning with B","Romantic films with a colour in the title","Fictional couples from British TV"]}},{"name":"No Filter","icon":"😈","colour":"#e596ff","cards":{"Easy":["Swear words","Things that make adults blush","Things people do naked","Embarrassing body noises","Things you keep private","Things behind a locked door","Things in a bedside drawer","Things that vibrate","Things that get sweaty","Reasons to close the curtains","Things kept in a locked drawer","Items sold at a late-night pharmacy","Places people hide presents","Things you can delete from a browser","Body parts covered by swimwear","Things you use after a shower","Things you keep in a bathroom cabinet","Things people do behind a closed door","Kinds of underwear","Places where people get tattoos"],"Medium":["Terms for going to the loo","Personal hygiene products","Long, thin foods","Places that have changing rooms","Things you can buy at an adult shop","Words for being drunk","Places where people undress","Things a beautician uses","Things people shave","Types of body piercing","Body parts that grow hair","Things sold at a lingerie shop","Words for a backside","Places with a hot tub","Types of body spray"],"Hard":["Things that leave marks on skin","Things removed before a massage","Things used in a tattoo studio","Things found in a public toilet","Things that stain teeth","Things sold in a vending machine in a pub","Words for bad smells","Things you can hear through a wall"],"Extreme":["Body parts with four letters","Toiletries beginning with S","Things in a bathroom with two syllables","Words for underwear beginning with B or P","Body parts containing a double letter"]}},{"name":"Guilty Pleasures","icon":"🫣","colour":"#ff98cd","cards":{"Easy":["Foods you eat in bed","Reality shows you binge","Songs people belt out alone","Comfort films","Things you eat straight from the packet","Things people watch on repeat","Things you buy to cheer yourself up","Things people do in the shower","Things people hide in cupboards","Things you could spend all Sunday doing","Snacks you hide from everyone","Things people do on a lunch break","Late-night takeaways","Things you eat with a spoon","Chocolate bars","Things people collect","Things bought at a petrol station","Dessert toppings","Things people do in bed","Snacks sold in cinemas"],"Medium":["Things you watch while eating dinner","Childhood games played by adults","Things people read on a train","Foods sold ready-made in supermarkets","Types of reality TV show","Pieces used in board games","Snacks that taste both sweet and salty","Things people order from room service","TV shows with celebrity contestants","Types of massage","Treatments at a spa","TV shows about food","Things people buy online at night","Things on an all-you-can-eat buffet","Things on the cover of a gossip magazine"],"Hard":["Things people practise in a mirror","Streaming services for binge-watching","Things used to take a selfie","Items people buy on credit","Songs by boy bands","Flavoured lattes","Desserts containing chocolate","TV singing competitions","Brands of ice cream","TV shows about home makeovers","Sitcoms set at work"],"Extreme":["Sweets with a colour in the name","Foods with a person’s name in the title","Chocolate bars beginning with M","TV shows with a place in the title","Snacks with four-letter names"]}},{"name":"Straight to Hell","icon":"💀","colour":"#bf96ff","cards":{"Easy":["Things in a haunted house","Horror villains","Things in a graveyard","Things at a funeral","Things a witch owns","Scary costumes","Creepy sounds","Things people leave in a will","Creatures in horror films","Places said to be haunted","Costume items for a zombie walk","Things people use to tell fortunes","Things in a creepy hotel room","Ghosts in films or TV","Animals active after dark","Things ghosts do in horror films","Rooms with a lock","Things kept in a basement","Things seen at Halloween","Things found in a coffin"],"Medium":["Things buried in a time capsule","Things worn by film villains","Horror films set at night","Things in a vampire film","Things in a ghost story","Animals associated with Halloween","Items in a witch’s costume","Places where horror films are set","Things used in a magic show","Things in a cemetery chapel","Objects used to make scary sounds","Horror film weapons","Things at a Halloween party","Famous monsters","Items used for Halloween makeup"],"Hard":["Jobs connected with funerals","Films featuring ghosts","Horror films set in a house","Things a vampire avoids in stories","Famous fictional witches","Actors in horror films","Horror sequels","Films featuring zombies","Places a villain could hide in a castle","Things found in an abandoned hospital"],"Extreme":["Horror films with one-word titles","Horror franchises with three or more films","Horror films named after a person","Fictional vampires","Horror films with an animal in the title"]}}];
studioPacks();
"use strict";
const CARD_LIMITS = {"Places to buy food at an airport":5,"African countries":4,"Countries containing the letter U":4,"Cities in Asia":4,"Countries beginning with A":4,"Countries with five letters or fewer":4,"Holiday items starting with B, M or S":4,"Holiday destinations ending in a vowel":3,"Countries beginning with S":3,"Countries ending in A":3,"Holiday activities starting with S":3,"Cities beginning with L":3,"Countries without the letter E":3,"Things at an airport with a four-letter name":3,"Things in a suitcase with no A in the name":3,"Films with animals":4,"Things in a superhero costume":4,"TV police shows":4,"Fictional schools":3,"Films with sequels":4,"Movie robots":4,"Fictional pubs or cafés":3,"Films named after a character":4,"TV shows set in hospitals":3,"Name films starring Tom Hanks":5,"Name films starring Jim Carrey":5,"Name films starring Will Smith":5,"Name films starring Dwayne Johnson":5,"Name films starring Adam Sandler":5,"Name films starring Eddie Murphy":5,"Name characters from The Simpsons":6,"Name characters from Harry Potter":6,"Name characters from Toy Story":6,"Name characters from The Lion King":6,"Name characters from Friends":6,"Name characters from Shrek":6,"Films with numbers in their titles":4,"Films with a wedding scene":4,"Films with a place in the title":4,"Name films starring Jennifer Aniston":4,"Name films starring Leonardo DiCaprio":4,"Name films starring Sandra Bullock":4,"Name films starring Julia Roberts":4,"Name films starring Jack Black":4,"Name films starring Harrison Ford":4,"Name films starring Cameron Diaz":4,"Name films starring Tom Cruise":4,"Name films starring Ryan Reynolds":4,"Name films starring Emma Watson":4,"Name films starring Keanu Reeves":4,"Name films starring Will Ferrell":4,"Name films directed by Steven Spielberg":4,"Name films directed by Tim Burton":4,"Name characters from The Office (US)":4,"Name characters from The Avengers":4,"Name characters from The Incredibles":4,"Name characters from The Big Bang Theory":4,"Name characters from Finding Nemo":4,"Name characters from The Wizard of Oz":4,"Films about winning a competition":3,"Films based on children’s books":3,"Name films directed by Christopher Nolan":3,"Name films directed by Quentin Tarantino":3,"Name films directed by Martin Scorsese":3,"Name films directed by James Cameron":3,"Name films directed by Alfred Hitchcock":3,"Films with a colour in the title":3,"Songs with names in the title":4,"Instruments you blow into":6,"Things a singer uses on stage":5,"Percussion instruments":5,"Things sold at a band’s merchandise stand":6,"Artists with one-word names":4,"Songs with colours in the title":4,"Bands or solo acts with numbers in their names":3,"Songs with animals in their titles":4,"Instruments in a rock band":4,"Instruments with keys":3,"Things in a drum kit":3,"Name songs by Taylor Swift":6,"Name songs by Queen":6,"Name songs by ABBA":6,"Name songs by The Beatles":6,"Name songs by Ed Sheeran":6,"Name songs by Rihanna":6,"Songs with a place in the title":4,"Name songs by Eminem":4,"Name songs by Adele":4,"Name songs by Oasis":4,"Name songs by Bruno Mars":4,"Name songs by Lady Gaga":4,"Name songs by Beyoncé":4,"Name songs by Michael Jackson":4,"Name songs by Coldplay":4,"Name songs by Elvis Presley":4,"Name songs by Katy Perry":4,"Name songs by Justin Bieber":4,"Name songs by Ariana Grande":4,"Name songs by Britney Spears":4,"Songs with a weather word in the title":4,"Bands with a colour in their name":4,"Songs with a number in the title":4,"Name songs by Dua Lipa":3,"Name songs by Harry Styles":3,"Name songs by Fleetwood Mac":3,"Name songs by The Killers":3,"Name songs by Spice Girls":3,"Name songs by One Direction":3,"Name songs by George Michael":3,"Name songs by Elton John":3,"Name songs by David Bowie":3,"Actions a referee or umpire takes":5,"Sports or games with a net":5,"Things a goalkeeper wears":5,"Sports played on sand":4,"Positions in a football team":4,"Sports where players aim at a target":5,"Name footballers who have played for England":5,"Name footballers who have played for Manchester United":5,"Name footballers who have played for Liverpool":5,"Name footballers who have played for Arsenal":5,"Name footballers who have played for Chelsea":5,"Name footballers who have played for Manchester City":5,"Name footballers who have played for Real Madrid":4,"Name footballers who have played for Barcelona":4,"Name footballers who have played for Tottenham Hotspur":4,"Name footballers who have played for France":4,"Name footballers who have played for Brazil":4,"Name footballers who have played for Spain":4,"Foods beginning with C":4,"Name menu items sold at McDonald’s":6,"Name menu items sold at KFC":6,"Name menu items sold at Greggs":6,"Name menu items sold at Subway":6,"Foods ending in E":4,"Foods with double letters":4,"Name menu items sold at Nando’s":4,"Name menu items sold at Costa Coffee":4,"Name menu items sold at Starbucks":4,"Name menu items sold at Burger King":4,"Name menu items sold at Domino’s":4,"Vegetables with exactly six letters":3,"Takeaway dishes containing rice":3,"Cheeses beginning with C or M":3,"Pasta dishes starting with S or P":3,"Vegetables with no letter A or E":3,"Things that measure time":5,"Things you use to fix a bike":5,"Things astronauts wear":3,"Things that set off an alarm":5,"Household items with a motor and a plug":3,"Machines with a screen and a keypad":3,"Things with both a battery and a speaker":3,"Battery-powered objects with a screen":3,"Machines with a door and a motor":3,"Electrical items with five-letter names":3,"Electrical gadgets beginning with S":3,"Things with laces":3,"Things that have both numbers and letters":4,"Waterproof objects you can fold":3,"Things with wheels beginning with C":3,"Things with handles starting with S":3,"Things with a zip and a strap":3,"Five-letter names of things you can fold":3,"Bedroom furniture":5,"Things people buy in refill packs":4,"Household objects with exactly two syllables":3,"Things in a hallway beginning with S":3,"Things with a lid and a printed date":3,"Chores beginning with S":3,"Things on a desk starting with P":3,"Kitchen utensils with six letters":3,"Apps with a single word as their name":3,"Apps with blue logos":3,"Apps with a face in the logo":3,"Apps with a green logo":3,"Four-letter names of apps":3,"Websites beginning with A":3,"Toys with names starting with B or S":3,"Children’s programmes with an animal in the title":3,"Songs from animated films":3,"Video games with a number in the title":3,"Cartoon characters whose names begin with B":3,"Films with a child’s name in the title":3,"Farm birds":5,"Types of shark":4,"Animals with long necks":4,"Animals beginning with C":4,"Animals that sleep through winter":4,"Animals that change colour":3,"Animals with a colour in their name":4,"Animals with a pouch":3,"Animals with a mane":3,"Animals with exactly five letters":3,"Animals with a double letter in their name":3,"Animals with six letters and no A":3,"Birds with four-letter names":3,"Animals ending in Y":3,"Animals with two-word names":3,"Names for baby animals":3,"Game consoles":5,"Game controllers":5,"Games with a colour in the title":4,"Name characters from the Super Mario games":5,"Name characters from the Sonic games":5,"Name characters from Pokémon":5,"Name characters from the Zelda games":5,"Name characters from the Grand Theft Auto games":5,"Name characters from the Street Fighter games":3,"Name characters from the Mortal Kombat games":3,"Name characters from the Animal Crossing games":3,"Name characters from the Mario Kart games":3,"Phone brands":5,"Brands named after people":4,"Items sold at a car dealership":4,"Car brands with a badge showing an animal":3,"Clothing brands with a person’s name in them":3,"Shops with one-word names starting with S":3,"Brands with a crown or a star in the logo":3,"Car models starting with F or C":3,"Shops with a colour in the name":3,"Brands beginning with the letter R":3,"Words starting with S":8,"Words ending in T":7,"Words starting with B":8,"Four-letter words":8,"Words beginning with a vowel":7,"Words ending in ING":7,"Words that rhyme with cat, dog or fish":4,"Words with double letters":6,"Words with three letters":8,"Words ending in Y":7,"Words that mean big":5,"Words describing height":4,"Two-syllable words":6,"Words starting with SH":4,"Words ending in LY":4,"Words with a silent letter":4,"Words that rhyme with light":4,"Words starting with TR":4,"Words beginning and ending with the same letter":4,"Words ending in TION":4,"Words beginning with UN":4,"Words that rhyme with cake":4,"Words ending in ER":4,"Three-syllable words":4,"Word pairs that sound the same but have different spellings":4,"Words with a silent first letter":4,"Words ending in OUS":4,"Words ending in MENT":4,"Six-letter words starting with C":4,"Words ending in two vowels":4,"Words ending in a double L":4,"Words beginning with CH":4,"Words you can spell using the letters in BREAKFAST":4,"Words starting with KN":4,"Five-letter words ending in T":4,"Things you can spell with three letters":4,"Words starting with two consonants":4,"Words that rhyme with blue":4,"Four-syllable words":4,"Words that rhyme with air":4,"Words with Y as their only vowel":3,"Five-letter words beginning with a vowel":3,"Words ending in ABLE":3,"Six-letter words with no repeated letters":3,"Words that start and end in S":3,"Words starting with a silent W":3,"Places to store a suitcase":5,"Things at a bus stop":5,"Foods sold from an ice cream van":5,"Things in a skate park":5,"Outdoor objects beginning with B":3,"Things in a park with five letters":3,"Places ending in the word station":3,"Things at the seaside beginning with S":3,"Activities that require a helmet":3,"Jobs at a nightclub":5,"Types of beer":6,"Spirits sold in pubs":5,"Things in a hotel minibar":6,"Things a DJ uses":5,"Jobs in a bar":4,"Things in a nightclub cloakroom":5,"Cider brands":4,"Pub names containing a colour":3,"Cocktails made with vodka":3,"Drinks with a place in the name":3,"Pub names with a royal title":3,"Cocktails with a fruit in the name":3,"Drinks beginning with C":3,"Settings on a dating app":6,"Dating apps or websites":4,"TV dating shows":4,"Songs with love in the title":4,"TV shows about weddings":3,"Songs with heart in the title":3,"Films with love in the title":3,"Wedding items beginning with B":3,"Romantic films with a colour in the title":3,"Fictional couples from British TV":3,"Embarrassing body noises":5,"Things you can delete from a browser":4,"Body parts covered by swimwear":5,"Types of body spray":4,"Things sold in a vending machine in a pub":3,"Body parts with four letters":3,"Toiletries beginning with S":3,"Things in a bathroom with two syllables":3,"Words for underwear beginning with B or P":3,"Body parts containing a double letter":3,"Things used to take a selfie":4,"TV singing competitions":4,"Sweets with a colour in the name":3,"Foods with a person’s name in the title":3,"Chocolate bars beginning with M":3,"TV shows with a place in the title":3,"Snacks with four-letter names":3,"Things found in a coffin":4,"Things a vampire avoids in stories":4,"Horror films with one-word titles":3,"Horror franchises with three or more films":3,"Horror films named after a person":3,"Fictional vampires":3,"Horror films with an animal in the title":3};
"use strict";
const CARD_FAMILIES = {"Name films starring Tom Hanks":"Name films starring …","Name films starring Jim Carrey":"Name films starring …","Name films starring Will Smith":"Name films starring …","Name films starring Dwayne Johnson":"Name films starring …","Name films starring Adam Sandler":"Name films starring …","Name films starring Eddie Murphy":"Name films starring …","Name films starring Jennifer Aniston":"Name films starring …","Name films starring Leonardo DiCaprio":"Name films starring …","Name films starring Sandra Bullock":"Name films starring …","Name films starring Julia Roberts":"Name films starring …","Name films starring Jack Black":"Name films starring …","Name films starring Harrison Ford":"Name films starring …","Name films starring Cameron Diaz":"Name films starring …","Name films starring Tom Cruise":"Name films starring …","Name films starring Ryan Reynolds":"Name films starring …","Name films starring Emma Watson":"Name films starring …","Name films starring Keanu Reeves":"Name films starring …","Name films starring Will Ferrell":"Name films starring …","Name films directed by Steven Spielberg":"Name films directed by …","Name films directed by Tim Burton":"Name films directed by …","Name films directed by Christopher Nolan":"Name films directed by …","Name films directed by Quentin Tarantino":"Name films directed by …","Name films directed by Martin Scorsese":"Name films directed by …","Name films directed by James Cameron":"Name films directed by …","Name films directed by Alfred Hitchcock":"Name films directed by …","Name characters from The Simpsons":"Name characters from …","Name characters from Harry Potter":"Name characters from …","Name characters from Toy Story":"Name characters from …","Name characters from The Lion King":"Name characters from …","Name characters from Friends":"Name characters from …","Name characters from Shrek":"Name characters from …","Name characters from The Office (US)":"Name characters from …","Name characters from The Avengers":"Name characters from …","Name characters from The Incredibles":"Name characters from …","Name characters from The Big Bang Theory":"Name characters from …","Name characters from Finding Nemo":"Name characters from …","Name characters from The Wizard of Oz":"Name characters from …","Name songs by Taylor Swift":"Name songs by …","Name songs by Queen":"Name songs by …","Name songs by ABBA":"Name songs by …","Name songs by The Beatles":"Name songs by …","Name songs by Ed Sheeran":"Name songs by …","Name songs by Rihanna":"Name songs by …","Name songs by Eminem":"Name songs by …","Name songs by Adele":"Name songs by …","Name songs by Oasis":"Name songs by …","Name songs by Bruno Mars":"Name songs by …","Name songs by Lady Gaga":"Name songs by …","Name songs by Beyoncé":"Name songs by …","Name songs by Michael Jackson":"Name songs by …","Name songs by Coldplay":"Name songs by …","Name songs by Elvis Presley":"Name songs by …","Name songs by Katy Perry":"Name songs by …","Name songs by Justin Bieber":"Name songs by …","Name songs by Ariana Grande":"Name songs by …","Name songs by Britney Spears":"Name songs by …","Name songs by Dua Lipa":"Name songs by …","Name songs by Harry Styles":"Name songs by …","Name songs by Fleetwood Mac":"Name songs by …","Name songs by The Killers":"Name songs by …","Name songs by Spice Girls":"Name songs by …","Name songs by One Direction":"Name songs by …","Name songs by George Michael":"Name songs by …","Name songs by Elton John":"Name songs by …","Name songs by David Bowie":"Name songs by …","Name footballers who have played for England":"Name footballers who have played for …","Name footballers who have played for Manchester United":"Name footballers who have played for …","Name footballers who have played for Liverpool":"Name footballers who have played for …","Name footballers who have played for Arsenal":"Name footballers who have played for …","Name footballers who have played for Chelsea":"Name footballers who have played for …","Name footballers who have played for Manchester City":"Name footballers who have played for …","Name footballers who have played for Real Madrid":"Name footballers who have played for …","Name footballers who have played for Barcelona":"Name footballers who have played for …","Name footballers who have played for Tottenham Hotspur":"Name footballers who have played for …","Name footballers who have played for France":"Name footballers who have played for …","Name footballers who have played for Brazil":"Name footballers who have played for …","Name footballers who have played for Spain":"Name footballers who have played for …","Name menu items sold at McDonald’s":"Name menu items sold at …","Name menu items sold at KFC":"Name menu items sold at …","Name menu items sold at Greggs":"Name menu items sold at …","Name menu items sold at Subway":"Name menu items sold at …","Name menu items sold at Nando’s":"Name menu items sold at …","Name menu items sold at Costa Coffee":"Name menu items sold at …","Name menu items sold at Starbucks":"Name menu items sold at …","Name menu items sold at Burger King":"Name menu items sold at …","Name menu items sold at Domino’s":"Name menu items sold at …","Name characters from the Super Mario games":"Name characters from …","Name characters from the Sonic games":"Name characters from …","Name characters from Pokémon":"Name characters from …","Name characters from the Zelda games":"Name characters from …","Name characters from the Grand Theft Auto games":"Name characters from …","Name characters from the Street Fighter games":"Name characters from …","Name characters from the Mortal Kombat games":"Name characters from …","Name characters from the Animal Crossing games":"Name characters from …","Name characters from the Mario Kart games":"Name characters from …"};
"use strict";
const IMPROV_CARDS = [{"type":"Act It Out","title":"LOST KEYS","task":"Pat your pockets, search the sofa, then find the keys in your hand.","instruction":"Act out each cue in order. Include every action to pass.","adult":false,"secret":false,"difficulty":"Easy","source":1201},{"type":"Act It Out","title":"BUS STOP","task":"Check your watch, flag down a bus, then watch it drive past.","instruction":"Act out each cue in order. Include every action to pass.","adult":false,"secret":false,"difficulty":"Easy","source":1202},{"type":"Act It Out","title":"BAD WEATHER","task":"Open an umbrella, fight the wind, then wring out your coat.","instruction":"Act out each cue in order. Include every action to pass.","adult":false,"secret":false,"difficulty":"Easy","source":1203},{"type":"Act It Out","title":"PIZZA CHEF","task":"Knead the dough, toss it and catch it on your head.","instruction":"Act out each cue in order. Include every action to pass.","adult":false,"secret":false,"difficulty":"Easy","source":1204},{"type":"Act It Out","title":"PUPPY SCHOOL","task":"Call your dog, throw a ball and fetch it yourself.","instruction":"Act out each cue in order. Include every action to pass.","adult":false,"secret":false,"difficulty":"Easy","source":1205},{"type":"Act It Out","title":"ROCK STAR","task":"Tune a guitar, play a solo and bow to the crowd.","instruction":"Act out each cue in order. Include every action to pass.","adult":false,"secret":false,"difficulty":"Easy","source":1206},{"type":"Act It Out","title":"SLEEPY MORNING","task":"Silence an alarm, put on slippers and pour cereal.","instruction":"Act out each cue in order. Include every action to pass.","adult":false,"secret":false,"difficulty":"Easy","source":1207},{"type":"Act It Out","title":"HAIR DISASTER","task":"Ask for a trim, inspect the result and demand a hat.","instruction":"Act out each cue in order. Include every action to pass.","adult":false,"secret":false,"difficulty":"Easy","source":1208},{"type":"Act It Out","title":"BEACH DAY","task":"Spread a towel, step on hot sand and flee a wave.","instruction":"Act out each cue in order. Include every action to pass.","adult":false,"secret":false,"difficulty":"Medium","source":1209},{"type":"Act It Out","title":"ROYAL VISIT","task":"Wave to a crowd, lose your crown and blame a guard.","instruction":"Act out each cue in order. Include every action to pass.","adult":false,"secret":false,"difficulty":"Medium","source":1210},{"type":"Act It Out","title":"BAD SIGNAL","task":"Answer a call, freeze mid-sentence and reconnect in slow motion.","instruction":"Act out each cue in order. Include every action to pass.","adult":false,"secret":false,"difficulty":"Medium","source":1211},{"type":"Act It Out","title":"MUSEUM GUARD","task":"Spot a moving statue, investigate and turn into a statue yourself.","instruction":"Act out each cue in order. Include every action to pass.","adult":false,"secret":false,"difficulty":"Medium","source":1212},{"type":"Act It Out","title":"WEATHER REPORT","task":"Forecast sunshine, get soaked and blame the map.","instruction":"Act out each cue in order. Include every action to pass.","adult":false,"secret":false,"difficulty":"Medium","source":1213},{"type":"Act It Out","title":"DETECTIVE","task":"Find a clue, question a suspect and accidentally confess.","instruction":"Act out each cue in order. Include every action to pass.","adult":false,"secret":false,"difficulty":"Medium","source":1214},{"type":"Act It Out","title":"SPACE TOURIST","task":"Launch, float weightlessly and open a floating sandwich.","instruction":"Act out each cue in order. Include every action to pass.","adult":false,"secret":false,"difficulty":"Medium","source":1215},{"type":"Act It Out","title":"TIME WARP","task":"Order lunch as a cave dweller, a knight and a robot.","instruction":"Act out each cue in order. Include every action to pass.","adult":false,"secret":false,"difficulty":"Medium","source":1216},{"type":"Act It Out","title":"WRONG ROOM","task":"Walk into a meeting, realise your mistake and pretend to be the boss.","instruction":"Act out each cue in order. Include every action to pass.","adult":false,"secret":false,"difficulty":"Hard","source":1217},{"type":"Act It Out","title":"LIFT MUSIC","task":"Press a button, get stuck and direct an imaginary orchestra.","instruction":"Act out each cue in order. Include every action to pass.","adult":false,"secret":false,"difficulty":"Hard","source":1218},{"type":"Act It Out","title":"WILD WEST","task":"Enter a saloon, challenge a rival and settle it with a dance.","instruction":"Act out each cue in order. Include every action to pass.","adult":false,"secret":false,"difficulty":"Hard","source":1219},{"type":"Act It Out","title":"DOUBLE AGENT","task":"Play both sides of a secret exchange. Use two voices and a code phrase.","instruction":"Act out each cue in order. Include every action to pass.","adult":false,"secret":false,"difficulty":"Hard","source":1220},{"type":"Act It Out","title":"BAD MAGIC","task":"Introduce a trick, lose your assistant and turn yourself into a rabbit.","instruction":"Act out each cue in order. Include every action to pass.","adult":false,"secret":false,"difficulty":"Hard","source":1221},{"type":"Act It Out","title":"SOAP OPERA","task":"Play twins arguing about a will. Give each twin two lines and end with a gasp.","instruction":"Act out each cue in order. Include every action to pass.","adult":false,"secret":false,"difficulty":"Hard","source":1222},{"type":"Act It Out","title":"BODY SWAP","task":"Act out a cat waking as a human and a human waking as a cat. Switch twice.","instruction":"Act out each cue in order. Include every action to pass.","adult":false,"secret":false,"difficulty":"Extreme","source":1223},{"type":"Act It Out","title":"REMOTE CONTROL","task":"Score a goal at normal speed, rewind it, then replay it in slow motion. No talking.","instruction":"Mime a football replay. The audience controls the speed.","adult":false,"secret":false,"difficulty":"Extreme","source":1224},{"type":"Act It Out","title":"THREE AGES","task":"React to the same birthday gift at ages five, thirty and ninety. Never name the gift.","instruction":"Act out each cue in order. Include every action to pass.","adult":false,"secret":false,"difficulty":"Extreme","source":1225},{"type":"Sell it","title":"SOCKS FOR SNAKES","task":"Give it a brand name and one ridiculous benefit.","instruction":"Sell this ridiculous product to the room.","adult":false,"secret":false,"difficulty":"Easy","source":1226},{"type":"Sell it","title":"A CHOCOLATE TEAPOT","task":"Give it a brand name and one ridiculous benefit.","instruction":"Sell this ridiculous product to the room.","adult":false,"secret":false,"difficulty":"Easy","source":1227},{"type":"Sell it","title":"AN INVISIBLE UMBRELLA","task":"Give it a brand name and one ridiculous benefit.","instruction":"Sell this ridiculous product to the room.","adult":false,"secret":false,"difficulty":"Easy","source":1228},{"type":"Sell it","title":"A PILLOW FOR A POTATO","task":"Give it a brand name and one ridiculous benefit.","instruction":"Sell this ridiculous product to the room.","adult":false,"secret":false,"difficulty":"Easy","source":1229},{"type":"Sell it","title":"A TINY HAT FOR A THUMB","task":"Give it a brand name and one ridiculous benefit.","instruction":"Sell this ridiculous product to the room.","adult":false,"secret":false,"difficulty":"Easy","source":1230},{"type":"Sell it","title":"A WATERPROOF TOWEL","task":"Give it a brand name and one ridiculous benefit.","instruction":"Sell this ridiculous product to the room.","adult":false,"secret":false,"difficulty":"Easy","source":1231},{"type":"Sell it","title":"A DOORBELL FOR A TENT","task":"Give it a brand name and one ridiculous benefit.","instruction":"Sell this ridiculous product to the room.","adult":false,"secret":false,"difficulty":"Easy","source":1232},{"type":"Sell it","title":"A TOOTHBRUSH FOR A SHARK","task":"Give it a brand name and one ridiculous benefit.","instruction":"Sell this ridiculous product to the room.","adult":false,"secret":false,"difficulty":"Easy","source":1233},{"type":"Sell it","title":"A SILENT ALARM CLOCK","task":"Give a price, two uses and a slogan.","instruction":"Sell this ridiculous product to the room.","adult":false,"secret":false,"difficulty":"Medium","source":1234},{"type":"Sell it","title":"AN INFLATABLE FRIDGE","task":"Give a price, two uses and a slogan.","instruction":"Sell this ridiculous product to the room.","adult":false,"secret":false,"difficulty":"Medium","source":1235},{"type":"Sell it","title":"A TREADMILL FOR SNAILS","task":"Give a price, two uses and a slogan.","instruction":"Sell this ridiculous product to the room.","adult":false,"secret":false,"difficulty":"Medium","source":1236},{"type":"Sell it","title":"A HELMET FOR A BANANA","task":"Give a price, two uses and a slogan.","instruction":"Sell this ridiculous product to the room.","adult":false,"secret":false,"difficulty":"Medium","source":1237},{"type":"Sell it","title":"A SOFA MADE OF JELLY","task":"Give a price, two uses and a slogan.","instruction":"Sell this ridiculous product to the room.","adult":false,"secret":false,"difficulty":"Medium","source":1238},{"type":"Sell it","title":"A ZIP FOR A MOUTH","task":"Give a price, two uses and a slogan.","instruction":"Sell this ridiculous product to the room.","adult":false,"secret":false,"difficulty":"Medium","source":1239},{"type":"Sell it","title":"A SUIT FOR A GHOST","task":"Give a price, two uses and a slogan.","instruction":"Sell this ridiculous product to the room.","adult":false,"secret":false,"difficulty":"Medium","source":1240},{"type":"Sell it","title":"AN AUTOGRAPH FROM A PIGEON","task":"Give a price, two uses and a slogan.","instruction":"Sell this ridiculous product to the room.","adult":false,"secret":false,"difficulty":"Medium","source":1241},{"type":"Sell it","title":"A PARACHUTE FOR TOAST","task":"Name two benefits, admit a flaw and turn it into a selling point.","instruction":"Sell this ridiculous product to the room.","adult":false,"secret":false,"difficulty":"Hard","source":1242},{"type":"Sell it","title":"A FRIDGE THAT GIVES ADVICE","task":"Name two benefits, admit a flaw and turn it into a selling point.","instruction":"Sell this ridiculous product to the room.","adult":false,"secret":false,"difficulty":"Hard","source":1243},{"type":"Sell it","title":"A TENT FOR THE MOON","task":"Name two benefits, admit a flaw and turn it into a selling point.","instruction":"Sell this ridiculous product to the room.","adult":false,"secret":false,"difficulty":"Hard","source":1244},{"type":"Sell it","title":"A HOT TUB FOR A SNOWMAN","task":"Name two benefits, admit a flaw and turn it into a selling point.","instruction":"Sell this ridiculous product to the room.","adult":false,"secret":false,"difficulty":"Hard","source":1245},{"type":"Sell it","title":"A MICROWAVE THAT SINGS","task":"Name two benefits, admit a flaw and turn it into a selling point.","instruction":"Sell this ridiculous product to the room.","adult":false,"secret":false,"difficulty":"Hard","source":1246},{"type":"Sell it","title":"A JEALOUS MIRROR","task":"Name two benefits, admit a flaw and turn it into a selling point.","instruction":"Sell this ridiculous product to the room.","adult":false,"secret":false,"difficulty":"Hard","source":1247},{"type":"Sell it","title":"A TIME MACHINE STUCK ON MONDAY","task":"Give a brand name, a refund policy and a rhyming slogan. Stay in character.","instruction":"Sell this ridiculous product to the room.","adult":false,"secret":false,"difficulty":"Extreme","source":1248},{"type":"Sell it","title":"A LIE DETECTOR FOR PETS","task":"Give a brand name, a refund policy and a rhyming slogan. Stay in character.","instruction":"Sell this ridiculous product to the room.","adult":false,"secret":false,"difficulty":"Extreme","source":1249},{"type":"Sell it","title":"A HAUNTED VENDING MACHINE","task":"Give a brand name, a refund policy and a rhyming slogan. Stay in character.","instruction":"Sell this ridiculous product to the room.","adult":false,"secret":false,"difficulty":"Extreme","source":1250},{"type":"Sound check","title":"A DOG BARKING AT A DOORBELL","task":"Close guesses count. Listen for the character and the action.","instruction":"Use sounds alone. Let the audience guess the scene. No words or gestures.","adult":false,"secret":true,"difficulty":"Easy","source":1251},{"type":"Sound check","title":"A STEAM TRAIN LEAVING","task":"Close guesses count. Listen for the character and the action.","instruction":"Use sounds alone. Let the audience guess the scene. No words or gestures.","adult":false,"secret":true,"difficulty":"Easy","source":1252},{"type":"Sound check","title":"A CAR THAT WON’T START","task":"Close guesses count. Listen for the character and the action.","instruction":"Use sounds alone. Let the audience guess the scene. No words or gestures.","adult":false,"secret":true,"difficulty":"Easy","source":1253},{"type":"Sound check","title":"POPCORN POPPING","task":"Close guesses count. Listen for the character and the action.","instruction":"Use sounds alone. Let the audience guess the scene. No words or gestures.","adult":false,"secret":true,"difficulty":"Easy","source":1254},{"type":"Sound check","title":"A STORM WITH THUNDER","task":"Close guesses count. Listen for the character and the action.","instruction":"Use sounds alone. Let the audience guess the scene. No words or gestures.","adult":false,"secret":true,"difficulty":"Easy","source":1255},{"type":"Sound check","title":"A CAT DEMANDING BREAKFAST","task":"Close guesses count. Listen for the character and the action.","instruction":"Use sounds alone. Let the audience guess the scene. No words or gestures.","adult":false,"secret":true,"difficulty":"Easy","source":1256},{"type":"Sound check","title":"A BALLOON LOSING AIR","task":"Close guesses count. Listen for the character and the action.","instruction":"Use sounds alone. Let the audience guess the scene. No words or gestures.","adult":false,"secret":true,"difficulty":"Easy","source":1257},{"type":"Sound check","title":"AN ALARM CLOCK WAKING A SNORER","task":"Close guesses count. Listen for the character and the action.","instruction":"Use sounds alone. Let the audience guess the scene. No words or gestures.","adult":false,"secret":true,"difficulty":"Easy","source":1258},{"type":"Sound check","title":"A RACE CAR SKIDDING","task":"Close guesses count. Listen for the character and the action.","instruction":"Use sounds alone. Let the audience guess the scene. No words or gestures.","adult":false,"secret":true,"difficulty":"Medium","source":1259},{"type":"Sound check","title":"A BABY REFUSING DINNER","task":"Close guesses count. Listen for the character and the action.","instruction":"Use sounds alone. Let the audience guess the scene. No words or gestures.","adult":false,"secret":true,"difficulty":"Medium","source":1260},{"type":"Sound check","title":"A SHEEP ON A MOTORBIKE","task":"Close guesses count. Listen for the character and the action.","instruction":"Use sounds alone. Let the audience guess the scene. No words or gestures.","adult":false,"secret":true,"difficulty":"Medium","source":1261},{"type":"Sound check","title":"A ROBOT RUNNING OUT OF POWER","task":"Close guesses count. Listen for the character and the action.","instruction":"Use sounds alone. Let the audience guess the scene. No words or gestures.","adult":false,"secret":true,"difficulty":"Medium","source":1262},{"type":"Sound check","title":"A KETTLE BOILING OVER","task":"Close guesses count. Listen for the character and the action.","instruction":"Use sounds alone. Let the audience guess the scene. No words or gestures.","adult":false,"secret":true,"difficulty":"Medium","source":1263},{"type":"Sound check","title":"A DUCK IN A BUBBLE BATH","task":"Close guesses count. Listen for the character and the action.","instruction":"Use sounds alone. Let the audience guess the scene. No words or gestures.","adult":false,"secret":true,"difficulty":"Medium","source":1264},{"type":"Sound check","title":"A CREAKY DOOR IN A HAUNTED HOUSE","task":"Close guesses count. Listen for the character and the action.","instruction":"Use sounds alone. Let the audience guess the scene. No words or gestures.","adult":false,"secret":true,"difficulty":"Medium","source":1265},{"type":"Sound check","title":"A DINOSAUR WITH HICCUPS","task":"Close guesses count. Listen for the character and the action.","instruction":"Use sounds alone. Let the audience guess the scene. No words or gestures.","adult":false,"secret":true,"difficulty":"Medium","source":1266},{"type":"Sound check","title":"A PHONE BUZZING AND FALLING INTO WATER","task":"Close guesses count. Listen for the character and the action.","instruction":"Use sounds alone. Let the audience guess the scene. No words or gestures.","adult":false,"secret":true,"difficulty":"Hard","source":1267},{"type":"Sound check","title":"A DENTIST’S DRILL AND A BIG SNEEZE","task":"Close guesses count. Listen for the character and the action.","instruction":"Use sounds alone. Let the audience guess the scene. No words or gestures.","adult":false,"secret":true,"difficulty":"Hard","source":1268},{"type":"Sound check","title":"A PIRATE ON A ROLLER COASTER","task":"Close guesses count. Listen for the character and the action.","instruction":"Use sounds alone. Let the audience guess the scene. No words or gestures.","adult":false,"secret":true,"difficulty":"Hard","source":1269},{"type":"Sound check","title":"AN ELEPHANT TRYING TO WHISPER","task":"Close guesses count. Listen for the character and the action.","instruction":"Use sounds alone. Let the audience guess the scene. No words or gestures.","adult":false,"secret":true,"difficulty":"Hard","source":1270},{"type":"Sound check","title":"A DJ FIGHTING A FLY","task":"Close guesses count. Listen for the character and the action.","instruction":"Use sounds alone. Let the audience guess the scene. No words or gestures.","adult":false,"secret":true,"difficulty":"Hard","source":1271},{"type":"Sound check","title":"AN ORCHESTRA TUNING UP, THEN SNEEZING","task":"Close guesses count. Listen for the character and the action.","instruction":"Use sounds alone. Let the audience guess the scene. No words or gestures.","adult":false,"secret":true,"difficulty":"Hard","source":1272},{"type":"Sound check","title":"A GHOST TRYING TO WHISTLE","task":"Close guesses count. Listen for the character and the action.","instruction":"Use sounds alone. Let the audience guess the scene. No words or gestures.","adult":false,"secret":true,"difficulty":"Extreme","source":1273},{"type":"Sound check","title":"A CHICKEN LEARNING TO BEATBOX","task":"Close guesses count. Listen for the character and the action.","instruction":"Use sounds alone. Let the audience guess the scene. No words or gestures.","adult":false,"secret":true,"difficulty":"Extreme","source":1274},{"type":"Sound check","title":"AN OPERA SINGER ON A TRAMPOLINE","task":"Close guesses count. Listen for the character and the action.","instruction":"Use sounds alone. Let the audience guess the scene. No words or gestures.","adult":false,"secret":true,"difficulty":"Extreme","source":1275},{"type":"Forbidden Words","title":"UMBRELLA","task":"Do not say rain, wet. One slip ends the turn.","instruction":"Get someone to guess the bold answer. Avoid the banned words and any part of the answer.","adult":false,"secret":true,"difficulty":"Easy","source":1301},{"type":"Forbidden Words","title":"PIZZA","task":"Do not say cheese, slice. One slip ends the turn.","instruction":"Get someone to guess the bold answer. Avoid the banned words and any part of the answer.","adult":false,"secret":true,"difficulty":"Easy","source":1302},{"type":"Forbidden Words","title":"TOOTHBRUSH","task":"Do not say teeth, paste. One slip ends the turn.","instruction":"Get someone to guess the bold answer. Avoid the banned words and any part of the answer.","adult":false,"secret":true,"difficulty":"Easy","source":1303},{"type":"Forbidden Words","title":"BANANA","task":"Do not say yellow, fruit. One slip ends the turn.","instruction":"Get someone to guess the bold answer. Avoid the banned words and any part of the answer.","adult":false,"secret":true,"difficulty":"Easy","source":1304},{"type":"Forbidden Words","title":"PENGUIN","task":"Do not say bird, ice. One slip ends the turn.","instruction":"Get someone to guess the bold answer. Avoid the banned words and any part of the answer.","adult":false,"secret":true,"difficulty":"Easy","source":1305},{"type":"Forbidden Words","title":"BIRTHDAY","task":"Do not say cake, party. One slip ends the turn.","instruction":"Get someone to guess the bold answer. Avoid the banned words and any part of the answer.","adult":false,"secret":true,"difficulty":"Easy","source":1306},{"type":"Forbidden Words","title":"BICYCLE","task":"Do not say wheel, ride. One slip ends the turn.","instruction":"Get someone to guess the bold answer. Avoid the banned words and any part of the answer.","adult":false,"secret":true,"difficulty":"Easy","source":1307},{"type":"Forbidden Words","title":"CASTLE","task":"Do not say king, queen. One slip ends the turn.","instruction":"Get someone to guess the bold answer. Avoid the banned words and any part of the answer.","adult":false,"secret":true,"difficulty":"Easy","source":1308},{"type":"Forbidden Words","title":"KARAOKE","task":"Do not say sing, song, microphone. One slip ends the turn.","instruction":"Get someone to guess the bold answer. Avoid the banned words and any part of the answer.","adult":false,"secret":true,"difficulty":"Medium","source":1309},{"type":"Forbidden Words","title":"POPCORN","task":"Do not say cinema, butter, film. One slip ends the turn.","instruction":"Get someone to guess the bold answer. Avoid the banned words and any part of the answer.","adult":false,"secret":true,"difficulty":"Medium","source":1310},{"type":"Forbidden Words","title":"SUITCASE","task":"Do not say holiday, luggage, clothes. One slip ends the turn.","instruction":"Get someone to guess the bold answer. Avoid the banned words and any part of the answer.","adult":false,"secret":true,"difficulty":"Medium","source":1311},{"type":"Forbidden Words","title":"MERMAID","task":"Do not say fish, sea, tail. One slip ends the turn.","instruction":"Get someone to guess the bold answer. Avoid the banned words and any part of the answer.","adult":false,"secret":true,"difficulty":"Medium","source":1312},{"type":"Forbidden Words","title":"SNEEZE","task":"Do not say nose, bless, cold. One slip ends the turn.","instruction":"Get someone to guess the bold answer. Avoid the banned words and any part of the answer.","adult":false,"secret":true,"difficulty":"Medium","source":1313},{"type":"Forbidden Words","title":"PILLOW","task":"Do not say bed, head, sleep. One slip ends the turn.","instruction":"Get someone to guess the bold answer. Avoid the banned words and any part of the answer.","adult":false,"secret":true,"difficulty":"Medium","source":1314},{"type":"Forbidden Words","title":"VOLCANO","task":"Do not say lava, mountain, erupt. One slip ends the turn.","instruction":"Get someone to guess the bold answer. Avoid the banned words and any part of the answer.","adult":false,"secret":true,"difficulty":"Medium","source":1315},{"type":"Forbidden Words","title":"TELESCOPE","task":"Do not say stars, space, see. One slip ends the turn.","instruction":"Get someone to guess the bold answer. Avoid the banned words and any part of the answer.","adult":false,"secret":true,"difficulty":"Medium","source":1316},{"type":"Forbidden Words","title":"ROUNDABOUT","task":"Do not say car, circle, road, drive. One slip ends the turn.","instruction":"Get someone to guess the bold answer. Avoid the banned words and any part of the answer.","adult":false,"secret":true,"difficulty":"Hard","source":1317},{"type":"Forbidden Words","title":"MAGICIAN","task":"Do not say magic, trick, hat, rabbit. One slip ends the turn.","instruction":"Get someone to guess the bold answer. Avoid the banned words and any part of the answer.","adult":false,"secret":true,"difficulty":"Hard","source":1318},{"type":"Forbidden Words","title":"PASSWORD","task":"Do not say login, secret, computer, forget. One slip ends the turn.","instruction":"Get someone to guess the bold answer. Avoid the banned words and any part of the answer.","adult":false,"secret":true,"difficulty":"Hard","source":1319},{"type":"Forbidden Words","title":"REHEARSAL","task":"Do not say practice, show, play, actor. One slip ends the turn.","instruction":"Get someone to guess the bold answer. Avoid the banned words and any part of the answer.","adult":false,"secret":true,"difficulty":"Hard","source":1320},{"type":"Forbidden Words","title":"ESCALATOR","task":"Do not say stairs, steps, moving, shopping. One slip ends the turn.","instruction":"Get someone to guess the bold answer. Avoid the banned words and any part of the answer.","adult":false,"secret":true,"difficulty":"Hard","source":1321},{"type":"Forbidden Words","title":"SLEEPWALKING","task":"Do not say bed, night, asleep, dream, feet. One slip ends the turn.","instruction":"Get someone to guess the bold answer. Avoid the banned words and any part of the answer.","adult":false,"secret":true,"difficulty":"Hard","source":1322},{"type":"Forbidden Words","title":"SNOOZE BUTTON","task":"Do not say alarm, clock, morning, sleep, press. One slip ends the turn.","instruction":"Get someone to guess the bold answer. Avoid the banned words and any part of the answer.","adult":false,"secret":true,"difficulty":"Extreme","source":1323},{"type":"Forbidden Words","title":"AUTOCORRECT","task":"Do not say phone, spelling, text, mistake, typing. One slip ends the turn.","instruction":"Get someone to guess the bold answer. Avoid the banned words and any part of the answer.","adult":false,"secret":true,"difficulty":"Extreme","source":1324},{"type":"Forbidden Words","title":"GRAVITY","task":"Do not say fall, down, earth, force, apple. One slip ends the turn.","instruction":"Get someone to guess the bold answer. Avoid the banned words and any part of the answer.","adult":false,"secret":true,"difficulty":"Extreme","source":1325},{"type":"Silent scenes","title":"WALKING A DOG THAT DRAGS YOU","task":"No props, words or sounds. Close guesses count if both ideas are right.","instruction":"Act this out in silence. Someone must guess the action and the twist.","adult":false,"secret":true,"difficulty":"Easy","source":1326},{"type":"Silent scenes","title":"EATING BURNING HOT PIZZA","task":"No props, words or sounds. Close guesses count if both ideas are right.","instruction":"Act this out in silence. Someone must guess the action and the twist.","adult":false,"secret":true,"difficulty":"Easy","source":1327},{"type":"Silent scenes","title":"BRUSHING YOUR TEETH WITH SOAP","task":"No props, words or sounds. Close guesses count if both ideas are right.","instruction":"Act this out in silence. Someone must guess the action and the twist.","adult":false,"secret":true,"difficulty":"Easy","source":1328},{"type":"Silent scenes","title":"OPENING A SHAKEN FIZZY DRINK","task":"No props, words or sounds. Close guesses count if both ideas are right.","instruction":"Act this out in silence. Someone must guess the action and the twist.","adult":false,"secret":true,"difficulty":"Easy","source":1329},{"type":"Silent scenes","title":"PUTTING ON SHOES THAT ARE TOO SMALL","task":"No props, words or sounds. Close guesses count if both ideas are right.","instruction":"Act this out in silence. Someone must guess the action and the twist.","adult":false,"secret":true,"difficulty":"Easy","source":1330},{"type":"Silent scenes","title":"CATCHING A HUGE FISH","task":"No props, words or sounds. Close guesses count if both ideas are right.","instruction":"Act this out in silence. Someone must guess the action and the twist.","adult":false,"secret":true,"difficulty":"Easy","source":1331},{"type":"Silent scenes","title":"FLYING A KITE IN A STORM","task":"No props, words or sounds. Close guesses count if both ideas are right.","instruction":"Act this out in silence. Someone must guess the action and the twist.","adult":false,"secret":true,"difficulty":"Easy","source":1332},{"type":"Silent scenes","title":"HOLDING A BABY WHO STARTS CRYING","task":"No props, words or sounds. Close guesses count if both ideas are right.","instruction":"Act this out in silence. Someone must guess the action and the twist.","adult":false,"secret":true,"difficulty":"Easy","source":1333},{"type":"Silent scenes","title":"A BARBER CUTTING OFF TOO MUCH HAIR","task":"No props, words or sounds. Close guesses count if both ideas are right.","instruction":"Act this out in silence. Someone must guess the action and the twist.","adult":false,"secret":true,"difficulty":"Medium","source":1334},{"type":"Silent scenes","title":"A CHEF CHASING A LOBSTER","task":"No props, words or sounds. Close guesses count if both ideas are right.","instruction":"Act this out in silence. Someone must guess the action and the twist.","adult":false,"secret":true,"difficulty":"Medium","source":1335},{"type":"Silent scenes","title":"A ROBOT LEARNING BALLET","task":"No props, words or sounds. Close guesses count if both ideas are right.","instruction":"Act this out in silence. Someone must guess the action and the twist.","adult":false,"secret":true,"difficulty":"Medium","source":1336},{"type":"Silent scenes","title":"A PIRATE FINDING AN EMPTY CHEST","task":"No props, words or sounds. Close guesses count if both ideas are right.","instruction":"Act this out in silence. Someone must guess the action and the twist.","adult":false,"secret":true,"difficulty":"Medium","source":1337},{"type":"Silent scenes","title":"A VAMPIRE APPLYING SUN CREAM","task":"No props, words or sounds. Close guesses count if both ideas are right.","instruction":"Act this out in silence. Someone must guess the action and the twist.","adult":false,"secret":true,"difficulty":"Medium","source":1338},{"type":"Silent scenes","title":"A WAITER DROPPING A BIRTHDAY CAKE","task":"No props, words or sounds. Close guesses count if both ideas are right.","instruction":"Act this out in silence. Someone must guess the action and the twist.","adult":false,"secret":true,"difficulty":"Medium","source":1339},{"type":"Silent scenes","title":"A SPY HIDING BEHIND A TINY TREE","task":"No props, words or sounds. Close guesses count if both ideas are right.","instruction":"Act this out in silence. Someone must guess the action and the twist.","adult":false,"secret":true,"difficulty":"Medium","source":1340},{"type":"Silent scenes","title":"A LIFEGUARD RESCUING A RUBBER DUCK","task":"No props, words or sounds. Close guesses count if both ideas are right.","instruction":"Act this out in silence. Someone must guess the action and the twist.","adult":false,"secret":true,"difficulty":"Medium","source":1341},{"type":"Silent scenes","title":"A MAGICIAN LOSING A RABBIT","task":"No props, words or sounds. Close guesses count if both ideas are right.","instruction":"Act this out in silence. Someone must guess the action and the twist.","adult":false,"secret":true,"difficulty":"Hard","source":1342},{"type":"Silent scenes","title":"A DRUMMER FIGHTING A MOSQUITO","task":"No props, words or sounds. Close guesses count if both ideas are right.","instruction":"Act this out in silence. Someone must guess the action and the twist.","adult":false,"secret":true,"difficulty":"Hard","source":1343},{"type":"Silent scenes","title":"A GOALKEEPER SAVING A WATERMELON","task":"No props, words or sounds. Close guesses count if both ideas are right.","instruction":"Act this out in silence. Someone must guess the action and the twist.","adult":false,"secret":true,"difficulty":"Hard","source":1344},{"type":"Silent scenes","title":"A GHOST AFRAID OF THE DARK","task":"No props, words or sounds. Close guesses count if both ideas are right.","instruction":"Act this out in silence. Someone must guess the action and the twist.","adult":false,"secret":true,"difficulty":"Hard","source":1345},{"type":"Silent scenes","title":"AN ASTRONAUT TRYING TO EAT SOUP","task":"No props, words or sounds. Close guesses count if both ideas are right.","instruction":"Act this out in silence. Someone must guess the action and the twist.","adult":false,"secret":true,"difficulty":"Hard","source":1346},{"type":"Silent scenes","title":"A DENTIST WORKING ON A CROCODILE","task":"No props, words or sounds. Close guesses count if both ideas are right.","instruction":"Act this out in silence. Someone must guess the action and the twist.","adult":false,"secret":true,"difficulty":"Hard","source":1347},{"type":"Silent scenes","title":"A SUPERHERO IRONING A CAPE","task":"No props, words or sounds. Close guesses count if both ideas are right.","instruction":"Act this out in silence. Someone must guess the action and the twist.","adult":false,"secret":true,"difficulty":"Extreme","source":1348},{"type":"Silent scenes","title":"A WIZARD RETURNING A FAULTY WAND","task":"No props, words or sounds. Close guesses count if both ideas are right.","instruction":"Act this out in silence. Someone must guess the action and the twist.","adult":false,"secret":true,"difficulty":"Extreme","source":1349},{"type":"Silent scenes","title":"A DETECTIVE QUESTIONING A MIRROR","task":"No props, words or sounds. Close guesses count if both ideas are right.","instruction":"Act this out in silence. Someone must guess the action and the twist.","adult":false,"secret":true,"difficulty":"Extreme","source":1350},{"type":"Tiny clues","title":"GIRAFFE","task":"No parts of the answer or gestures. A longer word ends the turn.","instruction":"Get the group to guess this using only one-syllable words.","adult":false,"secret":true,"difficulty":"Easy","source":1351},{"type":"Tiny clues","title":"SNOWMAN","task":"No parts of the answer or gestures. A longer word ends the turn.","instruction":"Get the group to guess this using only one-syllable words.","adult":false,"secret":true,"difficulty":"Easy","source":1352},{"type":"Tiny clues","title":"PANCAKE","task":"No parts of the answer or gestures. A longer word ends the turn.","instruction":"Get the group to guess this using only one-syllable words.","adult":false,"secret":true,"difficulty":"Easy","source":1353},{"type":"Tiny clues","title":"RABBIT","task":"No parts of the answer or gestures. A longer word ends the turn.","instruction":"Get the group to guess this using only one-syllable words.","adult":false,"secret":true,"difficulty":"Easy","source":1354},{"type":"Tiny clues","title":"RAINBOW","task":"No parts of the answer or gestures. A longer word ends the turn.","instruction":"Get the group to guess this using only one-syllable words.","adult":false,"secret":true,"difficulty":"Easy","source":1355},{"type":"Tiny clues","title":"FOOTBALL","task":"No parts of the answer or gestures. A longer word ends the turn.","instruction":"Get the group to guess this using only one-syllable words.","adult":false,"secret":true,"difficulty":"Easy","source":1356},{"type":"Tiny clues","title":"SPIDER","task":"No parts of the answer or gestures. A longer word ends the turn.","instruction":"Get the group to guess this using only one-syllable words.","adult":false,"secret":true,"difficulty":"Easy","source":1357},{"type":"Tiny clues","title":"POPSTAR","task":"No parts of the answer or gestures. A longer word ends the turn.","instruction":"Get the group to guess this using only one-syllable words.","adult":false,"secret":true,"difficulty":"Easy","source":1358},{"type":"Tiny clues","title":"ASTRONAUT","task":"No parts of the answer or gestures. A longer word ends the turn.","instruction":"Get the group to guess this using only one-syllable words.","adult":false,"secret":true,"difficulty":"Medium","source":1359},{"type":"Tiny clues","title":"BACKPACK","task":"No parts of the answer or gestures. A longer word ends the turn.","instruction":"Get the group to guess this using only one-syllable words.","adult":false,"secret":true,"difficulty":"Medium","source":1360},{"type":"Tiny clues","title":"MERMAID COSTUME","task":"No parts of the answer or gestures. A longer word ends the turn.","instruction":"Get the group to guess this using only one-syllable words.","adult":false,"secret":true,"difficulty":"Medium","source":1361},{"type":"Tiny clues","title":"WASHING MACHINE","task":"No parts of the answer or gestures. A longer word ends the turn.","instruction":"Get the group to guess this using only one-syllable words.","adult":false,"secret":true,"difficulty":"Medium","source":1362},{"type":"Tiny clues","title":"ROLLER SKATES","task":"No parts of the answer or gestures. A longer word ends the turn.","instruction":"Get the group to guess this using only one-syllable words.","adult":false,"secret":true,"difficulty":"Medium","source":1363},{"type":"Tiny clues","title":"SANDCASTLE","task":"No parts of the answer or gestures. A longer word ends the turn.","instruction":"Get the group to guess this using only one-syllable words.","adult":false,"secret":true,"difficulty":"Medium","source":1364},{"type":"Tiny clues","title":"FIRE ENGINE","task":"No parts of the answer or gestures. A longer word ends the turn.","instruction":"Get the group to guess this using only one-syllable words.","adult":false,"secret":true,"difficulty":"Medium","source":1365},{"type":"Tiny clues","title":"TOFFEE APPLE","task":"No parts of the answer or gestures. A longer word ends the turn.","instruction":"Get the group to guess this using only one-syllable words.","adult":false,"secret":true,"difficulty":"Medium","source":1366},{"type":"Tiny clues","title":"SURPRISE PARTY","task":"No parts of the answer or gestures. A longer word ends the turn.","instruction":"Get the group to guess this using only one-syllable words.","adult":false,"secret":true,"difficulty":"Hard","source":1367},{"type":"Tiny clues","title":"VENDING MACHINE","task":"No parts of the answer or gestures. A longer word ends the turn.","instruction":"Get the group to guess this using only one-syllable words.","adult":false,"secret":true,"difficulty":"Hard","source":1368},{"type":"Tiny clues","title":"ESCAPE ROOM","task":"No parts of the answer or gestures. A longer word ends the turn.","instruction":"Get the group to guess this using only one-syllable words.","adult":false,"secret":true,"difficulty":"Hard","source":1369},{"type":"Tiny clues","title":"HAUNTED HOTEL","task":"No parts of the answer or gestures. A longer word ends the turn.","instruction":"Get the group to guess this using only one-syllable words.","adult":false,"secret":true,"difficulty":"Hard","source":1370},{"type":"Tiny clues","title":"TALENT SHOW","task":"No parts of the answer or gestures. A longer word ends the turn.","instruction":"Get the group to guess this using only one-syllable words.","adult":false,"secret":true,"difficulty":"Hard","source":1371},{"type":"Tiny clues","title":"UNDERCOVER DETECTIVE","task":"No parts of the answer or gestures. A longer word ends the turn.","instruction":"Get the group to guess this using only one-syllable words.","adult":false,"secret":true,"difficulty":"Hard","source":1372},{"type":"Tiny clues","title":"TIME TRAVEL","task":"No parts of the answer or gestures. A longer word ends the turn.","instruction":"Get the group to guess this using only one-syllable words.","adult":false,"secret":true,"difficulty":"Extreme","source":1373},{"type":"Tiny clues","title":"REALITY TELEVISION","task":"No parts of the answer or gestures. A longer word ends the turn.","instruction":"Get the group to guess this using only one-syllable words.","adult":false,"secret":true,"difficulty":"Extreme","source":1374},{"type":"Tiny clues","title":"SELF-CHECKOUT","task":"No parts of the answer or gestures. A longer word ends the turn.","instruction":"Get the group to guess this using only one-syllable words.","adult":false,"secret":true,"difficulty":"Extreme","source":1375},{"type":"Act It Out","title":"ANIMAL NOISES","task":"Use a different animal each time.","instruction":"Name an animal, then imitate its call. Do this five times.","adult":false,"secret":false,"difficulty":"Easy","source":1379},{"type":"Act It Out","title":"TINY TALE","task":"Tell a story using the words moon, biscuit and shoe.","instruction":"Improvise a tiny story using all three words.","adult":false,"secret":false,"difficulty":"Easy","source":1382},{"type":"Act It Out","title":"CLAP ON THREES","task":"Count from 1 to 20. Clap instead of saying 3, 6, 9, 12, 15 or 18.","instruction":"Perform a counting routine. Clap instead of saying 3, 6, 9 and so on.","adult":false,"secret":false,"difficulty":"Medium","source":1391},{"type":"Scenes from a Hat","title":"Pack a bag for a penguin. Explain one thing you put in.","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Easy","source":20},{"type":"Scenes from a Hat","title":"Welcome tourists to your made-up country. Warn them about one strange law.","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Extreme","source":60},{"type":"Scenes from a Hat","title":"Bad hiding places in a horror film","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Medium","source":100},{"type":"Scenes from a Hat","title":"A film villain makes a complaint about the plot","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Extreme","source":120},{"type":"Scenes from a Hat","title":"Songs you should never play at a wedding","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Medium","source":160},{"type":"Scenes from a Hat","title":"Invent a festival and two acts that fit its theme","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Extreme","source":180},{"type":"Scenes from a Hat","title":"Excuses for missing an open goal","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Medium","source":220},{"type":"Scenes from a Hat","title":"Invent a sport and explain how to get sent off","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Extreme","source":240},{"type":"Scenes from a Hat","title":"Invent a disgusting ice cream and give it a posh name","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Extreme","source":300},{"type":"Scenes from a Hat","title":"Things an alien might mistake for food","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Medium","source":340},{"type":"Scenes from a Hat","title":"Describe a kitchen gadget in five words. Let the group guess it.","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Extreme","source":360},{"type":"Scenes from a Hat","title":"Things a giant could use as a spoon","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Easy","source":380},{"type":"Scenes from a Hat","title":"Bad places to sneeze","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Medium","source":382},{"type":"Scenes from a Hat","title":"Things a pirate might collect","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Medium","source":383},{"type":"Scenes from a Hat","title":"Things that might scare a ghost","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Medium","source":388},{"type":"Scenes from a Hat","title":"Useless gifts for a fish","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Medium","source":390},{"type":"Scenes from a Hat","title":"Reasons a robot might cry","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Medium","source":391},{"type":"Scenes from a Hat","title":"Bad names for a pet snake","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Medium","source":392},{"type":"Scenes from a Hat","title":"Things a penguin might order","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Medium","source":398},{"type":"Scenes from a Hat","title":"Sounds that would wake a dragon","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Medium","source":399},{"type":"Scenes from a Hat","title":"Jobs a snowman couldn't do","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Hard","source":401},{"type":"Scenes from a Hat","title":"Ridiculous reasons to call a plumber","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Hard","source":403},{"type":"Scenes from a Hat","title":"Things a vampire would leave a bad review for","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Hard","source":404},{"type":"Scenes from a Hat","title":"Terrible prizes for a spelling bee","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Hard","source":405},{"type":"Scenes from a Hat","title":"Things that could replace a steering wheel","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Hard","source":406},{"type":"Scenes from a Hat","title":"Things that would confuse a time traveller","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Hard","source":407},{"type":"Scenes from a Hat","title":"Excuses for bringing a goat to work","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Hard","source":408},{"type":"Scenes from a Hat","title":"Things a detective might find in a cake","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Hard","source":409},{"type":"Scenes from a Hat","title":"Things that would make a terrible pillow","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Hard","source":410},{"type":"Scenes from a Hat","title":"Products nobody wants inflatable","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Hard","source":412},{"type":"Scenes from a Hat","title":"Things a wizard might need a refund for","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Hard","source":413},{"type":"Scenes from a Hat","title":"Things a ghost would complain about","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Hard","source":415},{"type":"Scenes from a Hat","title":"Things to say at both a funeral and a job interview","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Extreme","source":416},{"type":"Scenes from a Hat","title":"New sports involving a spoon and a hat","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Extreme","source":417},{"type":"Scenes from a Hat","title":"Fish-themed names for hair salons","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Extreme","source":418},{"type":"Scenes from a Hat","title":"Things a fridge and a teacher might both say","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Extreme","source":419},{"type":"Scenes from a Hat","title":"You sank a boat. Apologise in exactly four words.","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Extreme","source":420},{"type":"Scenes from a Hat","title":"Excuses for missing homework","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Medium","source":446},{"type":"Scenes from a Hat","title":"Reasons to pretend you’re asleep","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Medium","source":460},{"type":"Scenes from a Hat","title":"Reasons your neighbour is dressed as a wizard","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Hard","source":475},{"type":"Scenes from a Hat","title":"In six words, blame your toaster for making you late.","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Extreme","source":480},{"type":"Scenes from a Hat","title":"Texts you’d hate to send to your boss","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Medium","source":520},{"type":"Scenes from a Hat","title":"Terrible ideas for an amateur tutorial","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Hard","source":530},{"type":"Scenes from a Hat","title":"New names for a family group chat after a scandal","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Hard","source":535},{"type":"Scenes from a Hat","title":"Pitch an app nobody needs in exactly five words","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Extreme","source":540},{"type":"Scenes from a Hat","title":"Playground rules adults would hate","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Medium","source":580},{"type":"Scenes from a Hat","title":"Explain an old gadget without saying what it does","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Extreme","source":600},{"type":"Scenes from a Hat","title":"Animals you’d hate to share a lift with","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Medium","source":640},{"type":"Scenes from a Hat","title":"Match an animal to a job and explain your choice","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Extreme","source":660},{"type":"Scenes from a Hat","title":"Useless rewards for beating a boss","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Medium","source":700},{"type":"Scenes from a Hat","title":"Invent a final boss and its embarrassing weakness","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Extreme","source":720},{"type":"Scenes from a Hat","title":"Bad excuses for returning a sofa","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Medium","source":760},{"type":"Scenes from a Hat","title":"Sell a useless object. Give it a fancy name and a price.","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Extreme","source":780},{"type":"Scenes from a Hat","title":"Make a four-word headline using just one initial","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Extreme","source":840},{"type":"Scenes from a Hat","title":"Things to do with a million pounds","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Easy","source":848},{"type":"Scenes from a Hat","title":"Things you'd change about school","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Easy","source":852},{"type":"Scenes from a Hat","title":"Things to do if you could fly","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Easy","source":853},{"type":"Scenes from a Hat","title":"Things that should be free","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Easy","source":856},{"type":"Scenes from a Hat","title":"Things to teach an alien","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Easy","source":859},{"type":"Scenes from a Hat","title":"Rules for a new country","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Medium","source":861},{"type":"Scenes from a Hat","title":"Names for a superhero","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Medium","source":862},{"type":"Scenes from a Hat","title":"Things to ask your future self","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Medium","source":863},{"type":"Scenes from a Hat","title":"Things to do if you were invisible","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Medium","source":864},{"type":"Scenes from a Hat","title":"Things to ask a talking dog","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Medium","source":866},{"type":"Scenes from a Hat","title":"Ways to entertain a bored king","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Medium","source":867},{"type":"Scenes from a Hat","title":"Things that should be Olympic sports","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Medium","source":870},{"type":"Scenes from a Hat","title":"Inventions to make mornings easier","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Medium","source":871},{"type":"Scenes from a Hat","title":"Names for a floating city","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Medium","source":872},{"type":"Scenes from a Hat","title":"Things to do if gravity stopped","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Medium","source":873},{"type":"Scenes from a Hat","title":"Things a mermaid might own","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Medium","source":874},{"type":"Scenes from a Hat","title":"Questions for a time traveller","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Medium","source":875},{"type":"Scenes from a Hat","title":"Things you'd put in a museum of yourself","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Medium","source":876},{"type":"Scenes from a Hat","title":"Things to sell on the Moon","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Medium","source":879},{"type":"Scenes from a Hat","title":"Things a snowman would buy in summer","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Medium","source":880},{"type":"Scenes from a Hat","title":"Useless superpowers","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Hard","source":881},{"type":"Scenes from a Hat","title":"Things to pack for a trip to the past","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Hard","source":882},{"type":"Scenes from a Hat","title":"Laws for a city run by cats","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Hard","source":883},{"type":"Scenes from a Hat","title":"Things to say to your clone","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Hard","source":884},{"type":"Scenes from a Hat","title":"Jobs for retired superheroes","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Hard","source":885},{"type":"Scenes from a Hat","title":"Names for a restaurant in space","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Hard","source":886},{"type":"Scenes from a Hat","title":"Products for people with three arms","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Hard","source":887},{"type":"Scenes from a Hat","title":"Things a genie might wish for","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Hard","source":888},{"type":"Scenes from a Hat","title":"New holidays and their traditions","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Hard","source":890},{"type":"Scenes from a Hat","title":"Ideas for an underwater theme park","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Hard","source":891},{"type":"Scenes from a Hat","title":"Names for a band of ghosts","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Hard","source":892},{"type":"Scenes from a Hat","title":"Games to play in zero gravity","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Hard","source":894},{"type":"Scenes from a Hat","title":"Birthday gifts that would get you uninvited","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Hard","source":895},{"type":"Scenes from a Hat","title":"Two-word horror stories","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Extreme","source":896},{"type":"Scenes from a Hat","title":"Show off a superpower. Then reveal the annoying side effect.","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Extreme","source":897},{"type":"Scenes from a Hat","title":"Rhyming names for imaginary countries","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Extreme","source":898},{"type":"Scenes from a Hat","title":"New inventions combining two kitchen utensils","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Extreme","source":899},{"type":"Scenes from a Hat","title":"Introduce yourself as a superhero. Admit one thing you can’t fix.","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":false,"secret":false,"difficulty":"Extreme","source":900},{"type":"Scenes from a Hat","title":"Things a DJ would hate to hear","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Easy","source":913},{"type":"Scenes from a Hat","title":"Things people say in a nightclub queue","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Easy","source":917},{"type":"Scenes from a Hat","title":"Things people text after midnight","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":921},{"type":"Scenes from a Hat","title":"Things a bouncer hears","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":924},{"type":"Scenes from a Hat","title":"Reasons to abandon a dance floor","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":925},{"type":"Scenes from a Hat","title":"Ways a hen do can go wrong","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":926},{"type":"Scenes from a Hat","title":"Things people argue about in a kebab shop","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":927},{"type":"Scenes from a Hat","title":"Things people pretend to know at a wine tasting","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":928},{"type":"Scenes from a Hat","title":"Ways to dodge buying a round","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":932},{"type":"Scenes from a Hat","title":"Excuses for leaving before the bill","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":933},{"type":"Scenes from a Hat","title":"Reasons your mates lost you","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":935},{"type":"Scenes from a Hat","title":"Ways to ruin a pub quiz","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":937},{"type":"Scenes from a Hat","title":"Things you hope aren't on camera","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":938},{"type":"Scenes from a Hat","title":"Reasons a DJ might refuse your request","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":940},{"type":"Scenes from a Hat","title":"Fake names for expensive cocktails","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":942},{"type":"Scenes from a Hat","title":"Things to tell a taxi driver instead of your address","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":944},{"type":"Scenes from a Hat","title":"Unlikely things to bring home from a club","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":945},{"type":"Scenes from a Hat","title":"Reasons to wake up in fancy dress","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":946},{"type":"Scenes from a Hat","title":"Things you might take home by mistake after a party","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":947},{"type":"Scenes from a Hat","title":"Things learned from a blurry receipt","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":948},{"type":"Scenes from a Hat","title":"Excuses for being in the wrong group photo","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":949},{"type":"Scenes from a Hat","title":"Things you regret saying to the DJ","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":950},{"type":"Scenes from a Hat","title":"Things that would get a wedding DJ fired","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":951},{"type":"Scenes from a Hat","title":"Ruin a wedding toast in just five words.","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":952},{"type":"Scenes from a Hat","title":"Things a bartender could write in a memoir","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":953},{"type":"Scenes from a Hat","title":"Signs your date owns the pub","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":954},{"type":"Scenes from a Hat","title":"Names for pubs run by exes","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":955},{"type":"Scenes from a Hat","title":"Say one line that fits both a nightclub and a library.","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Extreme","source":958},{"type":"Scenes from a Hat","title":"Rhyming excuses for missing last orders","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Extreme","source":959},{"type":"Scenes from a Hat","title":"Invent a cocktail named after a bad decision and list two ingredients","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Extreme","source":960},{"type":"Scenes from a Hat","title":"Excuses for cancelling a date","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Easy","source":965},{"type":"Scenes from a Hat","title":"Things people brag about","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Easy","source":979},{"type":"Scenes from a Hat","title":"Things never to say to the in-laws","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":981},{"type":"Scenes from a Hat","title":"Reasons to sneak out of a date","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":985},{"type":"Scenes from a Hat","title":"Things you dread hearing on speakerphone","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":986},{"type":"Scenes from a Hat","title":"Signs a date is secretly an interview","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":991},{"type":"Scenes from a Hat","title":"Texts that deserve no reply","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":992},{"type":"Scenes from a Hat","title":"Things you shouldn't compare your partner to","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":994},{"type":"Scenes from a Hat","title":"Things that make you mute a partner's family chat","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":996},{"type":"Scenes from a Hat","title":"Things a terrible wingman says","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":997},{"type":"Scenes from a Hat","title":"Ways to make a proposal uncomfortable","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":998},{"type":"Scenes from a Hat","title":"Reasons to fake a phone call","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":999},{"type":"Scenes from a Hat","title":"Things to avoid saying after a first kiss","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1002},{"type":"Scenes from a Hat","title":"Belongings that suggest a secret life","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1003},{"type":"Scenes from a Hat","title":"Phrases that mean you're about to be dumped","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1004},{"type":"Scenes from a Hat","title":"Petty reasons to get the ick","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1005},{"type":"Scenes from a Hat","title":"Ways to ruin a couples massage","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1006},{"type":"Scenes from a Hat","title":"Questions that make dinner with an ex worse","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1007},{"type":"Scenes from a Hat","title":"Clues your date brought a parent along","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1009},{"type":"Scenes from a Hat","title":"Unromantic uses for a wedding ring","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1010},{"type":"Scenes from a Hat","title":"Compliments that insult your date's family","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1011},{"type":"Scenes from a Hat","title":"Reasons to leave before the starters arrive","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1012},{"type":"Scenes from a Hat","title":"Things a terrible relationship coach might advise","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1013},{"type":"Scenes from a Hat","title":"Uncomfortable honeymoon discoveries","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1014},{"type":"Scenes from a Hat","title":"Excuses for forgetting your own wedding","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1015},{"type":"Scenes from a Hat","title":"Breakup lines involving a kitchen appliance","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Extreme","source":1016},{"type":"Scenes from a Hat","title":"Read out a dating profile in exactly four words.","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Extreme","source":1017},{"type":"Scenes from a Hat","title":"Say one line that fits a first date and a house viewing.","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Extreme","source":1018},{"type":"Scenes from a Hat","title":"Marriage vows with a built-in loophole","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Extreme","source":1019},{"type":"Scenes from a Hat","title":"Write a five-word dating bio for a villain","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Extreme","source":1020},{"type":"Scenes from a Hat","title":"Things to avoid saying at work","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Easy","source":1031},{"type":"Scenes from a Hat","title":"Things you'd hate to shout in public","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Easy","source":1032},{"type":"Scenes from a Hat","title":"Things you shouldn't put in a work email","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Easy","source":1039},{"type":"Scenes from a Hat","title":"Things that sound rude but aren't","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":1041},{"type":"Scenes from a Hat","title":"Things you shouldn't say in a lift","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":1044},{"type":"Scenes from a Hat","title":"Embarrassing autocorrect disasters","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":1045},{"type":"Scenes from a Hat","title":"Things that should stay in the group chat","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":1048},{"type":"Scenes from a Hat","title":"Things you'd hate to hear through a bedroom wall","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":1051},{"type":"Scenes from a Hat","title":"Questions to avoid asking your boss","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":1053},{"type":"Scenes from a Hat","title":"Things you'd hate to see on a shared screen","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":1054},{"type":"Scenes from a Hat","title":"Things that sound suspicious when whispered","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":1055},{"type":"Scenes from a Hat","title":"Tattoos that age badly","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":1057},{"type":"Scenes from a Hat","title":"Things not to say at a nudist beach","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":1058},{"type":"Scenes from a Hat","title":"Things that ruin a sexy voice note","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":1059},{"type":"Scenes from a Hat","title":"Things a smart speaker should never repeat","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":1060},{"type":"Scenes from a Hat","title":"Say one line that works both in bed and at the gym.","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1061},{"type":"Scenes from a Hat","title":"Names for an adult shop","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1062},{"type":"Scenes from a Hat","title":"Things you shouldn't shout during a massage","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1063},{"type":"Scenes from a Hat","title":"Terrible names for intimate products","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1064},{"type":"Scenes from a Hat","title":"Things that sound filthy in a cooking show","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1065},{"type":"Scenes from a Hat","title":"Excuses for accidentally liking a revealing photo","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1066},{"type":"Scenes from a Hat","title":"Awful things to hear at a waxing salon","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1068},{"type":"Scenes from a Hat","title":"Things that sound wrong in a hotel corridor","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1069},{"type":"Scenes from a Hat","title":"Ways to make a hot tub awkward","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1070},{"type":"Scenes from a Hat","title":"Things that sound suggestive at a DIY shop","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1071},{"type":"Scenes from a Hat","title":"Things to whisper to ruin a romantic moment","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1072},{"type":"Scenes from a Hat","title":"Inappropriate names for a yoga pose","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1073},{"type":"Scenes from a Hat","title":"Pick the least sexy safe word you can. Say it in a sultry voice.","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1074},{"type":"Scenes from a Hat","title":"Terrible first lines for a best man’s speech","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1075},{"type":"Scenes from a Hat","title":"Double entendres involving fruit","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Extreme","source":1076},{"type":"Scenes from a Hat","title":"Say one line that works both in the bedroom and at an MOT test.","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Extreme","source":1077},{"type":"Scenes from a Hat","title":"Innuendos involving garden tools","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Extreme","source":1078},{"type":"Scenes from a Hat","title":"Three-word phrases that ruin pillow talk","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Extreme","source":1079},{"type":"Scenes from a Hat","title":"Things you do when the boss leaves","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":1103},{"type":"Scenes from a Hat","title":"Things you pretend to understand","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":1105},{"type":"Scenes from a Hat","title":"Things you pretend you've read","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":1112},{"type":"Scenes from a Hat","title":"Things you do when the camera is off","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":1113},{"type":"Scenes from a Hat","title":"Small lies that save you effort","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":1115},{"type":"Scenes from a Hat","title":"Things you say you bought for someone else","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":1118},{"type":"Scenes from a Hat","title":"Excuses for watching one more episode","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":1120},{"type":"Scenes from a Hat","title":"Things you could blame on the dog","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1121},{"type":"Scenes from a Hat","title":"Things you do to seem busy at work","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1125},{"type":"Scenes from a Hat","title":"Things you'd hate your smart speaker to repeat","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1126},{"type":"Scenes from a Hat","title":"Embarrassing things to have on a loyalty card","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1127},{"type":"Scenes from a Hat","title":"Things you'd hate your bank statement to say aloud","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1133},{"type":"Scenes from a Hat","title":"Things people pretend are self-care","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1134},{"type":"Scenes from a Hat","title":"Things you would do for the last biscuit","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1135},{"type":"Scenes from a Hat","title":"Guilty pleasures disguised as job titles","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Extreme","source":1136},{"type":"Scenes from a Hat","title":"Embarrassing hobbies described in corporate jargon","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Extreme","source":1137},{"type":"Scenes from a Hat","title":"Fake health benefits of your favourite junk foods","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Extreme","source":1138},{"type":"Scenes from a Hat","title":"Excuses for buying two of something useless","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Extreme","source":1139},{"type":"Scenes from a Hat","title":"Things to do on your last day on Earth","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Easy","source":1159},{"type":"Scenes from a Hat","title":"Bad songs for a funeral","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":1161},{"type":"Scenes from a Hat","title":"Things you'd hate on your gravestone","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":1162},{"type":"Scenes from a Hat","title":"Things to say at the gates of hell","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":1163},{"type":"Scenes from a Hat","title":"Reasons a ghost might get evicted","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":1166},{"type":"Scenes from a Hat","title":"Things a zombie would complain about","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":1167},{"type":"Scenes from a Hat","title":"Terrible last words","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":1168},{"type":"Scenes from a Hat","title":"Reasons to fake your own funeral in a film","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":1169},{"type":"Scenes from a Hat","title":"Reasons to be turned away from heaven","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":1171},{"type":"Scenes from a Hat","title":"Things a grim reaper might say on a date","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":1172},{"type":"Scenes from a Hat","title":"Inappropriate funeral outfits","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":1173},{"type":"Scenes from a Hat","title":"Things to ask a skeleton","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":1175},{"type":"Scenes from a Hat","title":"Things a demon would take on holiday","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":1177},{"type":"Scenes from a Hat","title":"Jobs that would be easier as a ghost","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":1178},{"type":"Scenes from a Hat","title":"Things you'd sell your soul for","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":1179},{"type":"Scenes from a Hat","title":"Reasons to fire a guardian angel","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Medium","source":1180},{"type":"Scenes from a Hat","title":"You’re a ghost. Claim a work expense and explain why you need it.","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1181},{"type":"Scenes from a Hat","title":"Things to leave your enemy in a will","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1184},{"type":"Scenes from a Hat","title":"Things you'd hate to hear at your own wake","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1185},{"type":"Scenes from a Hat","title":"Reasons to complain about reincarnation","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1186},{"type":"Scenes from a Hat","title":"Awful prizes in an afterlife raffle","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1187},{"type":"Scenes from a Hat","title":"Dating red flags in a vampire","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1188},{"type":"Scenes from a Hat","title":"Things to include in hell's welcome pack","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1189},{"type":"Scenes from a Hat","title":"Things that could make a zombie lose its appetite","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1190},{"type":"Scenes from a Hat","title":"Things a psychic should never predict at a wedding","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1191},{"type":"Scenes from a Hat","title":"Reasons to demand a refund from a medium","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1192},{"type":"Scenes from a Hat","title":"Places a ghost would hate to be trapped","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1193},{"type":"Scenes from a Hat","title":"Ways to upset a haunted doll","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1194},{"type":"Scenes from a Hat","title":"Reviews of terrible trips to the underworld","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Hard","source":1195},{"type":"Scenes from a Hat","title":"Epitaphs that sound like restaurant reviews","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Extreme","source":1196},{"type":"Scenes from a Hat","title":"Job adverts for the underworld in five words","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Extreme","source":1197},{"type":"Scenes from a Hat","title":"Say one line that fits both a funeral and a roast dinner.","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Extreme","source":1198},{"type":"Scenes from a Hat","title":"Rhyming slogans for haunted businesses","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Extreme","source":1199},{"type":"Scenes from a Hat","title":"Write a four-word warning for a haunted object","task":"Give one example in character. Let the next player try a different take if they want.","instruction":"Make up a short line or act out the idea. Use fictional people and situations.","adult":true,"secret":false,"difficulty":"Extreme","source":1200},{"type":"Scenes from a Hat","title":"Terrible names for a pet spider","task":"Give the group one short example.","instruction":"Make it up on the spot.","adult":false,"secret":false,"difficulty":"Medium","source":400},{"type":"Act It Out","title":"Clap, tap, tap, clap, snap, clap","task":"Perform the rhythm twice, then ask the group to copy it.","instruction":"Lead the room in a rhythm.","adult":false,"secret":false,"difficulty":"Medium","source":1285},{"type":"Scenes from a Hat","title":"Bad places to propose","task":"Give the group one short example.","instruction":"Make it up on the spot.","adult":true,"secret":false,"difficulty":"Easy","source":975},{"type":"Scenes from a Hat","title":"Reveal a villain’s embarrassing secret in six words.","task":"Give the group one short example.","instruction":"Make it up on the spot.","adult":true,"secret":false,"difficulty":"Extreme","source":1080},{"type":"Questions Only","title":"Two burglars have picked the same house","task":"","instruction":"Speak only in questions. Keep the scene moving. If you slip, jump straight back in.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"Questions Only","title":"A customer wants a refund for an invisible coat","task":"","instruction":"Speak only in questions. Keep the scene moving. If you slip, jump straight back in.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"Questions Only","title":"Two astronauts have lost Earth","task":"","instruction":"Speak only in questions. Keep the scene moving. If you slip, jump straight back in.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"Questions Only","title":"The wrong couple arrive at a wedding rehearsal","task":"","instruction":"Speak only in questions. Keep the scene moving. If you slip, jump straight back in.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"Questions Only","title":"A dentist recognises an old rival","task":"","instruction":"Speak only in questions. Keep the scene moving. If you slip, jump straight back in.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"Questions Only","title":"You both claim the last seat on the train","task":"","instruction":"Speak only in questions. Keep the scene moving. If you slip, jump straight back in.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"Questions Only","title":"An airport detective inspects a talking suitcase","task":"","instruction":"Speak only in questions. Keep the scene moving. If you slip, jump straight back in.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"Questions Only","title":"A babysitter interviews the baby","task":"","instruction":"Speak only in questions. Keep the scene moving. If you slip, jump straight back in.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"Sound Effects","title":"A chef deep-fries a Christmas dinner","task":"","instruction":"The lead acts the scene. The partner makes all the sound effects. React to each new noise.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"Sound Effects","title":"A pilot lands in a swimming pool","task":"","instruction":"The lead acts the scene. The partner makes all the sound effects. React to each new noise.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"Sound Effects","title":"A dog walker loses control of six leads","task":"","instruction":"The lead acts the scene. The partner makes all the sound effects. React to each new noise.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"Sound Effects","title":"A magician starts a faulty lawnmower","task":"","instruction":"The lead acts the scene. The partner makes all the sound effects. React to each new noise.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"Sound Effects","title":"A knight sneaks past a sleeping dragon","task":"","instruction":"The lead acts the scene. The partner makes all the sound effects. React to each new noise.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"Sound Effects","title":"A driver takes an ancient car through a car wash","task":"","instruction":"The lead acts the scene. The partner makes all the sound effects. React to each new noise.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"Sound Effects","title":"A hairdresser tries a new machine","task":"","instruction":"The lead acts the scene. The partner makes all the sound effects. React to each new noise.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"Sound Effects","title":"A tour guide opens a haunted wardrobe","task":"","instruction":"The lead acts the scene. The partner makes all the sound effects. React to each new noise.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"Switch It Up","title":"Returning a haunted toaster","task":"","instruction":"Act together. Keep the same story going and change style whenever a new cue appears.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"Switch It Up","title":"Winning a prize nobody wants","task":"","instruction":"Act together. Keep the same story going and change style whenever a new cue appears.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"Switch It Up","title":"A first driving lesson on the Moon","task":"","instruction":"Act together. Keep the same story going and change style whenever a new cue appears.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"Switch It Up","title":"A job interview at a zoo","task":"","instruction":"Act together. Keep the same story going and change style whenever a new cue appears.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"Switch It Up","title":"Two neighbours try to assemble a shed","task":"","instruction":"Act together. Keep the same story going and change style whenever a new cue appears.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"Switch It Up","title":"A wedding photographer loses the camera","task":"","instruction":"Act together. Keep the same story going and change style whenever a new cue appears.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"Switch It Up","title":"A lifeguard interviews a mermaid","task":"","instruction":"Act together. Keep the same story going and change style whenever a new cue appears.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"Switch It Up","title":"A detective questions a talking plant","task":"","instruction":"Act together. Keep the same story going and change style whenever a new cue appears.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"One Word at a Time","title":"How we accidentally bought a zoo","task":"","instruction":"Build one story together. Alternate after each word. Keep going until the timer ends.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"One Word at a Time","title":"Why we were late for work","task":"","instruction":"Build one story together. Alternate after each word. Keep going until the timer ends.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"One Word at a Time","title":"Our apology for ruining a wedding","task":"","instruction":"Build one story together. Alternate after each word. Keep going until the timer ends.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"One Word at a Time","title":"An emergency message from the moon","task":"","instruction":"Build one story together. Alternate after each word. Keep going until the timer ends.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"One Word at a Time","title":"A recipe for the worst sandwich","task":"","instruction":"Build one story together. Alternate after each word. Keep going until the timer ends.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"One Word at a Time","title":"How the school disappeared","task":"","instruction":"Build one story together. Alternate after each word. Keep going until the timer ends.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"One Word at a Time","title":"The day we met our future selves","task":"","instruction":"Build one story together. Alternate after each word. Keep going until the timer ends.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"One Word at a Time","title":"A speech for a prize we did not deserve","task":"","instruction":"Build one story together. Alternate after each word. Keep going until the timer ends.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"Press Conference","title":"An astronaut who took a chicken into space","task":"","instruction":"The guest must look away. The reporter reads the secret, then asks leading questions without naming it. The guest answers in character and guesses the secret.","adult":false,"secret":true,"difficulty":"Medium","source":0},{"type":"Press Conference","title":"A mayor who outlawed Mondays","task":"","instruction":"The guest must look away. The reporter reads the secret, then asks leading questions without naming it. The guest answers in character and guesses the secret.","adult":false,"secret":true,"difficulty":"Medium","source":0},{"type":"Press Conference","title":"A chef who set fire to an ice cube","task":"","instruction":"The guest must look away. The reporter reads the secret, then asks leading questions without naming it. The guest answers in character and guesses the secret.","adult":false,"secret":true,"difficulty":"Medium","source":0},{"type":"Press Conference","title":"A goalkeeper who fell asleep during a penalty","task":"","instruction":"The guest must look away. The reporter reads the secret, then asks leading questions without naming it. The guest answers in character and guesses the secret.","adult":false,"secret":true,"difficulty":"Medium","source":0},{"type":"Press Conference","title":"A magician who made the audience disappear","task":"","instruction":"The guest must look away. The reporter reads the secret, then asks leading questions without naming it. The guest answers in character and guesses the secret.","adult":false,"secret":true,"difficulty":"Medium","source":0},{"type":"Press Conference","title":"A singer who lost their voice on stage","task":"","instruction":"The guest must look away. The reporter reads the secret, then asks leading questions without naming it. The guest answers in character and guesses the secret.","adult":false,"secret":true,"difficulty":"Medium","source":0},{"type":"Press Conference","title":"A dentist who only treats sharks","task":"","instruction":"The guest must look away. The reporter reads the secret, then asks leading questions without naming it. The guest answers in character and guesses the secret.","adult":false,"secret":true,"difficulty":"Medium","source":0},{"type":"Press Conference","title":"A billionaire who bought the wrong planet","task":"","instruction":"The guest must look away. The reporter reads the secret, then asks leading questions without naming it. The guest answers in character and guesses the secret.","adult":false,"secret":true,"difficulty":"Medium","source":0},{"type":"Breaking News","title":"Pigeons have closed central London","task":"","instruction":"Report live. Give the headline, interview an imaginary witness and sign off.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"Breaking News","title":"Gravity stops for five minutes","task":"","instruction":"Report live. Give the headline, interview an imaginary witness and sign off.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"Breaking News","title":"A supermarket bans all customers","task":"","instruction":"Report live. Give the headline, interview an imaginary witness and sign off.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"Breaking News","title":"A dog wins a baking contest","task":"","instruction":"Report live. Give the headline, interview an imaginary witness and sign off.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"Breaking News","title":"A town elects a traffic cone as mayor","task":"","instruction":"Report live. Give the headline, interview an imaginary witness and sign off.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"Breaking News","title":"An escaped penguin joins a football match","task":"","instruction":"Report live. Give the headline, interview an imaginary witness and sign off.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"Breaking News","title":"A lift refuses to stop at normal floors","task":"","instruction":"Report live. Give the headline, interview an imaginary witness and sign off.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"Breaking News","title":"Squirrels have taken over the bank","task":"","instruction":"Report live. Give the headline, interview an imaginary witness and sign off.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"Sing It","title":"A washing machine eats a favourite sock","task":"","instruction":"Make up a short song about the scene. Use your own tune and words.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"Sing It","title":"A pirate runs out of tea","task":"","instruction":"Make up a short song about the scene. Use your own tune and words.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"Sing It","title":"You miss the last bus","task":"","instruction":"Make up a short song about the scene. Use your own tune and words.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"Sing It","title":"A knight loses a sword in a supermarket","task":"","instruction":"Make up a short song about the scene. Use your own tune and words.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"Sing It","title":"A birthday cake rolls down a hill","task":"","instruction":"Make up a short song about the scene. Use your own tune and words.","adult":false,"secret":false,"difficulty":"Medium","source":0},{"type":"Sing It","title":"Your phone has one percent battery","task":"","instruction":"Make up a short song about the scene. Use your own tune and words.","adult":false,"secret":false,"difficulty":"Medium","source":0}];
"use strict";
// @ is the subject, # the lead performer. Each line of a deck is one difficulty.
const personalDeck=[];
function topics(group,rows){
 rows.forEach((row,i)=>row.split("|").forEach(text=>personalDeck.push({
  group,text,difficulty:["Easy","Medium","Hard","Extreme"][i],adult:group==="After hours"
 })));
}
topics("Everyday",[
"Foods @ likes|Things @ owns|Colours @ wears|Drinks @ enjoys|Things @ does every morning|Places @ goes regularly|Things @ carries when going out|Things in @’s kitchen|TV shows @ has watched|Things @ buys at the supermarket|Things @ wears in winter|Things @ keeps near the bed|Things @ packs for a holiday|Things @ does on a phone|People @ knows by name|Things @ might eat for breakfast|Things @ finds funny|Things @ uses in the bathroom|Things @ does at weekends|Snacks @ likes|Animals @ likes|Things @ can cook|Shops @ has visited|Things @ has in the fridge|Things @ would order from a takeaway",
"Films @ has seen|Songs @ knows the words to|Things @ would buy with £100|Hobbies @ has tried|Cities @ would visit for free|Apps @ uses every week|Things @ complains about|Pizza toppings @ would choose|Things @ is good at|Things @ would pack for a festival|Things @ would take to the beach|Things @ would like as a gift|Things @ always forgets|Things @ finds relaxing|Games @ has played|Things @ ate this week|Things @ would order at a café|Things @ would hate to lose|Sports @ has tried|Things @ buys online|Things @ would try to fix before buying a new one|Things @ liked as a child|Things @ would do on a free day|Things @ would change at home|Things @ loves about summer",
"Places @ wants to visit|Things @ would collect if space were free|Things @ refuses to eat|Things @ is scared of|Things @ would spend a million pounds on|Things @ would love to learn|Things @ misses about school|Prizes @ would love to win|Things @ is proud of|Things @ has taught someone|Things @ would take to a desert island|Things @ would change about a favourite film|Things @ would save from a flood|Things @ would never lend out|Artists @ has listened to this month|Things @ does to cheer up|Things @ notices about new people|Things @ has made by hand|Things @ would queue for|Things @ has bought twice|Things @ would enjoy about a road trip|Things @ used to be afraid of|Things @ would put in a dream kitchen|Things @ would give up to save money|Books @ has read",
"Things @ said today|Things @ has changed opinions about|Things @ has done for the first time this year|Things @ would take back to a shop|Things @ would hate to lose on holiday|Things @ has kept for over ten years|Things @ would happily do again tomorrow|Things @ learned from a friend|Things @ would build with a big box of bricks|Things @ remembers about a first day at school|Things @ taught themselves|Things @ has broken by accident|Things @ would be happy to do on stage|Things @ has cooked for other people|Things @ once saved up for|Things @ has borrowed and returned|Things @ would write on a sticky note|Things @ would take apart to see how they work|Things @ would photograph on a day out|Things @ has tried once and never again|Things @ would try to fix with tape|Things @ would make as a gift|Things @ has done before sunrise|Things @ has done in the rain|Things @ has done to surprise someone"
]);
topics("Funny",[
"Things that make @ roll their eyes|Things @ would eat straight from the packet|Things @ would sing in the shower|Things @ would dance to|Things @ might trip over|Things @ talks to besides people|Things @ would cover in ketchup|Things @ would do for free pizza|Things @ would wear as fancy dress|Things @ would fight a seagull for|TV shows that make @ shout at the screen|Things @ hides in a messy drawer|Things @ would put on a giant sandwich|Things @ would hoard if they were free|Things @ does when nobody is watching|Things @ would hate to sit on|Things @ laughs at online|Things @ would put googly eyes on|Things @ would rescue from the bin|Things @ might use as a microphone",
"Things @ would ban as prime minister|Things @ would panic about on a camping trip|Names @ would give a puppy|Things @ might forget on a date|Things @ would take to a zombie shelter|Things @ would buy from a motorway services shop|Things @ thinks are overrated|Things @ pretends to understand|Things @ would blame on a pet|Things @ would do if invisible|Things @ might lose on a roller coaster|Things @ would put in a time capsule|Things @ would boo at a talent show|Things @ would eat for a dare|Things @ would use to scare a spider|Things @ would hate to find in a shoe|Things @ would happily do in pyjamas|Things @ would buy just for the packaging|Animals @ would like to have as a pet|Noises that would wake @ up",
"Things @ would outsource to a robot|Things @ would instantly regret buying|Things @ would be terrible at teaching|Things @ would sneak into a cinema|Things @ would pack for a trip to space|Things @ could talk about for an hour|Things @ would wear to meet royalty|Things that annoy @ on a long drive|Things @ would secretly enjoy on a kids’ day out|Things @ would keep in a secret bunker|Things @ would try to sell at a car boot sale|Things @ would do to get on TV|Things @ would change about Mondays|Things @ would refuse to do for £100|Things @ would ban from group chats|Things @ would hide before visitors arrive|Things @ would buy a pet for Christmas|Things @ would race a friend to finish|Words @ uses in group chats|Things @ would take too seriously at sports day",
"Words @ uses too often|Things @ has blamed on bad luck|Things @ has laughed at today|Things @ could wear backwards|Things @ has accidentally dropped in water|Things @ has burnt while cooking|Things @ has forgotten in a shop|Things @ secretly enjoys about getting older|Things @ has mistaken for something else|Things @ would grab before missing a train|Things @ would do to win a bet|Things @ would try to balance on their head|Things @ has pretended to like|Things @ has fallen asleep watching|Things @ has done to avoid washing up"
]);
topics("After hours",[
"Things @ finds attractive|Things @ would wear on a date|Drinks @ would order at a bar|Places @ would take a date|Things @ would put on a dating profile|Things @ might do after a few drinks|Things @ would pack for a romantic weekend|Things @ finds unromantic|Songs @ would put on a date playlist|Things @ would eat after a night out|Things @ would want by the bed|Things @ would buy for a crush|Things @ would do to flirt|Things @ likes about kissing|Things @ would do before a date arrives|Things @ would find awkward on a date|Things @ would do on a honeymoon|Places @ would go dancing|Emojis @ would send after a great date|Things @ finds sexy",
"Things @ would hide before a date|Things @ would swipe left on|Places @ would avoid after a break-up|Things @ would lie about to impress a crush|Things @ would find distracting in bed|Things @ would find funny in a movie love scene|Things @ would put on a hangover shopping list|Things @ would wear to a singles party|Topics @ would avoid on a first date|Things @ would order from an adult shop|Things @ considers a turn-off|Celebrities @ would kiss|Things @ would do to escape a bad date|Places @ would hate to bump into an ex|Things @ would call a partner as a pet name|Things @ would do to get a free drink|Things @ would find embarrassing at a hotel|Things @ would want for breakfast in bed|Things @ would rather keep off social media|Things @ would do on a wild night in",
"Things @ would consider a bedroom dealbreaker|Things @ would hide before sharing a screen|Things @ would never share with a partner|Songs @ would play to set the mood|Things @ would be embarrassed to buy in person|Things @ would find worse than being ghosted|Things @ would not want on a dating app screenshot|Things @ would hate to hear through a hotel wall|Foods @ would avoid before a kiss|Things @ would keep in a naughty drawer|Things @ would ban from a hotel honeymoon suite|Things @ would find sexy on a partner|Things @ would pretend to know about wine|Things @ would consider cheating|Places @ might enjoy a private romantic encounter|Things @ would never send in a flirty voice note|Things @ would do to avoid a morning-after chat|Things @ would enjoy more than sex|Things @ would ban from the bedroom|Things @ would buy with a secret £500",
"Things @ would cut from a reality dating show|Things @ would hate a housemate to overhear|Things @ would do on a couples retreat|Things @ would find awkward to explain to a date’s parents|Dating dilemmas @ would ask a friend about|Things @ would be surprised to see in a lover’s suitcase|Things @ would refuse to wear even in private|Things @ would put in a cheeky anniversary hamper|Things @ would hate to discover on a shared search history|Things @ would find too cheesy even on Valentine’s Day|Things @ would consider a disastrous proposal|Things @ would forbid in a best man’s speech|Things @ would do to disguise a love bite|Things @ would fight to keep in a celebrity divorce|Things @ would take to a private island with a lover"
]);
topics("Everyone Knows",[
"Foods everyone likes|Drinks everyone has tried|Things everyone owns|Animals everyone has seen|Things everyone does before bed|Things everyone can cook|Things everyone has worn|Things everyone has touched today|Shops everyone has visited|Things everyone can draw|Things everyone can see right now|Things everyone can spell|Things everyone has bought|Things everyone uses every week|Things everyone has eaten for breakfast",
"Films everyone has seen|Places everyone has visited|Songs everyone recognises|Games everyone has played|Things everyone finds annoying|Things everyone can do with one hand|Things everyone liked as a child|Things everyone has lost|TV shows everyone knows|Sports everyone has tried|Things everyone has broken|Things everyone has packed for a trip|Things everyone would put on a pizza|Things everyone has done in the rain|Things everyone likes about weekends",
"Things everyone would spend £50 on|Things everyone avoids eating|Things everyone would like to learn|Things everyone has made by hand|Celebrities everyone can recognise|Things everyone has forgotten to do|Things everyone has laughed at this week|Things everyone would expect at a wedding|Things everyone would take camping|Things everyone has done on a train",
"Stories everyone knows the ending of|Things everyone could collect for free|Things everyone has done this morning|Meals everyone knows how to make|Places everyone would like in their neighbourhood|Things everyone has bought second-hand|Things everyone would ban from a cinema|Things everyone has seen on a stage|Costumes everyone would recognise|Things everyone can do with a phone"
]);
const personalActs=[];
function addScenes(type,rule,formats,ideas){
 for(const format of formats)for(const idea of ideas.split("|")){
  personalActs.push({type,idea,instruction:rule,title:format.replace("~",idea),task:"",personal:true,
   adult:type==="After Dark",secret:type==="Who Am I?",difficulty:"Medium"});
 }
}
addScenes("Impressions","Copy a friend's mannerisms kindly. Let them rate your impression.",[
 "Be @ while ~.","Show how @ would coach a beginner through ~."
],"ordering a takeaway|assembling furniture|winning the lottery|arguing with a satnav|waking up late|trying to flirt|explaining a broken window|disputing a bill|losing at cards|chasing a runaway suitcase|posing for a passport photo|catching a spider|meeting a celebrity|building a tent|doing karaoke|teaching a dog to sit|talking to a parking meter|taking a freezing shower|trying a very hot curry|fixing the Wi-Fi|returning a faulty toaster|auditioning for a musical|losing the house keys|going on a roller coaster|opening a terrible gift");
addScenes("Starring You","Read both parts aloud. Play the scene together.",[
 "# wants @ to help with ~. @ has one ridiculous condition.",
 "@ is investigating # over ~. Explain how it all went wrong.",
 "# is the world expert on ~. @ is a sceptical TV host."
],"a chicken nugget heist|a wedding to a car|a haunted flat viewing|a driving lesson in a tank|a restaurant run by cats|a vanishing swimming pool|a missing birthday cake|a football transfer to a ballet company|a ghost in the fridge|a rocket made of cardboard|a hotel for vampires|a marathon in slippers|a diamond hidden in a sandwich|a festival in a lift|a talking suitcase|a giant snail race|a dog elected mayor|a terrible magic show|a lost submarine|a theme park for grannies|a cheese shortage|a flight with no pilot|a zoo escape|a time machine with one button|an invisible house");
addScenes("The Life of…","Tell a fictional story starring the named player.",[
 "Narrate a nature documentary about @ ~.","Deliver a breathless sports commentary on @ ~."
],"making breakfast|becoming prime minister|trying to get a refund|escaping a family reunion|hunting for love|buying a mansion|winning an award|shopping for socks|surviving a power cut|putting up a shelf|learning to ski|baking a cake|joining a circus|quitting a job|waiting for a bus|fitting into old jeans|running a marathon|hiding from a neighbour|meeting an alien|washing a dog|fighting a duvet cover|sneaking out of a meeting|feeding a baby|fishing for compliments|landing on the moon");
addScenes("The Roast","Check your friend is happy to be teased. Keep it fictional and finish with a compliment.",[
 "Give a mock award to @ for ~.","As a lawyer, defend @ against an accusation of ~."
],"burning water|being late to their own party|losing an argument to a toddler|bringing a spoon to a sword fight|making tea in the kettle|cheating at a charity race|singing every part of a duet|getting banned from a supermarket|taking fifty selfies in a lift|putting raisins in everything|being scared of a balloon|forgetting their own birthday|turning up to a wedding in slippers|trying to sell ice to a penguin|giving the worst driving directions|falling asleep during a proposal|ordering chips at a fancy restaurant|stealing the last biscuit|failing an open-book quiz|wearing socks in the bath|applauding a microwave|spending a fortune on glitter|shouting at a printer|inventing waterproof towels|bringing a tent to a sleepover");
addScenes("Who Am I?","Hide the screen. Act like the mystery player until someone guesses. No names or appearance clues.",[
 "You’re @. Act out ~.","You’re @. Leave a voice message about ~."
],"getting ready for a party|missing the bus|losing a game|answering a surprise call|looking busy at work|getting caught in a lie|opening a disappointing present|trying to clear a party|forgetting a password|looking for the remote|paying a huge bill|finding a mouse|testing a new haircut|breaking a phone|winning a holiday|having a bad dream|taking a group photo|missing a penalty|discovering a secret talent|cooking for the whole room");
addScenes("After Dark","Play fictional adults. Words only. No contact. Either of you can pass.",[
 "# and @ are on a first date. # must explain ~.",
 "@ is a dating coach. # needs terrible advice about ~.",
 "# hosts a late-night chat show. @ is promoting a book about ~."
],"handcuffs in a suitcase|a disastrous romantic weekend|an embarrassing search history|a very loud hotel neighbour|an accidental flirty text to the boss|a secret collection of novelty underwear|a crush on a dating coach|a suspicious room service bill|a double-booked date|a badly placed love bite|a tattoo of an ex|an unfortunate bedroom nickname|a runaway wedding guest|a strange adult shop delivery|a midnight visit to an ex|a dating profile written by a parent|an ill-timed marriage proposal|a honeymoon with the in-laws|a missing pair of trousers|a karaoke serenade gone wrong");

studioSet(personalDeck,"personal");
"use strict";
let friends;
function resetFriends(){
 friends={bags:new Map(),counts:players.map(()=>0),last:-1,seen:0,checked:0,position:0};
}
function pickSubject(exclude=-1){
 const ids=players.map((_,i)=>i).filter(i=>i!==exclude);
 const eligible=ids.length>1?ids.filter(i=>i!==friends.last):ids;
 const low=Math.min(...eligible.map(i=>friends.counts[i]));
 const i=shuffleArray(eligible.filter(i=>friends.counts[i]===low))[0];
 friends.counts[i]++;friends.last=i;
 return i;
}
function eligiblePersonal(mode,n){
 return deckSettings[mode].personal&&players.length>1&&n>1&&n>friends.seen+1;
}
function templateFor(mode,level,all){
 const key=[mode,level,all].join("/");
 let bag=friends.bags.get(key);
 if(!bag?.length){
  bag=shuffleArray(personalDeck.filter(c=>c.difficulty===level&&(all===(c.group==="Everyone Knows"))&&(!c.adult||deckSettings[mode].adult)));
  friends.bags.set(key,bag);
 }
 return bag.pop();
}
function personalised(mode,level,judge,hot=false){
 const all=judge===-1;
 const c=templateFor(mode,level,all);
 const subject=all?"Everyone":mode==="swipe"?["the person on your left","the person on your right"][friends.position++%2]:seatName(judge);
 const rule=all?"Count an answer only if everyone agrees.":"Judge · "+subject+" decides which answers count.";
 return {category:c.text.replace(/@/g,()=>subject),template:c.text,personal:true,judge,subject,rule,hot,
   theme:hot?"Hot Seat":all?"Everyone Knows":"It’s Personal!",difficulty:level,icon:all?"★":"♛",colour:"#ffacd9",adult:c.adult};
}
function classicPersonal(){
 if(!eligiblePersonal("classic",roundNum)||friends.checked===roundNum)return null;
 friends.checked=roundNum;
 const hot=DEV.classic.personalChance>0&&players.length>=3&&roundNum%10===0;
 if(!hot&&Math.random()>=DEV.classic.personalChance/100)return null;
 friends.seen=roundNum;
 return {hot,judge:players.length<3||(!hot&&Math.random()<.2)?-1:pickSubject()};
}
function beatPersonal(i){
 const n=challengeCardIndex+1;
 if(!eligiblePersonal("challenge",n)||Math.random()>=DEV.beat.personalChance/100)return null;
 friends.seen=n;
 return personalised("challenge",shuffleArray(levelsFor("challenge"))[0],Math.random()<.16?-1:pickSubject(i));
}
function skipPersonalBeat(){
 if(activePlayMode!=="challenge"||pauseState||readyRun||challengeFinished||!beatTurn?.card.personal||challengeCardJudged)return;
 clearStep();stopChallengeModeTimer();challengeCardJudged=true;
 prepareBeatTurn(true);
}
function quickPack(){
 const deck=shuffleArray(cardsFor("swipe"));
 const interval=DEV.quickfire.personalInterval;
 if(!interval)return deck;
 for(let i=deck.length-interval;i>0;i-=interval){
  deck.splice(i,0,personalised("swipe",deck[i].difficulty,Math.random()<.2?-1:0));
 }
 return deck;
}
function castScene(c,i,partner){
 if(!c.personal)return c;
 const target=pairedActs.includes(c.type)?partner:seatName(pickSubject(i));
 return {...c,template:c.title,title:c.title.replace(/[@#]/g,k=>k==="@"?target:seatName(i))};
}
function showJudge(card){
 announce(card.theme,card.subject,card.rule+(card.judge<0?" Everyone may bid.":" The judge sits out bidding."),"Let’s play");
 notice.dataset.kind="personal";
 if(card.judge<0||!motionOK()||!notice.open)return;
 const heading=getElement("noticeTitle");tint49(heading,players[card.judge]);
 let step=0;
 const interval=setInterval(()=>{
   if(!notice.open||notice.dataset.kind!=="personal"||currentCard!==card||++step>=5){
     clearInterval(interval);
     if(currentCard===card&&notice.dataset.kind==="personal")setText("noticeTitle",card.subject);
     return;
   }
   heading.textContent=players[(card.judge+step)%players.length].name;
 },95);
}
const personalCSS=`
body #turnNotice[data-kind=personal],body #screenPlay #activeCard[data-personal=yes],body #screenChallengeCards #ccCard[data-personal=yes],body #screenSwipe #swipeActiveCard[data-personal=yes],body #screenImprov #actPanel[data-personal=yes],body #handover[data-personal=yes]{
 background:radial-gradient(ellipse at top right,#aa296c,transparent 60%),linear-gradient(145deg,#572987,#201637)!important;color:white;overflow-wrap:anywhere}
body.pixel-party :is(#screenPlay,#screenChallengeCards,#screenSwipe,#screenImprov) :is(#activeCard,#ccCard,#swipeActiveCard,#actPanel,#handover)[data-personal=yes],body.pixel-party #turnNotice[data-kind=personal]{background:linear-gradient(135deg,#962663 0 24%,#622788 24% 68%,#361954 68%)!important;border-radius:4px!important}
#turnNotice[data-kind=personal] #noticeTitle,#activeCard[data-personal=yes] #cardInstruction,#handover[data-personal=yes] #offerRule{color:#fff3ba;text-shadow:0 0 12px #ff74bb;overflow-wrap:anywhere}
#turnNotice[data-kind=personal] #noticeTitle:before{content:"♛ ";color:#ffd468}
body #screenPlay #classicCardPicker.hot-seat{display:grid!important;grid-template-columns:1fr!important;gap:10px;height:auto!important}
body #screenPlay #classicCardPicker.hot-seat button{min-height:58px;height:auto;white-space:normal;overflow-wrap:anywhere;padding:14px;font-weight:900;font-size:16px;border:2px solid #ff8cd2;background:#492066;color:white;border-radius:14px}
#skipPersonalBeat[hidden],#cpPersonal[hidden],#actOptions button[hidden]{display:none!important}
#skipPersonalBeat,#cpPersonal{width:100%;margin:8px auto}
@media(prefers-reduced-motion:no-preference){body.pixel-party [data-personal=yes] :is(#actType,#categoryBadge,#ccCounter,#swipeCardTheme):before{content:"♥ ";display:inline-block;animation:heartPop .65s ease-in-out 3 alternate}
@keyframes heartPop{to{transform:translateY(-4px) scale(1.2)}}}`;


"use strict";
// Each type has a public handover and a separate live prompt.
const formats={
 "Forbidden Words":["Gives clues","Guesses","Give clues until someone guesses the secret answer. Don’t say any part of it or any word in red.","Give clues without saying the answer, any part of it, or the red words. If you slip, tap Pass."],
 "Tiny clues":["Gives clues","Guesses","Use words with one beat, like “big” or “red”. No gestures or parts of the answer.","Use one syllable per word. No gestures or parts of the answer. Longer word? Tap Pass."],
 "Silent scenes":["Mimes","Guesses","Act without talking, making noises or using props. They need to guess both parts.","Mime the action and the twist. Both guesses can be close. Stay silent and use no props."],
 "Sound check":["Makes sounds","Guesses","Make noises so the others can guess what’s happening. No words or gestures.","Sounds only. No words or gestures. A close guess about who or what and what happens counts."],
 "Who Am I?":["Imitates","Guesses who","Copy someone in the room. Let the others guess who. Keep the name secret.","Copy their voice or habits. No names or clues about looks."],
 "Press Conference":["Reporter","Guest","Ask questions that hint at the secret. The guest answers and guesses their identity and what happened.","Ask questions without saying the secret. The guest answers in character and guesses both parts."],
 "Breaking News":["Newsreader","","Pretend you’re live on TV. Announce the headline, invent what a witness saw, then sign off. You play both parts.","1. Read the headline like a TV reporter.\n2. Switch voices. Say what a witness saw.\n3. Finish with “Back to you!”"],
 "Sound Effects":["Actor","Makes noises","The actor starts the scene. The other player makes every sound. Act out what you hear.","Act out the scene. Make a noise for each action. Let each new noise change what happens."],
 "Questions Only":["Asks first","Replies next","Have a conversation using only questions. If you slip, just keep going.","Take turns. Reply to every question with another question."],
 "One Word at a Time":["First word","Second word","Tell one story together. Take turns saying just one word each. Keep going until time runs out.","Take turns adding one word to the story until time runs out."],
 "Switch It Up":["Starts scene","Joins in","Act out one scene together. Every 10 seconds, both of you switch to the style on screen.","Keep the same story. Both players follow each new style."],
 "Starring You":["Starts scene","Co-star","Read your parts aloud after the countdown. Play the two characters together.","Read your parts aloud, then act out what happens next."],
 "After Dark":["Starts scene","Co-star","Read your parts and play the scene together. Fictional adults only. Words only, no contact.","Play your parts with words only. No contact. Either player can pass."],
 "Impressions":["Performer","","Copy how a friend talks or moves. Be kind. They can tell you how close you got.","Copy their voice or habits. Let them say how close you got."],
 "The Life of…":["Narrator","","Invent a story about a friend. Tell it like a TV presenter.","Make up details as you go. Tell it like it’s happening right now."],
 "The Roast":["Speaker","","Check your friend is happy to be teased. Make up the story. End with a compliment.","Ask first. If they agree, keep it fictional and finish with a compliment. Otherwise pass."],
 "Sing It":["Singer","","Turn the topic into a short song. Make up your own words and tune.","Make up a short song about this. Use your own tune and words."],
 "Act It Out":["Performer","","Follow the actions on the next card in order. Finish when you’ve done them all.",""],
 "Sell it":["Salesperson","","Pretend you’re selling a silly product on TV. Invent a brand name and a reason to buy it.","Give it a brand name and one ridiculous benefit. Try to sell it to the room."],
 "Scenes from a Hat":["Performer","","Imagine the situation on the next card. Say one funny line or act out a short scene.","Give one example in character or act it out. Use made-up people."]
};
if(STUDIO)for(const key of Object.keys(formats))formats[key]=STUDIO.formats[key];
const interviewOpeners={
 "An astronaut who took a chicken into space":"Did the clucking bother you during lift-off?",
 "A mayor who outlawed Mondays":"How do voters feel about going straight from Sunday to Tuesday?",
 "A chef who set fire to an ice cube":"How did something from your freezer set off the kitchen smoke alarm?",
 "A goalkeeper who fell asleep during a penalty":"Did the referee’s whistle wake you before the ball hit the net?",
 "A magician who made the audience disappear":"After your trick, why was there nobody left to clap?",
 "A singer who lost their voice on stage":"Why did the crowd have to finish your last song?",
 "A dentist who only treats sharks":"How do you check so many rows of teeth underwater?",
 "A billionaire who bought the wrong planet":"Can you get your billions back if you ordered Mars but received Venus?"
};
const newsLeads={
 "Pigeons have closed central London":"“The birds have taken over Trafalgar Square…”",
 "Gravity stops for five minutes":"“We’re live above the city, and so is my desk…”",
 "A supermarket bans all customers":"“The shelves are full but the doors are locked…”",
 "A dog wins a baking contest":"“The winner has just eaten the trophy…”",
 "A town elects a traffic cone as mayor":"“The new mayor has made a very short speech…”",
 "An escaped penguin joins a football match":"“The referee has just booked a penguin…”",
 "A lift refuses to stop at normal floors":"“We pressed three and arrived at the beach…”",
 "Squirrels have taken over the bank":"“Customers can now withdraw only nuts…”"
};
const cueMeaning={"Slow motion":"Move and talk very slowly","Horror film":"Act terrified","Sports commentary":"Describe every move like a match","Whisper":"Speak as quietly as you can","Soap opera":"Gasp and make everything dramatic","Sing your lines":"Make up a tune as you speak","Silent film":"Use gestures instead of words","Breaking news":"Report the scene live","Rewind":"Act the last few seconds backwards"};
function seatName(i){
 const name=players[i].name;
 return players.some((p,j)=>j!==i&&p.name.trim().toLowerCase()===name.trim().toLowerCase())?name+" · Seat "+(i+1):name;
}
function playerLabel(player){
 const i=players.indexOf(player);
 return i<0?player.name:seatName(i);
}
function actGuide(r,live){
 const c=r.card,t=c.type,[lead,other,ready,action]=formats[t];
 const a=r.lead,b=r.partner,press=t==="Press Conference";
 const paired=pairedActs.includes(t),guess=c.secret&&!press;
 const second=paired?b:guess?(players.length===2?b:"Everyone else"):"";
 const label=paired||players.length===2?other:t==="Who Am I?"?"Guess who":"Guessers";
 let prompt=c.title,rule=live?action:ready,tip="",bans=[];
 let heading=c.secret?"Secret answer":t==="Breaking News"?"Headline":t==="One Word at a Time"?"Story topic":t==="Sell it"?"Your product":t==="Act It Out"?"Your task":"Your prompt";
 if(!live){
  if(t==="Breaking News")rule=a+", you play both the newsreader and a witness. "+action;
  if(t==="Sound Effects")rule=a+", act out the scene. "+b+", make all the noises. "+a+", react to what you hear.";
  if(press)rule=a+", ask questions that hint at the secret without saying it.\n"+b+", answer in character, then guess who you are and what you did.";
 }else if(press){
  heading="Guest’s secret · Don’t read aloud";
  tip="Ask first · “"+interviewOpeners[c.title]+"”";
  rule=a+", ask questions that give clues.\n"+b+", answer as the guest and guess who you are and what happened.";
 }else if(t==="Forbidden Words"){
  bans=c.task.match(/^Do not say (.+?)\./)[1].split(/,\s*/);
 }else if(t==="Breaking News"){
  tip="Try starting with "+newsLeads[c.title];
 }else if(t==="Act It Out"){
  rule=c.task;
  if(c.title==="ANIMAL NOISES")rule="Name an animal, then make its sound. Do this with five different animals.";
  if(c.title==="REMOTE CONTROL")rule="Mime a goal. Let the group call “rewind” then “slow motion”. Replay it both ways without talking.";
 }else if(t==="Sound Effects"){
  rule=a+", act it out and react to the noises. "+b+", make every sound.";
 }else if(t==="One Word at a Time"||t==="Questions Only"){
  rule=a+" starts. "+rule;
 }
 return {lead,second,label,rule,tip,bans,heading:live?heading:"How to play",prompt:live?prompt:"",
  privacy:!c.secret?"":press?b+", look away. Only "+a+" sees the screen.":"Only "+a+" may look at the screen.",
  guessed:guess||press};
}
function paintDirections(r,live){
 const d=actGuide(r,live),panel=getElement("actPanel");
 const leadIndex=players.findIndex((p,i)=>seatName(i)===r.lead);
 const sideIndex=players.findIndex((p,i)=>seatName(i)===d.second);
 owner49("screenImprov",leadIndex,live?"is performing":"is in control",d.second?d.second+" · "+d.label:r.card.type);
 tint49(getElement("actName"),players[leadIndex]);
 getElement("actRoles").classList.remove("seat49");tint49(getElement("actRoles"),players[sideIndex]);
 getElement("actExample").hidden=live;
 panel.dataset.phase=live?"live":"ready";
 setText("actType",r.card.type);
 setText("actHand",live?"":"Pass the phone to "+r.lead);
 setText("actName",r.lead);
 setText("actLead",d.lead);
 setText("actRoles",d.second);
 setText("actPartner",d.label);
 getElement("actSecond").hidden=!d.second;
 setText("actPrivate",d.privacy);
 setText("actLabel",d.heading);
 setText("actTitle",d.prompt);
 setText("actRule",d.rule);
 setText("actTask",d.tip);
 const list=getElement("actBanList");
 list.innerHTML="";
 getElement("actBans").hidden=!d.bans.length;
 d.bans.forEach(word=>{
   const chip=document.createElement("span");
   chip.textContent=word;list.appendChild(chip);
 });
 setText("actGo",live?(d.guessed?"Guessed!":"Done")+" · Next is "+r.next:"Ready · Start in "+DEV.improv.countdown);
 setText("actNew","New card for "+r.lead);
 setText("actPass","Pass to "+r.next);
 panel.dataset.secret=r.card.secret?"yes":"no";
}
function countingSeat(i){
 const host=(roundNum-1)%players.length;
 if(currentCard?.judge>=0)return currentCard.judge;
 const options=players.map((_,offset)=>(host+offset)%players.length).filter(j=>j!==i);
 return options.find(j=>classicSpecial?.id!=="team"||classicSpecial.helper!==j)??options[0]??i;
}
function countingTip(i){
 if(players.length===1)return "Count your answers. ";
 const who=seatName(countingSeat(i));
 if(currentCard?.judge>=0)return who+" judges and counts. ";
 return currentCard?.judge===-1?"Everyone judges. "+who+" counts. ":who+" judges and counts. ";
}

"use strict";
if(STUDIO)studioSet(IMPROV_CARDS,"improv");else IMPROV_CARDS.push(...personalActs);
function availableActs(adult){return stageTypes.filter(t=>IMPROV_CARDS.some(c=>c.type===t&&(adult||!c.adult)))}
const stageTypes=[...new Set(IMPROV_CARDS.map(c=>c.type))];
const pairedActs=["Starring You","After Dark","Questions Only","Sound Effects","Switch It Up","One Word at a Time","Press Conference"];
const stylesOnCue=["Slow motion","Horror film","Sports commentary","Whisper","Soap opera","Sing your lines","Silent film","Breaking news","Rewind"];
let performanceRun=null;
function stageSetup(){
  return `<div id="stageSetup" hidden>
   <p>Choose your audience, then pick the games to shuffle.</p>
   <div class="cp-row"><button id="familyActs">Family friendly</button><button id="adultActs">Include 18+</button></div>
   <p id="stageAudience"></p>
   <div class="cp-row"><button id="allActs">Select all</button><button id="clearActs">Clear</button></div>
   <div id="actOptions">${stageTypes.map((t,i)=>'<button type="button" id="actPick'+i+'">'+t+'</button>').join("")}</div>
   <button id="startActs" class="go-play">Start Improv</button></div>`;
}
function paintActs(){
  const d=setupDraft;
  const mark=(id,on)=>getElement(id).setAttribute("aria-pressed",String(on));
  mark("familyActs",!d.adult);mark("adultActs",d.adult);
  setText("stageAudience",d.adult?"Only for adult groups. Includes adult scenes and optional After Dark.":"No adult prompts. You can pass on any scene.");
  stageTypes.forEach((type,i)=>{
    const b=getElement("actPick"+i);
    b.hidden=!availableActs(d.adult).includes(type);
    mark(b.id,d.acts.has(type));
  });
  setButtonDisabled("startActs",!d.acts.size);
  setText("startActs","Start Improv · "+d.acts.size+" games");
}
function installImprov(){
  const scene=document.createElement("section");
  scene.id="screenImprov";scene.classList.add("screen");
  scene.innerHTML=`<header class="bo-nav"><button id="actHome">Home</button><strong>Improv</strong><button id="actPause">Pause</button><button type="button" class="help72" aria-label="Help with this turn">?</button></header>
   <article id="actPanel" class="setup-surface">
    <header class="act-top"><h2 id="actType"></h2><strong id="actTime" role="timer"></strong></header>
    <div class="act-track"><i id="actBar"></i></div>
    <div id="actHand"></div>
    <div class="act-people">
      <div><small id="actLead"></small><strong id="actName"></strong></div>
      <div id="actSecond"><small id="actPartner"></small><strong id="actRoles"></strong></div>
    </div>
    <div id="actPrivate"></div>
    <section id="actPrompt">
      <small id="actLabel"></small><h2 id="actTitle"></h2>
      <div id="actBans" hidden><strong>Do not say</strong><div id="actBanList"></div></div>
      <p id="actRule"></p><p id="actTask"></p>
      <div id="actStyle" role="status"></div>
    </section>
    <button type="button" id="actExample">See an example</button><button class="primary-btn" id="actGo"></button>
    <div class="cp-row"><button id="actNew">New challenge</button><button id="actPass">Pass</button></div>
   </article>
`;
  (document.querySelector(".app-shell")||document.body).appendChild(scene);
  const style=document.createElement("style");style.textContent=stageCSS;document.head.appendChild(style);
  bindClick("familyActs",()=>{setupDraft.adult=false;setupDraft.acts=new Set([...setupDraft.acts].filter(t=>availableActs(false).includes(t)));paintActs()});
  bindClick("adultActs",()=>{setupDraft.adult=true;for(const t of ["Scenes from a Hat","After Dark"])if(availableActs(true).includes(t))setupDraft.acts.add(t);paintActs()});
  bindClick("allActs",()=>{setupDraft.acts=new Set(availableActs(setupDraft.adult));paintActs()});
  bindClick("clearActs",()=>{setupDraft.acts.clear();paintActs()});
  stageTypes.forEach((t,i)=>bindClick("actPick"+i,()=>{
    const set=setupDraft.acts;if(set.has(t))set.delete(t);else set.add(t);
    
    paintActs();
  }));
  bindClick("startActs",()=>{
    const d=setupDraft;
    if(d?.mode!=="improv"||d.page!==2||!d.acts.size)return;
      players=d.people.slice(0,d.count).map((p,i)=>({...p,name:p.name.trim()||"Player "+(i+1)}));
      gameMode="group";savePartyPrefs();startImprov(d);
  });
  bindClick("actGo",()=>{
    const r=performanceRun;
    if(!r||r.paused)return;
    if(r.phase==="ready"){
      clearStep();r.phase="count";getElement("actPanel").dataset.phase="count";window.scrollTo(0,0);r.start=Date.now()+DEV.improv.countdown*1000;
      paintActClock();r.timer=setInterval(paintActClock,100);
    }else if(r.phase==="play"||r.phase==="done")nextAct(true);
  });
  bindClick("actPass",()=>nextAct(true));bindClick("actNew",()=>nextAct(false));
  bindClick("actHome",askHome);bindClick("actPause",openPause);
  bindClick("actExample",showActExample);
}
function startImprov(d){
  resetFriends();stopAllTimers();resetTutorial("improv");setupRun=null;
  const pools=new Map([...d.acts].map(t=>[t,IMPROV_CARDS.filter(c=>c.type===t&&(!c.adult||d.adult))]));
  performanceRun={pools,bags:new Map(),lastScenes:new Map(),order:[],turn:0,paused:false};
  activePlayMode="improv";showScreen("screenImprov");nextAct(false);
}
function endImprov(){
  clearInterval(performanceRun?.timer);performanceRun=null;
  for(const id of ["actTitle","actTask","actRule","actBanList","actPrivate"])setText(id,"");
}
function pauseAct(){
 if(performanceRun&&!performanceRun.paused)openPause();
}
function resumeAct(){
  const r=performanceRun;if(!r||!r.paused)return;
  if(r.start)r.start+=Date.now()-r.pauseAt;
  r.paused=false;getElement("actPanel").dataset.paused="no";refreshMusic();
}
function nextAct(advance){
  const r=performanceRun;if(!r||r.paused)return;
  clearInterval(r.timer);r.timer=null;r.start=0;r.last=null;
  if(advance)r.turn++;
  if(!r.order.length){
    r.order=shuffleArray([...r.pools.keys()]);
    if(r.order.length>1&&r.order.at(-1)===r.card?.type)r.order.unshift(r.order.pop());
  }
  const type=r.order.pop();
  let bag=r.bags.get(type);
  if(!bag?.length){
    bag=shuffleArray(r.pools.get(type));r.bags.set(type,bag);

  }
  const i=r.turn%players.length;
  const partner=seatName((i+1+Math.floor(r.turn/players.length)%(players.length-1))%players.length);
  r.lead=seatName(i);r.partner=partner;r.next=seatName((i+1)%players.length);
  const last=r.lastScenes.get(type);
  const sceneKey=c=>c.idea||c.title;
  if(last&&sceneKey(bag.at(-1))===last){
    const j=bag.findIndex(c=>sceneKey(c)!==last);
    if(j!==-1)[bag[j],bag[bag.length-1]]=[bag.at(-1),bag[j]];
  }
  const raw=bag.pop();
  r.lastScenes.set(type,sceneKey(raw));
  const c=r.card=castScene(raw,i,partner);
  getElement("actPanel").dataset.paused="no";
  getElement("actPanel").dataset.personal=c.personal?"yes":"no";
  r.seconds=pairedActs.includes(type)?DEV.improv.pairSeconds:DEV.improv.soloSeconds;r.cues=shuffleArray(stylesOnCue);r.phase="ready";
  r.cueIndex=-1;
  setText("actStyle","");setText("actTime",r.seconds+"s");
  getElement("actBar").style.width="100%";
  paintDirections(r,false);
  setButtonDisabled("actGo",false);
  startLesson(r.turn,i);teach("act","actPanel","Read your role","Tap Ready to start. Pass gives the next person a turn.");
  refreshMusic();window.scrollTo(0,0);
}
function paintActClock(){
  const r=performanceRun;
  if(!r||r.paused||!["count","play"].includes(r.phase))return;
  const elapsed=Date.now()-r.start;
  const n=Math.ceil((elapsed<0?-elapsed:r.seconds*1000-elapsed)/1000);
  if(elapsed<0){
    if(r.last!==n){
      setButtonDisabled("actGo",true);setText("actGo","Starting in "+n+"…");setText("actTime",String(n));r.last=n;
      if(activeSkin==="pixel")cueSound("ready"+n);else playSound("tick");
    }
    return;
  }
  if(r.phase==="count"){
    r.phase="play";r.last=null;
    paintDirections(r,true);setButtonDisabled("actGo",false);
    if(r.card.personal)cueSound("personal");else feedback("reveal","actTitle");refreshMusic();
    teach("act","actPanel",r.lead+"’s turn","Follow your role. Tap the yellow button when you finish.");

  }
  if(n===r.last)return;
  r.last=n;getElement("actBar").style.width=Math.max(0,100*n/r.seconds)+"%";
  if(n<=0){
    clearInterval(r.timer);r.phase="done";
    getElement("actPanel").dataset.phase="done";setText("actTime","Time’s up");setText("actGo","Next · "+r.next);setText("actStyle","");
    playSound("tick");refreshMusic();return;
  }
  const cueIndex=Math.floor((r.seconds-n)/DEV.improv.cueInterval);
  if(r.card.type==="Switch It Up"&&r.cueIndex!==cueIndex){
    r.cueIndex=cueIndex;
    const cue=r.cues[cueIndex%r.cues.length];
    setText("actStyle",cue+" · "+cueMeaning[cue]);feedback("special","actStyle");
  }
  setText("actTime",n+"s");
  if(n<=10)finalTick(n,"actTime");
  if(n===10)refreshMusic();
}
const stageCSS=`
#screenImprov{max-width:490px;margin:auto;padding:12px 0;color:white;text-align:center}
#actPanel{border:2px solid #ff96bd;border-radius:24px;background:linear-gradient(150deg,#502451,#171b40);padding:18px;color:#fff}
#actPanel{margin-top:16px;overflow-wrap:anywhere}
#screenImprov #actPanel{margin:10px auto 0;padding:clamp(12px,3.6vw,18px);text-align:left;background:linear-gradient(150deg,#49244b,#171931 70%);font:500 16px/1.34 Arial,sans-serif}
#actPanel [hidden],#actPanel :is(h2,p,div):empty{display:none!important}
#actPanel .act-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0;padding:0}
#actPanel #actType{margin:0;font:900 clamp(19px,5.3vw,24px)/1.15 Arial;color:#ffdf78;text-transform:uppercase;letter-spacing:.015em}
#actTime{flex:none;font:800 20px/1.1 Arial;font-variant-numeric:tabular-nums;background:#070d27a6;color:white;padding:6px 9px;border-radius:10px}
#actPanel[data-phase=count] #actTime,#actPanel[data-phase=done] #actTime{color:#ffe177;background:#401638}
.act-track{height:5px;background:#ffffff29;border-radius:6px;overflow:hidden;margin:10px 0 12px}
#actBar{display:block;height:100%;background:#ffdb70}
#actHand{font:700 15px/1.3 Arial;color:white;margin:0 0 8px}
.act-people{display:flex;gap:8px}
.act-people>div{flex:1;min-width:0;border-left:4px solid #69eadb;padding:8px 10px;border-radius:6px 12px 12px 6px;background:#0b132e99}
.act-people>div+div{border-color:#eab5ff}
#actPanel small,#actBans>strong{display:block;font:800 12px/1.3 Arial;text-transform:uppercase;letter-spacing:.07em;color:#89f8e5;margin:0 0 3px}
#actPanel #actPartner{color:#efc1ff}
.act-people strong{display:block;font:800 clamp(18px,5vw,23px)/1.15 Arial;color:#fff}
#actPrivate{margin-top:9px;padding:7px 9px;color:#ffe1a2;background:#33172f;border-radius:9px;font:700 15px/1.28 Arial}
#actPrompt{background:#090e26d9;padding:13px;border-radius:14px;margin:10px 0;color:white}
#actPanel #actLabel{color:#ffdc71}
#actPanel #actTitle{margin:4px 0 8px;font:900 clamp(22px,6.1vw,30px)/1.13 Arial;letter-spacing:-.02em;color:#fff;text-transform:none;text-wrap:pretty}
#actPanel :is(#actRule,#actTask){font:600 16px/1.35 Arial;text-transform:none;color:#f0f3ff;margin:4px 0 0;letter-spacing:0;text-align:left}
#actPanel #actRule{white-space:pre-line}
#actPanel #actTask{padding-top:8px;margin-top:9px;border-top:1px solid #ffffff38;color:#a9eee9;font-weight:500}
#actPanel #actStyle{border-radius:9px;padding:9px;margin-top:10px;color:#201432;background:#ffdb63;font:800 17px/1.25 Arial}
#actPanel #actBans>strong{color:#ffb9be}
#actBans{padding:9px;background:#49192c;border-radius:10px;margin:9px 0}
#actBanList{display:flex;gap:5px;flex-wrap:wrap}
#actBanList span{font-weight:800;background:#7e233d;color:white;border:1px solid #ff879d;border-radius:8px;padding:4px 7px;line-height:1.15}
#actPanel[data-secret=yes][data-paused=yes] #actPrompt{visibility:hidden}
#screenImprov #actPanel .cp-row button{min-width:0;font-size:15px;padding:9px 6px}
body.pixel-party #screenImprov #actPanel{background:#392c7e;box-shadow:0 5px #15102d}
body.pixel-party #actPanel :is(.act-people>div,#actPrompt,#actBans,#actTime,#actStyle){border-radius:3px}
body.pixel-party #actPanel #actType{font-family:var(--pp-font),monospace;font-weight:400;text-shadow:0 3px #1e133a}
body #screenPlay #challengePanel .challenge-heading .eyebrow{display:block!important;color:#91f5e1;font:800 15px/1.25 Arial;text-transform:none;letter-spacing:0;overflow-wrap:anywhere}
body #screenPlay #challengePanel #challengePlayerName::before{content:"Playing · ";font-size:.76em;color:#ffda70}
body #screenPlay #activeCard[data-personal=yes] #cardInstruction{display:block!important}
body #screenChallengeCards #ccCard[data-personal=yes] #ccRule{font-weight:800;color:#ffdf84}
@media(max-height:680px){#screenImprov #actPanel{padding:10px}#actPrompt{margin:8px auto;padding:10px}.act-track{margin:7px 0}#actPanel #actTitle{font-size:22px}}
#screenImprov button{overflow-wrap:anywhere;white-space:normal;border-radius:14px;border:1px solid #866baa;background:#28254d;color:white;padding:10px;font:800 16px/1.25 Arial;min-height:48px}
#screenImprov #actGo{display:block;background:#ffc754;color:#15132f;width:100%;margin:10px auto}
#screenImprov .cp-row,#actOptions{display:grid;grid-template-columns:1fr 1fr;gap:10px}
#actOptions,#screenClassicStart #stageAudience{margin:16px auto}
#partyHome .party-mode[data-game-mode=improv]{--tint:#ffb9de;--a:#882f64;--b:#622576;--rim:#a74273}
.pixel-party #actPanel{border:4px solid #141337;background:#382c81;box-shadow:0 6px #171038;border-radius:12px}
.pixel-party.pixel-art-ready #partyHome nav button.party-mode[data-game-mode=improv]::after{content:"★  IMPROV  ★";width:94%;margin:3% auto;box-sizing:border-box;padding:6% 0;background:#ef4789;color:white;text-shadow:var(--pp-outline);font:400 clamp(23px,7vw,35px)/1 var(--pp-font);border:4px solid #131533;border-radius:12px;box-shadow:inset 0 -7px #a81d63,inset 0 6px #ff90b4,0 5px #131533}
`;

"use strict";
const CHALLENGES = [{"type":"🧠 Memory","title":"MARKET BAG","difficulty":"Easy","instruction":"Study for six seconds. Say every item in order once the list disappears.","task":"Pear, bread, milk, beans","memory":true},{"type":"🧠 Memory","title":"PAINT BOX","difficulty":"Easy","instruction":"Study for six seconds. Say every item in order once the list disappears.","task":"Red, blue, gold, green, pink","memory":true},{"type":"🧠 Memory","title":"ON THE ROAD","difficulty":"Easy","instruction":"Study for six seconds. Say every item in order once the list disappears.","task":"Bus, van, bike, tram, train","memory":true},{"type":"🧠 Memory","title":"KITTEN TRAIL","difficulty":"Easy","instruction":"Study for six seconds. Say every item in order once the list disappears.","task":"Tail, paw, ear, nose, whiskers","memory":true},{"type":"🧠 Memory","title":"CAFÉ ORDER","difficulty":"Easy","instruction":"Study for six seconds. Say every item in order once the list disappears.","task":"Tea, cake, juice, toast, jam","memory":true},{"type":"🧠 Memory","title":"LOST PROPERTY","difficulty":"Easy","instruction":"Study for six seconds. Say every item in order once the list disappears.","task":"Hat, scarf, keys, phone, glove","memory":true},{"type":"🧠 Memory","title":"DEEP SEA","difficulty":"Easy","instruction":"Study for six seconds. Say every item in order once the list disappears.","task":"Crab, seal, squid, whale, shark","memory":true},{"type":"🧠 Memory","title":"SECRET CODE","difficulty":"Easy","instruction":"Study for six seconds. Say every item in order once the list disappears.","task":"Seven, two, nine, four, six, one","memory":true},{"type":"🧠 Memory","title":"HOLIDAY","difficulty":"Medium","instruction":"Study for six seconds. Say every item in order once the list disappears.","task":"Sun, plane, pool, towel, book, sand","memory":true},{"type":"🧠 Memory","title":"PACKING LIST","difficulty":"Medium","instruction":"Study for six seconds. Say every item in order once the list disappears.","task":"Map, tent, torch, rope, mug, boots","memory":true},{"type":"🧠 Memory","title":"WEATHER VANE","difficulty":"Medium","instruction":"Study for six seconds. Say every item in order once the list disappears.","task":"East, north, west, north, south, east","memory":true},{"type":"🧠 Memory","title":"ZOO RUN","difficulty":"Medium","instruction":"Study for six seconds. Say every item in order once the list disappears.","task":"Panda, snake, tiger, owl, frog, goat","memory":true},{"type":"🧠 Memory","title":"TOY BOX","difficulty":"Medium","instruction":"Study for six seconds. Say every item in order once the list disappears.","task":"Kite, doll, brick, car, ball, bear","memory":true},{"type":"🧠 Memory","title":"GARDEN PATH","difficulty":"Medium","instruction":"Study for six seconds. Say every item in order once the list disappears.","task":"Rose, leaf, bee, pond, seed, gate, tree","memory":true},{"type":"🧠 Memory","title":"TIME MACHINE","difficulty":"Medium","instruction":"Study for six seconds. Say every item in order once the list disappears.","task":"March, June, May, July, April, August, January","memory":true},{"type":"🧠 Memory","title":"ACROSS TOWN","difficulty":"Hard","instruction":"Study for six seconds. Say every item in order once the list disappears.","task":"Shop, park, bank, pub, school, bridge, station","memory":true},{"type":"🧠 Memory","title":"MIX UP","difficulty":"Hard","instruction":"Study for six seconds. Say every item in order once the list disappears.","task":"Star, five, ice, fork, blue, drum, cake","memory":true},{"type":"🧠 Memory","title":"ANIMAL PARADE","difficulty":"Hard","instruction":"Study for six seconds. Say every item in order once the list disappears.","task":"Dog, bat, hen, fox, cat, ant, pig, rat","memory":true},{"type":"🧠 Memory","title":"WORD CHAIN","difficulty":"Hard","instruction":"Study for six seconds. Say every item in order once the list disappears.","task":"Moon, nail, lamp, pie, egg, gum, milk, key, yak","memory":true},{"type":"🎯 Under Pressure","title":"FRUIT BOWL","difficulty":"Easy","instruction":"Finish the task before the clock runs out.","task":"Name six different fruits."},{"type":"🎯 Under Pressure","title":"FAST COLOURS","difficulty":"Easy","instruction":"Finish the task before the clock runs out.","task":"Name eight colours without repeating one."},{"type":"🎯 Under Pressure","title":"SHOPPING TRIP","difficulty":"Easy","instruction":"Finish the task before the clock runs out.","task":"Name eight things you could buy in a bakery."},{"type":"🎯 Under Pressure","title":"TEAM SHEET","difficulty":"Easy","instruction":"Finish the task before the clock runs out.","task":"Name six different sports."},{"type":"🎯 Under Pressure","title":"NAME GAME","difficulty":"Easy","instruction":"Finish the task before the clock runs out.","task":"Give one first name for each letter from A to F."},{"type":"🎯 Under Pressure","title":"FOOD CHAIN","difficulty":"Medium","instruction":"Finish the task before the clock runs out.","task":"Name six foods starting with six different letters."},{"type":"🎯 Under Pressure","title":"RHYME TIME","difficulty":"Medium","instruction":"Finish the task before the clock runs out.","task":"Give five different words that rhyme with sun. No names."},{"type":"🎯 Under Pressure","title":"LETTER RUSH","difficulty":"Medium","instruction":"Finish the task before the clock runs out.","task":"Name eight things beginning with T."},{"type":"🎯 Under Pressure","title":"OPPOSITES","difficulty":"Medium","instruction":"Finish the task before the clock runs out.","task":"Say six pairs of opposites."},{"type":"🎯 Under Pressure","title":"CALENDAR","difficulty":"Medium","instruction":"Finish the task before the clock runs out.","task":"Say the months backwards from December to January."},{"type":"🎯 Under Pressure","title":"COUNTRY SPRINT","difficulty":"Medium","instruction":"Finish the task before the clock runs out.","task":"Name five countries without using the same starting letter twice."},{"type":"🎯 Under Pressure","title":"TWIN LETTERS","difficulty":"Hard","instruction":"Finish the task before the clock runs out.","task":"Name six words with double letters. Say which letter repeats in each."},{"type":"🎯 Under Pressure","title":"WORD LADDER","difficulty":"Hard","instruction":"Say seven different words in a chain. For example, cat → train → nose.","task":"Start with any word. Say six more. Each starts with the last letter of the word before it. No repeats."},{"type":"🎯 Under Pressure","title":"FILM BUFF","difficulty":"Hard","instruction":"Finish the task before the clock runs out.","task":"Name five different films with an animal in the story."},{"type":"🎯 Under Pressure","title":"ALPHABET ANIMALS","difficulty":"Hard","instruction":"Finish the task before the clock runs out.","task":"Name seven animals from A to G in order. Use one per letter."},{"type":"🎯 Under Pressure","title":"NO E","difficulty":"Extreme","instruction":"Finish the task before the clock runs out.","task":"Name ten foods whose names contain no letter E."},{"type":"🎯 Under Pressure","title":"SPLIT FOCUS","difficulty":"Extreme","instruction":"Finish the task before the clock runs out.","task":"Count to ten, adding a letter after each number. Start with “1, A, 2, B” and finish at “10, J”."},{"type":"🎯 Under Pressure","title":"ODD NUMBERS","difficulty":"Hard","instruction":"Complete the task before time runs out.","task":"Name five odd numbers below twenty."},{"type":"🎯 Under Pressure","title":"TOWN TRAIL","difficulty":"Hard","instruction":"Complete the task before time runs out.","task":"Name five different towns beginning with five different letters."},{"type":"🎯 Under Pressure","title":"COLOUR MIX","difficulty":"Extreme","instruction":"Complete the task before time runs out.","task":"Name six things that come in more than one colour."},{"type":"🎯 Under Pressure","title":"TICKETS PLEASE","difficulty":"Extreme","instruction":"Complete the task before time runs out.","task":"Name four kinds of transport that need a ticket."},{"type":"🎯 Under Pressure","title":"TINY THINGS","difficulty":"Extreme","instruction":"Complete the task before time runs out.","task":"Name six things smaller than a coin."},{"type":"🎯 Under Pressure","title":"BACKWARDS","difficulty":"Hard","instruction":"Complete the task before time runs out.","task":"Spell three different four-letter words backwards."},{"type":"🎯 Under Pressure","title":"SEVENS","difficulty":"Hard","instruction":"Complete the task before time runs out.","task":"Name seven different numbers containing the digit seven."},{"type":"🎯 Under Pressure","title":"WORLD TOUR","difficulty":"Extreme","instruction":"Complete the task before time runs out.","task":"Name four things you can ride that have no engine."},{"type":"🎯 Under Pressure","title":"COUNT DOWN","difficulty":"Easy","instruction":"Complete the task before time runs out.","task":"Count down from twenty to zero in twos."},{"type":"🎯 Under Pressure","title":"PAIR UP","difficulty":"Medium","instruction":"Complete the task before time runs out.","task":"Name five things sold in pairs."}];
studioSet(CHALLENGES,"wild");
"use strict";
let installOffer=null;
function installWebApp(){
  if(!window.isSecureContext||!window.navigator?.serviceWorker)return;
  function link(rel,url){
    const tag=document.querySelector('link[rel="'+rel+'"]')||document.createElement("link");
    tag.rel=rel;
    tag.href=url;
    if(!tag.parentNode)document.head.appendChild(tag);
  }
  link("manifest","./manifest.webmanifest");
  link("apple-touch-icon","./bet-180.png");
  window.addEventListener("beforeinstallprompt",event=>{
    event.preventDefault();
    installOffer=event;
    paintInstall();
  });
  window.addEventListener("appinstalled",()=>{
    installOffer=null;
    paintInstall(true);
  });
  navigator.serviceWorker.register("./sw.js",{scope:"./",updateViaCache:"none"})
    .catch(()=>console.warn("Offline play unavailable. Check sw.js and app assets."));
}
function paintInstall(installed=false){
  const button=getElement("installBet");
  if(!button)return;
  const standalone=installed||window.matchMedia?.("(display-mode: standalone)")?.matches||window.navigator?.standalone;
  button.hidden=!!standalone||!installOffer;
  button.style.display=button.hidden?"none":"block";
  setText("installTip",standalone?"Bet On It! is installed.":installOffer?"Play from your home screen.":"To install, use your browser’s Install app or Add to Home Screen option. On iPhone, open in Safari and tap Share, then Add to Home Screen.");
  button.onclick=async()=>{
    const prompt=installOffer;
    if(!prompt)return;
    installOffer=null;
    try{await prompt.prompt();await prompt.userChoice;}finally{paintInstall();}
  };
}

"use strict";
// Shared finish layer. Keep transforms off gesture surfaces and tutorial ancestors.
const finishCSS=`
/* Support upgrades where an earlier stylesheet is still cached. */
#screenPlay #classicCardPicker .classic-choice-card{opacity:1}

#turnNotice[data-kind=pass] #noticeTitle{line-height:1.1;overflow-wrap:anywhere}
#turnNotice[data-kind=pass] #noticeBody{margin-bottom:15px}
body:not(.pixel-party) #partyHome .party-brand{padding-bottom:16px}
body:not(.pixel-party) #partyHome .party-brand p{font:700 14px Arial;color:#cbd6f9;letter-spacing:.4px}
body:not(.pixel-party) #partyHome nav{gap:13px}
body:not(.pixel-party) #partyHome nav button.party-mode{
  min-height:105px;padding:14px 5%;border-radius:20px;border:1px solid var(--rim);
  background:radial-gradient(ellipse at 92% 40%,var(--b),transparent 60%),linear-gradient(115deg,#101832 12%,var(--a));
  box-shadow:inset 0 1px #ffffff26,0 3px var(--rim),0 9px 21px #02051b55;
}
body:not(.pixel-party) #partyHome nav button.party-mode:first-child{--a:#523044;--b:#a6581e;--rim:#e8ac44;min-height:117px}
body:not(.pixel-party) #partyHome nav button.party-mode[data-game-mode=improv]{--a:#5a2047;--b:#aa397a;--rim:#c14f88;--tint:#ffb5db}
body:not(.pixel-party) #partyHome nav button.party-mode:before{
  inset:auto -4% auto auto;width:41%;height:auto;aspect-ratio:1;border-radius:50%;clip-path:none;
  background:repeating-radial-gradient(circle,transparent 0 17%,#ffffff13 17.5% 18.5%,transparent 19% 24%);
}
body:not(.pixel-party) #partyHome nav button.party-mode .party-art{right:4%;width:25%;top:50%;max-height:84%}
body:not(.pixel-party) #partyHome nav .party-mode:not(:first-child) b{display:none}
body:not(.pixel-party) #partyHome nav button.party-mode .party-copy{gap:5px;width:70%}
body:not(.pixel-party) #partyHome nav button.party-mode:first-child b{font-size:11px;padding:4px 10px;margin-top:2px}
body:not(.pixel-party) #partyHome nav button.party-mode:first-child strong{font-size:clamp(27px,8vw,38px)}
body:not(.pixel-party) #partyHome nav button.party-mode small{font-size:11px;letter-spacing:1.3px}
body:not(.pixel-party) #partyHome nav button.party-mode:focus-visible{outline:3px solid var(--tint);outline-offset:4px}
body:not(.pixel-party) #partyHome footer button{border-radius:12px;background:#16213b;border:1px solid #35456a;padding:8px 2px}
@media(max-height:760px){
 body:not(.pixel-party) #partyHome nav button.party-mode{min-height:85px;padding-block:10px}
 body:not(.pixel-party) #partyHome nav button.party-mode:first-child{min-height:94px}
 body:not(.pixel-party) #partyHome nav button.party-mode .party-copy{gap:3px}
 body:not(.pixel-party) #partyHome .party-brand p{display:none}
}
@media(hover:hover){
 body:not(.pixel-party):not(.party-still) #partyHome button.party-mode:hover .party-art{rotate:5deg;scale:1.06}
}
#screenCelebration #winnerHeading,#screenCelebration #winnerName,#ccResults #ccWinner{text-wrap:balance;overflow-wrap:anywhere}
body:not(.pixel-party) #screenCelebration .celebration-stars,body:not(.pixel-party) #screenCelebration .celebration-content>.eyebrow{display:none}
.pixel-party #screenCelebration .winner-trophy{display:none}
body:not(.pixel-party) #screenCelebration .winner-trophy{font-size:0;margin:0}
body:not(.pixel-party) #screenCelebration .winner-trophy svg{width:clamp(74px,14svh,120px);height:auto;display:block;margin:0 auto;filter:drop-shadow(0 8px 15px #ffb12d4a)}
body:not(.pixel-party) #screenCelebration #winnerHeading{font:italic 1000 clamp(25px,7vw,38px)/1.1 Arial;margin:12px auto;color:white;letter-spacing:-1px}
body:not(.pixel-party) #screenCelebration .winner-card,body:not(.pixel-party) #screenChallengeCards #ccResults>.cc-card{
 border:1px solid #ffd56f;border-radius:24px;padding:22px 15px;
 background:radial-gradient(ellipse at 50% -20%,#f9af4b51,transparent 70%),linear-gradient(135deg,#273465,#161b38);
 box-shadow:inset 0 1px #fff5,0 5px #875227,0 10px 36px #fdb3371f;
}
body:not(.pixel-party) #screenCelebration #winnerLabel,body:not(.pixel-party) #ccResults #ccResultLabel{color:#ffdb77;font:900 12px Arial;text-transform:uppercase;letter-spacing:2.2px}
body:not(.pixel-party) #screenCelebration #winnerScore{font:900 25px Arial;letter-spacing:.5px}
#screenCelebration #matchReason{line-height:1.45;text-wrap:balance}
#screenCelebration #winnerName,#ccResults #ccWinner{overflow-wrap:anywhere}
@media(prefers-reduced-motion:no-preference){
 body:not(.party-still) #partyHome .party-art{transition:rotate .2s ease,scale .2s ease}
 body:not(.party-still) #partyHome .party-mode:nth-child(4){animation-delay:.14s}
 body:not(.party-still) #screenPlay #classicCardPicker .classic-choice-card{animation:boDeal .26s cubic-bezier(.2,.76,.24,1) backwards}
 body:not(.party-still) #screenPlay #classicCardPicker .classic-choice-card:nth-child(2){animation-delay:40ms}
 body:not(.party-still) #screenPlay #classicCardPicker .classic-choice-card:nth-child(3){animation-delay:80ms}
 body:not(.party-still) #screenPlay #classicCardPicker .classic-choice-card:nth-child(4){animation-delay:120ms}
 body:not(.party-still) #screenPlay #activeCard.card-deal-animation{animation:boDeal .31s cubic-bezier(.17,.83,.26,1) backwards}
 body:not(.party-still) #actPanel[data-phase=live] #actTitle,body:not(.party-still) #judgeResult,body:not(.party-still) #screenChallengeCards .cc-enter{animation:boLift .21s ease-out backwards}
 body:not(.party-still) :is(#firstSetup,#gameBrief,#modeHelp)[open],body:not(.party-still) .screen.active .setup-surface:not([hidden]):not(#actPanel){animation:boLift .18s ease-out backwards}
 body:not(.party-still) #screenCelebration.active .winner-trophy,body:not(.party-still) .screen.active .pixel-podium>div{animation:boCrown .46s cubic-bezier(.3,.9,.39,1.3) backwards}
 body:not(.party-still) #screenCelebration.active .winner-card,body:not(.party-still) #ccResults:not([hidden])>.cc-card{animation:boLift .32s .06s ease-out backwards}
 body.pixel-party:not(.party-still) #screenPlay #activeCard.card-deal-animation,body.pixel-party:not(.party-still) #screenPlay #classicCardPicker .classic-choice-card{animation:boLift .18s steps(5) backwards}
}
@keyframes boDeal{from{opacity:.65;transform:perspective(900px) rotateX(8deg) rotateY(-14deg) translateY(9px) scale(.965)}70%{transform:perspective(900px) rotateY(1deg) translateY(-2px)}to{transform:none;opacity:1}}
@keyframes boLift{from{opacity:.68;translate:0 9px}to{opacity:1;translate:0 0}}
@keyframes boCrown{from{scale:.78;translate:0 16px;opacity:.35}to{scale:1;translate:0 0;opacity:1}}
`;

"use strict";
// Phase 1 • home and local preferences. No external assets required.
const partyPrefsKey="betonit.party.v2";
let rememberGroup=true;
let restoredAudio=null;
const mix7={game:DEV.audio.volume,clock:DEV.audio.volume,effects:DEV.audio.effectVolume};
const mixLabels={game:"Game music",clock:"Countdown",effects:"Sound effects"};
function volume7(plan){
 if(plan.deadline)return (plan.key==="rush"?mix7.clock:mix7.game)/100;
 return (["screenPlay","screenImprov","screenSwipe","screenChallengeCards","screenTiebreak"].includes(musicScreen)?mix7.game:musicVolume)/100;
}
function mixMarkup(){
 return Object.entries(mixLabels).map(([key,label])=>`<label for="mix-${key}">${label}<output id="read-${key}"></output><input id="mix-${key}" type="range" min="0" max="100"></label>`).join("");
}
function connectMix(){
 for(const key of Object.keys(mix7)){
  const el=getElement("mix-"+key);
  el.value=String(mix7[key]);setText("read-"+key,mix7[key]+"%");
  el.oninput=()=>{
   mix7[key]=Number(el.value);setText("read-"+key,el.value+"%");
   syncCueBus();refreshMusic();if(kids)toyMusic();savePartyPrefs();
  };
 }
}
function syncKidAudio(){
 if(!kids)return;
 kids.music=musicEnabled;kids.sounds=sfxEnabled;toyMusic();
}
let menuChoice="main", mainBuffer=null, mainLoading=false, mainUnavailable=false;
function paintMenuChoice(){
  getElement("menuMain")?.setAttribute("aria-pressed",String(menuChoice==="main"));
  getElement("menuOriginal")?.setAttribute("aria-pressed",String(menuChoice==="original"));
  setText("menuStatus",menuChoice==="main"&&mainUnavailable?"Main theme unavailable. Using the original. Tap Main theme to retry.":!musicEnabled?"Music is off. Your choice is saved.":"");
}
function chooseMenuSong(choice){
  menuChoice=choice;
  if(choice==="main")mainUnavailable=false;
  savePartyPrefs();
  paintMenuChoice();
  refreshMusic();
}
async function loadMainTheme(){
  if(mainLoading||mainBuffer||mainUnavailable)return;
  mainLoading=true;
  try{
    const response=await window.fetch("assets/main-theme.mp3");
    if(!response.ok)throw Error("Menu track unavailable");
    const bytes=await response.arrayBuffer();
    const ctx=cueContext;
    mainBuffer=await new Promise((resolve,reject)=>ctx.decodeAudioData(bytes,resolve,reject));
  }catch{
    mainUnavailable=true;
    paintMenuChoice();
  }finally{
    mainLoading=false;
    // Re-check the current screen in case play began during the download.
    refreshMusic();
  }
}
function savePartyPrefs(){
  
  try {
    localStorage.setItem(partyPrefsKey,JSON.stringify({
      musicEnabled,sfxEnabled,musicVolume,menuChoice,mix7,rememberGroup,hapticOn,motionOn,
      looks:rememberGroup?players.map(p=>[p.tint,AVATARS.indexOf(p.avatar)]):[],
      names:rememberGroup?players.map(p=>p.name.trim().slice(0,20)):[]
    }));
  } catch { /* Private browsing can disable device storage. */ }
}
function restorePartyPrefs(){
  try {
    const saved=JSON.parse(localStorage.getItem(partyPrefsKey));
    if(!saved) return;
    menuChoice=saved.menuChoice==="original"?"original":"main";
    if(Number.isFinite(saved.musicVolume))musicVolume=Math.max(0,Math.min(100,saved.musicVolume));
    for(const key of Object.keys(mix7)){
      const v=saved.mix7?.[key];
      mix7[key]=Number.isFinite(v)?Math.max(0,Math.min(100,v)):key==="effects"?DEV.audio.effectVolume:musicVolume;
    }
    musicEnabled=saved.musicEnabled!==false;
    sfxEnabled=saved.sfxEnabled!==false;
    hapticOn=saved.hapticOn===true;
    motionOn=saved.motionOn!==false;
    rememberGroup=saved.rememberGroup!==false;
    if(rememberGroup && Array.isArray(saved.names) && saved.names.length && saved.names.length<=12 &&
       saved.names.every(n=>typeof n==="string")){
      players=saved.names.map((n,i)=>({...createPlayer(n.slice(0,20)||"Player "+(i+1)),tint:saved.looks?.[i]?.[0],avatar:AVATARS[saved.looks?.[i]?.[1]]||AVATARS[i%AVATARS.length]}));
      assignColours(players);
      setGameMode(players.length>1?"group":"solo");
    }
  } catch {}
}
function applyPartyAudio(fromControl=false){
  try {
    window.Sound?.setMusic?.(false);
    window.Sound?.setSfx?.(sfxEnabled&&activeSkin!=="pixel");
  } catch {}
  if(fromControl)unlockMusic();
  syncKidAudio();
  if(!musicEnabled)stopMusic();
  updateAudioButtons();
}
function partyIcon(id){
  const paths={
    sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q7 7 0 14"/>',
    off:'<path d="M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6"/>',
    settings:'<path d="M3 6h6m4 0h8M3 18h10m4 0h4M3 12h2m4 0h12"/><circle cx="11" cy="6" r="2"/><circle cx="15" cy="18" r="2"/><circle cx="7" cy="12" r="2"/>',
    guide:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 5 2q-2 1-2 3m0 3h.01"/>',
    library:'<path d="m2 8 10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5"/>',
    next:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
    close:'<path d="m6 6 12 12M18 6 6 18"/>'
  };
  return '<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+paths[id]+'</svg>';
}
function syncPartyAudio(){
  paintMenuChoice();
  const b=getElement("partySound");
  if(!b)return;
  const on=musicEnabled||sfxEnabled;
  b.innerHTML=partyIcon(on?"sound":"off");
  b.setAttribute("aria-label",on?"Mute all audio":"Restore audio");
  for(const [id,value] of [["partyMusic",musicEnabled],["partyEffects",sfxEnabled],["partyNames",rememberGroup],["partyMotion",motionOn&&!motionPreference?.matches],["partyHaptics",hapticOn&&canPulse()]]){
    const field=getElement(id);
    if(field)field.checked=value;
  }
}
function partyArt(mode) {
  const art={
    improv:`<path d="M20 52Q60 67 96 45L96 78Q65 133 24 89Z" fill="url(#pimprov)"/><path d="M34 73 Q43 64 51 73 M68 72 Q76 62 83 70 M44 84 Q58 104 77 81" stroke="#3e1345" fill="none" stroke-width="6"/><path d="M25 42V13L42 27 61 6 74 27 93 15V39Q63 52 25 42" fill="#ffcc60"/>`,
    classic:`<path d="M38 30H14q1 37 34 38M82 30h24Q105 67 72 68" fill="none" stroke="#ffc43e" stroke-width="9"/>
      <path d="M53 68h14v20l12 7H41l12-7z" fill="#efa222"/>
      <path d="M31 22h58c-1 34-9 55-29 55S32 56 31 22" fill="url(#pclassic)"/>
      <path d="M38 29q1 24 10 33" fill="none" stroke="#fff6b0" stroke-width="5"/>
      <rect x="27" y="17" width="66" height="9" rx="4" fill="#fff2a2"/>
      <path d="m60 31 5 11 12 1-9 8 2 12-10-6-11 6 3-12-9-8 12-1z" fill="#9c5101"/>
      <rect x="35" y="92" width="50" height="13" rx="4" fill="url(#pclassic)"/>`,
    swipe:`<path d="M68 10 23 68h32l-8 43 51-65H68l15-36z" fill="#067bd4" transform="translate(2 6)"/>
      <path d="M68 10 23 68h32l-8 43 51-65H68l15-36z" fill="url(#pswipe)"/>
      <path d="M68 10 23 68l38-14 22-44z" fill="#d6ffff"/>`,
    challenge:`<circle cx="57" cy="62" r="45" fill="#132953" stroke="#11305c" stroke-width="6"/>
      <circle cx="57" cy="59" r="44" fill="url(#pchallenge)"/>
      <circle cx="57" cy="59" r="31" fill="#172e63"/><circle cx="57" cy="59" r="20" fill="url(#pchallenge)"/>
      <circle cx="57" cy="59" r="9" fill="#14234a"/>
      <path d="M57 59 92 24" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
      <path d="M81 34 85 14 101 2 100 19 117 22 102 34z" fill="#ffdc61"/>`
  };
  const stops={improv:["#fff","#ffa0d9","#ff59a4"],classic:["#fff6ac","#ffca32","#ed8a12"],challenge:["#e5ffff","#6de8ff","#2bafff"],swipe:["#fff3ff","#e3baff","#bc71ff"]}[mode];
  return `<svg class="party-art" aria-hidden="true" viewBox="0 0 120 120"><defs><linearGradient id="p${mode}" x2="1" y2=".65">${stops.map((c,i)=>'<stop offset="'+i/2+'" stop-color="'+c+'"/>').join("")}</linearGradient></defs>
    <path fill="currentColor" d="m20 4 2 6 6 2-6 2-2 6-2-6-6-2 6-2zm82 74 3 8 8 3-8 3-3 8-3-8-8-3 8-3zM15 81l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>
    <g transform="rotate(9 60 60)">${art[mode]}</g></svg>`;
}
const partyModes=[
  ["classic","Classic","2–12 players","Outbid your friends. Prove it against the clock."],
  ["challenge","Beat the Bet","1–12 players","Hit your target or risk double points."],
  ["swipe","Quickfire","No setup","You make the rules, we bring the cards"],
  ["improv","Improv","2–12 players","Act out scenes, give clues and make it up."]
].filter(row=>DEV[{classic:"classic",challenge:"beat",swipe:"quickfire",improv:"improv"}[row[0]]].enabled);
function partyMarkup(){
  return `<div id="partyHome">
  <div class="party-top"><span>FIVE WAYS TO PLAY</span>
    <button id="partySound" type="button" aria-label="Audio"></button>
    <button type="button" data-party-panel="settings" aria-label="Settings">${partyIcon("settings")}</button>
  </div>
  <header class="party-brand">
    <h1><img src="bet-180.png" width="180" height="180" alt="Bet On It!"></h1>
    <p>Big talk. Bigger pressure.</p>
  </header>
  <nav aria-label="Choose a game">${partyModes.map(([key,name,count,description])=>`
    <button type="button" data-game-mode="${key}" class="party-mode">
      ${partyArt(key)}
      <span class="party-copy"><small>${count}</small><strong>${name}</strong><span>${description}</span>
      <b>${key==="classic"?"Recommended":"Play"} ${partyIcon("next")}</b></span>
    </button>`).join("")}
  </nav>
  <div id="morePlay"><button id="openKids">🌈 Just for Kids</button><button id="connectTV">▣ Play on TV</button></div>
  <div id="connectPanel" hidden><button id="startTV">Use this screen as the TV</button><input inputmode="numeric" id="roomNumber" maxlength="6" placeholder="6-digit room code" aria-label="Room code"><button id="joinTV">Join as host</button><p id="roomStatus" role="status">Open the connected edition on both devices.</p></div>
  <footer>${[["guide","How to play"],["library","Card library"],["settings","Settings"]].map(([id,title])=>'<button type="button" data-party-panel="'+id+'">'+partyIcon(id)+title+'</button>').join("")}</footer>
  <button id="installBet" type="button" hidden>Install Bet On It!</button>
  <div class="party-version">BET ON IT! · v${releaseVersion}</div>
  <dialog id="partyPanel" aria-labelledby="partyHeading">
    <div class="party-bar"><h2 id="partyHeading"></h2><button type="button" id="partyClose" aria-label="Close">${partyIcon("close")}</button></div>
    <div id="partyContent"></div>
  </dialog></div>`;
}
function partyLibrary(){
  const content=getElement("partyContent");
  content.innerHTML=`<p>Browse all ${TOTAL_CATEGORY_CARDS+CHALLENGE_CARDS.length+IMPROV_CARDS.length+personalDeck.length} cards. Personalised examples use Troy and Chad.</p>
    <label><input id="partyAdult" type="checkbox"> Show 18+ themes here</label>
    <select id="partyPack" aria-label="Choose a deck"></select>
    <select id="partyLevel" aria-label="Difficulty"><option value="">All difficulties</option>${DIFFICULTIES.map(d=>'<option>'+d+'</option>').join("")}</select>
    <input id="partySearch" type="search" placeholder="Find a card…" aria-label="Search cards">
    <select id="ratingFilter" aria-label="Filter by rating"><option value="">All ratings</option><option value="any">Rated on this device</option>${ratingLabels.slice(1).map((label,i)=>'<option value="'+(i+1)+'">'+label+'</option>').join("")}</select>
    <small>Ratings stay on this device. Choose Rate card to clear your rating.</small>
    <p id="partyCount" role="status"></p><div id="partyList"></div><button id="partyMore" type="button">Show more</button>`;
  const pack=getElement("partyPack"),level=getElement("partyLevel"),search=getElement("partySearch"),
    adult=getElement("partyAdult"),list=getElement("partyList"),more=getElement("partyMore");
  const ratingFilter=getElement("ratingFilter");
  ratingFilter.onchange=filter;
  let rows=[],shown=0;
  function page(){
    for(const c of rows.slice(shown,shown+20)){
      const row=document.createElement("article"),title=document.createElement("small");
      title.textContent=(c.type||c.theme)+" · "+c.difficulty;
      title.style.color=LEVEL_COLOURS[c.difficulty];
      if(Object.hasOwn(formats,c.type)){
        const d=actGuide({card:c,lead:"Chad",partner:"Troy"},true);
        row.append(title,c.title+" — "+d.rule+(d.bans.length?" Avoid · "+d.bans.join(", "):"")+(d.tip?" "+d.tip:""));
      }else row.append(title,c.type?c.title+" — "+c.instruction+" "+(c.task||""):c.category+" — "+explain(c));
      row.appendChild(ratingPicker(c));
      list.appendChild(row);
      shown++;
    }
    more.hidden=shown>=rows.length;
  }
  function filter(){
    const q=search.value.trim().toLowerCase();
    rows=[...(adult.checked?THEMES:CATEGORIES).flatMap(p=>ALL_CATEGORIES[p.name]),...CHALLENGE_CARDS,...IMPROV_CARDS.filter(c=>!c.adult||adult.checked).map(c=>c.personal?{...c,template:c.title,title:c.title.replace(/@/g,"Troy").replace(/#/g,"Chad")}:c),
      ...personalDeck.filter(c=>!c.adult||adult.checked).map(c=>({...c,personal:true,theme:c.group==="Everyone Knows"?c.group:"It’s Personal!",template:c.text,category:c.text.replace(/@/g,"Troy"),rule:c.group==="Everyone Knows"?"Everyone agrees.":"Troy judges."}))]
      .filter(c=>!ratingFilter.value||(ratingFilter.value==="any"?ratings.has(cardKey(c)):ratings.get(cardKey(c))===Number(ratingFilter.value)))
      .filter(c=>(!pack.value || (c.type||c.theme)===pack.value) && (!level.value||level.value===c.difficulty)
        && [c.type,c.theme,c.title,c.task,c.category].join(" ").toLowerCase().includes(q));
    list.replaceChildren();
    shown=0;
    setText("partyCount",rows.length===1?"1 card":rows.length+" cards");
    page();
  }
  function populate(){
    pack.replaceChildren(new Option("All decks",""));
    for(const p of adult.checked?THEMES:CATEGORIES)pack.add(new Option(p.icon+" "+p.name,p.name));
    for(const type of new Set(["It’s Personal!","Everyone Knows",...[...CHALLENGE_CARDS,...IMPROV_CARDS].filter(c=>!c.adult||adult.checked).map(c=>c.type)]))pack.add(new Option(type,type));
    filter();
  }
  adult.onchange=populate;
  pack.onchange=level.onchange=search.oninput=filter;
  more.onclick=page;
  populate();
}
function askForget72(box){
 box.checked=true;
 const dlg=document.createElement("dialog");
 dlg.id="forget72";dlg.setAttribute("aria-labelledby","forgetTitle");
 dlg.innerHTML='<h2 id="forgetTitle">Forget saved players?</h2><p>Names and avatars will be removed from this device. Your current game stays the same.</p><button type="button" autofocus>Keep names</button><button type="button">Forget names</button>';
 document.body.appendChild(dlg);
 dlg.onclose=()=>{dlg.remove();box.focus()};
 const [keep,forget]=dlg.querySelectorAll("button");
 keep.onclick=()=>dlg.close();
 forget.onclick=()=>{rememberGroup=false;box.checked=false;savePartyPrefs();dlg.close()};
 dlg.showModal();
}
function partyPanelOpen(which){
  const panel=getElement("partyPanel"),content=getElement("partyContent");
  setText("partyHeading",{guide:"How to play",settings:"Settings",library:"Card library"}[which]);
  panel.dataset.page=which;
  if(which==="library")partyLibrary();
  if(which==="guide")ruleMenu(content);
  if(which==="settings"){
    content.innerHTML=`<div class="preferences72">
      <div class="toggles72">
       ${[["partyMusic","Music"],["partyEffects","Sound effects"],["partyMotion","Animations"],["partyHaptics","Vibration"]].map(([id,text])=>'<label>'+text+'<input role="switch" type="checkbox" id="'+id+'"></label>').join("")}
      </div>
      <section id="menuSongs" aria-label="Menu soundtrack">
        <strong>Menu soundtrack</strong>
        <button type="button" id="menuMain">Main theme</button>
        <button type="button" id="menuOriginal">Original theme</button>
        <p id="menuStatus" role="status"></p>
      </section>
      <div class="mix7">
       <label for="musicVolume">Menu music<output id="volumeText"></output><input id="musicVolume" type="range" min="0" max="100"></label>
       ${mixMarkup()}
      </div>
      <label class="remember72">Remember players<input role="switch" type="checkbox" id="partyNames"></label>
      <button id="save72" type="button">Save &amp; close</button>
      ${vaultMarkup()}</div>`;
    getElement("save72").onclick=()=>{savePartyPrefs();panel.close()};
    connectVault();
    syncPartyAudio();
    getElement("menuMain").onclick=()=>chooseMenuSong("main");
    getElement("menuOriginal").onclick=()=>chooseMenuSong("original");
    getElement("partyMusic").onchange=e=>{musicEnabled=e.target.checked;restoredAudio=null;applyPartyAudio(true);savePartyPrefs();};
    getElement("partyEffects").onchange=e=>{sfxEnabled=e.target.checked;restoredAudio=null;applyPartyAudio(true);savePartyPrefs();playSound("select");};
    connectMix();
    const volume=getElement("musicVolume");
    volume.value=String(musicVolume);
    setText("volumeText",musicVolume+"%");
    volume.oninput=()=>{musicVolume=Number(volume.value);setText("volumeText",musicVolume+"%");refreshMusic();savePartyPrefs();};
    const motion=getElement("partyMotion"),vibration=getElement("partyHaptics");
    motion.disabled=!!motionPreference?.matches;
    vibration.disabled=!canPulse();
    for(const [input,note] of [[motion,"Reduced motion is on"],[vibration,"Unavailable on this device"]]){
      if(input.disabled&&input.parentElement)input.parentElement.insertAdjacentHTML("beforeend","<small>"+note+"</small>");
    }
    motion.onchange=()=>{motionOn=motion.checked;applyMotion();savePartyPrefs();};
    vibration.onchange=()=>{hapticOn=vibration.checked;if(hapticOn)pulseDevice(35);savePartyPrefs();};
    getElement("partyNames").onchange=e=>{
      if(!e.target.checked)return askForget72(e.target);
      rememberGroup=true;savePartyPrefs();
    };
  }
  panel.showModal();
  panel.scrollTop=0;
}
function installPartyHome(){
  installWebApp();
  const screen=getElement("screenWelcome");
  if(!screen || !screen.replaceChildren)return;
  const style=document.createElement("style");
  style.textContent=partyCSS+finishCSS;
  document.head.appendChild(style);
  screen.innerHTML=partyMarkup();paintInstall();
  screen.querySelectorAll("[data-party-panel]").forEach(b=>b.onclick=()=>partyPanelOpen(b.dataset.partyPanel));
  getElement("partyClose").onclick=()=>getElement("partyPanel").close();
  getElement("partyPanel").onclose=()=>{getElement("partyContent").replaceChildren();focusLesson()};
  getElement("partySound").onclick=()=>{
    if(musicEnabled||sfxEnabled){
      restoredAudio=[musicEnabled,sfxEnabled];
      musicEnabled=sfxEnabled=false;
    }else [musicEnabled,sfxEnabled]=restoredAudio||[true,true];
    applyPartyAudio(true);
    savePartyPrefs();
  };
  restorePartyPrefs();
  applyPartyAudio();
}

const partyCSS=`
.audio-bar {display:none!important}
#screenWelcome #partyHome {--u:clamp(11px,1.72svh,18px);font:500 15px/1.32 Arial,sans-serif;color:#f8fbff;max-width:480px;margin:auto;text-align:left}
#partyHome button,#partyPanel #partyClose {display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:44px;background:none;border:none;padding:0;color:inherit;transition:filter .16s,transform .16s}
#partyHome button:hover {filter:brightness(1.16)}
#partyHome button:active {transform:scale(.98)}
#partyHome .party-top,#partyPanel .party-bar {display:flex;align-items:center;gap:8px}
#partyHome .party-top span {margin-right:auto;letter-spacing:1.5px;color:#c2cff4;font:bold 10px Arial}
#partyHome .party-top button,#partyPanel .party-bar button {width:44px;color:#dce6ff;background:#192444;border:1px solid #3c4a70;border-radius:50%}
#partyHome .party-brand {text-align:center;position:relative;padding:4px 0 12px}
#partyHome .party-brand h1{display:flex;justify-content:center;margin:0;padding:0;line-height:1}
#partyHome .party-brand h1 img{display:block;width:clamp(92px,18svh,156px);max-width:100%;height:auto;aspect-ratio:1;object-fit:contain;border-radius:18%;box-shadow:0 4px 12px #03091f40}
.pixel-party #partyHome .party-brand h1 img{border-radius:10%;box-shadow:0 4px #070d28}
#partyHome .party-brand p {font:italic 700 clamp(14px,4.1vw,18px) Arial;letter-spacing:.25px;margin:11px 0 4px;color:#dce6ff}
#partyHome nav {display:grid;gap:var(--u)}
#partyHome button.party-mode {--tint:#ffdb57;--a:#44351f;--b:#925810;--rim:#b77a22;display:flex;justify-content:flex-start;overflow:hidden;isolation:isolate;position:relative;width:100%;border:1px solid var(--tint);border-radius:21px;box-shadow:0 4px var(--rim),0 10px 20px #02051d55;text-align:left;padding:calc(var(--u)*1.25) 5.6%;background:radial-gradient(ellipse at 96% 50%,var(--b),transparent 63%),linear-gradient(115deg,#111936,var(--a))}
#partyHome .party-mode[data-game-mode=challenge] {--tint:#70e8ff;--a:#0f3a72;--b:#126cb7;--rim:#196a9e}
#partyHome .party-mode[data-game-mode=swipe] {--tint:#e6b1ff;--a:#391f67;--b:#7437ba;--rim:#744399}
#partyHome .party-mode::before {content:"";position:absolute;inset:0 0 0 57%;background:repeating-linear-gradient(117deg,transparent 0 12px,#ffffff0c 12px 16px);z-index:-1;clip-path:polygon(38% 0,100% 0,100% 100%,0 100%)}
#partyHome .party-art {position:absolute;right:4%;top:50%;transform:translateY(-50%);width:26%;max-height:93%;color:var(--tint);filter:drop-shadow(0 6px 1px #03091e55)}
#partyHome .party-copy {display:grid;gap:4px;width:70%}
#partyHome .party-copy small {text-transform:uppercase;color:var(--tint);font:bold 10px Arial;letter-spacing:1.3px}
#partyHome .party-copy strong {font:italic 1000 clamp(20px,6.5vw,31px)/1.04 Arial;letter-spacing:-.05em;text-transform:uppercase}
#partyHome .party-copy span {font:500 clamp(13px,3.6vw,16px)/1.3 Arial;color:#f3f5ff;text-wrap:pretty}
#partyHome .party-copy b {color:var(--tint);font:900 12px Arial;text-transform:uppercase;display:flex;gap:6px;align-items:center}
#partyHome .party-mode:first-child {padding-block:calc(var(--u)*1.6)}
#partyHome .party-mode:first-child strong {font-size:clamp(30px,9vw,43px)}
#partyHome .party-mode:first-child .party-art {width:33%;right:1%}
#partyHome .party-mode:first-child b {width:max-content;color:#131832;background:var(--tint);padding:7px 13px;margin-top:5px;border-radius:10px;box-shadow:0 3px #bf8118}
#partyHome [data-game-mode="challenge"] .party-copy strong{font-size:clamp(19px,5.3vw,27px)}
#partyHome footer {display:flex;justify-content:space-around;gap:4px;margin:calc(var(--u)*1.3) 0 9px}
#partyHome footer button {flex:1;flex-direction:column;color:#d5ddff;font:700 12px Arial;padding-block:5px}
#partyHome .party-version {text-align:center;font:700 10px Arial;letter-spacing:1.5px;color:#9faad2}
#partyPanel {width:min(440px,93vw);max-height:86svh;margin:auto;background:#111b37;color:#f9fbff;overscroll-behavior:contain;border:1px solid #687cb5;padding:0;border-radius:22px;box-shadow:0 18px 60px #0008}
#partyPanel::backdrop {background:#060921d9;backdrop-filter:blur(6px)}
#partyPanel .party-bar {position:sticky;top:0;padding:12px 16px;justify-content:space-between;background:#1b284a;z-index:2}
#partyPanel h2,#partyPanel h3 {margin:0;color:#ffda55;font:italic 900 22px Arial}
#partyPanel h3 {font-size:18px}
#partyContent #menuSongs{padding:14px 0 8px;display:grid;gap:8px;border-bottom:1px solid #47557b}
#partyContent #menuSongs button{display:flex;align-items:center;justify-content:flex-start;gap:8px;text-align:left;min-height:48px;margin:0;font-weight:800}
#partyContent #menuSongs button:before{content:"○";font:900 20px Arial}
#partyContent #menuSongs button[aria-pressed=true]{background:#ffdc65!important;color:#121b38!important;border-color:#fff0a0!important;text-shadow:none!important}
#partyContent #menuSongs button[aria-pressed=true]:before{content:"✓"}
#partyContent #menuSongs small{color:inherit;font-size:13px}
#partyContent #menuStatus{font-size:14px;margin:0}
#partyContent {padding:18px;line-height:1.48}
#partyContent p {margin:6px 0 16px;color:#c2d1f2}
#partyContent label {display:flex;gap:12px;align-items:center;justify-content:space-between;min-height:54px;border-bottom:1px solid #39456a;font-weight:bold}
#partyContent input[type=checkbox] {appearance:auto;width:23px;height:23px;flex:none;accent-color:#ffdb4a}
#partyContent select,#partyContent input[type=search],#partyContent button {width:100%;padding:10px;border:1px solid #526999;background:#19284a;color:white;border-radius:11px;font-size:16px;margin-top:9px}
#partyList article {padding:13px 0;border-top:1px solid #39456a;overflow-wrap:anywhere}
#partyList small {display:block;margin-bottom:5px;font-weight:bold}
:is(#rulesBackBtn,#swipeRulesBackBtn,#challengeRulesBackBtn,#playersBackBtn,#optionsBackBtn,#confirmBackBtn) {min-height:44px;color:#cfdeff;font-weight:bold}
@media(max-height:740px),(max-width:350px){
 #screenWelcome #partyHome {--u:10px}
 #partyHome .party-copy {gap:3px}
 #partyHome .party-mode:not(:first-child) b {position:absolute;right:4%;bottom:3px;font-size:10px}
 #partyHome .party-mode:not(:first-child) .party-art {max-height:68%;top:40%}
 #partyHome .party-top span {letter-spacing:.6px}
}
@media(prefers-reduced-motion:no-preference){
 #partyHome .party-mode {animation:partyArrive .32s ease-out backwards}
 #partyHome .party-mode:nth-child(2) {animation-delay:.06s}
 #partyHome .party-mode:nth-child(3) {animation-delay:.12s}
 @keyframes partyArrive {from{opacity:0;transform:translateY(10px)}}
}
@media(prefers-reduced-motion:reduce){.screen.active,#partyHome * {animation:none!important;transition:none!important}html{scroll-behavior:auto}}
`;

"use strict";
let setupDraft;
const setupPanels=["Count","Names","Choice","Deck","Wild"];
const setupTitles=["How many players?","Who’s playing?","Choose how to play","Pick categories","Wild challenges?"];
const beatFields={
  Goal:[10,20,35,0], Clock:[15,30,45,60,90], Chance:[0,10,25,50,100], Tasks:[0,10,20], Turns:[...new Set([3,5,8,DEV.beat.rounds,DEV.beat.largeRounds,0])].sort((a,b)=>(a||99)-(b||99)), Seconds:[30,45,60], Specials:[0,15,30], Wilds:[0,10,20]
};
function setupMarkup(){
  const group=(id,field,label,labels)=>`<div id="${id}" class="cp-options" role="group" aria-label="${label}"><strong>${label}</strong><div>${beatFields[field].map((v,i)=>'<button type="button" id="cp'+field+v+'">'+labels[i]+'</button>').join("")}</div></div>`;
  const preset=(id,icon,title,detail)=>`<button type="button" class="cp-preset" id="${id}"><i aria-hidden="true">${icon}</i><span><strong id="${id}Name">${title}</strong><small id="${id}Info">${detail}</small></span><b aria-hidden="true">›</b></button>`;
  const tiles=packs=>packs.map(p=>`<button type="button" class="cp-pack" id="cpPack${THEMES.indexOf(p)}" aria-pressed="false" style="--tile:${p.colour}"><i aria-hidden="true">${p.icon}</i><span>${p.name}</span></button>`).join("");
  return `<nav class="start-nav"><button type="button" id="classicMenu">← Home</button><button type="button" id="classicGuide">How to play</button></nav>
    <header><small id="cpStep"></small><h1 id="cpTitle" tabindex="-1"></h1></header>
    <section class="setup-surface" id="cpCount">
      <p id="cpCountHelp">Count each person or team once.</p>
      <div id="classicCountBox" role="group" aria-label="Number of players"><button type="button" id="cpN1" hidden>Solo</button>${Array.from({length:11},(_,i)=>'<button type="button" id="cpN'+(i+2)+'">'+(i+2)+'</button>').join("")}</div>
      <button class="go-play" type="button" id="cpToNames">Next →</button>
    </section>
    <section class="setup-surface" id="cpNames" hidden>
      <p id="cpNameHelp">Enter names in seating order, going left. The first person runs round one.</p>
      <div id="cpRoster"></div>
      ${group("beatLength","Turns","Turns per player",beatFields.Turns.map(n=>n?String(n):"Endless"))}
      <button class="go-play" type="button" id="cpToChoice">Next · Choose game →</button>
    </section>
    <section class="setup-surface" id="cpChoice" hidden>
      <p id="cpFacts" class="cp-facts">Party · 30 seconds<br>Automatic scoring · Easy to Extreme</p>
      ${stageSetup()}
      <div id="cpPresets">
      ${preset("cpStandard","★","Standard Game","All regular categories, including Extreme. Personalised group rounds. No 18+ or Wild cards.")}
      ${preset("cpWithWild","⚡","Standard Game + Wild Cards","All regular categories and Extreme, plus surprise challenges. No 18+.")}
      ${preset("cpCustom","✦","Create a Custom Game","Choose topics, time, winning score and extra rules.")}
      </div>
    </section>
    <section class="setup-surface" id="cpDeck" hidden>
      <div id="cpTools">
        <button id="cpAdult" type="button" aria-pressed="false">Show 18+ categories · Off</button>
        <button id="cpHarder" type="button" hidden></button><p>Tap one or more categories. Tap again to remove.</p>
        <div class="cp-row"><button type="button" id="cpAll">Add all</button><button type="button" id="cpClear">Clear</button></div>
      </div>
      <div id="cpAdultGroup" hidden><h3>18+ only</h3><div class="cp-grid">${tiles(ADULT)}</div></div>
      <div id="cpRegular" class="cp-grid">${tiles(CATEGORIES)}</div>
      <div id="cpContinue"><span role="status" id="cpTotal"></span><button type="button" class="go-play" id="cpToWild">Next →</button></div>
    </section>
    <section class="setup-surface" id="cpWild" hidden>
      <p id="cpSummary" class="cp-facts"></p><button type="button" id="cpPersonal" class="secondary-btn"></button>
      <div id="beatCustom">
        ${group("cpClock","Seconds","Round timer",["30 sec","45 sec","60 sec"])}
        ${group("cpModifiers","Specials","Special cards · change one rule this turn",["Off","15%","30%"])}
        ${group("cpTasks","Wilds","Wild cards · replace the bet",["Off","10%","20%"])}
      </div>
      <div id="classicCustom">
        ${group("cpTime","Clock","Round timer · seconds",["15","30","45","60","90"])}
        ${group("cpGoal","Goal","Points needed to win",["10","20","35","Endless"])}
        ${group("cpChance","Chance","Special cards · change one rule this round",["Off","10%","25%","50%","100%"])}
        ${group("cpWildRate","Tasks","Wild cards · replace the bid after round one",["Off","10%","20%"])}
      </div>
      <button class="go-play" type="button" id="cpStart">Start Classic</button>
    </section>`;
}
function openSetupPage(page,initial=false){
  setupDraft.page=page;setText("classicGuide",page>=3?"Custom guide":"How to play");
  setupPanels.forEach((id,i)=>getElement("cp"+id).hidden=i!==page);
  const {mode,rounds}=setupDraft;
  const beat=mode==="challenge";
  const improv=mode==="improv";
  getElement("stageSetup").hidden=!improv;
  getElement("cpPresets").hidden=improv;
  getElement("cpFacts").hidden=improv;
  if(improv&&page===2)paintActs();
  const title=partyModes.find(row=>row[0]===mode)[1];
  setText("classicMenu",page>0?"← Back":"← Home");
  setText("cpStep",title+" · "+["Players","Names","Play","Custom 1 of 2","Custom 2 of 2"][page]);
  setText("cpTitle",improv&&page===2?"Choose your games":page===4?"Game settings":setupTitles[page]);
  if(page===2)setText("cpFacts",beat?(rounds?rounds+" turns each · "+rounds*setupDraft.count+" turns total":"Endless")+" · "+DEV.beat.seconds+" seconds":"First to "+DEV.classic.goal+" points wins"+(partyLength(setupDraft.count)?", or highest score after "+partyLength(setupDraft.count)+" rounds":"")+". "+DEV.classic.seconds+" seconds per turn.");
  if(page===1)renderPlayerSetup("cpRoster",setupDraft.people.slice(0,setupDraft.count));
  if(page===3)paintPacks();
  if(page===4){
    const n=setupDraft.packs.size,adult=ADULT.some(p=>setupDraft.packs.has(p.name));
    setText("cpSummary",n+(n===1?" category":" categories")+(adult?" · Includes 18+":"")+(beat?(rounds?" · "+rounds+" turns each":" · Endless") : (setupDraft.extreme?" · Includes Extreme":" · Easy to Hard")));

  }
  if(page<3)tour=null;
  if(!initial){
    showScreen("screenClassicStart");
    getElement("cpTitle").focus?.({preventScroll:true});
    if(tour)tourPage(page);
  }
}
function resetSetupDraft(mode,editCount){
  const beat=mode==="challenge";
  setupDraft={mode,personal:true,people:players.map(p=>({...p})),count:0,packs:new Set(),adult:false,extreme:false,Goal:20,Clock:30,Chance:25,Tasks:0,
    rounds:5,Seconds:30,Specials:15,Wilds:0};
  if(mode==="improv")setupDraft.acts=new Set(availableActs(false).filter(t=>t!=="The Roast"));
  for(const id of ["cpN1","beatLength","beatCustom"])getElement(id).hidden=!beat;
  getElement("classicCustom").hidden=beat;
  getElement("cpHarder").hidden=false;
  setText("cpCountHelp",beat?"Choose Solo to play alone, or count your players or teams.":"Count each person or team once.");
  setText("cpNameHelp",mode==="improv"?"Enter names in turn order. The game picks partners automatically.":beat?"Tap a name to edit it or keep the numbers. Play in this order.":"Enter names in seating order, going left. The first person runs round one.");
  if(mode!=="classic")setText("cpNameHelp",getElement("cpNameHelp").textContent+" Tap an avatar to change its colour.");
  setText("cpStandardName","Standard Game");
  setText("cpStandardInfo","All regular categories and Extreme. No 18+ or Wild cards.");
  setText("cpCustomName","Create a Custom Game");
  setText("cpCustomInfo",beat?"Choose topics, time and extra rules.":"Choose topics, time, winning score and extra rules.");
  setText("cpToWild","Next →");
  setText("cpStart",beat?"Start Beat the Bet":"Start Classic");
  if(editCount){setupDraft.rounds=beatRounds;setupDraft.turnsPicked=true;}
  paintPersonal();
  pickCount(editCount||(players.length>=2?players.length:4));
  for(const key of Object.keys(beatFields))paintField(key);
  openSetupPage(0,true);
}
function paintField(key){
  const d=setupDraft;
  for(const v of beatFields[key])getElement("cp"+key+v).setAttribute("aria-pressed",String(d[key==="Turns"?"rounds":key]===v));
}
function paintPersonal(){
  const d=setupDraft,b=getElement("cpPersonal");
  b.hidden=d.count===1;
  b.setAttribute("aria-pressed",String(d.personal));
  b.textContent="Personalised rounds · "+(d.personal?"On":"Off");
}
function pickCount(n){
  getElement("cpPersonal").hidden=n===1;
  setupDraft.count=n;
  if(setupDraft.mode==="challenge"&&!setupDraft.turnsPicked)setupDraft.rounds=n>=5?DEV.beat.largeRounds:DEV.beat.rounds;
  const defaults=setupDraft.mode==="classic"?DEV.classic:DEV.beat;
  setText("cpStandardInfo","All regular topics. "+(defaults.extreme?"Includes Extreme. ":"")+"No 18+ or Wild cards.");
  const wildRate=defaults.wilds;
  getElement("cpWithWild").hidden=!wildRate;
  setText("cpWithWildInfo","Same game, plus surprise tasks. No 18+ cards.");
  while(setupDraft.people.length<n){
    const i=setupDraft.people.length;
    setupDraft.people.push({...createPlayer("Player "+(i+1)),avatar:AVATARS[i%AVATARS.length]});
  }
  for(let i=1;i<=12;i++)getElement("cpN"+i).setAttribute("aria-pressed",String(n===i));
  const beat=setupDraft.mode==="challenge";
  setText("cpToNames",n===1?"Enter your name →":"Name "+n+" players →");
  if(beat)paintField("Turns");
}
function paintPacks(){
  const {packs,adult,extreme}=setupDraft;
  getElement("cpHarder").setAttribute("aria-pressed",String(extreme));
  setText("cpHarder","Include Extreme · "+(extreme?"On":"Off"));
  getElement("cpAdultGroup").hidden=!adult;
  getElement("cpAdult").setAttribute("aria-pressed",String(adult));
  setText("cpAdult","Show 18+ categories · "+(adult?"On":"Off"));
  THEMES.forEach((p,i)=>getElement("cpPack"+i).setAttribute("aria-pressed",String(packs.has(p.name))));
  setText("cpTotal",packs.size?packs.size+" selected":"Pick at least one");
  getElement("cpToWild").disabled=!packs.size;
  getElement("cpClear").disabled=!packs.size;
  getElement("cpAll").disabled=packs.size===(adult?THEMES:CATEGORIES).length;
}
function launchSetupGame(custom,wild){
  const draft=setupDraft;
  if(!setupRun||!draft||setupRun.mode!==draft.mode||musicScreen!=="screenClassicStart")return;
  const {mode}=draft;
  const personal=(custom?draft.personal:(mode==="classic"?DEV.classic.personal:DEV.beat.personal))&&draft.count>1;
  const launchPage=custom?4:2;
  if(draft.page!==launchPage)return;
  const allowed=custom&&draft.adult?THEMES:CATEGORIES;
  const chosen=allowed.filter(p=>!custom||draft.packs.has(p.name));
  if(!chosen.length)return openSetupPage(3);
  const extreme=custom?draft.extreme:(mode==="classic"?DEV.classic.extreme:DEV.beat.extreme);
  const settings=mode==="classic"?{
    goal:custom?draft.Goal:DEV.classic.goal,limit:custom?0:partyLength(draft.count), seconds:custom?draft.Clock:DEV.classic.seconds,
    specials:custom?draft.Chance:DEV.classic.specials, wilds:custom?draft.Tasks:wild?DEV.classic.wilds:0, extreme
  }:{seconds:custom?draft.Seconds:DEV.beat.seconds,specials:custom?draft.Specials:DEV.beat.specials,wilds:custom?draft.Wilds:wild?DEV.beat.wilds:0,extreme};
  settings.personal=personal;
  {
    if(mode!=="classic"){
      deckSettings[mode]={personal,packs:new Set(chosen.map(p=>p.name)),adult:chosen.some(p=>ADULT.includes(p)),extreme};

      beatRounds=draft.rounds;
      beatSeconds=settings.seconds;
      beatSpecials=settings.specials;
      frequency.challenge=settings.wilds;
    }
    players=draft.people.slice(0,draft.count).map((p,i)=>({...p,name:p.name.trim()||"Player "+(i+1)}));
    gameMode=players.length===1?"solo":"group";
    if(mode==="challenge"){savePartyPrefs();return startChallengeCardsMode();}
    deckSettings.classic={personal,adult:chosen.some(p=>ADULT.includes(p)),extreme};
    selectedThemes=chosen.map(p=>p.name);
    manualClassic=false;
    frequency.classic=settings.wilds;
    duration=settings.seconds;
    standardPace=!!settings.limit;
    customGoal=settings.goal;
    classicChance=settings.specials;
    savePartyPrefs();
    beginGame();
  }
}
function installSetupButtons(){
  const style=document.createElement("style");
  style.textContent=setupButtonsCSS+briefCSS+quickEditorCSS;
  document.head.appendChild(style);
  bindClick("classicMenu",()=>setupDraft.page>0?openSetupPage(setupDraft.page-1):showScreen("screenWelcome"));
  bindClick("cpHarder",()=>{setupDraft.extreme=!setupDraft.extreme;paintPacks();});
  for(const [key,values] of Object.entries(beatFields))for(const v of values)bindClick("cp"+key+v,()=>{
    if(key==="Turns")setupDraft.turnsPicked=true;
    setupDraft[key==="Turns"?"rounds":key]=v;
    paintField(key);
  });
  for(let n=1;n<=12;n++)bindClick("cpN"+n,()=>{
    pickCount(n);
    if(setupDraft.mode==="challenge")return openSetupPage(1);
  });
  bindClick("cpToNames",()=>openSetupPage(1));
  bindClick("cpToChoice",()=>openSetupPage(2));
  bindClick("cpStandard",()=>launchSetupGame(false,false));
  bindClick("cpWithWild",()=>launchSetupGame(false,true));
  bindClick("cpCustom",()=>{openSetupPage(3);beginTour();});
  bindClick("cpAdult",()=>{
    setupDraft.adult=!setupDraft.adult;
    if(!setupDraft.adult)ADULT.forEach(p=>setupDraft.packs.delete(p.name));
    paintPacks();
  });
  bindClick("cpAll",()=>{
    (setupDraft.adult?THEMES:CATEGORIES).forEach(p=>setupDraft.packs.add(p.name));
    paintPacks();
  });
  bindClick("cpClear",()=>{setupDraft.packs.clear();paintPacks();});
  THEMES.forEach((p,i)=>bindClick("cpPack"+i,()=>{
    const {packs}=setupDraft;
    if(packs.has(p.name))packs.delete(p.name);else packs.add(p.name);
    paintPacks();
  }));
  bindClick("cpToWild",()=>{if(!setupDraft.packs.size)return;
    openSetupPage(4);});
  bindClick("cpPersonal",()=>{setupDraft.personal=!setupDraft.personal;paintPersonal()});
  bindClick("cpStart",()=>launchSetupGame(true,false));
}
const setupButtonsCSS=`
#screenClassicStart #cpGoal>div{display:grid;grid-template-columns:1fr 1fr}
#screenClassicStart #classicCustom button{min-height:46px}
#screenClassicStart #classicCustom[hidden]{display:none}

.cp-options{margin:18px 0}
.cp-options strong{display:block;font:800 15px/1.35 Arial;color:#fff6d3}
.cp-options>div{display:flex;gap:7px;margin:9px 0}
#screenClassicStart .cp-options button{flex:1;padding:8px 2px!important;font-size:clamp(12px,3.6vw,16px)!important;text-transform:none!important;font-family:Arial,sans-serif!important;font-weight:800!important}
#screenClassicStart #beatLength button:last-child{flex:1.8}
#screenClassicStart #cpTools #cpHarder{width:100%;margin-bottom:12px}
#screenClassicStart #cpN1{font-size:16px}
#screenClassicStart #cpContinue .go-play{font-size:14px;overflow-wrap:anywhere}

:is(#screenPlayers,#cpRoster) .cycle-avatar{background:none;position:relative;border:0;padding:0;flex:none}
:is(#screenPlayers,#cpRoster) .cycle-avatar:after{content:"↻";position:absolute;right:-4px;bottom:-4px;border-radius:50%;background:#ffda50;color:#141c37;width:20px;font:bold 16px/20px Arial}
#screenClassicStart [hidden]{display:none!important}
#screenClassicStart .setup-surface{text-align:left;overflow:visible}
#screenClassicStart .setup-surface p{color:#e5edff;font:600 15px/1.4 Arial;margin:0 0 14px;letter-spacing:0;text-transform:none;text-align:center}
#screenClassicStart .setup-surface button:not(.cycle-avatar):not(.go-play){background:#172649;border:2px solid #536898;color:white;min-height:48px;min-width:0;margin:0;padding:10px 6px;font:800 16px/1.25 Arial;overflow-wrap:anywhere}
#screenClassicStart .setup-surface button[aria-pressed=true]{background:#ffda56!important;color:#101831!important;border-color:#fff1b1!important;box-shadow:0 3px #986b18}
#screenClassicStart .setup-surface button:disabled{opacity:.45}
#screenClassicStart .setup-surface .go-play{width:100%;margin-top:18px}
#classicCountBox{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
#screenClassicStart #classicCountBox button{font-size:21px}
#cpRoster{display:grid;gap:10px}
#cpRoster .player-setup-item{display:flex;align-items:center;gap:14px;margin:0;padding:8px}
#cpRoster .player-setup-name{margin:0;flex:1;min-width:0;font-size:12px;color:#dce5ff}
#cpRoster .player-name-field{width:100%;min-width:0;min-height:44px;margin-top:4px;padding:8px;font:700 16px Arial;background:#0d1937;border:1px solid #657eb9;border-radius:10px;color:#fff}
#cpRoster .player-setup-avatar{width:45px;height:45px;object-fit:contain}
#cpPresets{display:grid;gap:14px}
#screenClassicStart #cpPresets button{--paint:var(--pp-panel)!important;display:grid;align-items:center;grid-template-columns:38px minmax(0,1fr) 12px;gap:9px;text-align:left;padding:15px 10px;text-transform:none!important;letter-spacing:0!important;background:linear-gradient(112deg,#303e69,#15203f);border-color:var(--tone);--tone:#ffda56}
#screenClassicStart #cpPresets button:nth-child(2){--tone:#8cebb7}
#screenClassicStart #cpPresets button:last-child{--tone:#97ccff}
#cpPresets :is(i,b){color:var(--tone);font:900 25px Arial;text-align:center}
#cpPresets strong{font:900 18px/1.16 Arial;color:var(--tone)}
#cpPresets small{display:block;color:#eef3ff;font:500 15px/1.35 Arial;margin-top:5px;text-shadow:none}
.cp-row,.cp-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:12px 0}
#screenClassicStart #cpTools #cpAdult{display:block;width:100%;margin-bottom:14px}
#screenClassicStart .cp-grid button{display:grid;justify-items:center;align-content:center;gap:7px;position:relative;font:800 14px/1.15 Arial!important;text-transform:none!important;letter-spacing:0!important;min-height:110px;--paint:var(--pp-panel)}
#screenClassicStart .cp-grid button[aria-pressed=true]::after{content:"✓";position:absolute;right:6px;top:6px;background:#132244;color:white;border-radius:50%;width:22px;font:900 15px/22px Arial;text-align:center}
#screenClassicStart .cp-grid i{display:grid;place-items:center;width:45px;height:45px;border-radius:14px;background:var(--tile);box-shadow:inset 0 -4px #0002,0 3px #080c2755;font:26px/1 Arial;text-shadow:none}
.pixel-party #screenClassicStart .cp-grid i{border:2px solid #080e31;border-radius:6px}
#cpAdultGroup h3{text-align:center;color:#ffcb82}
#cpContinue{display:flex;gap:10px;justify-content:space-between;align-items:center;position:sticky;bottom:max(6px,env(safe-area-inset-bottom));background:#0f1938;padding:10px;border-radius:14px;border:1px solid #6079ab;z-index:3;font:700 14px Arial;color:white}
#screenClassicStart #cpContinue .go-play{margin:0;width:48%;min-height:44px}
#screenClassicStart #cpTitle{font-size:clamp(24px,7vw,36px)}
#screenClassicStart #cpTitle:focus{outline:none}
#screenClassicStart #cpPresets button:active,#screenClassicStart .cp-grid button:active{transform:translateY(2px)}
@media(min-width:420px){.cp-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:350px){#screenClassicStart #cpPresets button{grid-template-columns:24px minmax(0,1fr) 10px;padding:12px 6px;gap:5px}}
`;

"use strict";
const timerKey="betonit.quick.times.v1";
let quickTimes=DEV.quickfire.times.slice();
function validTimes(values){
  return Array.isArray(values)&&values.length===3&&new Set(values).size===3&&
    values.every(n=>Number.isInteger(n)&&n>=1&&n<=999);
}
function applyQuickTimes(values){
  if(!validTimes(values)||swipeTimerRunning)return false;
  const index=Math.max(0,quickTimes.indexOf(swipeDuration));
  quickTimes=values.slice();
  swipeDuration=quickTimes[index];
  document.querySelectorAll("#screenSwipe .swipe-duration-btn").forEach((button,i)=>{
    button.dataset.swipeDuration=String(values[i]);
    button.textContent=values[i]+" SEC";
    button.classList.toggle("selected",i===index);
    button.setAttribute("aria-pressed",String(i===index));
  });
  return true;
}
function initialiseQuickTimes(){
  applyQuickTimes(quickTimes);
  try{applyQuickTimes(JSON.parse(localStorage.getItem(timerKey)));}catch{}
  bindClick("editTimes",()=>{
    if(swipeTimerRunning||pauseState||getElement("swipeActiveCard").dataset.swiping)return;
    const dialog=document.createElement("dialog");
    dialog.id="quickEditor";
    dialog.setAttribute("aria-labelledby","timesTitle");
    dialog.innerHTML=`<form><h2 id="timesTitle">Customise times</h2>
      <p>Choose three different lengths in seconds, from 1 to 999.</p>
      <div>${quickTimes.map((v,i)=>'<label>Timer '+(i+1)+'<input type="number" inputmode="numeric" min="1" max="999" step="1" required value="'+v+'"></label>').join("")}</div>
      <p role="alert"></p><button type="submit" class="primary-btn">Save times</button>
      <button type="button" id="defaultTimes">Restore defaults</button>
      <button type="button" id="cancelTimes">Cancel</button></form>`;
    document.body.appendChild(dialog);
    const fields=Array.from(dialog.querySelectorAll("input"));
    dialog.querySelector("#defaultTimes").onclick=()=>fields.forEach((f,i)=>f.value=DEV.quickfire.times[i]);
    dialog.querySelector("#cancelTimes").onclick=()=>dialog.close();
    dialog.onclose=()=>dialog.remove();
    dialog.querySelector("form").onsubmit=e=>{
      e.preventDefault();
      if(!applyQuickTimes(fields.map(f=>f.valueAsNumber))){
        dialog.querySelector("[role=alert]").textContent="Use three different whole numbers from 1 to 999.";
        return;
      }
      try{localStorage.setItem(timerKey,JSON.stringify(quickTimes));}catch{}
      dialog.close();
      resetSwipeTimer();
      teachQuick();
    };
    dialog.showModal();
  });
}
const quickEditorCSS=`
#quickEditor{box-sizing:border-box;margin:auto;padding:22px;width:min(92vw,400px);color:#fff;background:#18254b;border:2px solid #758fc5;border-radius:20px;font:600 16px/1.4 Arial}
#quickEditor::backdrop{background:#07091dbf;backdrop-filter:blur(6px)}
#quickEditor form>div{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
#quickEditor input,#quickEditor button,#screenSwipe #editTimes{box-sizing:border-box;background:#263960;color:white;width:100%;min-width:0;min-height:44px;margin:6px 0;padding:8px;border-radius:12px;border:1px solid #6582b9;font:700 16px Arial;text-align:center}
#quickEditor button.primary-btn{background:#6ff5cf;color:#101938}
#screenSwipe .box-tag{text-align:center;font:700 15px/1.4 Arial;margin:12px 0;color:white}
#screenSwipe #editTimes{background:transparent;border:0;color:#ffe084;font-size:15px;margin:4px 0 10px}
#screenSwipe .q-times button{min-height:46px}
#screenSwipe .q-times button.selected{outline:2px solid #ffdc57;outline-offset:-3px}
`;

"use strict";
// Phase 3 • verbal bids, a single commitment and a timed reveal.
let classicCallout=null;
let promisedAnswers=0;

function installCallout(){
  const style=document.createElement("style");
  style.textContent=calloutCSS;
  document.head.appendChild(style);
  const dialog=document.createElement("dialog");
  dialog.id="bidStage";
  dialog.setAttribute("aria-labelledby","stageHeadline");
  dialog.innerHTML=`<div class="stage-inner">
    <h2 id="stageHeadline">BET ON IT!</h2>
    <strong id="stageName"></strong><p id="stageCategory"></p>
    <div id="stageTerms"></div><div id="stageExtra"></div>
    <div id="stageBeat" role="status" aria-live="assertive"></div>
    <button id="stopCallout" type="button">Cancel countdown</button>
  </div>`;
  document.body.appendChild(dialog);
  dialog.addEventListener("cancel",e=>{e.preventDefault();cancelCallout();});
  bindClick("stopCallout",cancelCallout);
}

function bidTerms(n){
  return n+(n===1?" answer":" answers")+" · "+roundSeconds(duration,classicSpecial)+" sec";
}

function prepareCallout(index){
  if(currentCard?.judge===index)return;
  if(!players[index]||!currentCard||challengeActive||classicCallout)return;
  const panel=getElement("playerTurnPanel");
  selectBidder();
  const fixed=specialTarget>0;
  const s=classicSpecial?.id;
  const editable=!fixed && (players.length>1 || s==="ban" || s==="team");
  specialBidPending=fixed;
  updateClassicDiscardButton();
  panel.innerHTML=`${specialBanner(classicSpecial)}
    <div class="bid-review">
      <div class="bidWho">
        <div><span class="bid-label">${players.length===1?"SOLO":"CHALLENGER"} · ${roundSeconds(duration,classicSpecial)} SEC</span>
        <h2 id="bidName"></h2></div>
        ${editable?'<button type="button" id="editBidPlayer">Change player</button>':""}
      </div>
      <small id="judgeTip"></small>
      <p id="bidMatch" role="status"></p><p id="bidRule"></p>
      ${automaticClassic()?'<div class="bidStakes">'+stakesLine(s)+'</div>':""}
      <div class="bidEntry">
        <label for="bidTarget">${fixed?"Locked bid":players.length===1?"Your target":"Winning bid"}</label>
        <div class="bid-step">
          <button type="button" id="bidDown" aria-label="Decrease target" ${fixed?"hidden":""}>−</button>
          <input id="bidTarget" type="text" inputmode="numeric" autocomplete="off" placeholder="0" aria-describedby="bidProblem">
          <button type="button" id="bidUp" aria-label="Increase target" ${fixed?"hidden":""}>+</button>
        </div>
      </div>
      <p id="bidProblem" role="alert"></p>
      <div id="bidSummary49" aria-live="polite" aria-atomic="true"></div>
      <button id="callBid" type="button">BET ON IT! <span>Start countdown</span></button>
    </div>`;
  setText("bidName",seatName(index));tint49(getElement("bidName"),players[index]);
  const judge=countingTip(index);
  setText("judgeTip",automaticClassic()?judge.trim():"Keep count aloud.");
  const hint=bidMatchHint(index);
  setText("bidMatch",hint.startsWith("MATCH POINT")||hint.startsWith("Final round")?hint:"");
  if(hint.startsWith("MATCH POINT"))feedback("match","bidMatch");
  setText("bidRule",specialNote);
  const field=getElement("bidTarget");
  field.readOnly=fixed;
  field.value=fixed?String(specialTarget):"";
  const minus=getElement("bidDown"),plus=getElement("bidUp");
  const button=getElement("callBid");
  function value(){
    const str=String(field.value).trim();
    return /^\d+$/.test(str)&&Number.isSafeInteger(Number(str))?Number(str):0;
  }
  teach("bid","playerTurnPanel",fixed?"Check the winning bid":"Enter the bid","");
  function refresh(){
    minus.disabled=fixed||value()<=1;
    plus.disabled=fixed||value()>=Number.MAX_SAFE_INTEGER;
    panel.dataset.bidReady=String(value()>0);
    const topic=classicSpecial?.id==="blind"?currentCard.theme:currentCard.category;
    setText("bidSummary49",value()?seatName(index)+" · "+value()+" answers in "+roundSeconds(duration,classicSpecial)+"s\n"+topic+"\n"+judge:"");
    teachBid(index,value()>0);
    field.setAttribute("aria-invalid","false");
    setText("bidProblem","");
  }
  refresh();
  for(const [b,step] of [[minus,-1],[plus,1]]){
    b.addEventListener("click",()=>{
      if(fixed||classicCallout)return;
      field.value=String(Math.max(1,value()+step));
      refresh();
    });
  }
  field.addEventListener("input",refresh);
  field.addEventListener("keydown",e=>{
    if(e.key==="Enter"){e.preventDefault();field.blur();}
  });
  if(editable)getElement("editBidPlayer").addEventListener("click",()=>{
    if(classicCallout)return;
    specialNote="";
    startPlayerSelection();
  });
  button.addEventListener("click",()=>{
    if(classicCallout||challengeActive||!currentCard||activePlayMode!=="classic")return;
    const n=fixed?specialTarget:value();
    if(n<1){
      field.setAttribute("aria-invalid","true");
      setText("bidProblem","Enter a whole number of at least 1.");
      field.focus();
      return;
    }
    launchCallout(index,n);
  });
  if(!lesson?.on)panel.scrollIntoView?.({block:"nearest"});
}

function cancelCallout(){
  if(!classicCallout)return;
  clearTimeout(classicCallout.timeout);
  classicCallout=null;
  refreshMusic();
  const stage=getElement("bidStage");
  if(stage.open)stage.close();
}

function launchCallout(index,target){
  const stage=getElement("bidStage");
  const run={card:currentCard,timeout:null};
  classicCallout=run;
  refreshMusic();
  setText("stageName",seatName(index));tint49(getElement("stageName"),players[index]);
  setText("stageCategory",classicSpecial?.id==="blind"?"Topic revealed at zero":currentCard.category);
  setText("stageTerms",bidTerms(target));
  setText("stageExtra",[classicSpecial?.name,specialNote].filter(Boolean).join(" · "));
  stage.showModal();
  feedback("call","stageHeadline");
  function beat(n){
    if(classicCallout!==run)return;
    if(activePlayMode!=="classic"||run.card!==currentCard){cancelCallout();return;}
    if(n===0){
      cancelCallout();
      promisedAnswers=target;

      specialBidPending=false;
      startChallenge(index);
      startTimer();
      getElement("challengePanel").scrollIntoView?.({block:"nearest"});
      return;
    }
    const digit=getElement("stageBeat");
    digit.textContent=String(n);
    digit.classList.remove("bid-pulse");
    void digit.offsetWidth;
    digit.classList.add("bid-pulse");
    if(activeSkin==="pixel")cueSound("ready"+n);
    else if(n<3)playSound("tick");
    run.timeout=setTimeout(()=>beat(n-1),1000);
  }
  beat(DEV.classic.countdown);
}

const calloutCSS=`
#screenRules .bid-guide {border:1px solid #485983;border-radius:18px;background:#142140;padding:16px;text-align:left}
#screenRules .bid-guide h3 {color:#ffdb56;margin:0;font:bold 17px Arial}
#screenRules .bid-guide p {margin:5px 0 16px;color:#d6dff7}
#screenPlay .bid-review {text-align:center;overflow-wrap:anywhere}
.bid-review .bid-label {font:bold 12px Arial;color:#bfcff2;letter-spacing:1.5px}
#screenPlay #bidName {font:italic 1000 26px Arial;color:#ffdb56;margin:5px auto}
.bid-review label {display:block;margin:10px auto;font:bold 16px Arial}
.bid-review #bidRule:empty,.bid-review #bidProblem:empty {display:none}
.bid-review #bidProblem {color:#ffadbb;font-size:14px}
.bid-step {display:grid;grid-template-columns:50px minmax(0,1fr) 50px;align-items:center;gap:9px;max-width:310px;margin:auto}
#screenPlay .bid-step button,#screenPlay #bidTarget {width:100%;height:54px;color:#fff;background:#101832;border:1px solid #687db3;border-radius:14px;font:bold 29px Arial;text-align:center;margin:0;padding:4px}
#screenPlay #bidTarget {color:#ffdf6d;font-variant-numeric:tabular-nums}
#screenPlay #callBid {display:block;width:100%;background:linear-gradient(#ffeb81,#ffc333);box-shadow:0 5px #ab6818;color:#151935;font:italic 1000 25px Arial;margin:17px auto 12px;padding:14px;border:none}
.bid-review small {display:block;color:#c5d2f2}
#screenPlay #editBidPlayer,#bidStage button {color:#d0defc;font:bold 14px Arial;background:transparent;border:0;min-height:44px}
#screenPlay #challengeInstruction {display:block;color:#ffdd58;font:900 19px Arial;overflow-wrap:anywhere}
#bidStage {width:100%;max-width:none;max-height:none;height:100%;height:100dvh;box-sizing:border-box;margin:0;padding:0;border:none;color:white;background:radial-gradient(ellipse at center,#303e7a,#0c132c 66%,#060919);text-align:center;overflow:auto}
#bidStage::backdrop {background:#070a19}
#bidStage .stage-inner {min-height:100%;box-sizing:border-box;display:flex;flex-direction:column;justify-content:center;align-items:center;padding:24px;gap:clamp(9px,2vh,20px);overflow-wrap:anywhere}
#bidStage .stage-inner>* {max-width:min(100%,520px);margin:0}
#stageHeadline {font:italic 1000 clamp(36px,12vw,72px)/1 Arial;letter-spacing:-.055em;color:#ffdb47;text-shadow:0 5px #a34b0b,0 10px #080d29;transform:rotate(-4deg)}
#stageName {padding-top:15px;color:#dae4ff;font:900 21px Arial}
#stageCategory {font:1000 clamp(21px,7vw,39px)/1.1 Arial;text-transform:uppercase}
#stageTerms {color:#14162e;background:#ffda50;font:900 clamp(17px,5vw,25px) Arial;padding:10px 16px;border-radius:13px}
#stageExtra {color:#e5caff;font:bold 15px Arial}
#stageExtra:empty {display:none}
#stageBeat {font:italic 1000 clamp(72px,19svh,155px)/1 Arial;color:white;text-shadow:0 7px #4457a0}
@media(prefers-reduced-motion:no-preference){
 #bidStage[open] #stageHeadline {animation:bidSlam .44s ease-out}
 .bid-pulse {animation:bidPop .38s ease-out}
 @keyframes bidSlam {0%{transform:scale(1.6) rotate(-12deg);opacity:0}55%{transform:scale(.91) rotate(-3deg)}72%{transform:translateX(5px) rotate(-4deg)}85%{transform:translateX(-4px) rotate(-4deg)}}
 @keyframes bidPop {from{transform:scale(.55);opacity:.3}65%{transform:scale(1.09)}}
}
`;

"use strict";
// Phase 4 • one ledger entry per Classic turn, including judge corrections.
let manualClassic=false;
let liveRound=null,contest=null;
function automaticClassic(){return !manualClassic;}

function difficultyPoints(level){
  return DEV.classic.win[["Easy","Medium","Hard","Extreme"].indexOf(level)]??DEV.classic.win[0];
}
function bonusGap(level){return DEV.classic.bonusGaps[["Easy","Medium","Hard","Extreme"].indexOf(level)]??DEV.classic.bonusGaps[0]}
function roundAward(target,count,id,forbidden=false,level=currentCard?.difficulty){
  if(id==="sudden"&&forbidden)return {points:-(DEV.classic.loss[["Easy","Medium","Hard","Extreme"].indexOf(level)]??DEV.classic.loss[0]),reason:"MISTAKE",hit:false};
  if(id==="ban" && forbidden)return {points:0,reason:"FORBIDDEN WORD",hit:false};
  if(count<target){
    const points=id==="lock"?0:(-(DEV.classic.loss[["Easy","Medium","Hard","Extreme"].indexOf(level)]??DEV.classic.loss[0]))*(id==="risk"?2:1);
    return {points,reason:(target-count===1?"ONE":target-count)+" SHORT!",hit:false};
  }
  const bonus=count>=target+bonusGap(level);
  return {points:difficultyPoints(level)*(["double","risk"].includes(id)?2:1)+(bonus?DEV.classic.bonus:0),reason:bonus?"BONUS EARNED!":"TARGET HIT!",hit:true};
}
function signedScore(n){return (n>0?"+":"")+n;}
function stakesLine(id){
  if(id==="duel")return "Most answers wins +"+difficultyPoints(currentCard.difficulty)+" · Ties score zero";
  const hit=roundAward(1,1,id).points;
  const miss=roundAward(1,0,id).points;
  const gap=bonusGap(currentCard.difficulty);
  return '<span>Hit <b>'+signedScore(hit)+' pts</b></span>'+
    '<span>Miss <b>'+signedScore(miss)+' '+(Math.abs(miss)===1?'pt':'pts')+'</b></span>'+
    (DEV.classic.bonus?'<span>'+gap+' extra '+(gap===1?'answer':'answers')+' <b>'+signedScore(DEV.classic.bonus)+' bonus</b></span>':"");
}
function installScoring(){
  const style=document.createElement("style");
  style.textContent=scoringCSS;
  document.head.appendChild(style);
}
function clearLiveRound(){
  liveRound=null;
  hideElement("answerJudge");
  getElement("screenPlay")?.classList.remove("live-judge");
  setText("startTimerBtn","START TIMER");
}
function setupLiveRound(){
  clearLiveRound();
  if(!automaticClassic()||!promisedAnswers)return;
  const round=liveRound={level:currentCard.difficulty,target:promisedAnswers,count:0,id:classicSpecial?.id,forbidden:false,
    player:players[selectedPlayerIndex],base:players[selectedPlayerIndex].score,closed:false};
  const panel=getElement("challengePanel");
  let judge=getElement("answerJudge");
  if(!judge){
    judge=document.createElement("div");
    judge.id="answerJudge";
    const controls=panel.querySelector(".timer-controls");
    if(controls)controls.before(judge);
    else panel.appendChild(judge);
  }
  getElement("screenPlay").classList.add("live-judge");
  judge.style.display="";
  judge.innerHTML=`<button type="button" id="addAnswer" aria-label="Count one valid answer" disabled>
    <span id="answerCount"></span><span class="judge-meter"><span id="answerFill"></span></span>
    <span id="answerCaption">+1 VALID ANSWER</span></button>
    <div id="judgeStatus" role="status"></div>
    <div class="judge-actions"><button type="button" id="undoAnswer">↶ Undo</button>
    ${round.id==="sudden"?'<button type="button" id="suddenStop">Mistake · End turn</button>':""}
    ${round.id==="ban"?'<button type="button" id="wordFlag" aria-pressed="false">Forbidden word</button>':""}</div>`;
  getElement("addAnswer").onclick=()=>changeAnswer(round,1);
  getElement("undoAnswer").onclick=()=>changeAnswer(round,-1);
  if(round.id==="sudden")getElement("suddenStop").onclick=()=>{
    if(liveRound!==round||round.closed||!timerRunning)return;
    round.forbidden=true;showRoundScoreEntry();
  };
  if(round.id==="ban")getElement("wordFlag").onclick=()=>{
    if(round!==liveRound||round.closed||!challengeActive)return;
    round.forbidden=!round.forbidden;
    paintJudge();
  };
  setText("startTimerBtn","RESUME");
  paintJudge();
}
function changeAnswer(round,delta){
  if(round!==liveRound||round.closed||!challengeActive||activePlayMode!=="classic")return;
  if(delta>0 && (!timerRunning || Date.now()>=timerDeadline))return;
  if(delta<0 && round.count===0)return;
  round.count+=delta;
  paintJudge();
  if(delta>0 && !round.forbidden && (round.count===round.target||round.count===round.target+bonusGap(round.level)&&round.id!=="duel"&&!(contest&&round.id==="steal"))){
    const button=getElement("addAnswer");
    button.classList.remove("judge-pop");
    void button.offsetWidth;
    button.classList.add("judge-pop");
    feedback(round.count===round.target?"target":"bonus","judgeStatus");
  }else feedback(delta>0?"answer":"undo");
}
function paintJudge(){
  const r=liveRound;
  if(!r||r.closed)return;
  const ahead=r.count-r.target;
  const btn=getElement("addAnswer");
  btn.disabled=!timerRunning;
  btn.classList.toggle("judge-hit",ahead>=0 && !r.forbidden);
  setButtonDisabled("undoAnswer",!r.count);
  setText("answerCount",r.count+" / "+r.target);
  setText("answerCaption",timerRunning?"Tap once per valid answer":"PAUSED");
  getElement("answerFill").style.transform="scaleX("+Math.min(1,r.count/r.target)+")";
  const gap=bonusGap(r.level);
  let message=ahead<0?(-ahead)+" to go":ahead<gap?"Target hit! "+(gap-ahead)+" more for +"+DEV.classic.bonus:"Bonus earned! +"+DEV.classic.bonus;
  if(r.id==="steal"&&contest&&ahead>=0)message="Steal secured!";
  if(r.id==="duel")message=contest?"Beat "+contest.first.count+" answers":"Set the score to beat";
  if(r.id==="ban"){
    getElement("wordFlag").setAttribute("aria-pressed",String(r.forbidden));
    setText("wordFlag",r.forbidden?"Undo forbidden word":"Forbidden word");
    if(r.forbidden)message="Forbidden word · 0 points";
  }
  setText("judgeStatus",message);
  btn.setAttribute("aria-label","Count a valid answer. "+r.count+" of "+r.target+". "+message);
}
function settleRound(panel){
  const r=liveRound;
  if(!r||r.closed)return;
  r.closed=true;
  panel.style.display="";
  panel.innerHTML=`<div id="judgeResult">
    <small id="resultName"></small><h2 id="resultOutcome"></h2>
    <div id="resultAnswers"></div><strong id="resultPoints"></strong>
    <div id="resultTotal" role="status"></div>
    <button class="primary-btn" type="button" id="continueNextRoundBtn">NEXT ROUND →</button>
    <div id="turnRating"></div>
    <details><summary>Correct the count</summary><div class="judge-actions">
      <button type="button" id="correctDown">−1 answer</button>
      <button type="button" id="correctUp">+1 answer</button></div>
      ${r.id==="sudden"?'<button type="button" id="correctMistake"></button>':""}
      ${r.id==="ban"?'<button type="button" id="correctWord"></button>':""}
    </details></div>`;
  offerRating("turnRating",currentCard);
  setText("resultName",playerLabel(r.player));tint49(getElement("resultName"),r.player);
  function apply(delta=0,toggle=false){
    if(liveRound!==r||!r.closed)return;
    r.count=Math.max(0,r.count+delta);
    if(toggle)r.forbidden=!r.forbidden;
    let result=roundAward(r.target,r.count,r.id,r.forbidden,r.level);
    const duel=r.id==="duel",steal=r.id==="steal";
    const first=contest?.first;
    r.follow=!first&&(duel||(steal&&!result.hit));
    if(duel){
      const pts=difficultyPoints(r.level);
      const difference=first?r.count-first.count:0;
      result={hit:difference>0,points:difference>0?pts:0,reason:!first?"SCORE TO BEAT":difference===0?"TIE":playerLabel((difference>0?r:first).player)+" wins"};
      if(first){
        first.player.score=first.base+(difference<0?pts:0);
        recapTurns.set(roundNum,{player:first.player,card:currentCard,target:first.target,count:first.count,hit:difference<0,points:difference<0?pts:0});
      }
    }
    if(steal&&first){
      result.points=result.hit?difficultyPoints(r.level):0;
      result.reason=result.hit?"STOLEN!":"NO STEAL";
    }
    if(r.id==="sudden")setText("correctMistake",r.forbidden?"Undo mistake":"Mark mistake");
    r.player.score=r.base+result.points;
    setText("resultOutcome",duel?result.reason:result.hit?(result.reason==="TARGET HIT!"?"Success":"Success · "+result.reason):"Failed · "+result.reason);
    setText("resultAnswers",r.count+" valid · Target "+r.target);
    setText("resultPoints",signedScore(result.points)+(Math.abs(result.points)===1?" POINT":" POINTS"));
    setText("resultTotal","Total · "+r.player.score);
    getElement("resultPoints").style.color=result.hit?"#6aefbd":"#ff9aab";
    setButtonDisabled("correctDown",!r.count);
    if(r.id==="ban")setText("correctWord",r.forbidden?"Undo forbidden word":"Mark forbidden word");
    if(duel&&first){
      setText("resultName",playerLabel(first.player)+" · "+first.count+" vs "+playerLabel(r.player)+" · "+r.count);
      setText("resultPoints",first.count===r.count?"0 POINTS":"+"+difficultyPoints(r.level)+" POINTS");
      setText("resultTotal",playerLabel(first.player)+" · "+first.player.score+" / "+playerLabel(r.player)+" · "+r.player.score);
    }
    if(duel&&!first)setText("resultPoints","Second player goes next");
    if(!first&&(duel||steal)){
      const other=players[(selectedPlayerIndex+1)%players.length];
      setText("continueNextRoundBtn",r.follow?(duel?"Challenge · ":"Steal · ")+playerLabel(other):"Next round");
    }
    renderScoreboard();
    recordClassic(result.points,r.count,result.hit,r.forbidden);
    checkMatch();
    return result;
  }
  getElement("correctDown").onclick=()=>apply(-1);
  getElement("correctUp").onclick=()=>apply(1);
  if(r.id==="sudden")getElement("correctMistake").onclick=()=>apply(0,true);
  if(r.id==="ban")getElement("correctWord").onclick=()=>apply(0,true);
  getElement("continueNextRoundBtn").onclick=()=>{
    if(r!==liveRound||classicCallout)return;
    if(r.follow){
      const other=(selectedPlayerIndex+1)%players.length;
      contest={first:r};
      specialNote=r.id==="duel"?"Beat "+r.count+" answers":"Steal the points · no penalty";
      clearStep();
      panel.style.display="none";
      const hand=getElement("playerTurnPanel");
      hand.style.display="";
      hand.innerHTML='<h2 id="rivalName"></h2><p id="rivalInfo"></p><button class="primary-btn" id="rivalStart">Ready · Start</button>';
      setText("rivalName",seatName(other));
      setText("rivalInfo",specialNote+" · "+duration+" seconds");
      getElement("rivalStart").onclick=()=>{
        if(classicCallout||liveRound!==r)return;
        launchCallout(other,r.id==="duel"?r.count+1:r.target);
      };
      return;
    }
    if(!goalReached())selectedPlayerIndex=-1;
    nextRound();
  };
  const result=apply();
  if(!r.follow)resultSound(result.hit);
  if(matchEnded||tieRun)return;
  glowCue("resultPoints",result.hit?"#67efbd":"#ff718c");
  pulseDevice(result.hit?12:45);
  if(r.follow)teach("result","roundScorePanel","Next challenger","Confirm the count and tap the named player to pass the phone.");else teachNext();
  if(!lesson?.on)panel.scrollIntoView?.({block:"nearest"});
}
const scoringCSS=`
#screenOptions #classicScoring {width:100%;border-radius:12px;background:#142143;color:white;font:bold 16px Arial;padding:12px;margin-bottom:8px;border:1px solid #6176aa}
#screenPlay.live-judge #startTimerBtn:disabled {display:none}
#screenPlay.live-judge #challengePanel {padding:12px}
#screenPlay.live-judge #timerDisplay {font-size:clamp(36px,6svh,50px);margin:6px auto}
#screenPlay.live-judge #challengeInstruction {font-size:14px}
#screenPlay.live-judge .timer-controls {margin-top:8px}
#screenPlay.live-judge #timerMessage,#screenPlay.live-judge .timer-label {display:none}
#screenPlay #addAnswer {display:grid;justify-items:center;align-content:center;width:100%;min-height:112px;gap:6px;background:linear-gradient(155deg,#ffec90,#ffc432);color:#111831;box-shadow:0 5px #b97312;border:0;border-radius:18px;padding:12px;touch-action:manipulation;user-select:none}
#screenPlay #addAnswer.judge-hit {background:linear-gradient(150deg,#a6ffdc,#48dfae);box-shadow:0 5px #187c62}
#screenPlay #addAnswer:active {transform:translateY(3px)}
#answerCount {font:italic 1000 clamp(32px,10vw,50px)/1 Arial;font-variant-numeric:tabular-nums}
#answerCaption {font:900 13px Arial;letter-spacing:1px}
.judge-meter {display:block;width:85%;background:#10162a33;border-radius:9px;overflow:hidden}
#answerFill {display:block;transform-origin:left;background:#141d3e;height:6px}
#judgeStatus {text-align:center;color:#ffda55;font:bold 14px Arial;margin:14px 0 4px}
.judge-actions {display:flex;justify-content:center;gap:8px}
#screenPlay .judge-actions button,#screenPlay #correctWord {min-height:44px;border:1px solid #516692;background:#15203e;color:#deebff;font:bold 14px Arial;padding:8px 14px;touch-action:manipulation}
#screenPlay #wordFlag[aria-pressed=true]{background:#983454}
#judgeResult {text-align:center;padding:10px 0}
#judgeResult h2 {font:italic 1000 clamp(23px,7vw,34px) Arial;color:#ffdb59;margin:5px auto}
#judgeResult strong {font:1000 32px Arial;display:block;margin:8px auto}
#judgeResult summary {padding:14px;cursor:pointer;color:#c6d4f8}
#judgeResult #continueNextRoundBtn {width:100%;margin-top:16px;min-height:50px}
@media(prefers-reduced-motion:no-preference){.judge-pop {animation:judgePulse .32s ease-out}@keyframes judgePulse{50%{transform:scale(1.035);filter:brightness(1.14)}}}
`;

"use strict";
// Classic match length is independent of the round timer.
let customGoal=20,matchGoal=0,standardPace=false,roundLimit=0;
function partyLength(n){
  return DEV.classic.roundBudget?n*Math.max(2,Math.ceil(DEV.classic.roundBudget/n)):0;
}
function lastClassicRound(){return roundLimit>0&&roundNum>=roundLimit}
function roundTitle(){
  return lastClassicRound()?"FINAL ROUND":"ROUND "+roundNum+(roundLimit?" / "+roundLimit:"");
}
let matchEnded=false,endingEarly=false,reviewingWin=false;
let tieRun=null;
function goalLabel(n){return n?"First to "+n:"Endless";}
function installMatch(){
  const style=document.createElement("style");
  style.textContent=matchCSS;
  document.head.appendChild(style);
  const banner=document.createElement("div");
  banner.id="matchProgress";
  banner.setAttribute("role","status");
  getElement("screenPlay")?.prepend?.(banner);
  const recap=document.createElement("div");
  recap.id="matchRecap";
  recap.innerHTML='<p id="matchReason"></p><button type="button" id="reviewWin">Review last count</button>';
  const score=getElement("winnerScore");
  if(score?.after)score.after(recap);
  else getElement("screenCelebration")?.appendChild(recap);
  bindClick("reviewWin",reviewWinningCount);
  const section=document.createElement("section");
  section.className="screen";
  section.id="screenTiebreak";
  section.innerHTML=`
    <div class="tie-shell">
      <small id="tieSeries"></small><h1>TIEBREAKER</h1>
      <p id="tieInfo">Each finalist gets a fresh Easy card and 15 seconds. Most valid answers wins. Tied leaders go again.</p>
      <article>
        <div id="tieWho"></div><h2 id="tieTask" aria-live="polite"></h2>
        <div id="tieClock" role="timer"></div>
        <button type="button" id="tieCount"></button>
        <div class="tie-actions"><button id="tieMinus" type="button">−1 answer</button><button id="tiePlus" type="button">+1 answer</button></div>
        <button type="button" id="tieGo"></button>
      </article>
      <div id="tieScores"></div>
      <button type="button" id="tieShare">End with a shared win</button>
    </div>`;
  (document.querySelector?.(".app-shell")||document.body).appendChild(section);
  bindClick("tieGo",advanceTie);
  bindClick("tieCount",()=>adjustTie(1,true));
  bindClick("tieMinus",()=>adjustTie(-1,false));
  bindClick("tiePlus",()=>adjustTie(1,false));
  bindClick("tieShare",()=>{
    if(!tieRun||tieRun.phase==="playing")return;
    openModal("SHARE THE WIN?","All remaining finalists will share first place.","SHARE WIN",()=>{
      if(tieRun)celebrateMatch(tieRun.finalists,"Shared win");
    });
  });
}
function resetMatch(){
  recapTurns.clear();
  clearTie();
  matchEnded=endingEarly=reviewingWin=false;
  matchGoal=customGoal;
  roundLimit=standardPace&&players.length>1?partyLength(players.length):0;
  hideElement("reviewWin");
}
function paintMatch(){
  if(!players.length)return;
  const best=Math.max(...players.map(p=>p.score));
  const leaders=players.filter(p=>p.score===best);
  const name=leaders.length===1?playerLabel(leaders[0]):leaders.length+" tied";
  const left=matchGoal-best;
  if(roundLimit){
    const state=players.every(p=>p.score===0)?"All tied":name+" · "+best+" pts";
    const target=lastClassicRound()?"Highest score wins":left>0&&left<=2?"MATCH POINT":"First to "+matchGoal;
    setText("matchProgress",state+" · "+target);
    getElement("matchProgress")?.classList.toggle("match-near",lastClassicRound()||left<=2);
    return;
  }
  const near=matchGoal>0 && left>0 && left<=(automaticClassic()?2:1);
  const prefix=near?"MATCH POINT · ":"";
  const suffix=matchGoal?Math.max(0,left)+" to win":best+" pts";
  setText("matchProgress",best===0 && players.every(p=>p.score===0)?goalLabel(matchGoal):prefix+goalLabel(matchGoal)+" · "+name+" · "+suffix);
  getElement("matchProgress")?.classList.toggle("match-near",!!near);
}
function bidMatchHint(index){
  if(!matchGoal)return "";
  if(lastClassicRound()){
    const gap=Math.max(...players.filter((p,i)=>i!==index).map(p=>p.score))-players[index].score;
    return gap<0?"Final round · You lead by "+(-gap):gap===0?"Final round · Tied for first":"Final round · "+gap+" behind";
  }
  const needed=matchGoal-players[index].score;
  if(needed<=0)return "";
  if(!automaticClassic())return needed+" points to win";
  if(classicSpecial?.id==="duel")return needed+" points to win";
  const hit=difficultyPoints(currentCard?.difficulty)*(["risk","double"].includes(classicSpecial?.id)?2:1);
  if(needed<=hit)return "MATCH POINT · Hit the target to win";
  if(needed===hit+1)return "MATCH POINT · Beat the bid by "+bonusGap(currentCard?.difficulty)+" to win";
  return needed+" points to win";
}
function goalReached(){
  return matchGoal>0 && players.some(p=>p.score>=matchGoal);
}
function checkMatch(){
  paintMatch();
  if(endingEarly||matchEnded||tieRun)return;
  if(lastClassicRound()&&liveRound?.closed&&!liveRound.follow&&!goalReached()){
    setText("continueNextRoundBtn","SHOW RESULTS →");
    return;
  }
  if(reviewingWin){
    setText("continueNextRoundBtn",goalReached()?"CONFIRM WIN →":"NEXT ROUND →");
  }else if(goalReached())finishGame();
}
function reviewWinningCount(){
  if(!matchEnded||!liveRound?.closed||!goalReached()||tieRun)return;
  reviewingWin=true;
  matchEnded=false;
  showScreen("screenPlay");
  checkMatch();
  const details=getElement("judgeResult")?.querySelector("details");
  if(details)details.open=true;
  getElement("roundScorePanel")?.scrollIntoView?.({block:"nearest"});
}
function finishGame(){
  if(matchEnded||tieRun||endingEarly||!players.length)return;
  endingEarly=true;
  if(liveRound && challengeActive)showRoundScoreEntry();
  stopAllTimers();
  stopMusic();
  closeModal();
  closeScoreboard();
  endingEarly=reviewingWin=false;
  const best=Math.max(...players.map(p=>p.score));
  const tied=players.filter(p=>p.score===best);
  if(tied.length>1)return startTie(tied);
  const won=goalReached();
  celebrateMatch(tied,won?goalLabel(matchGoal):lastClassicRound()&&liveRound?.closed?"Highest score after "+roundNum+" rounds":"Final score",won&&liveRound?.closed);
}
function winningMargin(winners){
  if(winners.length!==1||players.length<2)return "";
  const lead=winners[0].score-Math.max(...players.filter(p=>p!==winners[0]).map(p=>p.score));
  return lead>0?" · Won by "+lead+(lead===1?" point":" points"):"";
}
function celebrateMatch(winners,reason,review=false){
  if(matchEnded)return;
  clearTie();
  matchEnded=true;
  const shared=winners.length>1;
  setText("winnerHeading",shared?"Shared victory!":players.length===1?"Final score":"We have a winner!");
  setText("winnerLabel",shared?"Joint champions":players.length===1?"Solo":"Champion");
  getElement("winnerName").classList.remove("seat49");if(winners.length===1)tint49(getElement("winnerName"),winners[0]);
  setText("winnerName",winners.map(p=>seatName(players.indexOf(p))).join(" & "));
  setText("winnerScore",winners[0].score+(Math.abs(winners[0].score)===1?" POINT":" POINTS"));
  const recap=review && liveRound
    ? " · "+liveRound.count+" answers on a bid of "+liveRound.target+" · "+signedScore(winners[0].score-liveRound.base)+" pts"
    : "";
  const edge=winningMargin(winners);
  setText("matchReason",reason+edge+recap);
  if(review)showElement("reviewWin");else hideElement("reviewWin");
  const list=getElement("finalStandingsList");
  if(list){
    list.innerHTML="";
    const sorted=[...players].sort((a,b)=>b.score-a.score||Number(winners.includes(b))-Number(winners.includes(a)));
    pixelPodium("finalStandingsList",winners,sorted);
    let rank=1;
    sorted.forEach((p,i)=>{
      if(i && (p.score!==sorted[i-1].score||winners.includes(p)!==winners.includes(sorted[i-1])))rank=i+1;
      const row=document.createElement("div");
      row.textContent=rank+". "+playerLabel(p)+" — "+p.score+" POINTS"+(winners.includes(p)?" ★":"");
      tint49(row,p);list.appendChild(row);
    });
  }
  const ranks72=getElement("finalStandingsList")?.closest?.("details");if(ranks72)ranks72.open=false;
  renderRecap("classicHighlights");
  showScreen("screenCelebration");
  if(!resultVoice)resultSound(true);
  pulseDevice([35,55,45,55,75]);
  glowCue("winnerName");sparks(true);
}

function clearTie(){
  if(tieRun)clearInterval(tieRun.timer);
  tieRun=null;
}
function startTie(finalists,series=1,remaining=[]){
  clearTie();
  tieRun={finalists,series,remaining,index:0,results:[],timer:null};
  showScreen("screenTiebreak");
  readyTie();
}
function readyTie(){
  const t=tieRun;
  t.phase="ready";
  t.count=0;
  if(!t.remaining.length)t.remaining=shuffleArray(getFilteredCategories().filter(c=>c.difficulty==="Easy"));
  t.card=t.remaining.pop();
  setText("tieSeries","TIEBREAK "+t.series+" · TURN "+(t.index+1)+" OF "+t.finalists.length);
  owner49("screenTiebreak",players.indexOf(t.finalists[t.index]),"is playing","Tiebreaker");tint49(getElement("tieWho"),t.finalists[t.index]);
  setText("tieWho",playerLabel(t.finalists[t.index]));
  const judge=(players.indexOf(t.finalists[t.index])+1)%players.length;
  setText("tieTask","Pass the phone to "+seatName(judge)+" to judge.");
  setText("tieClock","15");
  setText("tieGo","REVEAL & START");
  setText("tieScores",t.finalists.map((p,i)=>playerLabel(p)+" · "+(t.results[i]??"—")).join("   /   "));
  hideElement("tieCount");hideElement("tieMinus");hideElement("tiePlus");
  showElement("tieGo");showElement("tieShare");
  window.scrollTo({top:0,behavior:"instant"});
}
function updateTie(){
  const t=tieRun;
  if(pauseState||!t||t.phase!=="playing")return;
  const seconds=Math.max(0,Math.ceil((t.deadline-Date.now())/1000));
  refreshMusic();
  if(seconds>0 && seconds<=5 && t.previous!==seconds)finalTick(seconds,"tieClock");
  t.previous=seconds;
  setText("tieClock",String(seconds));
  if(seconds>0)return;
  clearInterval(t.timer);
  t.phase="review";
  refreshMusic();
  setButtonDisabled("tieCount",true);
  setText("tieCount",t.count+" VALID");
  showElement("tiePlus");showElement("tieGo");showElement("tieShare");
  setText("tieGo",t.index+1===t.finalists.length?"CONFIRM & SEE RESULT":"CONFIRM & PASS");
  playSound("timeUp");
}
function adjustTie(delta,tap){
  const t=tieRun;
  if(!t||t.phase==="ready")return;
  if(t.phase==="playing"&&Date.now()>=t.deadline){updateTie();return;}
  if(tap?t.phase!=="playing":delta>0&&t.phase!=="review")return;
  t.count=Math.max(0,t.count+delta);
  feedback(delta>0?"answer":"undo");
  setText("tieCount",t.count+(t.phase==="playing"?" · TAP +1":" VALID"));
  setButtonDisabled("tieMinus",!t.count);
}
function advanceTie(){
  const t=tieRun;
  if(!t||t.phase==="playing")return;
  if(t.phase==="ready"){
    t.phase="playing";
    setText("tieTask",t.card.category);
    setText("tieCount","0 · TAP +1");
    setButtonDisabled("tieCount",false);
    setButtonDisabled("tieMinus",true);
    showElement("tieCount");showElement("tieMinus");
    hideElement("tieGo");hideElement("tieShare");
    t.deadline=Date.now()+15000;
  refreshMusic();
    t.timer=setInterval(updateTie,100);
    playSound("timerStart");
    return;
  }
  t.results.push(t.count);
  t.index++;
  if(t.index<t.finalists.length)return readyTie();
  const best=Math.max(...t.results);
  const tied=t.finalists.filter((p,i)=>t.results[i]===best);
  if(tied.length>1)return startTie(tied,t.series+1,t.remaining);
  celebrateMatch(tied,"Tiebreaker · "+best+" valid answers");
}
const matchCSS=`
.goal-choice {text-align:left;margin:12px 0}
.goal-choice label {display:block;color:#ffdc59;font:900 11px Arial;letter-spacing:1.3px;margin:0 0 6px}
.goal-choice select {width:100%;padding:12px;border-radius:12px;background:#131e3e;color:white;border:1px solid #617bbf;font:bold 16px Arial}
#matchProgress,#matchRecap {overflow-wrap:anywhere;text-align:center;color:#d9e6ff;font:bold 14px/1.4 Arial;padding:9px;margin-bottom:10px}
#matchProgress {background:#182441;border-radius:12px;border:1px solid #485c94}
#matchProgress.match-near,#matchReason,#bidMatch {color:#ffda51}
#matchProgress.match-near {background:#362e30;border-color:#ffda51}
#bidMatch:empty {display:none}
#screenCelebration #reviewWin,#screenTiebreak button {background:#192847;color:#edf4ff;border:1px solid #6884c4;border-radius:13px;min-height:46px;padding:10px 15px;font:bold 14px Arial;touch-action:manipulation}
#screenTiebreak {max-width:470px;margin:auto;text-align:center;overflow-wrap:anywhere}
.tie-shell {padding:22px 0}
.tie-shell small,#tieWho {color:#ffd749;font:900 14px Arial;letter-spacing:1px}
.tie-shell h1 {font:italic 1000 clamp(28px,9vw,43px) Arial;letter-spacing:-1px;margin:5px auto}
.tie-shell article {padding:22px 15px;border-radius:24px;border:1px solid #ba8cff;background:linear-gradient(145deg,#402665,#101a3b);box-shadow:0 6px #523183}
#tieInfo,#tieScores {color:#cedbff;font:500 15px/1.45 Arial;margin:20px auto}
#tieTask {margin:12px auto;font:900 clamp(20px,6vw,30px)/1.2 Arial}
#tieClock {font:1000 52px Arial;font-variant-numeric:tabular-nums}
#screenTiebreak #tieGo,#screenTiebreak #tieCount {width:100%;font:900 17px Arial;color:#121939;background:#ffda50;margin:9px 0}
#screenTiebreak #tieCount {min-height:92px;font-size:26px;opacity:1;background:#76efc4}
.tie-actions {display:flex;justify-content:center;gap:8px}
`;

"use strict";
// Phase 6. Short, non-musical UI sounds. No external downloads or playback timers.
let hapticOn=false, motionOn=DEV.audio.motion, cueContext=null, cueBus=null;
const motionPreference=window.matchMedia?.("(prefers-reduced-motion: reduce)");
const canPulse=()=>typeof window.navigator?.vibrate==="function";
const motionOK=()=>motionOn&&!motionPreference?.matches;
function applyMotion(){
  document.body.classList.toggle("party-still",!motionOK());
  if(!motionOK())document.querySelectorAll(".party-sparks").forEach(node=>node.remove());
}
function primeCues(){
  if(!sfxEnabled&&!musicEnabled)return;
  try{
    if(!cueContext){
      const Context=window.AudioContext||window.webkitAudioContext;
      if(!Context)return;
      cueContext=new Context();
      cueBus=cueContext.createGain();
      cueBus.gain.value=mix7.effects/100;
      cueBus.connect(cueContext.destination);
    }
    if(cueContext.state==="suspended")cueContext.resume().catch(()=>{});
  }catch{}
}
function syncCueBus(){
  if(!sfxEnabled)stopChipCues();
  if(cueBus)cueBus.gain.value=sfxEnabled?mix7.effects/100:0;
  if(window.Sound){window.Sound.effectVolume=mix7.effects;window.Sound.updateVolumes?.()}
}
function installEffects(){
  const style=document.createElement("style");
  style.textContent=`
    body.party-still .screen,body.party-still .screen *,body.party-still .screen *::before,body.party-still .screen *::after,
    body.party-still #bidStage * {animation:none!important;transition:none!important;scroll-behavior:auto!important}
    body.party-still #screenPlay .classic-choice-card,body.party-still #screenPlay .score-player,body.party-still #finalStandingsList>*{opacity:1!important;transform:none!important}
    .party-sparks{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:7000;contain:strict}
    .party-sparks i{position:absolute;top:0;left:0;width:7px;height:13px;border-radius:2px}


  `;
  document.head.appendChild(style);
  motionPreference?.addEventListener?.("change",applyMotion);
  applyMotion();
  for(const action of ["pointerdown","keydown","click"])document.addEventListener(action,primeCues,{capture:true,passive:true});
}
function pulseDevice(pattern){
  if(!hapticOn||!canPulse()||document.hidden)return;
  try{window.navigator.vibrate(pattern);}catch{}
}
const cueShapes={personal:[310,1370,.32,.055],
  answer:[560,890,.065,.11],undo:[420,240,.07,.09],special:[260,1190,.24,.12],
  reveal:[190,480,.11,.11],target:[445,1060,.21,.14],bonus:[610,1590,.29,.13],
  match:[210,755,.26,.14],clock:[840,510,.055,.11],last:[1080,710,.085,.13],
  win:[300,1250,.38,.15],miss:[225,85,.24,.14],call:[220,65,.29,.22],
  go:[370,920,.16,.15],tap:[550,305,.045,.08],end:[360,110,.31,.15]
};
function cueSound(id){
  if(!sfxEnabled||document.hidden||!cueContext||!cueBus||cueContext.state!=="running")return;
  try{
    if(activeSkin==="pixel")return chipCue(id);
    const [start,end,length,volume]=cueShapes[id]||cueShapes.tap;
    const at=cueContext.currentTime,osc=cueContext.createOscillator(),env=cueContext.createGain();
    osc.type=["miss","clock","call","end","last"].includes(id)?"triangle":"sine";
    osc.frequency.setValueAtTime(start,at);
    osc.frequency.exponentialRampToValueAtTime(end,at+length);
    env.gain.setValueAtTime(0,at);
    env.gain.linearRampToValueAtTime(volume,at+.006);
    env.gain.exponentialRampToValueAtTime(.0001,at+length);
    osc.connect(env);env.connect(cueBus);
    osc.onended=()=>{osc.disconnect();env.disconnect();};
    osc.start(at);osc.stop(at+length+.01);
  }catch{}
}
function animateCue(node,frames,ms){
  if(!motionOK()||!node?.animate)return;
  try{return node.animate(frames,{duration:ms,easing:"cubic-bezier(.18,.76,.26,1)"});}catch{}
}
function glowCue(id,color="#ffdc59"){
  animateCue(getElement(id),[{filter:"drop-shadow(0 0 8px "+color+") brightness(1.25)"},{filter:"none"}],420);
}
function sparks(big){
  if(!motionOK()||!document.body?.appendChild||!window.Element?.prototype?.animate)return;
  const layer=document.createElement("div");
  layer.className="party-sparks";
  layer.setAttribute("aria-hidden","true");
  document.body.appendChild(layer);
  const colors=["#ffdb49","#7ce7ff","#edb4ff","#6bf1bc","#fff"];
  const pixel=activeSkin==="pixel";
  if(big)layer.dataset.finale="yes";
  const w=window.innerWidth,h=window.innerHeight,ms=big?1500:720;
  for(let i=0;i<(big?44:18);i++){
    const dot=document.createElement("i");
    dot.style.background=colors[i%colors.length];
    if(big){
      dot.style.width=pixel?"9px":i%3?"7px":"15px";
      dot.style.height=pixel?"9px":i%3?"14px":"15px";
      dot.style.borderRadius=pixel?"0":"2px";
      if(!pixel&&i%3===0)dot.style.clipPath="polygon(50% 0,62% 37%,100% 50%,62% 63%,50% 100%,38% 63%,0 50%,38% 37%)";
    }
    layer.appendChild(dot);
    const side=i%2?1:-1,x=big?(side===1?0:w):w*.5,y=h*(big ? .73:.52);
    const dx=side*w*(.08+Math.random()*(big ? .8:.4)),lift=h*(big ? .48:.1)*(1+Math.random());
    const frames=Array.from({length:19},(_,k)=>{
      const t=k/18;
      return {transform:"translate("+(x+dx*t)+"px,"+(y-4*lift*t*(1-t)+h*.35*t*t)+"px) rotate("+(i*41+560*t)+"deg)",opacity:Math.min(1,4*(1-t))};
    });
    try{dot.animate(frames,{duration:ms,fill:"forwards",easing:pixel?"steps(20)":"linear"});}catch{layer.remove();return;}
  }
  setTimeout(()=>layer.remove(),ms+40);
}
function feedback(id,element){
  const patterns={answer:10,undo:7,target:[30,45,35],bonus:[30,40,30,40,50],special:[20,35,25],call:45,go:20,match:[20,40,40],win:[35,55,45,55,75],miss:45,end:55,reveal:12};
  if(patterns[id])pulseDevice(patterns[id]);
  // The third countdown beat doubles as the bid call. Beat the Bet already
  // sounds the go cue when its card appears. Avoid stacking two chip voices.
  const paired=activeSkin==="pixel"&&((id==="call"&&element==="stageHeadline")||(id==="reveal"&&element==="ccTitle"));
  if(!paired)cueSound(id);
  if((id==="reveal"||id==="special")&&["categoryDisplay","swipeCardContent","ccTitle"].includes(element)){
    // Only move the text. The swipe surface stays under the pointer.
    animateCue(getElement(element),[
      {translate:"0 6px",opacity:.72},
      {translate:"0 0",opacity:1}
    ],185);
  }
  if(element)glowCue(element,id==="miss"?"#ff8198":id==="target"?"#65efbe":"#ffda54");
  if(id==="win"||id==="bonus"||id==="target")sparks(id==="win");
}
function finalTick(seconds,id){
  if(seconds>5){playSound("tick");return;}
  if(seconds<=0)return;
  cueSound(seconds<=3?"last":"clock");
  if(seconds<=3)pulseDevice(14);
  glowCue(id,"#ff718c");
}

"use strict";
// Each effect uses one chip channel. Frequency steps and a short gate per step
// keep taps crisp without using timeouts or changing the game's countdown.
const chipShapes={personal:[.05,.05,392,622,784,0,1244,1568],
  tap:     [0.032,.052,760,1010],
  select:  [0.036,.052,524,786],
  answer:  [0.037,.054,658,987],
  undo:    [0.042,.055,587,392],
  discard: [0.025,.044,620,450,320,220],
  reveal:  [0.035,.056,392,587,784],
  special: [0.047,.060,523,784,1046,1318,1046,1568],
  target:  [0.061,.066,659,830,988,1318],
  bonus:   [0.044,.057,784,988,1175,1568,0,1568],
  match:   [0.070,.060,440,0,660,880],
  ready3:  [0.083,.063,392],
  ready2:  [0.083,.063,494],
  ready1:  [0.083,.063,588],
  clock:   [0.039,.034,588],
  last:    [0.046,.054,880,1108],
  start:   [0.055,.049,262,392,523],
  go:      [0.053,.066,523,659,784,1046],
  call:    [0.059,.058,294,440,587],
  end:     [0.074,.061,660,0,494,330,220],
  pause:   [0.050,.046,622,466],
  win:     [0.080,.058,523,659,784,0,1046,1318,1568],
  miss:    [0.084,.066,392,349,294,208]
};
const chipVoices=new Set();
function stopChipCues(){
  for(const osc of chipVoices){
    try{osc.stop();osc.disconnect();}catch{}
  }
  chipVoices.clear();
}
function chipCue(id){
  const [step,peak,...notes]=chipShapes[id]||chipShapes.tap;
  const at=cueContext.currentTime;
  const osc=cueContext.createOscillator(),gate=cueContext.createGain();
  osc.type="square";
  gate.gain.setValueAtTime(0,at);
  notes.forEach((hz,i)=>{
    if(!hz)return;
    const t=at+step*i;
    osc.frequency.setValueAtTime(hz,t);
    gate.gain.setValueAtTime(0,t);
    gate.gain.linearRampToValueAtTime(peak,t+.003);
    gate.gain.linearRampToValueAtTime(peak*.72,t+step*.64);
    gate.gain.linearRampToValueAtTime(0,t+step*.94);
  });
  osc.connect(gate);gate.connect(cueBus);
  chipVoices.add(osc);
  osc.onended=()=>{chipVoices.delete(osc);osc.disconnect();gate.disconnect();};
  osc.start(at);osc.stop(at+step*notes.length+.002);
}

"use strict";
// The game clocks own the timeline. A decoded clip can never start a stale round.
let musicScreen="screenWelcome",musicVolume=DEV.audio.volume,trackVoice=null,resultVoice=null;
let lastBed="",bedPosition=0,musicActive=false;
// Keep decoded buffers for the current theme only. In-flight requests from a
// previous selection own their old map and cannot replace current audio.
let audioBank=new Map();
const soundBanks=new Map(),pendingBanks=new Set(),retryAfter=new Map();
function registerSoundBank(skin,clips){
  soundBanks.set(skin,clips);
  pendingBanks.delete(skin);
  retryAfter.delete(skin);
  if(activeSkin===skin)refreshMusic();
}
function requestSoundBank(skin){
  if(pendingBanks.has(skin)||Date.now()<retryAfter.get(skin))return;
  pendingBanks.add(skin);
  const tag=document.createElement("script");
  tag.src=skin==="pixel"?"assets/pixel-audio.js":"assets/original-audio.js";
  tag.async=true;
  tag.onload=tag.onerror=()=>{
    tag.remove?.();
    pendingBanks.delete(skin);
    if(!soundBanks.has(skin))retryAfter.set(skin,Date.now()+3000);
  };
  document.head.appendChild(tag);
}
function loadClip(key){
  const bank=audioBank;
  if(bank.has(key)||!cueContext?.decodeAudioData)return;
  bank.set(key,null);
  try{
    const clips=soundBanks.get(activeSkin);
    const raw=atob(clips[key]),bytes=new Uint8Array(raw.length);
    for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
    cueContext.decodeAudioData(bytes.buffer,buffer=>{
      if(bank!==audioBank)return;
      bank.set(key,buffer);
      refreshMusic();
    },()=>bank.delete(key));
  }catch{bank.delete(key);}
}
function loadSoundtrack(plan){
  if(document.hidden||(!musicEnabled&&!sfxEnabled))return;
  if(plan?.key==="mainTheme")loadMainTheme();
  if(!soundBanks.has(activeSkin))return requestSoundBank(activeSkin);
  if(plan&&plan.key!=="mainTheme")loadClip(plan.key);
  if(sfxEnabled){loadClip("success");loadClip("fail");}
  if(musicEnabled&&["screenPlay","screenSwipe","screenImprov","screenChallengeCards","screenTiebreak"].includes(musicScreen)){
    loadClip("round");
    loadClip("rush");
  }
}
function switchSoundtrack(){
  fadeMusic();
  stopResult();
  stopChipCues();
  lastBed="";
  bedPosition=0;
  audioBank=new Map();
  try{window.Sound?.setSfx?.(sfxEnabled&&activeSkin!=="pixel");}catch{}
  refreshMusic();
}
function unlockMusic(){
  if(!musicEnabled&&!sfxEnabled)return;
  primeCues();
  if(!cueContext?.decodeAudioData)return;
  musicActive=true;
  refreshMusic();
}
function installMusic(){
  try{window.Sound?.setMusic?.(false);}catch{}
  for(const action of ["pointerdown","keydown","click"])document.addEventListener(action,unlockMusic,{capture:true,passive:true});
  document.addEventListener("visibilitychange",()=>{if(document.hidden&&performanceRun)pauseAct();if(document.hidden)stopChipCues();refreshMusic();syncWake();});
  window.addEventListener?.("pagehide",()=>{fadeMusic();stopResult();stopChipCues();});
  window.addEventListener?.("pageshow",refreshMusic);
}
function musicPlan(){
  if(pauseState||!musicEnabled||document.hidden)return null;
  let deadline=0,base=0,bed=DEV.audio.menuTrack;
  switch(musicScreen){
    case "kids":case "tv":return null;
    case "screenPlay":
      bed=DEV.audio.classicTrack;
      if(classicCallout)return null;
      if(timerRunning){deadline=timerDeadline;base=roundSeconds(duration,classicSpecial);}
      else if(challengeActive)return null;
      break;
    case "screenImprov":
      if(!performanceRun||performanceRun.paused||performanceRun.phase==="count")return null;
      bed=DEV.audio.quickTrack;
      if(performanceRun.phase==="play"){base=performanceRun.seconds;deadline=performanceRun.start+base*1000;}
      break;
    case "screenSwipe":
      bed=DEV.audio.quickTrack;
      if(swipeTimerRunning){deadline=swipeTimerDeadline;base=swipeDuration;}
      break;
    case "screenChallengeCards":
      if(challengeFinished)return null;
      bed=DEV.audio.beatTrack;
      if(challengeModeRunning){deadline=challengeModeDeadline;base=challengeModeDuration;}
      else if(!challengeCardJudged&&challengeModeTimeLeft<challengeModeDuration)return null;
      break;
    case "screenTiebreak":
      bed=DEV.audio.classicTrack;
      if(tieRun?.phase==="playing"){deadline=tieRun.deadline;base=15;}
      break;
    case "screenCelebration":return null;
    default:
      if(menuChoice==="main"&&!mainUnavailable&&typeof window.fetch==="function")bed="mainTheme";
  }
  if(!deadline)return {key:bed,bed:true};
  const left=(deadline-Date.now())/1000;
  if(left<=0)return null;
  if(left<=10)return {key:"rush",deadline,left,offset:10-left};
  return {key:DEV.audio.roundTrack,deadline,left,offset:Math.max(0,base-left)};
}
function fadeMusic(){
  const old=trackVoice;
  if(!old)return;
  trackVoice=null;
  const now=cueContext.currentTime;
  if(old.bed){
    lastBed=old.key;
    bedPosition=(old.offset+now-old.at)%old.node.buffer.duration;
  }
  try{
    old.volume.gain.cancelScheduledValues(now);
    old.volume.gain.setTargetAtTime(0,now,.025);
    old.node.stop(now+.14);
  }catch{}
}
function refreshMusic(){
  if(!musicActive)return;
  if(!sfxEnabled||document.hidden)stopResult();
  const plan=musicPlan(),ctx=cueContext;
  loadSoundtrack(plan);
  if(!plan){fadeMusic();return;}
  if(trackVoice?.key===plan.key&&trackVoice.deadline===plan.deadline){
    trackVoice.volume.gain.setTargetAtTime(volume7(plan)*(resultVoice ? .18 : 1),ctx.currentTime,.04);
    return;
  }
  const buffer=plan.key==="mainTheme"?mainBuffer:audioBank.get(plan.key);
  if(!buffer){fadeMusic();return;}
  fadeMusic();
  try{
    const node=ctx.createBufferSource(),volume=ctx.createGain(),at=ctx.currentTime;
    node.buffer=buffer;
    node.loop=plan.key!=="rush";
    const offset=plan.bed?(lastBed===plan.key?bedPosition:0):plan.key==="rush"?Math.min(plan.offset,buffer.duration-.01):plan.offset%buffer.duration;
    node.connect(volume);volume.connect(ctx.destination);
    volume.gain.setValueAtTime(0,at);
    volume.gain.setTargetAtTime(volume7(plan)*(resultVoice?.node ? .18 : 1),at,.045);
    const voice={...plan,node,volume,offset,at};
    node.onended=()=>{node.disconnect();volume.disconnect();if(trackVoice===voice)trackVoice=null;};
    node.start(at,offset);
    trackVoice=voice;
    if(plan.left)node.stop(at+plan.left);
  }catch{}
}
function stopResult(){
  const old=resultVoice;
  resultVoice=null;
  if(old)try{old.node.stop();}catch{}
}
function resultSound(ok){
  if(!sfxEnabled||document.hidden)return;
  const buffer=audioBank.get(ok?"success":"fail");
  if(!buffer){cueSound(ok?"target":"miss");return;}
  stopResult();
  try{
    const node=cueContext.createBufferSource(),volume=cueContext.createGain();
    node.buffer=buffer;
    volume.gain.value=.75;
    node.connect(volume);volume.connect(cueBus);
    const voice={node};
    node.onended=()=>{
      node.disconnect();volume.disconnect();
      if(resultVoice===voice){resultVoice=null;refreshMusic();}
    };
    node.start();
    resultVoice=voice;
    refreshMusic();
  }catch{}
}

"use strict";
// A scored turn is keyed by its round number, so a corrected count replaces it.
let recapTurns=new Map();
const ratingKey="betonit.cardRatings.1";
const ratingLabels=["Rate card","Too easy","Just right","Too hard","Unclear","Not fun"];
const ratings=new Map();
function cardKey(c){if(c.template)return "personal|"+c.template;return c.type?c.type+"|"+c.title:c.theme+"|"+c.category;}
function readRatings(){
  try{
    for(const [k,v] of JSON.parse(localStorage.getItem(ratingKey)||"[]")){
      if(typeof k==="string"&&Number.isInteger(v)&&v>0&&v<ratingLabels.length)ratings.set(k,v);
    }
  }catch{}
}
function ratingPicker(c){
  const field=document.createElement("select"),key=cardKey(c);
  field.className="rate-card";
  field.setAttribute("aria-label","Rate "+(c.title||c.category));
  field.innerHTML=ratingLabels.map((name,i)=>'<option value="'+i+'">'+name+'</option>').join("");
  field.value=String(ratings.get(key)||0);
  field.onchange=()=>{
    const n=Number(field.value);
    if(n)ratings.set(key,n);else ratings.delete(key);
    try{localStorage.setItem(ratingKey,JSON.stringify([...ratings]));}
    catch{showToast("RATINGS AVAILABLE THIS SESSION ONLY");}
  };
  return field;
}
function offerRating(id,card){
  const box=getElement(id);
  if(!box?.replaceChildren)return;
  box.replaceChildren();
  if(card)box.appendChild(ratingPicker(card));
}
function recordClassic(points,count=null,hit=null,forbidden=false){
  if(!currentCard||!players[selectedPlayerIndex])return;
  recapTurns.set(contest?roundNum+".second":roundNum,{card:currentCard,player:players[selectedPlayerIndex],target:promisedAnswers,count,hit,points,forbidden});
}
function gameAwards(turns,challenge){
  const summary=players.map(player=>{
    const all=turns.filter(t=>t.player===player);
    const judged=all.filter(t=>t.hit!==null);
    const wins=judged.filter(t=>t.hit);
    let streak=0,best=0;
    for(const t of all){streak=t.hit?streak+1:0;best=Math.max(streak,best);}
    return {player,played:all.length,hits:wins.length,known:judged.length,best,
      answers:all.reduce((n,t)=>n+(t.count||0),0),
      hard:wins.filter(t=>["Hard","Extreme"].includes(t.card.difficulty)).length};
  });
  const awards=[];
  function award(title,rows,metric,caption,min=false){
    if(!rows.length)return;
    const value=(min?Math.min:Math.max)(...rows.map(metric));
    const names=[...new Set(rows.filter(t=>metric(t)===value).map(t=>t.player))].map(p=>playerLabel(p));
    awards.push({title,names:names.join(" & "),detail:caption(value)});
  }
  if(!challenge){
    const misses=turns.filter(t=>t.hit===false&&!t.forbidden&&t.count!==null&&t.count<t.target);
    award("Highest successful bid",turns.filter(t=>t.hit&&t.target),t=>t.target,n=>"Delivered on a bid of "+n);
    award("Closest call",misses,t=>t.target-t.count,n=>n+" short of the target",true);
    award("Biggest bluffer",misses.filter(t=>t.target-t.count>=3),t=>t.target-t.count,n=>"Overbid by "+n);
    award("Know-it-all",summary.filter(t=>t.answers>0),t=>t.answers,n=>n+" valid answers");
    award("Top scorer in one round",turns.filter(t=>t.points>0),t=>t.points,n=>"+"+n+" points");
  }else{
    award("Highest winning target",turns.filter(t=>t.hit&&t.target),t=>t.target,n=>"Named "+n+" or more");
    award("Most bets won",summary.filter(t=>t.hits),t=>t.hits,n=>n+" completed");
  }
  award("Most accurate",summary.filter(t=>t.known>=2&&t.hits),t=>t.hits/t.known,n=>Math.round(n*100)+"% success · 2+ judged turns");
  award("On fire",summary.filter(t=>t.best>=2),t=>t.best,n=>"Won "+n+" turns in a row");
  award("Fearless",summary.filter(t=>t.hard),t=>t.hard,n=>"Won "+n+" Hard or Extreme turns");
  return {summary,awards};
}
function renderRecap(id,challenge=false){
  const root=getElement(id);
  if(!root?.replaceChildren)return;
  const outer=root.closest?.(".recap72");
  if(outer){outer.open=false;outer.hidden=!recapTurns.size}
  root.replaceChildren();
  const turns=[...recapTurns.values()];
  if(!turns.length)return;
  const {summary,awards}=gameAwards(turns,challenge);
  function add(parent,tag,text){
    const e=document.createElement(tag);
    e.textContent=text;
    parent.appendChild(e);
    return e;
  }
  add(root,"h3","MATCH HIGHLIGHTS");
  for(const a of awards){
    const row=add(root,"article","");
    add(row,"small",a.title);
    add(row,"strong",a.names);
    add(row,"span",a.detail);
  }
  const stats=add(root,"details","");
  add(stats,"summary","Player stats · "+turns.length+" turns");
  for(const s of summary){
    const row=add(stats,"article","");
    add(row,"strong",playerLabel(s.player));
    add(row,"span",s.played+" turns · "+s.player.score+" pts"+(s.known?" · "+s.hits+"/"+s.known+" successful":""));
  }
  if(turns.some(t=>t.hit===null))add(stats,"p","Manual points alone do not establish a successful bid. Only judged turns count towards accuracy.");
  const log=add(root,"details","");
  add(log,"summary","Review turns & rate cards");
  for(const [i,t] of turns.entries()){
    const row=add(log,"article","");
    add(row,"small",(i+1)+" · "+playerLabel(t.player)+" · "+t.card.difficulty);
    add(row,"strong",t.card.category||t.card.title);
    add(row,"span",(t.target?"Bid "+t.target+" · ":"")+(t.count!==null?t.count+" valid · ":"")+signedScore(t.points)+" pts");
    row.appendChild(ratingPicker(t.card));
  }
}

function installRecap(){
  readRatings();
  const recap=document.createElement("div");
  recap.className="match-highlights";
  recap.id="classicHighlights";
  const summary=document.createElement("details");
  summary.className="recap72";
  summary.innerHTML="<summary>Highlights &amp; player stats</summary>";
  summary.appendChild(recap);
  getElement("finalStandingsList")?.after?.(summary);
  const style=document.createElement("style");
  style.textContent=`
  .match-highlights {margin:18px 0;text-align:left;overflow-wrap:anywhere}
  .match-highlights h3 {font:italic 1000 21px Arial;color:#ffda53}
  .match-highlights article {margin:8px 0;padding:13px 15px;border-radius:15px;border:1px solid #465d8d;background:linear-gradient(110deg,#253963,#161c39)}
  .match-highlights article:first-of-type {border-color:#ffdb55}
  .match-highlights small {display:block;color:#ffdb55;font:bold 12px Arial;letter-spacing:.5px;text-transform:uppercase}
  .match-highlights strong {display:block;color:white;font:bold 18px Arial;margin:4px 0}
  .match-highlights span {color:#cfdeff;font-size:14px}
  .match-highlights summary {padding:14px 0;color:#dae4ff;cursor:pointer;font-weight:bold}
  .screen select.rate-card,#partyContent select.rate-card {display:block;width:100%;max-width:260px;min-height:44px;margin:10px auto;padding:9px;border:1px solid #546c9e;border-radius:12px;background:#16213e;color:#d8e5ff;font-size:16px}
  `;
  document.head.appendChild(style);
}

// Active play owns one wake lock. A denied request never blocks a game.
let pauseState=null, screenLock=null, requestingLock=false;
function wantsLock(){
  return !pauseState && !document.hidden && (["screenPlay","screenSwipe","screenTiebreak","screenImprov","kids","tv"].includes(musicScreen) ||
    (musicScreen==="screenChallengeCards" && !challengeFinished));
}
async function syncWake(){
  if(!window.navigator?.wakeLock)return;
  if(!wantsLock()){
    const old=screenLock;
    screenLock=null;
    if(old)await old.release().catch(()=>{});
  }else if(!screenLock&&!requestingLock){
    requestingLock=true;
    try{
      const lock=await navigator.wakeLock.request("screen");
      screenLock=lock;
      lock.addEventListener("release",()=>{if(screenLock===lock)screenLock=null;});
      if(!wantsLock())await syncWake();
    }catch{}finally{requestingLock=false;}
  }
}

function askHome(){openPause("quit")}
function helpNow72(){
 if(pauseState||notice?.open||bookState||classicCallout)return;
 openPause();
 pausePage("help");
}
function currentHelp72(){
 if(tieRun)return "Each finalist has 15 seconds. Count each different correct answer once. The highest count wins.";
 if(musicScreen==="kids")return ({ready:"Read the name aloud and tap Let’s go.",choose:"Ask how many answers the child wants to try for.",card:"Read the card aloud. Tap for each correct answer or completed task.",reward:"Check the stars and tap to continue.",dance:"Dance while the music plays. Freeze when it stops.",freeze:"Tap Start dancing, then dance until the music stops."})[kids.phase]||"A grown-up holds the phone and reads the card aloud.";
 if(musicScreen==="screenSwipe")return "Swipe either way to change cards. Undo brings back the last card. "+(swipeTimerRunning?"End Timer stops the clock.":"Pick a time and tap Start Timer to play against the clock.");
 if(musicScreen==="screenImprov")return performanceRun?.phase==="ready"?"Read the roles aloud. Hide any secret answer, then tap Ready.":"Follow the task on the card. Done or Pass changes player. New card keeps the same player.";
 if(musicScreen==="screenChallengeCards"&&beatTurn){
  const t=beatTurn,r=roles(t);
  if(t.phase==="pass")return "Give the phone to "+r.judge+". "+r.player+" answers aloud.";
  if(t.phase==="locked")return "The countdown reveals the card. Read it aloud when it appears.";
  if(t.phase==="result")return t.next?"Check the points and tap Next turn.":"Check the points and open the final scores.";
  if(t.phase==="bet")return (t.twist?t.twist+" ":"")+(wildClassic?"Take the task or pass to bid on a topic.":(r.solo?"Choose":r.player+" chooses aloud and "+r.judge+" taps")+" before the reveal. "+(t.wild?"Double Down halves the time.":"Accept means "+t.base+" answers. Double Down means "+t.raised+"."));
  return t.wild?"Follow the task on the card. Tap Yes if it was completed in time, otherwise No.":"Count each different correct answer once. Tap Yes if "+r.player+" reached "+t.target+" in time, otherwise No.";
 }
 if(auction)return auction.left?"Bid aloud until the buzzer. Tap the highest bidder to finish early. The answer timer starts separately.":"Bidding has ended. Tap the highest bidder, then enter the number they promised.";
 if(revealState?.pending)return "Read the topic aloud. Ask how many different answers everyone can name. Tap for bidding to enter the highest offer.";
 if(lesson?.step)return [lesson.step.title,lesson.step.tip].filter(Boolean).join(" · ");
 if(challengeActive)return "Count each different answer once. Undo fixes a mistake.";
 return "Pick a difficulty. Read the topic aloud and ask everyone how many answers they can name.";
}
function pauseTools72(swipe,button){
 const scores=musicScreen==="screenPlay"||(musicScreen==="screenChallengeCards"&&!wildClassic&&!challengeFinished);
 return '<div class="pauseTools72">'+(tieRun?"":button("replay","Guide me"))+button("rules","How to play")+
 (scores?button("scores","Scores"):"")+button("settings","Settings")+
 (swipe?button("deck",deckSettings.swipe.adult?"Use family cards":"Include 18+ cards"):"")+'</div>';
}

function openPause(first){
  if(pauseState)return;
  pauseState={at:Date.now(),screen:musicScreen};
  if(musicScreen==="screenImprov"&&performanceRun){
    performanceRun.paused=true;performanceRun.pauseAt=pauseState.at;
    getElement("actPanel").dataset.paused="yes";
  }
  if(musicScreen==="kids"&&kids){kids.pause=true;toyMusic()}
  syncWake();
  refreshMusic();
  pausePage(first==="quit"?"quit":null);
  getElement("boPause").showModal();
}
function leavePause(action){
  const state=pauseState;
  if(!state)return;
  const elapsed=Date.now()-state.at;
  pauseState=null;
  getElement("boPause").close();
  if(state.screen==="kids"&&kids){
    kids.pause=false;
    if(action==="quit")return kidAct("exit");
    if(action==="kidsMenu"){kidAct("menu");syncWake();return;}
    toyMusic();syncWake();return;
  }
  if(state.screen==="screenImprov"&&performanceRun){
    if(action==="quit")endImprov();
    else resumeAct();
  }
  if(action==="quit"){clearStep();return backToHome();}
  if(action==="end")return activePlayMode==="challenge"?finishChallengeCardsMode():finishGame();
  // Keep the exact fraction of a second remaining, including sudden death.
  if(auction)auction.deadline+=elapsed;
  if(timerRunning)timerDeadline+=elapsed;
  if(swipeTimerRunning)swipeTimerDeadline+=elapsed;
  if(challengeModeRunning)challengeModeDeadline+=elapsed;
  if(tieRun?.phase==="playing")tieRun.deadline+=elapsed;
  state.advance?.();focusLesson();resumeReveal();
  syncWake();
  refreshMusic();
}
function pausePage(action){
 const panel=getElement("boPause"),child=musicScreen==="kids",act=musicScreen==="screenImprov";
 const challenge=activePlayMode==="challenge",swipe=activePlayMode==="swipe",casual=act||swipe;
 const mode=child?"Just for Kids":wildClassic?"Classic":bookName(activePlayMode);
 const button=(op,title,cls="")=>'<button type="button" class="'+cls+'" data-choice="'+op+'">'+title+'</button>';
 const quit=action==="quit",kidsMenu=action==="kidsMenu";
 let prompt=challenge&&!wildClassic?"Show scores for completed turns. Unjudged turns won’t count.":
   (liveRound&&challengeActive?"Score this attempt and finish. ":"Finish with the current scores. ")+"Tied leaders play a tiebreaker.";
 if(quit||kidsMenu)prompt=swipe?"Leave this deck?":act?"End this Improv session?":child?"Leave this game? The stars from this game will be lost.":"Leave without results? This game’s scores will be lost.";
 const title=quit?"Leave game":kidsMenu?"Return to Kids menu":"Finish game";
 if(action==="help"||action==="scores"||action==="deck"){
   const rows=action==="scores"?players.map((p,i)=>({name:seatName(i),points:p.score})).sort((a,b)=>b.points-a.points):[];
   const content=action==="help"?'<p>'+kidSafe(currentHelp72())+'</p>':action==="scores"?'<ol class="scores72">'+rows.map(p=>'<li><span>'+kidSafe(p.name)+'</span><b>'+p.points+' pts</b></li>').join("")+'</ol>':
   '<p>'+(deckSettings.swipe.adult?"Remove adult cards?":"Only include adult cards if everyone is 18 or older.")+' The deck and timer will restart.</p>';
   panel.innerHTML='<h2 id="pauseTitle">'+(action==="help"?"What do I do?":action==="scores"?"Scores":"Change cards?")+'</h2>'+content+
     (action==="deck"?button("back","Cancel")+button("swap","Change cards","finish"):button("resume","Resume game","resume")+button("back","Pause menu"));
   panel.onclick=e=>{
     const c=e.target.dataset.choice;
     if(c==="swap"&&swipe&&action==="deck"){
       deckSettings.swipe.adult=!deckSettings.swipe.adult;
       leavePause("resume");startSwipeMode();return;
     }
     if(c==="back")pausePage();
     if(c==="resume")leavePause("resume");
   };
   panel.querySelector("button")?.focus?.();return;
 }
 const summary=swipe?"Cards drawn · "+quickDraws:act?"Turns finished or passed · "+performanceRun.turn:"";
 panel.innerHTML='<small>'+kidSafe(mode)+'</small><h2 id="pauseTitle">'+(action?title+"?":"Game paused")+'</h2>'+
 (action?'<p>'+prompt+'</p>'+button("back","Go back")+button(action,title,quit||kidsMenu?"danger":"finish"):
 (summary?'<p class="session7">'+summary+'</p>':"")+button("resume","Resume game","resume")+
 pauseTools72(swipe,button)+
 '<div class="exit72">'+(child?button("kidsMenu","Kids menu"):casual||tieRun?"":button("end","Finish game","finish"))+button("quit","Leave game","danger")+'</div>');
 panel.onclick=e=>{
   const c=e.target.dataset.choice;
   if(!c)return;
   if(c==="replay"){
     if(child)return kidsGuide(true,true);
     leavePause("resume");restartCoaching();return;
   }
   if(c==="rules"&&tieRun)return cardDialog("classic","Classic","Tiebreaker",guideLines("Each finalist gets 15 seconds. The judge counts different correct answers. Highest count wins. Tied finalists go again."),bookButton("close","Back to pause","gold"));
   if(c==="rules")return child?kidsGuide(true):quickRules(wildClassic?"classic":activePlayMode);
   if(c==="settings")return partyPanelOpen("settings");
   if(c==="back")return pausePage();
   if(c==="resume"||c===action)return leavePause(c);
   pausePage(c);
 };
 if(panel.open)panel.querySelector("button")?.focus?.();
}

function installPolish(){
  document.querySelectorAll(".audio-bar").forEach(bar=>bar.remove());
  const style=document.createElement("style");
  style.textContent=polishCSS;
  document.head.append(style);
  // Reuse existing score controls and the shared settings dialog.
  const play=getElement("screenPlay");
  if(play){
    const nav=document.createElement("header");
    nav.className="bo-nav";
    nav.innerHTML='<button type="button" id="classicHome">Home</button><div><strong>Classic</strong><small id="roundDisplay"></small></div><button type="button" id="classicPause">Pause</button><button type="button" class="help72" aria-label="Help with this turn">?</button><button type="button" class="aux7" id="showScoreboardBtn">Scores</button>';
    nav.querySelector("div").append(getElement("matchProgress"));
    play.prepend(nav);
    bindClick("classicHome",askHome);bindClick("classicPause",openPause);
  }
  getElement("screenTiebreak").insertAdjacentHTML("afterbegin",'<header class="bo-nav"><button id="tieHome" type="button">Home</button><strong>Classic</strong><button id="tiePause" type="button">Pause</button><button type="button" class="help72" aria-label="Help with this turn">?</button></header>');
  bindClick("tieHome",askHome);bindClick("tiePause",openPause);
  setText("backToHomeBtn","Home");
  document.addEventListener("click",event=>{
    if(event.target.closest?.(".help72"))helpNow72();
  });
  const panel=document.createElement("dialog");
  panel.id="boPause";
  panel.setAttribute("aria-labelledby","pauseTitle");
  panel.oncancel=e=>{e.preventDefault();leavePause("resume");};
  document.body.append(panel);
  if(getElement("partyPanel"))document.body.append(getElement("partyPanel"));
  window.addEventListener("pageshow",syncWake);
}

const polishCSS=`
.screen,#boPause{--accent:#ffda56;--bo-panel:linear-gradient(143deg,#22325a,#131b35);--line:#445986}
#screenSwipe,#screenSwipeRules{--accent:#d1acff}
#screenChallengeCards,#screenChallengeRules{--accent:#73defe}
body .screen:is(#screenSwipe,#screenChallengeCards){width:100%;max-width:500px;margin-inline:auto;box-sizing:border-box;padding-bottom:max(18px,env(safe-area-inset-bottom))}
#boPause,#handover{text-align:center;color:#f5f8ff;font:500 15px/1.4 Arial,sans-serif}
#boPause small,#passLabel,#passNext,#swipeHint{font:900 12px/1.4 Arial;letter-spacing:1.6px;text-transform:uppercase;color:var(--accent)}
#boPause h2,#handover h2{font:italic 1000 clamp(28px,8vw,40px)/1.04 Arial;letter-spacing:-1px;color:white;text-transform:uppercase;margin:6px auto 20px;overflow-wrap:anywhere}
#boPause button,:is(#screenChallengeCards,#screenSwipe) #passReady{width:100%;border-radius:14px;padding:12px;min-height:48px;font:900 15px Arial;text-transform:uppercase;cursor:pointer}
#boPause .resume,:is(#screenChallengeCards,#screenSwipe) #passReady{background:#ffda56;color:#111933;border:0;box-shadow:0 4px 0 #b78325}
body .screen .bo-nav{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.6fr) minmax(0,1fr);align-items:center;text-align:center;gap:5px;padding:8px;margin:0 auto 16px;border:1px solid #425683;border-radius:18px;background:var(--bo-panel)}
body .screen .bo-nav button,body #screenPlay .bo-nav #showScoreboardBtn,#screenTiebreak #tieHome{min-height:44px;min-width:0;padding:5px;width:100%;margin:0;background:#233456;border:1px solid #526995;border-radius:12px;color:#eef4ff;font:900 clamp(12px,3.5vw,15px) Arial;text-transform:uppercase;box-shadow:none}
.bo-nav strong{display:block;font:italic 900 clamp(14px,4.3vw,21px)/1.15 Arial;letter-spacing:-.3px;color:var(--accent);text-transform:uppercase}
.bo-nav small,.bo-nav #matchProgress{font:700 12px/1.25 Arial;color:#d6e2ff;padding:2px 0;margin:0;background:none;border:0}
.bo-nav #matchProgress.match-near{color:#ffda56}
#screenPlay #cardHint{font:900 14px Arial;text-align:center;margin:14px auto;letter-spacing:1px;text-transform:uppercase}
#screenPlay #cardHint:empty,#swipeTimerMessage:empty,#screenChallengeCards [hidden],#screenSwipe [hidden]{display:none!important}
#screenPlay #skipCardBtn{background:transparent;min-height:44px;margin:0 auto;padding:6px 14px;border:none;color:#c6d9ff;text-decoration:underline;text-underline-offset:4px}
#screenPlay #skipCardBtn:disabled{display:none}
#screenSwipe #swipeActiveCard{display:flex;flex-direction:column;height:auto;touch-action:pan-y;will-change:transform}
#screenSwipe .q-times button.selected{color:var(--accent);border-color:var(--accent);background:#153759}
#screenSwipe #swipeHint{text-align:center;margin:16px auto;font-size:11px}
:is(#screenChallengeCards,#screenSwipe) #handover{margin:clamp(22px,7svh,70px) auto;padding:28px 18px;background:radial-gradient(ellipse at top,#423974,transparent 62%),var(--bo-panel);border:1px solid #937bd3;border-radius:24px;box-shadow:0 7px 0 -2px #302958,0 14px 0 -5px #1f2042}
#screenPlayers.classic-setup .mode-options,#screenPlayers.classic-setup :is(#modeSoloBtn,#modeGroupBtn){display:none!important}
#screenChallengeRules select,.party-options select{width:100%;display:block;padding:12px;border:1px solid #4d6595;border-radius:13px;background:#152344;color:white;font:bold 16px Arial;margin:7px auto 14px}
.party-options,#advancedOptionsPanel details{margin:14px auto;text-align:left;font:700 14px Arial;color:#e2ebff}
.party-options summary,#advancedOptionsPanel summary{cursor:pointer;padding:13px 4px;color:#ffda56}
#screenChallengeRules .secondary-btn,#screenChallengeCards #raiseBet{margin-top:12px;width:100%;min-height:50px;border:1px solid #64d3fa;background:#18365b;color:#cbf2ff;border-radius:13px;font:bold 15px Arial}
#screenChallengeCards #handover{background:radial-gradient(ellipse at top,#194c78,transparent 72%),var(--bo-panel);border-color:#528ecb;box-shadow:0 7px 0 -2px #203560;margin-top:18px}
#screenChallengeCards #ccMode{font-size:clamp(12px,3.6vw,18px)}
#screenChallengeCards #ccPlayer{overflow-wrap:anywhere}
@media(max-height:735px){
 #screenChallengeCards #handover{margin:8px auto;padding:15px 12px}
 #screenChallengeCards #passAvatar{width:72px;height:72px;margin:6px}
 #screenChallengeCards #passName{margin:4px auto 10px}
 #screenChallengeCards #passNext{margin-top:12px}
}
#screenChallengeCards{overflow-x:clip}
#screenChallengeCards #ccCard{touch-action:pan-y;user-select:none;cursor:grab}
#screenChallengeCards #ccCard:active{cursor:grabbing}
#screenChallengeCards #ccFeedback{color:#c9eaff;font:700 14px/1.5 Arial}
#screenChallengeCards #offerRule{color:#91ebff;font-weight:bold}
#screenChallengeCards #offerRule:empty{display:none}
#screenChallengeCards #ccNo{color:#ffb1b8;background:#48243a;border:1px solid #cc6179}
#screenChallengeCards #ccYes{color:#102742;background:#7af0c6;border:none}
#screenSwipe #swipeStartTimerBtn{background:#ffda56;color:#10182b}
#screenSwipe #swipeStartTimerBtn:disabled{opacity:.45}
#screenSwipe #undoCard:disabled{opacity:.48}
#passBeat:not(:empty){color:#ffda56;font:italic 1000 clamp(60px,12svh,96px)/1 Arial;margin:10px auto}
#passTarget:not(:empty){padding:12px 16px;margin:12px auto 18px;background:#10253e;border-radius:14px;border:1px solid #71ebcb;color:#80fbd4;font:900 23px Arial;text-transform:uppercase}
#handover:has(#passBeat:not(:empty)) :is(#passReady,#raiseBet){display:none}
#screenPlay #cardHint:has(+ #classicCardPicker:not(:empty)){margin:clamp(26px,calc(29svh - 90px),210px) auto 20px;font-size:clamp(16px,4.5vw,22px);color:white;text-align:center}
#screenPlay #cardHint:has(+ .four-levels:not(:empty)){margin-top:clamp(16px,calc(18svh - 72px),120px)}
#screenPlay #classicCardPicker{margin-inline:auto;align-items:stretch}
#screenPlay #classicCardPicker .classic-choice-card span:first-child{font:900 clamp(14px,4.2vw,20px) Arial;letter-spacing:0}
#screenPlay #classicCardPicker .classic-choice-card span:last-child{font-size:clamp(12px,3.6vw,16px)}
#screenPlay #classicCardPicker .classic-choice-card strong{font-size:clamp(40px,12vw,66px)}
#passAvatar{width:104px;height:104px;object-fit:contain;background:#182344;border-radius:50%;border:2px solid var(--accent);margin:14px auto}
#passNext{margin:24px 0 0;overflow-wrap:anywhere;font-size:12px;letter-spacing:.4px;text-transform:none}
#passNext:empty{display:none}
#ccPlayer{overflow-wrap:anywhere}

#boPause{width:min(90vw,390px);max-height:90svh;margin:auto;padding:24px 18px;border-radius:22px;background:var(--bo-panel);border:1px solid #657caf;box-shadow:0 16px 70px #05091ccc}
#boPause::backdrop{background:#040719d9;backdrop-filter:blur(6px)}
#boPause button{margin-top:11px;background:#24345a;border:1px solid #5571a2;color:white}
#boPause .finish{border-color:#edc956;color:#ffdc64;background:#312e39}
#boPause .danger{color:#ffabb5;border-color:#9d5368;background:#3a2135}
#partyPanel #partyClose{width:44px;background:#192444;color:#dce6ff;border-radius:50%;border:1px solid #3c4a70}
#boPause button:focus-visible,.bo-nav button:focus-visible{outline:3px solid #8de3ff;outline-offset:3px}
@media(prefers-reduced-motion:no-preference){#swipeHint{animation:boNudge 1.35s ease-in-out 3}}
@keyframes boNudge{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
@media(max-height:700px){#screenSwipe #swipeActiveCard{min-height:245px;margin:12px 0 19px}}
`;

"use strict";
// A target is a playability estimate, not a count of all possible answers.
// These caps apply even on the longest clock.
const promptLimits=new Map(Object.entries(CARD_LIMITS));
function numberRange(card,seconds){
  if(card.personal){
    // Each answer in the group deck needs agreement from every player.
    return (card.judge===-1 ? {Easy:[3,5],Medium:[2,4],Hard:[2,3],Extreme:[1,3]} :
      {Easy:[3,6],Medium:[3,5],Hard:[2,4],Extreme:[1,3]})[card.difficulty];
  }
  const [low,high]={Easy:[4,9],Medium:[3,7],Hard:[2,5],Extreme:[1,3]}[card.difficulty];
  if(card.bounds)return card.bounds[seconds===60?2:seconds===45?1:0];
  const text=card.category;
  const constraint=/paired with|exactly|syllable|rhym|describe|in order|two different|both a|without using|[0-9]s .* with/i.test(text)?3:
    /beginning with|starting with|ending in|pairs of|containing|winners|famous|excuses|reasons|involving|in the title/i.test(text)?5:12;
  const max=Math.min(promptLimits.get(text)??constraint,high+(seconds===60?2:seconds===45?1:0));
  return [Math.min(low,max-1),max];
}
function drawNumber(card,seconds){
  const [min,max]=numberRange(card,seconds);
  return min+Math.floor(Math.random()*(max-min+1));
}

// Keep the prompt off screen until the third beat finishes.
let readyRun=null;
function cancelReady(){
  if(!readyRun)return;
  clearTimeout(readyRun.timeout);
  readyRun=null;
  getElement("passReady").disabled=false;

  setText("passBeat","");
}
function startReady(){
  if(readyRun || pauseState || getElement("handover").hidden)return;
  if(activePlayMode!=="challenge"||challengeFinished)return;
  const run=readyRun={};
  window.scrollTo(0,0);
  getElement("passReady").disabled=true;

  function beat(n){
    if(readyRun!==run)return;
    if(pauseState){pauseState.advance=()=>beat(n);return;}
    if(n){
      setText("passBeat",String(n));
      if(activeSkin==="pixel")cueSound("ready"+n);
      else playSound("tick");
      run.timeout=setTimeout(()=>beat(n-1),1000);
      return;
    }
    cancelReady();

    window.scrollTo(0,0);
    getElement("handover").hidden=true;
    getElement("ccGame").hidden=false;
    showChallengeCard();
    startChallengeModeTimer();
    feedback("reveal","ccTitle");
  }
  beat(DEV.beat.countdown);
}
function updateMemoryTask(){
  if(!challengeCurrentCard?.memory)return;
  const study=challengeModeTimeLeft>challengeModeDuration-6;
  if(getElement("ccCheck").hidden!==study){
    getElement("ccCheck").hidden=study;
    if(!study && lesson?.step?.stage==="attempt"){
      lesson.step.heading.textContent="Recite the list";
      lesson.step.copy.textContent="Tap Check List to stop the clock and compare your answer.";
    }
    setText("ccTask",study?challengeCurrentCard.task:"Recite the list from memory. Checking ends the timer.");
  }
}

"use strict";
// Classic and Beat the Bet share the timed task panel. The game that owns
// the turn also owns its score, end condition and next player.
let wildClassic=false, wildPool=[], beatPool=[], beatTurn=null;
let beatRounds=5, beatSeconds=30;
const frequency={classic:0,challenge:10};
let beatSpecials=15;
function drawWild(mode){
  if(!wildPool.length){
    wildPool=shuffleArray(CHALLENGE_CARDS.filter(c=>
      (!c.groupOnly||players.length>1) && (deckSettings[mode].extreme||c.difficulty!=="Extreme")));
  }
  return wildPool.pop();
}
function drawBeat(replacement=false){
  const i=challengeCardIndex%players.length;
  const extra=replacement?null:beatPersonal(i);
  const wild=!replacement&&!extra&&Math.random()*100<frequency.challenge;
  let card,modifier="",base=0,raised=0;
  if(wild){
    card=drawWild("challenge");
  }else{
    if(!beatPool.length)beatPool=shuffleArray(cardsFor("challenge"));
    card=extra||beatPool.pop();
    if(!extra&&!replacement&&Math.random()*100<beatSpecials){
      const options=["Lightning","Time Bonus","Sudden Death"];
      if(players.length>=3)options.push("Tag Team");
      const eligible=options.filter(x=>DEV.beat.modifiers.includes(x));
      modifier=eligible[Math.floor(Math.random()*eligible.length)]||"";
    }
    const seconds=modifier==="Lightning"?Math.ceil(beatSeconds/2):beatSeconds;
    let [lo,hi]=numberRange(card,seconds);
    if(modifier==="Lightning"){hi=Math.max(2,Math.floor(hi*.7));lo=Math.min(lo,hi-1);}
    base=lo+Math.floor(Math.random()*(hi-lo));
    raised=Math.min(hi,base+Math.max(1,Math.ceil(base*DEV.beat.raisePercent/100)));
  }
  return {i,card,wild,base,raised,modifier,double:false,target:base};
}
function prepareBeatTurn(replacement=false){
  beatTurn=drawBeat(replacement);
  offerTurn();
}
// Scoring and role captions use the same turn object as the result buttons.
function betPoints(classic,double){
 return classic?[DEV.classic.wildWin,DEV.classic.wildLoss]:double?[DEV.beat.doubleWin,DEV.beat.doubleLoss]:[DEV.beat.acceptWin,DEV.beat.acceptLoss];
}
const seenJudges=new Set();
function roles(t){
 const j=t.card.judge>=0?t.card.judge:(t.i+1)%players.length;
 return {j,player:seatName(t.i),judge:seatName(j),solo:players.length===1,group:t.card.judge===-1};
}
function beatScores(){
 if(pauseState||challengeFinished)return;
 openPause();
 const panel=getElement("boPause");
 panel.innerHTML='<h2 id="pauseTitle">Scores</h2><p id="beatBoard"></p><button class="resume" data-choice="resume">Resume game</button>';
 setText("beatBoard",players.map((p,i)=>({name:seatName(i),score:p.score})).sort((a,b)=>b.score-a.score).map(p=>p.name+"   ·   "+p.score).join("\n"));
 panel.querySelector("button")?.focus();
}
function paintCount(){
 const t=beatTurn;
 if(!t||t.wild)return;
 setText("beatAdd",t.count+" / "+t.target+"   ·   Tap to count");
 getElement("beatUndo").disabled=!t.count;
 getElement("beatAdd").disabled=t.count>=t.target;
}
function countBeat(delta){
 const t=beatTurn;
 if(t?.phase!=="live"||t.wild||pauseState||challengeCardJudged||challengeFinished||activePlayMode!=="challenge")return;
 const n=Math.max(0,Math.min(t.target,t.count+delta));
 if(n===t.count)return;
 t.used=true;t.count=n;paintCount();cueSound("tap");
}
function showBeatResult(t,points,success=points>0){
 t.phase="result";
 const end=beatRounds&&challengeCardIndex>=beatRounds*players.length;
 t.next=end?null:drawBeat();
 clearStep();
 for(const id of ["turnRoles","ccGame"])getElement(id).hidden=true;
 const panel=getElement("beatResult");
 panel.hidden=false;panel.dataset.win=success?"yes":"no";
 setText("beatOutcome",success?"Success":"Failed");
 setText("beatWho",seatName(t.i));tint49(getElement("beatWho"),players[t.i]);
 setText("beatDelta",(points>0?"+":points<0?"−":"")+Math.abs(points)+(Math.abs(points)===1?" point":" points"));
 setText("beatTotal","Total score · "+players[t.i].score);
 const next=t.next&&roles(t.next);
 setText("beatNext",!next?"All turns complete":next.solo?"Ready for another bet?":"Up next · "+next.player+" plays\n"+next.judge+(next.group?" records the group vote":" judges"));
 setText("beatContinue",end?"See final scores":"Next turn");
 window.scrollTo(0,0);getElement("beatContinue").focus({preventScroll:true});
}
function continueBeat(){
 if(pauseState||challengeFinished||activePlayMode!=="challenge"||beatTurn?.phase!=="result")return;
 if(!beatTurn.next)return finishChallengeCardsMode();
 beatTurn=beatTurn.next;offerTurn();
}
function offerTurn(){
 const t=beatTurn,{j,player,judge,solo,group}=roles(t);
 challengeCurrentCard=null;challengeCardJudged=true;
 challengeModeDuration=wildClassic?duration:t.modifier==="Lightning"?Math.ceil(beatSeconds/2):t.modifier==="Time Bonus"?beatSeconds+DEV.beat.bonusSeconds:beatSeconds;
 for(const id of ["beatResult","ccGame","ccResults","turnRoles","handover"])getElement(id).hidden=true;
 getElement("beatPause").hidden=false;getElement("beatScores").hidden=wildClassic;
 const round=1+Math.floor(challengeCardIndex/players.length);
 setText("ccMode",wildClassic?"Classic · Wild":"Beat the Bet");
 setText("ccRound",wildClassic?roundTitle():beatRounds===round?"Final round":"Round "+round+(beatRounds?" / "+beatRounds:""));
 t.phase="pass";
 const pass=getElement("beatPass");
 pass.hidden=solo||wildClassic;
 if(pass.hidden)return beginOffer();
 setText("recipient",judge);tint49(getElement("recipient"),players[j]);
 setText("beatDuty",player+" plays. "+(group?"You record the group vote.":"You judge."));
 setText("beatHelp",seenJudges.has(j)?"":"Tap "+player+"’s choice, then read the topic aloud.");
 window.scrollTo(0,0);getElement("beatReady").focus({preventScroll:true});
}
function beginOffer(){
 const t=beatTurn;
 if(t?.phase!=="pass"||pauseState||challengeFinished||activePlayMode!=="challenge")return;
 const {j,player,judge,solo,group}=roles(t);
 if(!solo&&!wildClassic)seenJudges.add(j);
 t.phase="bet";
 for(const id of ["turnRoles","handover","betOptions","phoneInstruction"])getElement(id).hidden=false;
 getElement("beatPass").hidden=true;
 getElement("holdingSeat").hidden=solo;
 tint49(getElement("playingSeat"),players[t.i]);tint49(getElement("holdingSeat"),players[j]);
 getElement("beatPlayerFace").src=players[t.i].avatar;
 getElement("beatJudgeFace").src=players[j].avatar;
 setText("playingRole",t.wild?"Does the task":"Answers aloud");setText("ccPlayer",player);
 setText("passLabel",group?"Records group vote":"Judge · Holds phone");setText("passName",judge);
 const rules={Lightning:"Half the time. The target is already lower.",
 "Time Bonus":"You have "+DEV.beat.bonusSeconds+" extra seconds.","Sudden Death":"One wrong or repeated answer ends the turn.",
 "Tag Team":player+" picks a helper other than "+judge+". Alternate answers. Only "+player+" scores."};
 t.twist=rules[t.modifier]||"";
 getElement("handover").dataset.kind=t.wild?"wild":t.modifier?"special":"plain";
 setText("offerRule",t.wild?"Wild card · "+t.card.type:t.modifier|| (t.card.personal?t.card.theme:""));
 setText("betLead",t.wild?(wildClassic?t.card.title:"Surprise task"):"Can "+player+" name");
 setText("passTarget",t.wild?(t.card.memory?"Remember the list in order":"Beat the clock. One task, no bidding."):String(t.base));
 setText("betTime",t.wild?challengeModeDuration+" seconds":"in "+challengeModeDuration+" seconds?");
 setText("phoneInstruction",solo?"Choose before the reveal":judge+", tap "+player+"’s choice.");
 const label=(double)=>{
   const [win,loss]=betPoints(wildClassic,double);
   const name=double?"Double Down":wildClassic?"Take it":"Accept";
   return name+" · "+(t.wild?(double?Math.ceil(beatSeconds/2):challengeModeDuration)+"s":"Name "+(double?t.raised:t.base))+"\nWin "+win+" points · Lose "+loss+(loss===1?" point":" points");
 };
 setText("passReady",label(false));
 getElement("raiseBet").classList.toggle("high-risk",!wildClassic);
 setText("raiseBet",wildClassic?"Pass · Play a normal round":label(true));
 setText("passBeat","");
 window.scrollTo(0,0);getElement("passReady").focus({preventScroll:true});
 startLesson(wildClassic?roundNum:challengeCardIndex,t.i);
 teach("offer","betOptions",wildClassic?"Try a Wild card?":"Choose a bet",wildClassic?"Pass returns to normal bidding.":(solo?"Choose":player+" chooses aloud")+" before the reveal. "+(t.wild?"Double Down halves the time.":"Double Down raises the target."));
 if(t.card.personal)cueSound("personal");
 if(t.wild)announce("Wild card",t.card.type,(t.card.memory?"Memorise the list in six seconds and say it back in order.":"The task appears after the countdown.")+" "+(solo?"Check your own result.":judge+(t.card.memory?" shows the list to "+player+", then checks the order.":" reads it aloud and checks that "+player+" finishes in time."))+(wildClassic?" Pass to bid normally.":" Double Down halves the time."),"Got it");
 else if(t.modifier)announce("Special card · This turn only",t.modifier,t.twist+" "+challengeModeDuration+" seconds.","Let's go");
}
function commitBet(double){
  if(beatTurn?.phase!=="bet"||readyRun||pauseState||challengeFinished||getElement("handover").hidden)return;
  if(double && wildClassic)return returnToClassic(false);
  const t=beatTurn;
  t.double=double;
  t.target=double?t.raised:t.base;
  if(double && t.wild)challengeModeDuration=Math.ceil(beatSeconds/2);
  t.phase="locked";
  setText("betLead",double?"Double Down!":"Bet locked in!");
  setText("passTarget",t.wild?t.card.type:"Name "+t.target);
  setText("betTime",challengeModeDuration+" seconds");
  getElement("betOptions").hidden=getElement("phoneInstruction").hidden=true;
  cueSound(double?"call":"go");
  clearStep();
  startReady();
}
function showChallengeCard(){
  const t=beatTurn, c=t.card;
  challengeCurrentCard=c;
  challengeCardJudged=false;
  t.phase="live";t.count=0;
  const {solo,judge,player}=roles(t);
  const ask=solo?"Did you ":judge+", did "+(t.modifier==="Tag Team"?"the team":player)+" ";
  setText("judgeAction",ask+(t.wild?"complete the task?":"name "+t.target+"?"));
  getElement("beatCount").hidden=t.wild;
  paintCount();
  setText("ccFeedback",t.modifier==="Tag Team"?t.twist:"");
  getElement("ccCounter").dataset.kind=t.wild?"wild":t.modifier?"special":"plain";
  setText("ccCounter",t.wild?"WILD CARD":[c.personal?"Personal card":t.modifier?"Special card":"Topic card",t.modifier,c.icon,c.theme].filter(Boolean).join(" · "));
  setText("ccLevel",c.difficulty.toUpperCase());
  getElement("ccLevel").style.color=LEVEL_COLOURS[c.difficulty];
  setText("ccType",(t.double?"DOUBLE DOWN · ":"")+(t.wild?c.type:"NAME "+t.target));
  setText("ccTitle",c.title||c.category);
  setText("ccRule",t.wild?(c.memory?c.instruction:""):t.modifier&&t.modifier!=="Tag Team"?t.twist:"");
  getElement("skipPersonalBeat").hidden=!c.personal;
  colourCard("ccCard",c);
  const card=getElement("ccCard");
  card.style.transition="none";
  card.style.transform="";
  card.style.opacity="";
  card.classList.remove("cc-enter");
  void card.offsetWidth;
  card.classList.add("cc-enter");
  resetChallengeModeTimer();
  teachChallenge();
}
function startChallengeCardsMode(){
  seenJudges.clear();
  resetFriends();
  if(!players.length)return;
  stopAllTimers();
  activePlayMode="challenge";
  resetTutorial("challenge");
  challengeFinished=wildClassic=false;
  challengeCardIndex=challengeModeScore=0;
  recapTurns.clear();
  wildPool=[];beatPool=[];
  players.forEach((p,i)=>{p.score=0;p.name=p.name.trim()||"Player "+(i+1);});
  showScreen("screenChallengeCards");
  prepareBeatTurn();
}
function tryClassicWild(){
  if(Math.random()*100>=frequency.classic)return false;
  handedRound=roundNum; // The Wild offer already names this host.
  wildClassic=true;
  challengeFinished=false;
  activePlayMode="challenge";
  beatTurn={i:(roundNum-1)%players.length,card:drawWild("classic"),wild:true,base:0,raised:0,modifier:"",double:false,target:0};
  showScreen("screenChallengeCards");
  offerTurn();
  return true;
}
function returnToClassic(played){
  stopChallengeModeTimer();
  wildClassic=false;
  activePlayMode="classic";
  beatTurn=null;
  showScreen("screenPlay");
  renderScoreboard();
  paintMatch();
  if(played && (goalReached()||lastClassicRound()))return finishGame();
  if(played){roundNum++;setText("roundDisplay",roundTitle());}
  dealCard();
}
function judgeChallengeCard(success){
  if(pauseState||activePlayMode!=="challenge"||challengeFinished||!challengeCurrentCard||challengeCardJudged)return;
  clearStep();
  challengeCardJudged=true;
  stopChallengeModeTimer();
  const t=beatTurn,player=players[t.i];
  const [win,loss]=betPoints(wildClassic,t.double);
  const raw=success?win:-loss;
  const previous=player.score;
  player.score=wildClassic||DEV.beat.negative?previous+raw:Math.max(0,previous+raw);
  const points=player.score-previous;
  recapTurns.set(wildClassic?roundNum:challengeCardIndex,{card:t.card,player,target:t.target,count:t.used?t.count:null,hit:success,points});
  if(!wildClassic){challengeCardIndex++;if(success)challengeModeScore++;}

  setText("judgeAction","Turn complete");
  setText("ccFeedback",seatName(t.i)+(success?" gained ":" lost ")+Math.abs(points)+(Math.abs(points)===1?" point":" points"));
  paintChallengeClock(success?"SUCCESS":"FAILED");
  getElement("ccCheck").hidden=true;
  syncChallengeControls();
  resultSound(success);
  pulseDevice(success?[30,45,35]:45);
  if(!wildClassic)return showBeatResult(t,points,success);
  const face=getElement("ccCard");
  face.classList.remove("cc-enter");
  if(motionOK()){
    void face.offsetWidth;
    face.style.transition="transform .32s ease-in,opacity .32s ease-in";
    face.style.transform="translateX("+(success?120:-120)+"%) rotate("+(success?16:-16)+"deg)";
    face.style.opacity="0";
  }
  challengeAdvance=setTimeout(function advance(){
    if(pauseState){pauseState.advance=advance;return;}
    if(activePlayMode!=="challenge"||challengeFinished||beatTurn!==t)return;
    returnToClassic(true);
  },750);
}
function bindResultSwipe(){
  const face=getElement("ccCard");
  let drag=null;
  function cancel(){
    drag=null;
    if(!challengeCardJudged){
      face.style.transition=motionOK()?"transform .2s ease":"none";
      face.style.transform="";
    }
  }
  face.addEventListener("pointerdown",e=>{
    if(drag||pauseState||challengeCardJudged||e.button!==0||e.target.closest("button"))return;
    face.classList.remove("cc-enter");
    drag={x:e.clientX,y:e.clientY,id:e.pointerId};
    face.setPointerCapture(e.pointerId);
    face.style.transition="none";
  });
  face.addEventListener("pointermove",e=>{
    if(e.pointerId!==drag?.id)return;
    if(challengeCardJudged||pauseState)return cancel();
    const x=(e.clientX-drag.x)/(Number(getElement("screenChallengeCards")?.style?.zoom)||1);
    face.style.transform="translateX("+x+"px) rotate("+Math.max(-15,Math.min(15,x/14))+"deg)";
  });
  face.addEventListener("pointerup",e=>{
    if(e.pointerId!==drag?.id)return;
    if(challengeCardJudged||pauseState)return cancel();
    const x=e.clientX-drag.x;
    const dy=Math.abs(e.clientY-drag.y);
    if(Math.abs(x)<9&&dy<9){cancel();countBeat(1);return;}
    if(Math.abs(x)<85||Math.abs(x)<=dy)return cancel();
    drag=null;
    judgeChallengeCard(x>0);
  });
  for(const name of ["lostpointercapture","pointercancel"])face.addEventListener(name,e=>{if(e.pointerId===drag?.id)cancel();});
}

"use strict";
// One reusable blocking card. It never opens over a running attempt.
let notice, handedRound=0;
function installGuide(){
  const css=document.createElement("style");
  css.textContent=guideCSS+personalCSS+coachCSS+identityCSS;
  document.head.appendChild(css);
  notice=document.createElement("dialog");
  notice.id="turnNotice";
  notice.setAttribute("aria-labelledby","noticeTitle");
  notice.setAttribute("aria-describedby","noticeBody");
  notice.innerHTML=`<small id="noticeLabel"></small><h2 id="noticeTitle"></h2>
    <p id="noticeBody"></p><button type="button" id="noticeOK" autofocus></button><button type="button" id="skipHostGuide" hidden>Skip guided playthrough</button>`;
  document.body.appendChild(notice);
  notice.oncancel=e=>e.preventDefault();
  bindClick("skipHostGuide",()=>{skipCoaching();notice.close();resumeReveal()});
  bindClick("noticeOK",()=>{notice.close();focusLesson();resumeReveal();});
}
function announce(label,title,detail,button="Got it"){
  if(!notice?.showModal || notice.open)return;
  notice.dataset.kind=button==="I've got the phone"?"pass":label==="Wild card"?"wild":label.startsWith("Special card")?"twist":"special";
  setText("noticeLabel",label);
  setText("noticeTitle",title);
  setText("noticeBody",String(detail||"").replace(/([.!?]) +(?=[A-Z])/g,"$1\n"));
  setText("noticeOK",button);
  const pass=notice.dataset.kind==="pass"||label.startsWith("Hot Seat");
  getElement("skipHostGuide").hidden=!(pass&&lesson?.on);
  getElement("noticeTitle").classList.remove("seat49");
  if(pass){
    const person=players.find((p,i)=>seatName(i)===title);
    tint49(notice,person);tint49(getElement("noticeTitle"),person);
  }
  notice.showModal();
  notice.scrollTop=0;
}
function classicHost(){
  return players[(roundNum-1)%players.length];
}
function passClassic(){
  startLesson(roundNum,(roundNum-1)%players.length);
  host49("Choose a difficulty");
  const hostName=seatName((roundNum-1)%players.length);
  setText("cardHint",hostName+" · Pick one difficulty");
  const hint=getElement("cardHint");
  if(hint){
    hint.dataset.host=hostName+"’s turn";
    const fox=document.createElement("i");
    fox.setAttribute("aria-hidden","true");
    hint.appendChild(fox);
  }
  if(players.length<2||handedRound===roundNum)return;
  handedRound=roundNum;
  window.scrollTo(0,0);
  announce(lastClassicRound()?"Final round · Highest score wins":roundNum===1?"Round 1 · Pass the phone to":"Round "+roundNum+" · Pass the phone left",hostName,
    "You’re in control. Pick a difficulty and read the card aloud.",
    "I've got the phone");
}
function specialText(s){

  if(s.id==="double"&&automaticClassic())return "Reach your bid to earn double points."+(DEV.classic.bonus?" The bonus stays at +"+DEV.classic.bonus+".":"");
  if(s.id==="lock"&&players.length===1)return "Set one target. You can’t change it once it’s locked.";
  return s.rule;
}
function showSpecial(s){
  if(s)announce("Special card · This turn only",s.name,specialText(s));
}
function colourCard(id,card){
  const face=getElement(id);
  if(face){
    face.style.setProperty("--rim",LEVEL_COLOURS[card.difficulty]||"#8eeed0");
    face.dataset.personal=card.personal?"yes":"no";
    face.dataset.family=card.personal?"personal":id==="ccCard"&&beatTurn?.wild?"wild":(id==="ccCard"&&beatTurn?.modifier||id==="activeCard"&&classicSpecial)?"special":"standard";
  }
  if(face)face.dataset.difficulty=card.difficulty;
}
const specificHelp={
  "Things you see on a sightseeing bus": "Include things on board or things you pass on the tour.",
  "Islands people visit on holiday": "Name one island at a time. Each different island counts once.",
  "Artists with one-word names": "Give a stage name or band name written as one word.",
  "Sports where people perform to music": "Name the sport or event. Count each one once.",
  "Takeaway dishes containing rice": "Name a dish that comes with rice. Changing the serving size does not count.",
  "Things with both a battery and a speaker": "Each item needs its own battery and speaker. Name the item once.",
  "Things with a warning label": "Name the item that carries the warning. Any warning counts.",
  "Name characters from Pokémon": "Name human characters, such as trainers. Save the creatures for the species card.",
  "Brands named after people": "Name the brand. The person’s name must be part of the brand.",
  "Products advertised by celebrities": "Name a product you have seen a famous person advertise.",
  "Words describing people": "Give a word that describes someone’s looks or personality.",
  "Word pairs that sound the same but have different spellings": "Say both words and spell them. Each pair scores once.",
  "Words you can spell using the letters in BREAKFAST": "Use each letter once per word. You can use A twice.",
  "Words starting with a silent W": "Say each word, then spell it to check that the W is silent.",
  "Pub names containing a colour": "Name a real pub with a colour in its name.",
  "Topics people discuss on a first date": "Name a subject you might talk about. A single word is fine.",
  "Desserts containing chocolate": "Name a dessert that contains chocolate.",
  "Horror films with one-word titles": "Give the title of a horror film. The whole title must be one word.",
  "Words that rhyme with cat, dog or fish": "Pick any one of the three sounds for each answer."
};
function explain(card){
  if(card.personal)return card.rule;
  if(card.hint)return card.hint;
  const q=card.category;
  if(Object.hasOwn(specificHelp,q))return specificHelp[q];
  if(CARD_FAMILIES[q]){
    if(q.startsWith("Name films"))return "Say one film title per answer. Sequels count separately.";
    if(q.startsWith("Name songs"))return "Say song titles. Count each song once, even if it has several versions.";
    if(q.startsWith("Name characters"))return "Name different characters, not the actors who play them.";
    if(q.startsWith("Name footballers"))return "Current and former players count. One name per player.";
    return "Each different menu item counts once. Sizes do not count separately.";
  }
  if(/paired with|and their |pairs of|with their |and what they|with a named/i.test(q))return "Give both parts together. Each complete pair counts once.";
  if(/syllable/i.test(q))return "Say the word aloud. Count the beats to check it fits.";
  if(/rhyme|rhyming/i.test(q))return "Go by the sound at the end of each word.";
  if(/letters|beginning|starting with|ending in|spelled|containing/i.test(q))return "Say a different word each time. Spell it out if someone asks.";
  if(/exactly|in (four|five|six) words|[a-z]+-word/i.test(q))return "Count the words aloud. Only answers of the right length count.";
  if(/both a|both the|double as|two situations/i.test(q))return "Say one line that works in both situations.";
  if(/invent|make up|imaginary|made-up|new names|slogans|superpowers|horror stories/i.test(q))return "Make up a fresh idea each time. Read it out loud.";
  if(/things to say|things .*say|excuses|lines |texts |questions |apolog|blame |warning|confess|write /i.test(q))return "Say each line as if you were really there.";
  if(/reasons|ways to|why /i.test(q))return "Give a different reason or idea each time. Short answers count.";
  if(/things |items |things$|places /i.test(q))return "Picture the scene. Name one thing at a time, with no repeats.";
  if(/^(songs|albums|films|books|games|shows|podcasts|TV shows)\b/i.test(q))return "Give a different title each time. No repeats.";
  if(/artists|singers|actors|directors|celebrities|people|athletes/i.test(q))return "Name a different person for each answer.";
  return "Name one example at a time. Each different answer counts once.";
}
const guideCSS=`
#turnNotice{box-sizing:border-box;margin:auto;width:min(91vw,410px);max-height:90svh;overflow:auto;padding:26px 20px;border:2px solid #ffdb69;border-radius:24px;background:radial-gradient(circle at 50% 0%,#674331,transparent 72%),#171d38;text-align:center;color:white;box-shadow:0 16px 80px #0009}
#turnNotice::backdrop{background:#05091cde;backdrop-filter:blur(6px)}
#turnNotice[data-kind=pass]{border-color:#8fdfff;background:radial-gradient(circle at top,#254f80,transparent 74%),#141b36}
#turnNotice small{font:900 13px Arial;text-transform:uppercase;letter-spacing:1.4px;color:#ffe081}
#turnNotice h2{font:italic 1000 clamp(26px,8vw,42px)/1.05 Arial;margin:16px auto;color:white;overflow-wrap:anywhere;text-transform:uppercase}
#turnNotice p{font:600 18px/1.4 Arial;text-wrap:balance;color:#f2f5ff;margin:16px auto 22px}
#turnNotice button{background:#ffdc58;color:#111b35;font:900 17px Arial;min-height:54px;padding:12px;border:0;border-radius:14px;width:100%;text-transform:uppercase}
#turnNotice button:focus-visible{outline:3px solid white;outline-offset:4px}
[data-difficulty=Easy],.classic-choice-card.choice-easy{--shade:#135147;--rim:#68edb8}
[data-difficulty=Medium],.classic-choice-card.choice-medium{--shade:#644222;--rim:#ffbf77}
[data-difficulty=Hard],.classic-choice-card.choice-hard{--shade:#642739;--rim:#ff8799}
[data-difficulty=Extreme],.classic-choice-card.choice-extreme{--shade:#472a78;--rim:#d8a8ff}
body #screenPlay #activeCard[data-difficulty],body #screenPlay #classicCardPicker button.classic-choice-card,body #screenSwipe #swipeActiveCard[data-difficulty],body #screenChallengeCards #ccCard[data-difficulty]{
 background:radial-gradient(ellipse at 50% 0%,var(--shade),transparent 104%),linear-gradient(150deg,#202a4c,#101831);border:2px solid var(--rim)}
body #screenPlay #cardInstruction,#screenChallengeCards #ccRule{display:block;font:600 clamp(14px,3.9vw,17px)/1.35 Arial;color:#edf4ff;text-transform:none;letter-spacing:0;text-align:center;margin:8px auto;text-wrap:balance;overflow-wrap:anywhere}
body #screenPlay #playerTurnPanel .special-banner,body #screenPlay #liveSpecial .special-banner,#screenChallengeCards #offerRule:not(:empty){border:2px solid #ffdc61;background:#372345;color:#fff4cf;border-radius:14px;padding:12px;text-align:center;font:700 16px/1.35 Arial}
#screenPlay #playerTurnPanel .special-banner strong{font-size:20px}

body .screen :is(#playerTurnChoices,#specialChoices):not(:empty){padding:7px;margin:10px 0}
body .screen #playerTurnPanel:has(#bidTarget[aria-invalid=true]) #bidTarget{outline-color:#ff7184}
#screenPlay #playerTurnPanel[data-bid-ready="false"] #callBid,#screenPlay #playerTurnPanel[data-bid-ready="true"] #bidTarget{outline:none}
body .screen #bidTarget[readonly]{outline:none}
body #screenPlay #specialQuestion{font:800 18px/1.35 Arial;color:white;text-align:center;display:block}
body .screen #ccCard #ccType{font-size:16px;color:#ffe17e}
body #screenChallengeCards #offerRule:empty{display:none}
#screenChallengeCards #passNext{line-height:1.4}
#screenChallengeCards #ccCard #ccTask{font-size:17px;line-height:1.35}
#screenPlay #cardHint{overflow-wrap:anywhere}
@media(prefers-reduced-motion:no-preference){#turnNotice[open]{animation:noticeIn .2s ease-out}}
@keyframes noticeIn{from{transform:translateY(12px) scale(.96);opacity:.3}}
body.party-still #turnNotice[open]{animation:none}
`;

"use strict";
let bookBox,bookState=null;
const bookName=mode=>mode==="kids"?"Just for Kids":partyModes.find(row=>row[0]===mode)?.[1];
function enterSetup(mode,editCount=0){
 if(mode==="swipe"){deckSettings.swipe={adult:false,extreme:true};return startSwipeMode();}
 setupRun={mode};
 resetSetupDraft(mode,editCount);
 showScreen(setupScreen);
}
const walks={
 classic:[
 ["scores","Win the table","Reach 20 points first in Standard. If the rounds run out, the highest score wins. Tied leaders play a tiebreaker.","Watch the scores"],
 ["names","Gather your players","Choose 2–12 players or teams. Enter names in seating order, tap Next, then Standard. Alex hosts first.","Add names in order"],
 ["level","Alex picks a difficulty","Read the topic aloud. Easy earns 2 points, Medium 3, Hard 4 and Extreme 5. A miss costs 1 on Easy or Medium and 2 on Hard or Extreme.","Choose one card"],
 ["topic","Who can name the most?","Bid aloud. How many pizza toppings can you name in 30 seconds? Tap for bidding opens the bets. Tap to view card brings the topic back.","Read the topic"],
 ["bid","Lock in Sam’s 10","Tap Sam, enter 10 and tap Bet On It! The countdown starts. Pass the phone to the named counter.","Try it · Tap Sam"],
 ["count","Count each answer","Alex counts for Sam. Tap once per valid answer. Skip repeats and use Undo for mistakes. Try counting ham, cheese and olives.","Try it · Count three"],
 ["half","Special cards change one rule","Even in Standard, a Special card can change one round. Half Time gives you 15 seconds instead of 30. Read the change aloud before anyone bids.","Check the new time"],
 ["wild","Wild cards replace the bid","Choose Standard with Wild cards or enable them in Custom. Take the task to gain 3 points on success or lose 1 on a miss. Pass to bid as usual.","Memory · Say the list in order"],
 ["won","Score and pass left","Sam named 10 and earns 2 points. Check the count, then tap Next Round. Jamie hosts next.","Check the result","Custom games let you pick categories, time and twists."]
 ],
 challenge:[
 ["pass","Give Sam the phone","Jamie plays. Sam judges and taps I’m ready. Each judge gets tips the first time. Playing solo? Go straight to your bet.","Judge holds the phone"],
 ["target","Can Jamie name six?","The game sets a target. Jamie says Accept or Double Down before seeing the topic. Sam taps Jamie’s choice.","Find the target"],
 ["risk","Only Jamie’s score changes","Accept means Jamie must name 6. Success earns 2 points. A miss costs 1 point. Double Down raises the target to 8 for a gain of 4 points or a loss of 2.","Choose before the reveal"],
 ["beat","Count different answers","After 3, 2, 1, Sam reads the topic aloud. Jamie gives answers. Sam can tap the card to count or use Undo. Repeats don’t count.","Counting is optional"],
 ["verdict","Sam decides","Did Jamie name six in time? Sam taps Yes or No. Swiping right means Yes and left means No. The counter never decides the result.","Mark the result"],
 ["payoff","Check the result","See Jamie’s points and who plays and judges next. Tap Next turn to continue. Scores pauses play and shows the standings.","Next turn"],
 ["lightning","Special cards change one rule","Standard can include Special cards. Lightning halves the time and lowers the target. The screen shows the new numbers before you choose.","Check the twist"],
 ["wild","Wild cards replace the target","Enable Wild cards for surprise tasks. In Memory, study the list for six seconds, then say it in order. Double Down halves your time. The usual points still apply.","Judge shows the list"],
 ["ranks","Take equal turns","Give the next judge the phone. After everyone’s last turn, the highest score wins. Solo? Try to beat your best.","Compare scores","Custom games let you choose topics, timing and surprises."]
 ],
 swipe:[
 ["deck","You make the rules","We bring the cards. Draw a random topic and play however you like. No setup, scoring or modifiers.","Read the card"],
 ["swipe","Swipe either way","Drag left or right to draw a new card. Both directions do the same thing. Tap Undo if you go too far.","←   Next card   →"],
 ["clock","Want a clock?","Choose a time and tap Start Timer. The defaults are 30, 45 and 60 seconds. End it early or swipe for a fresh card. The next timer waits for you.","Start when ready","Customise times lets you change all three shortcuts."]
 ],
 improv:[
 ["games","Choose your games","Enter names and tap Start Improv with the default mix. Act, guess and tell stories. Nobody keeps score.","Choose a mix"],
 ["roles","Who does what?","Read the roles aloud. In Sound Effects, Alex acts and Jamie makes the noises. Everyone else watches.","Check both names"],
 ["scene","Start the scene","Tap Ready for a 3-second countdown. Alex acts out the prompt. Jamie adds a sound for each move. Alex reacts to the sounds.","Follow the prompt"],
 ["secret","Keep the answer hidden","For Forbidden Words, only the clue giver looks. Get the group to guess without saying any part of the answer or the red words. Slip up? Tap Pass.","Clue giver only"],
 ["swap","Finish, swap or pass","Done moves to the next player. New card gives you another challenge. Pass hands over your turn. Try See an example before you start.","Choose what happens next","Customise your mix by choosing games during setup."]
 ]};
const shortRules={
 classic:["The host picks a difficulty. Bid aloud. Tap the highest bidder, enter the bid and tap Bet On It!","The named counter taps once per different valid answer. Check the count before continuing.","Easy, Medium, Hard and Extreme earn 2, 3, 4 and 5. Misses cost 1, 1, 2 and 2. Special cards change one rule. Wild cards offer a task instead of bidding.","Pass left. Reach the goal or lead at the round limit. End an endless game from Pause."],
 challenge:["The player answers aloud. The judge holds the phone, taps the player’s choice, can tap the card to count, then taps Yes or No. Solo players judge themselves.","Only the player scores. Accept earns 2 points on success or loses 1 on a miss. Double Down raises the target and earns 4 points or loses 2.","Special cards change one rule. Wild cards replace the target with a task. Double Down halves the task time. Highest score wins."],
 swipe:["Read a topic and play your way. Swipe left or right for another. Undo goes back one card.","Pick a length and tap Start Timer if you like. Swipe to reset it. Home opens the exit menu."],
 improv:["Pass to the named player. Read the roles and keep secret prompts private.","Ready starts a 3-second countdown. Follow the card. No scoring.","New card keeps your turn. Pass or Done moves to the next person."]};
// Keep individually edited Studio fields. Replace only the original published defaults.
const lessonCopy={
 scores:["How to win","Take turns naming things that fit a topic.\nReach "+DEV.classic.goal+" points first in Standard Game mode.\nIf rounds run out, the highest score wins. Tied leaders play an extra round.","Troy wins this example"],
 names:["Who holds the phone?","Choose the number of people or teams.\nEnter names in seating order. Tap Next, then Standard Game.\nChad goes first. The person holding the phone runs the round.","Start with Chad"],
 level:["Pick a difficulty","Tap a level and read the topic aloud.\nA bid is how many different answers you promise. That number is your target.","Higher levels are worth more"],
 topic:["Make a bid out loud","The topic is pizza toppings. How many can you name in "+DEV.classic.seconds+" seconds?\nBid aloud for 20 seconds. The highest bidder plays.\nTap for bidding opens the name buttons.","Troy offers the most"],
 bid:["Record the winning bid","Troy promised 10 toppings.\nChoose Troy, enter 10 and confirm. The countdown starts in the real game.\nGive the phone to Chad, who will count.","Tap Troy in the example"],
 count:["Count Troy’s answers","Troy says ham, cheese and olives. Tap once for each.\nIgnore repeats. Use Undo if you tap twice.\nTroy needs 10 different toppings before time runs out.","Tap to count ham"],
 half:["Special · Half Time","A Special changes a rule for one round.\nIn this example, "+DEV.classic.seconds+" seconds becomes "+Math.ceil(DEV.classic.seconds/2)+".\nRead the change aloud before anyone bids.","Check the clock before bidding"],
 wild:["Wild · Memory","Choose the Wild option during setup to include these tasks.\nStudy the shopping list for six seconds. Then repeat it in order.\nPass before accepting to return to bidding.","Finish to gain "+DEV.classic.wildWin+" points. Miss to lose "+DEV.classic.wildLoss+"."],
 won:["Pass the phone left","Troy reached the bid. Check the result and tap Next Round.\nGabriella now runs the next round.","The phone changes hands","Custom games let you choose the topics, timer and surprises."],
 pass:["Who plays and who judges?","Gabriella gives the answers.\nTroy holds the phone, checks the answers and taps I’m ready.\nPlaying alone? You do both jobs.","Give Troy the phone"],
 target:["What’s a target?","It’s the number of different answers you need before time runs out.\nHere Gabriella needs six. The topic stays hidden until Gabriella chooses a bet.","Gabriella chooses. Troy taps."],
 risk:["Accept or Double Down?","Accept keeps the target. Double Down asks for more answers and puts more points at risk.\nGabriella says the choice aloud. Troy taps it. Only Gabriella’s score changes.","In this example, choose 6 or 8"],
 beat:["Listen for different answers","After the countdown, Troy reads the topic.\nGabriella names fast food chains. Troy can tap the card to count each different answer.\nIgnore repeats. Undo removes a tap.","Troy can also count aloud"],
 verdict:["Did Gabriella reach six?","Troy taps Yes if Gabriella gave enough different answers in time. Otherwise tap No.\nThe count is a reminder. Troy makes the decision.","Swipe right for Yes or left for No"],
 payoff:["Check the points","Gabriella’s score changes after Troy’s decision.\nRead the next two names. Give the phone to the new judge, then tap Next turn.","Troy plays next. Chad judges."],
 lightning:["Special · Lightning","A Special changes one rule for this turn.\nLightning cuts the time in half and lowers the number of answers needed.\nCheck both numbers before choosing.","Look for the shorter timer"],
 ranks:["Who wins?","Each player gets the same number of turns. The highest score at the end wins.\nPlaying alone? Try to beat your previous score.","Compare the scores","Custom games let you choose topics, timing and surprises."],
 deck:["You make the rules","Draw a random card. Read the topic aloud.\nFor pizza toppings, take turns naming one each. Try cheese, then olives.\nYour group decides how to play and score.","One phone. No names needed."],
 swipe:["Draw another card","Drag the card to the left or right in the game. Both directions give you a new topic.\nTap Undo to bring the last one back.","Here the next topic is fridge items"],
 clock:["Want a time limit?","Pick a time, then tap Start Timer.\nEnd it early or swipe for another card. The next timer waits for you.","Your timers · "+DEV.quickfire.times.join(" / ")+" seconds","Customise times changes the three timer buttons."],
 games:["Make it up as you go","Enter names and choose the games you want. Tap Start Improv.\nAct, tell stories or give clues. Nobody keeps score.","Try the suggested mix first"],
 roles:["Give everyone a job","Pass the phone to the person named on screen. Read the roles aloud.\nChad acts. Gabriella makes the sounds. Everyone else watches.","Example · Sound Effects"],
 scene:["Act out the idea","Tap Ready. After the countdown, Chad pretends to open a door.\nGabriella makes a loud squeak. Chad jumps back in surprise.\nKeep reacting until time runs out.","The prompt is your starting idea"],
 secret:["Keep the answer secret","Only the clue giver looks at the phone. Get the others to guess umbrella.\nAvoid the answer and all red words. Try “I open it above my head.”\nSay a banned word? Tap Pass.","Example · Forbidden Words"],
 swap:["Which button do I tap?","Done finishes your turn.\nNew card lets you try again.\nPass gives the next player a turn.","Need an idea? Tap See an example before starting.","Customise the mix by choosing games during setup."]
};
const typeRows={
 classic:[["Topic card","Read a topic. Bid aloud. The highest bidder tries to name that many things."],["Special","One rule changes. Half Time gives you a shorter clock."],["Wild","Choose a surprise task instead of bidding, or pass and bid normally."],["Personal","A player’s name appears on the card. Follow the judging instructions about that person."]],
 challenge:[["Topic card","Choose a target before the topic appears. Give that many different answers."],["Special","Check what changed before you bet. In Tag Team two people alternate answers while a third judges."],["Wild","Complete a task instead of naming things. Double Down halves your time."],["Personal","Answer about someone in the group. The judge or group checks what is true."]],
 swipe:[["Topic","Read the large words. They tell you what to name."],["Category","The label groups similar topics, like Food & Drink."],["Difficulty","Easy through Extreme tells you how tricky a topic might be. There are no automatic points."],["Adults only","Tick 18+ only if everyone is an adult. Quickfire has no Wild or Special rules."]],
 improv:[["Solo","One person performs. In Breaking News, report a made-up story."],["Partner","Two people share a scene. Read both jobs aloud."],["Secret","Hide the answer from the guessers. Give clues or act it out."],["Personal","A name becomes part of the scene. Keep it friendly or pass."]]
};
const beatWild=["Wild · Memory","Instead of naming things, Gabriella has a task.\nTroy shows the list for six seconds. Gabriella repeats it in order from memory.\nDouble Down halves the time for the task.","The normal bet points still apply"];
const customRules={};
for(const [mode,rows] of Object.entries(walks)){
 const edits=STUDIO?.lessons?.[mode]||[];
 const built=rows.map(row=>{
  const id=row[0],fresh=[id,...(id==="wild"&&mode==="challenge"?beatWild:lessonCopy[id])];
  const edit=edits.find(r=>r[0]===id);
  if(edit)for(let i=1;i<edit.length;i++)if(edit[i]!==row[i])fresh[i]=edit[i];
  return fresh;
 });
 const simple=["swipe","improv"].includes(mode);
 built.splice(mode==="classic"?2:1,0,["types",mode==="swipe"?"Read a card":"Meet the cards",simple?"":"Wild tasks need the Wild option. Personal cards need a group.",""]);
 walks[mode]=built;
 customRules[mode]=(STUDIO?.shortRules?.[mode]||[]).filter((r,i)=>r!==shortRules[mode][i]);
}
// Keep the extended Studio lessons available from How to play.
const raisedExample72=6+Math.max(1,Math.ceil(6*DEV.beat.raisePercent/100));
const short72={
 classic:[
  ["level","How do you win?","In Standard Game mode, reach "+DEV.classic.goal+" points first. If the rounds run out, the highest score wins.","Choose a difficulty. Read the topic aloud."],
  ["bid","Who can name the most?","You have 20 seconds to bid aloud. Gabriella offers 8 pizza toppings. Troy offers 10. Tap Troy, enter 10 and tap Bet On It!","Tap Troy"],
  ["count","Count the answers","Troy has "+DEV.classic.seconds+" seconds to name 10 toppings. Chad counts ham, cheese and olives. Tap once for each new topping. Ignore repeats. Tap Undo to fix a mistake.","Tap to count ham"],
  ["won","Score and pass left","Troy named all 10 in time and earned "+DEV.classic.win[0]+" points on Easy. Fewer than 10 costs "+DEV.classic.loss[0]+(DEV.classic.loss[0]===1?" point.":" points.")+" Tap Next Round and pass the phone left.","Custom games let you change the rules."]
 ],
 challenge:[
  ["pass","Who holds the phone?","Gabriella gives the answers. Troy holds the phone, taps Gabriella’s choice and judges the answers. Playing alone? Do both jobs.","Pass the phone to Troy."],
  ["risk","How many can you name?","Gabriella chooses before seeing the topic. Accept means naming 6 things in "+DEV.beat.seconds+" seconds. Double Down raises the goal to "+raisedExample72+" and risks more points.","Troy taps Gabriella’s choice."],
  ["beat","Did Gabriella name six?","Troy reads the topic and taps for each different answer. Tap Yes if Gabriella reaches six in time, or No if not. Highest score wins after equal turns.","Custom games let you change the timer and cards."]
 ],
 swipe:[["swipe","You make the rules","Read the card and play your way. Swipe either way for another card. Tap Undo to go back.",DEV.quickfire.autoTimer?"Each card starts a timer. Tap End Timer to stop it.":"Want a timer? Choose a time and tap Start Timer."]],
 improv:[
  ["roles","Read your roles","Pass the phone to the named player. In Sound Effects, Chad acts and Gabriella makes noises. Tap Ready to start. Keep secret answers hidden from guessers.","Act, tell stories or give clues. No scores."],
  ["swap","Who goes next?","Done ends your turn. New card gives you another challenge. Pass gives the next player a turn.","Choose which games to include during setup."]
 ],
 kids:[
  ["farm72","Grown-ups hold the phone","Read the card aloud. Ask for farm animals, for example. Tap Correct answer once for each different animal. Hints and swaps are free.","Help children take turns."],
  ["stars72","Collect stars","In Play Together, collect stars as a team to reach the Moon. In Friendly Competition, the child with the most stars wins.","Grown-Up Settings lets you change the game."]
 ]
};
function basics72(mode){
 return short72[mode].map(row=>{
   const custom=STUDIO?.lessons?.[mode]?.find(x=>x[0]===row[0]);
   const full=walks[mode]?.find(x=>x[0]===row[0]);
   const defaults=lessonCopy[row[0]];
   const result=row.slice();
   if(custom&&full&&defaults)for(let i=1;i<full.length;i++){
     if(full[i]!==defaults[i-1])result[i]=full[i];
   }
   return result;
 });
}
const seen72=new Set();
function learned72(mode){
 try{return seen72.has(mode)||localStorage.getItem("betonit.learned72."+mode)==="1"}catch{return seen72.has(mode)}
}
function remember72(mode){
 seen72.add(mode);
 try{localStorage.setItem("betonit.learned72."+mode,"1")}catch{}
}
const guideLines=text=>String(text||"").split(/\n|(?<=[.!?]) +(?=[A-Z])/).filter(Boolean).map(t=>'<p>'+kidSafe(t)+'</p>').join("");
function cardRows(mode){
 return '<dl class="learnTypes">'+typeRows[mode].map(([title,copy])=>'<div><dt>'+kidSafe(title)+'</dt><dd>'+kidSafe(copy)+'</dd></div>').join("")+'</dl>';
}
function guidePoints(mode){
 const a=DEV.classic,b=DEV.beat;
 const rows=mode==="classic"?["Easy","Medium","Hard","Extreme"].slice(0,a.extreme?4:3).map((t,i)=>[t,a.win[i],a.loss[i]]):[["Accept",b.acceptWin,b.acceptLoss],["Double Down",b.doubleWin,b.doubleLoss]];
 return '<table class="lessonScores"><caption>Points for the player</caption><thead><tr><th>'+(mode==="classic"?"Level":"Bet")+'</th><th>Success</th><th>Miss</th></tr></thead><tbody>'+rows.map(([t,w,l])=>'<tr><th scope="row">'+t+'</th><td>Gain '+w+'</td><td>Lose '+l+'</td></tr>').join("")+'</tbody></table>';
}
function quickGuide(mode){
 const concise={
  classic:["Read the topic aloud. You have 20 seconds to say how many different answers you can name.","Choose the highest bidder and enter their bid. The judge counts each correct answer once.","Pass the phone left after each round."],
  challenge:["The player chooses Accept or Double Down before seeing the topic.","The judge taps the choice, reads the topic and checks each answer. Playing solo? Judge yourself.","Tap Yes for success or No if the player falls short."],
  improv:["Read the roles aloud. Hide secret answers from the guessers.","Ready starts the countdown. Follow the instructions on the card.","New card keeps your turn. Done or Pass moves to the next person."],
  swipe:["Swipe either way for a new card. Undo brings back the previous card.",DEV.quickfire.autoTimer?"Each new card starts the timer.":"Choose a time and tap Start Timer when you want a clock.","Your timers · "+quickTimes.join(" / ")+" seconds"]
 };
 return (customRules[mode].length?shortRules[mode].map((v,i)=>guideLines(STUDIO.shortRules[mode][i]||v)).join(""):concise[mode].map(guideLines).join(""))+
 (mode==="classic"||mode==="challenge"?guidePoints(mode):"")+cardRows(mode);
}
const examples={
 "Forbidden Words":"For ‘umbrella’, avoid ‘rain’ and ‘wet’. Try “I open this above my head when the sky turns grey.”",
 "Tiny clues":"For ‘rabbit’, say “Long ears. Hops. Eats veg.” Each word has one beat.",
 "Silent scenes":"Mime brushing your teeth on a bumpy bus. Scrub, wobble and grab a rail. Stay silent.",
 "Sound check":"A car won’t start. Make a few splutters, a long whine, then a loud engine roar.",
 "Who Am I?":"Copy a friend’s favourite greeting and familiar wave. Let the others guess who.",
 "Press Conference":"The guest secretly lost the moon. Ask “Why is it so dark tonight?” They reply “I put it down somewhere!” and guess what happened.",
 "Breaking News":"“A duck has won the race!” Switch to a witness voice. “It flew past me!” Then sign off. “Back to you!”",
 "Sound Effects":"Chad opens a door. Gabriella squeaks. Chad tiptoes inside. Gabriella growls. Chad runs!",
 "Questions Only":"Chad asks “Why are you in my shoes?” Gabriella replies “Where else should I put my feet?” Chad asks “What happened to yours?”",
 "One Word at a Time":"Chad says “We”. Gabriella says “lost”. Chad says “our”. Gabriella says “penguin”. Keep taking turns.",
 "Switch It Up":"Order a pizza. At ‘Horror film’, scream at the toppings. At ‘Slow motion’, stretch out each bite.",
 "Starring You":"Chad is a pilot. Gabriella is a nervous passenger. “Is that your first landing?” “Only in this plane!”",
 "After Dark":"Two fictional adults meet on a blind date. “You look familiar.” “I was your last blind date.” Words only.",
 "Impressions":"Copy a friend telling a long story with their usual hand gestures. Keep it kind.",
 "The Life of…":"“Here we see Gabriella in the wild, bravely approaching the last biscuit.”",
 "The Roast":"Ask permission. “Chad takes so long to get ready we celebrate two birthdays. Worth the wait, though!”",
 "Sing It":"Invent a little tune about your breakfast. Start with the toast popping up.",
 "Act It Out":"Lost your keys? Pat your pockets, search under a cushion, then find them in your hand.",
 "Sell it":"“Meet the Pocket Cloud! Never water a houseplant again!”",
 "Scenes from a Hat":"A terrible thing to hear on a plane? “Has anyone here landed one of these before?”"
};
function installBook(){
 const style=document.createElement("style");
 style.textContent=setupCSS+bookCSS;
 document.head.appendChild(style);
 bookBox=document.createElement("dialog");
 bookBox.id="playbook";
 bookBox.setAttribute("aria-labelledby","bookTitle");
 document.body.appendChild(bookBox);
 bookBox.oncancel=e=>{e.preventDefault();closeBook(false);};
 let start;
 bookBox.addEventListener("pointerdown",e=>{start=e.isPrimary?[e.clientX,e.clientY]:null});
 bookBox.addEventListener("pointercancel",()=>start=null);
 bookBox.addEventListener("pointerup",e=>{
   if(!start||!bookState?.pages)return;
   const dx=e.clientX-start[0],dy=e.clientY-start[1];start=null;
   if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.4){
     bookBox.suppressClickUntil=Date.now()+180;
     turnPage(dx<0?1:-1);
   }
 });
 bookBox.onkeydown=e=>{
   if(e.key==="Escape")e.stopPropagation();
   if(!bookState?.pages||!["ArrowLeft","ArrowRight"].includes(e.key))return;
   e.preventDefault();turnPage(e.key==="ArrowRight"?1:-1);
 };
 bookBox.onclick=e=>{
   if(Date.now()<bookBox.suppressClickUntil)return;
   const action=e.target.closest?.("[data-book]")?.dataset.book;
   if(!action||!bookState)return;
   const {mode}=bookState;
   if(action==="more")return openBook(mode);
   if(action==="zoom")return enlarge();
   if(action==="skip")return closeBook(true);
   if(action==="close")return closeBook(false);
   if(action==="next")return turnPage(1);
   if(action==="back")return turnPage(-1);
   if(action==="try")practice();
 };
}
function bookButton(key,label,cls=""){
 return '<button type="button" class="'+cls+'" data-book="'+key+'">'+label+'</button>';
}
function displayBook(html){
 bookBox.innerHTML=html;
 if(!bookBox.open)bookBox.showModal();
 bookBox.scrollTop=0;
 getElement("bookTitle")?.focus?.({preventScroll:true});
}
function cardDialog(mode,label,title,body,actions){
 bookState={mode};
 displayBook('<small>'+label+'</small><h2 id="bookTitle" tabindex="-1">'+title+'</h2>'+body+actions);
}
function chooseMode(mode){
 if(!bookName(mode)||bookState)return;
 if(DEV.tutorials.automatic&&!learned72(mode))return openBook(mode,"guide",true);
 if(mode==="kids")return openToys();
 enterSetup(mode);
}
function kidsGuide(paused,tip=false){
 const instructions={ready:"Read the child’s name aloud. Tap Let’s go to draw a card.",choose:"Ask the child to choose how many things to name. Tap their choice.",freeze:"Tap Start dancing. Dance until the music stops, then freeze.",dance:"Keep dancing until the music stops.",reward:"Read out the stars earned. Tap the button to move on.",card:kids?.s&&kids.s.type!==9?"Read the task aloud. Tap We did it when it’s complete.":"Read the question aloud. Tap Correct answer for each different answer. Undo fixes a tap."};
 cardDialog("kids","Just for Kids",tip?"Guide me":"How to play",tip?guideLines(instructions[kids.phase]||instructions.ready):kidsRules(),bookButton("close",paused?"Back to pause":"Done","gold"));
}
function quickRules(mode){
 cardDialog(mode,bookName(mode),"How to play",quickGuide(mode),bookButton("close","Back to pause","gold")+bookButton("more","Show examples"));
}
function showActExample(){
 if(performanceRun?.phase!=="ready"||performanceRun.paused)return;
 const type=performanceRun.card.type;
 cardDialog("improv","Example · Improv",type,'<p>'+examples[type]+'</p>',bookButton("close","Got it","gold"));
}
function ruleMenu(content){
 content.innerHTML=partyModes.map(([id,title])=>'<button class="rule-link" type="button" id="learn'+id+'">'+title+' →</button>').join("");
 if(DEV.kids.enabled){
   content.innerHTML+='<button class="rule-link" type="button" id="learnKids">Just for Kids →</button>';
   getElement("learnKids").onclick=()=>openBook("kids");
 }
 for(const [id] of partyModes){
   const btn=getElement("learn"+id);
   btn.onclick=()=>openBook(id);
   btn.insertAdjacentHTML?.("afterend",'<button type="button" class="details72" id="details'+id+'" aria-label="Full guide to '+kidSafe(bookName(id))+'">All rules &amp; card types</button>');
   getElement("details"+id).onclick=()=>openBook(id,"full");
 }
}
function openBook(mode,kind="guide",launch=false){

 const full=kind==="full"&&mode!=="kids";
 bookState={mode,launch,full,index:0,pages:full?walks[mode]:basics72(mode),opening:true,tries:0,adult:false};
 paintBook();
}
function closeBook(proceed){
 const s=bookState;
 bookState=null;
 bookBox.close();
 bookBox.innerHTML="";
 if(!proceed||!s?.pages)return;
 remember72(s.mode);
 if(!s.launch)return;
 if(s.mode==="kids")return openToys();
 if(s.mode==="swipe"){
  deckSettings.swipe={adult:s.adult,extreme:true};return startSwipeMode();
 }
 enterSetup(s.mode);
}
function drawShot(s,id){
 const key=id==="bid"?["bid","field","lock"][s.tries]:id==="count"&&s.tries?"count"+s.tries:id;
 let pic=pictures[key][activeSkin==="pixel"?1:0];
 if(key==="clock")pic=pic.replace(/(30|45|60) sec/g,(_,n)=>quickTimes[[30,45,60].indexOf(Number(n))]+" sec");
 if(key==="scores"){
   const goal=DEV.classic.goal;
   pic=pic.replace("FIRST TO 20","FIRST TO "+goal).replace(/>(20|17|12|10)<\/text>/g,(_,n)=>">"+Math.floor(goal*Number(n)/20)+"</text>");
 }
 if(key==="payoff"||key==="won"){
   const points=key==="payoff"?DEV.beat.acceptWin:DEV.classic.win[0];
   pic=pic.replace("+2 points","+"+points+(points===1?" point":" points")).replace("BET BEATEN!","SUCCESS").replace("TARGET HIT","SUCCESS");
 }
 if(key==="level"&&!DEV.classic.extreme)pic=pic.replace("Extreme","Custom").replace("+5 PTS","Optional");
 if(key==="level")pic=pic.replace(/\+([2345]) PTS/g,(_,n)=>"+"+DEV.classic.win[Number(n)-2]+" PTS");
 if(key==="risk"){
   const opts=DEV.beat;
   pic=pic.replace("Double Down · Name 8","Double Down · Name "+raisedExample72).replace(/Win (2|4) points · Lose [12] points?/g,(_,n)=>{
     const prefix=n==="2"?"accept":"double";
     return "Win "+opts[prefix+"Win"]+" pts · Lose "+opts[prefix+"Loss"]+" pts";
   });
 }
 if(["beat","target","lightning","half"].includes(key)){
  const sec=key==="half"?DEV.classic.seconds:DEV.beat.seconds;
  pic=pic.replace("30 seconds → 15 seconds",sec+" seconds → "+Math.ceil(sec/2)+" seconds").replace("in 30 seconds","in "+sec+" seconds").replace("30 SEC",sec+" SEC");
 }
 if(key==="field"||key==="lock"){
   pic=pic.replace(/<text x="180" y="([0-9.]+)"([^>]+)>BET ON IT!<\/text>/,(_,y,rest)=>
     '<text x="180" y="'+y+'"'+rest.replace(/font-size="[0-9.]+"/,'font-size="15"')+'>BET ON IT! · Start countdown</text>');
 }
 if(key.startsWith("count"))pic=pic.replace("Tap once per valid answer","Tap once per new correct answer");
 const box=getElement("bkShot");
 const trying=(id==="bid"||id==="count")&&s.tries<3;
 const frame=getElement("guideFrame");
 if(frame)frame.dataset.practice=trying?"yes":"no";
 box.innerHTML='<button class="shot-action" data-book="'+(trying?"try":"zoom")+'" aria-label="'+(trying?kidSafe(getElement("bkHint").textContent):"Enlarge "+kidSafe(s.pages[s.index][1]))+'"><img id="bookPicture" alt="'+kidSafe(s.pages[s.index][1])+'" src="data:image/svg+xml;charset=utf-8,'+encodeURIComponent(pic)+'"></button>';
}
function enlarge(){
 const viewer=document.createElement("dialog");viewer.id="bigPicture";
 viewer.innerHTML='<img alt="Enlarged guide"><button>Close image</button>';
 document.body.appendChild(viewer);
 viewer.querySelector("img").src=getElement("bookPicture").src;
 viewer.onclick=()=>viewer.close();viewer.onclose=()=>viewer.remove();
 viewer.showModal();
}
function turnPage(delta){
 const s=bookState;
 if(!s?.pages||s.index+delta<0)return;
 if(s.index+delta>=s.pages.length)return closeBook(true);
 s.index+=delta;s.tries=0;paintBook();
}
function paintBook(){

 const s=bookState,[id,title,originalCopy,originalHint,extra]=s.pages[s.index],last=s.index===s.pages.length-1;
 const hint=id==="clock"&&originalHint===lessonCopy.clock[2]?"Your timers · "+quickTimes.join(" / ")+" seconds":originalHint;
 const copy=id==="clock"&&DEV.quickfire.autoTimer&&originalCopy===lessonCopy.clock[1]?"The timer starts when each card appears. End it early or swipe for the next card.":originalCopy;
 const next=last?(s.launch?(s.mode==="swipe"?"Start swiping":"Let’s play"):"Done"):"Next →";
 const adult=s.launch&&s.mode==="swipe"?'<label class="box-adult"><input type="checkbox" id="boxAdult" '+(s.adult?"checked":"")+'> Include 18+ cards · Adults only</label>':"";
 const dots=s.pages.map((_,i)=>'<i class="'+(i===s.index?"here":"")+'"></i>').join("");
 const child=s.mode==="kids",types=id==="types",interactive=id==="count"||id==="bid";
 const animate=s.opening&&motionOK();s.opening=false;
 const speech=id==="topic"?'<div class="bids"><b>Chad · 5</b><b>Gabriella · 8</b><b>Troy · 10!</b></div>':"";
 const border='<div class="guideTrack" aria-hidden="true">'+[0,1,2,3].map(i=>'<span style="--lag:-'+i*5+'s">TUTORIAL</span>').join("")+'</div>';
 const image=child?(id==="farm72"?kPic(97,449,454,340,"farm","lessonPic72"):kPic(575,166,506,270,"moon","lessonPic72")):types?cardRows(s.mode):'<div id="guideFrame">'+border+'<div id="bkShot"></div></div>';
 const context=!s.full?"":id==="risk"?"Your game allows "+DEV.beat.seconds+" seconds on a standard turn.":id==="level"&&!DEV.classic.extreme?"Standard Game mode leaves out Extreme cards.":""; 
 const action=interactive?'<section class="practiceBox"><small id="practiceLabel">YOUR TURN · PRACTICE ONLY</small>'+bookButton("try",id==="bid"?"Tap Troy":"Tap to count ham","practiceGo").replace("<button",'<button id="practiceAction"')+'</section>':"";
 displayBook('<div class="learnBook '+(animate?"learnEnter ":"")+(motionOK()?"learnMotion":"")+'"><div class="learnTitle">HOW TO PLAY</div><div class="learnBody">'+
 '<div class="bk-top"><small>'+bookName(s.mode)+' · '+(s.index+1)+' / '+s.pages.length+'</small>'+(types||child?"":bookButton("zoom","Enlarge example","zoom"))+'</div>'+
 '<h2 id="bookTitle" tabindex="-1">'+kidSafe(title)+'</h2>'+image+
 '<div id="bkHint" aria-live="polite" '+(interactive?'class="learnHidden"':'')+'>'+kidSafe(hint)+'</div>'+action+speech+
 '<div class="learnSteps">'+guideLines(copy)+'</div>'+(id==="level"||id==="risk"?guidePoints(s.mode):"")+(context?'<p class="bk-extra">'+context+'</p>':"")+
 (extra?'<p class="bk-extra">'+kidSafe(extra)+'</p>':"")+adult+'<div class="bk-pages" aria-hidden="true">'+dots+'</div><footer><div class="bk-nav">'+(s.index?bookButton("back","← Back"):s.launch?bookButton("close","Cancel"):"")+bookButton("next",next,"gold")+'</div>'+(s.launch?bookButton("skip","Skip Tutorial","skip"):last?"":bookButton("close","Close guide","plain"))+'</footer></div></div>');
 if(adult)getElement("boxAdult").onchange=e=>s.adult=e.target.checked;
 if(!types&&!child)drawShot(s,id);
 if(animate){
  const t=bookBox.querySelector?.(".learnTitle");
  if(t?.getBoundingClientRect&&bookBox.getBoundingClientRect){
   const r=t.getBoundingClientRect(),b=bookBox.getBoundingClientRect();
   t.style.setProperty("--lift",Math.max(0,b.top+b.height/2-r.top-r.height/2)+"px");
  }
 }
}
function practice(){

 const s=bookState,id=s?.pages?.[s.index]?.[0];
 if(id!=="bid"&&id!=="count")return;
 s.tries=Math.min(3,s.tries+1);
 const hints=id==="bid"?["Tap Troy","Tap the number box to enter 10","Tap Bet On It!","Bid saved"]:["Tap to count ham","1 counted. Tap to count cheese","2 counted. Tap to count olives","3 counted! Troy needs 7 more."];
 setText("bkHint",hints[s.tries]);
 if(s.tries===3&&id==="bid")return turnPage(1);
 drawShot(s,id);
 const action=getElement("practiceAction");
 if(action){
  action.textContent=s.tries===3?"✓ Practice complete":hints[s.tries];
  action.disabled=s.tries===3;
  if(s.tries===3)setText("practiceLabel","WELL DONE");
 }
}
const bookCSS=`#playbook .learnTitle{position:relative;z-index:3;text-align:center;font:1000 clamp(21px,6vw,28px)/1.3 Arial;color:#ffdc71;letter-spacing:.06em;pointer-events:none}
.learnEnter .learnTitle{animation:arrive64 1.4s ease-in-out both}
.learnEnter .learnBody{animation:unveil64 1.4s both}
@keyframes arrive64{0%,46%{transform:translateY(var(--lift,25vh)) scale(1.12)}0%{opacity:0}30%,100%{opacity:1}100%{transform:none}}
@keyframes unveil64{0%,58%{visibility:hidden;opacity:0}100%{visibility:visible;opacity:1}}
#playbook #guideFrame{position:relative;padding:15px;border:1px solid #97bfff;border-radius:19px;background:#111b36;overflow:hidden}
.guideTrack{position:absolute;inset:0;pointer-events:none;overflow:hidden;color:#bad6ff}
.guideTrack span{position:absolute;top:0;left:50%;transform:translateX(-50%);font:900 10px/14px Arial;letter-spacing:1.2px}
.guideTrack span:not(:first-child){display:none}
@supports(offset-path:inset(7px round 12px)){
 .learnMotion .guideTrack span:nth-child(n){display:block;left:0;top:0;transform:none;offset-path:inset(7px round 12px);offset-rotate:auto;animation:orbit64 20s linear var(--lag) infinite}
}
@keyframes orbit64{to{offset-distance:100%}}
#playbook #guideFrame[data-practice=yes]{border-color:#6ef3c8;background:#103c40}
#guideFrame[data-practice=yes] .guideTrack{color:#8effdb}
#playbook .practiceBox{margin-top:10px;padding:10px;background:#0b2e38;border:1px solid #6ef3c8;border-radius:14px;text-align:center}
#playbook .practiceBox small{color:#9affe1;font-size:13px}
#playbook button.practiceGo{background:#75f0c8;border-color:white;color:#092d35;min-height:50px;font-size:17px}
#playbook button.practiceGo:enabled:before{content:"☞ ";font-size:21px}
#playbook .learnHidden{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}
#playbook .learnSteps p,#playbook>p{padding-left:13px;border-left:3px solid #7caaff;margin:10px 0;font-size:16px}
#playbook .learnTypes{display:grid;gap:8px;margin:0}
#playbook .learnTypes div{padding:11px 14px;border-radius:13px;background:#101a35;border-left:4px solid var(--tone,#7ef2cd)}
.learnTypes div:nth-child(2){--tone:#ffdb6a}.learnTypes div:nth-child(3){--tone:#ff98b8}.learnTypes div:nth-child(4){--tone:#a8caff}
.learnTypes dt{color:var(--tone,#7ef2cd);font:bold 18px Arial}
.learnTypes dd{margin:4px 0 0;font:500 16px/1.35 Arial}
#playbook .lessonScores{width:100%;border-spacing:0 3px;color:white;text-align:left;font:700 clamp(13px,3.8vw,16px)/1.25 Arial}
.lessonScores caption{text-align:left;color:#ffdc71;padding:6px 0}
.lessonScores th,.lessonScores td{padding:7px 5px;background:#243458}
.lessonScores td:nth-child(2){color:#85ffdb}.lessonScores td:nth-child(3){color:#ffb3be}
#playbook .learnBook{overflow-wrap:anywhere}
#playbook .learnBody .bk-nav button{min-width:0}
#playbook .learnBody footer{position:static;background:none}
@media(min-height:650px){#playbook .learnBody footer{position:sticky;background:#121d3e;bottom:0}}
@media(prefers-reduced-motion:reduce){#playbook .learnBook *{animation:none!important}.guideTrack span:nth-child(n){offset-path:none!important}}
#kids[data-stage=rules] article p{width:100%;text-align:left;border-left:5px solid #3574ac;background:#fff9e8;border-radius:10px;padding:10px 12px;box-sizing:border-box;color:#101f49}
#kids[data-stage=rules] article p b{color:#633688}
#kids[data-stage=rules] article.learnMotion h2:first-of-type{--lift:27svh;animation:arrive64 1.4s both}
#kids[data-stage=rules] article.learnMotion h2:first-of-type~*{animation:unveil64 1.4s both}
#turnNotice #noticeBody{white-space:pre-line;line-height:1.48}

#playbook .box-adult{display:flex;align-items:center;gap:10px;min-height:50px;font-weight:700}

#playbook .bk-nav{padding-bottom:4px}
.pixel-party.pixel-art-ready #partyHome [data-game-mode=classic]::before{content:"Recommended";display:block;position:absolute;right:4%;top:3%;z-index:3;background:#ffda60;color:#101e45;padding:4px 7px;font:bold 11px Arial;border:2px solid #11183f}

#playbook{box-sizing:border-box;width:min(94vw,435px);max-height:95vh;max-height:95dvh;overflow:auto;overscroll-behavior:contain;margin:auto;text-align:left;padding:clamp(14px,4vw,22px);border:1px solid #7484b8;border-radius:24px;color:#fff;background:linear-gradient(145deg,#243761,#101831 68%);box-shadow:0 24px 80px #03071caa;touch-action:pan-y pinch-zoom;font:600 16px/1.38 Arial}
#playbook::backdrop{background:#04091fd9;backdrop-filter:blur(5px)}
#playbook h2{font:900 clamp(24px,6.8vw,31px)/1.08 Arial;letter-spacing:-.6px;color:white;margin:10px 0 15px;text-transform:none;outline:0}
#playbook p{font:500 17px/1.4 Arial;letter-spacing:normal;text-transform:none;text-align:left;color:#f6f8ff;margin:12px 0}
#playbook small,#bkHint{color:#ffdc71;font:800 14px/1.3 Arial;letter-spacing:.4px}
#playbook .bk-top,#playbook .bk-nav,#playbook .bids,#playbook .bk-pages{display:flex;align-items:center;justify-content:space-between;gap:7px}
#playbook button,#partyPanel .rule-link,#actPanel #actExample{display:block;width:100%;text-transform:none;letter-spacing:0;min-height:46px;border:1px solid #7189ba;border-radius:13px;background:#253961;color:white;padding:9px;margin:8px 0 0;font:800 16px/1.2 Arial;cursor:pointer}
#actPanel #actExample[hidden]{display:none!important}
#playbook button.gold{background:#ffda60;color:#141a37;border-color:#ffe8a2;box-shadow:0 3px #ac7324;flex:1.6}
#playbook .bk-nav button:first-child{flex:1}
#playbook button.skip{width:auto;background:#962441;color:#fff;border-color:#fc8e9e;font-size:14px;margin:0}
#playbook button.plain{background:none;border:none}
#playbook .bk-extra{font-size:15px;color:#8ff3d4;border-left:3px solid;padding-left:10px}
#playbook .bids b{font:700 14px Arial;background:#314877;border-radius:14px;padding:7px 9px}
#playbook .bids b:last-child{background:#64edc7;color:#081c35}
#playbook .bk-pages{justify-content:center;margin:16px 0 6px}
#playbook i{display:block;border-radius:6px;width:8px;height:8px;background:#6679a3}
#playbook i.here{width:23px;background:#ffda60}
#bkHint{text-align:center;margin:9px 0}
.pixel-party #playbook{background:#1b3780;border:4px solid #080e31;border-radius:3px;box-shadow:inset 0 0 0 3px #65bdfc,0 6px #080e31}
.pixel-party #playbook h2{font-family:var(--pp-font);font-weight:400;letter-spacing:0;text-shadow:2px 3px #091434}
.pixel-party #playbook button,.pixel-party #bkShot{border-radius:2px}
@media(max-height:600px){#playbook .bk-nav{background:#121d3e;padding:3px 0 7px}}

#playbook footer{z-index:2;position:sticky;bottom:-1px;background:#121d3e;padding:3px 0 7px}
#playbook button.skip{width:100%;margin-top:9px;font-size:17px;min-height:48px}
#playbook button.zoom{margin:0;width:auto;font-size:14px;padding:6px 12px}
#playbook #bkShot .shot-action{margin:0;padding:0;border:0;overflow:hidden}
#playbook #bkShot img{display:block;width:100%;height:auto;aspect-ratio:360/176}
#bigPicture{margin:auto;max-width:98vw;max-height:96dvh;background:#0e1834;padding:8px;border:1px solid #7c9ed6;border-radius:12px;overflow:auto}
#bigPicture img{display:block;width:max(600px,85vw);max-width:none}
#bigPicture button{position:sticky;left:0;padding:14px;width:80vw;background:#ffdb64;color:#101930;border-radius:10px}
`;

"use strict";
let lesson=null,tour=null;
function resetTutorial(mode){
 clearStep();tour=null;
 lesson={mode,seen:new Set(),turn:null,on:false,step:null};
}
function startLesson(turn,seat){
 if(!lesson||lesson.turn===turn)return;
 clearStep();lesson.turn=turn;lesson.seat=seat;
 lesson.on=DEV.tutorials.guided&&!lesson.seen.has(seat);
 lesson.seen.add(seat);
}
function clearStep(){
 const prev=lesson?.step;
 if(!prev)return;
 prev.dispose?.();
 prev.layer.remove?.();
 document.body.classList.remove("learning49");
 lesson.step=null;
}
function skipCoaching(){
 if(!lesson)return;
 const keep=tour?null:lesson.step;
 lesson.on=false;tour=null;
 clearStep();
 if(keep){keep.align=null;lesson.step=keep;}
 if(revealState?.pending)compactCard();
}
function restartCoaching(){
 if(!lesson)return;
 lesson.on=true;
 const step=lesson.step;
 if(step){if(revealState?.pending)step.reading=true;showCoach(step);return;}
 if(musicScreen==="screenSwipe")teachQuick();
 else if(musicScreen==="screenImprov")teach("act","actPanel","Check your role","Ready starts the countdown. Pass changes player.");
 else if(musicScreen==="screenChallengeCards"){
   if(beatTurn?.phase==="pass")teach("offer","beatPass","Hand over the phone","The judge holds the phone and taps the player’s choice.");
   if(beatTurn?.phase==="bet")teach("offer","betOptions","Choose a bet","The player says their choice. The judge taps the matching button.");
   if(beatTurn?.phase==="live")teachChallenge(!challengeModeRunning);
   if(beatTurn?.phase==="result")teach("judge","beatResult","Turn complete","Check the result and continue.");
 }
 else if(musicScreen==="screenPlay")teach("pick","classicCardPicker","Pick a card","Choose a difficulty and read the topic aloud.");
}
function teach(stage,anchor,title,tip){
 if(!lesson)return;
 tip=DEV.tutorials["tip_"+stage]||tip;
 clearStep();
 const target=getElement(anchor);
 if(!target)return;
 const el=(tag,css)=>{const n=document.createElement(tag);n.className=css;return n};
 const layer=el("div","coach49"),mask=el("div","mist49"),ring=el("div","ring49"),panel=el("aside","tip49");
 const heading=el("strong",""),copy=el("span",""),read=el("button","advance49"),skip=el("button","leave49");
 skip.type=read.type="button";
 panel.setAttribute("aria-live","polite");
 skip.textContent=stage==="setup"?"Skip setup tutorial":"Skip guided playthrough";
 skip.onclick=skipCoaching;
 read.onclick=()=>{if(stage==="setup")nextTour();else compactCard()};
 panel.append(heading,copy,read,skip);layer.append(mask,ring,panel);
 const step=lesson.step={stage,target,title,tip,heading,copy,layer,read,ring,mask,panel};
 if(lesson.on)showCoach(step);
}
function showCoach(step){
 if(step.dispose||!lesson.on)return;
 document.body.appendChild(step.layer);
 document.body.classList.add("learning49");
 paintSpot(step);
 if(!window.requestAnimationFrame)return;
 let frame,until=0,scroll=false;
 const layout=()=>{
  frame=0;
  if(lesson?.step!==step)return;
  const el=step.reading?getElement("viewToggle"):step.stage==="live"&&liveRound?getElement("addAnswer"):step.stage==="bid"?(getElement(step.ready?"callBid":"bidTarget")):step.target;
  const v=window.visualViewport,top=v?.offsetTop||0,h=v?.height||window.innerHeight;
  const modal=!!(notice?.open||pauseState||performanceRun?.paused||classicCallout||bookBox?.open||document.querySelector("dialog[open],#gameModal.show")||getElement("scoreboardPanel")?.style.display==="block");
  step.layer.hidden=modal;
  if(modal)return;
  step.panel.style.bottom=Math.max(0,window.innerHeight-h-top)+"px";
  const height=step.panel.offsetHeight;
  document.body.style.setProperty("--coach-space",(height+30)+"px");
  const rect=el.getBoundingClientRect();
  const margin=document.querySelector(".screen.active .owner49,.screen.active #turnRoles:not([hidden])")?.offsetHeight||0;
  const bottom=top+h-height-12;
  if(scroll&&rect.height){
   scroll=false;
   const start=top+margin+10;
   const diff=rect.top<start||rect.height>bottom-start?rect.top-start:Math.max(0,rect.bottom-bottom);
   if(Math.abs(diff)>2){window.scrollBy({top:diff,behavior:"instant"});schedule();return;}
  }
  const x=Math.max(3,rect.left-4),y=Math.max(top+3,rect.top-4),r=Math.min(window.innerWidth-3,rect.right+4),b=Math.min(bottom+5,rect.bottom+4);
  const live=["live","attempt","quick","act","judge","offer"].includes(step.stage)&&!step.reading;
  step.mask.hidden=step.reading||live||b<=y||r<=x;
  step.ring.hidden=b<=y||r<=x;
  Object.assign(step.ring.style,{left:x+"px",top:y+"px",width:r-x+"px",height:b-y+"px"});
  step.mask.style.clipPath="polygon(0 "+margin+"px,100% "+margin+"px,100% 100%,0 100%,0 "+margin+"px,"+x+"px "+y+"px,"+x+"px "+b+"px,"+r+"px "+b+"px,"+r+"px "+y+"px,"+x+"px "+y+"px,0 "+margin+"px)";
  if(performance.now()<until)schedule();
 };
 function schedule(){if(!frame)frame=window.requestAnimationFrame(layout)}
 step.align=()=>{until=performance.now()+450;scroll=true;schedule()};
 const clean=[];
 for(const host of [window,window.visualViewport].filter(Boolean))for(const event of ["resize","scroll"]){
  host.addEventListener(event,schedule,{passive:true,capture:true});
  clean.push(()=>host.removeEventListener(event,schedule,true));
 }
 const observer=new MutationObserver(schedule);
 observer.observe(document.body,{attributes:true,subtree:true,attributeFilter:["open"]});
 step.dispose=()=>{observer.disconnect();for(const f of clean)f();window.cancelAnimationFrame(frame);step.dispose=null};
 step.align();
}
function focusLesson(){lesson?.step?.align?.()}
function paintSpot(s){
 const n=tour?tour.index+1:0,total=tour?.items.length||0;
 s.heading.textContent=(s.stage==="setup"?"SETUP · "+n+"/"+total+" · ":"GUIDE · ")+(s.reading?"Read the card aloud":s.title);
 s.copy.style.whiteSpace="pre-line";
 s.copy.textContent=s.reading?"Ask how many different answers everyone can name.":s.tip;
 s.copy.textContent=String(s.copy.textContent).replace(/([.!?]) +(?=[A-Z])/g,"$1\n");
 s.read.hidden=!(s.stage==="setup"&&tour&&tour.index<total-1);
 s.read.textContent="Next tip →";
 s.align?.();
}
function spotlightReading(){
 const step=lesson?.step;
 if(!step||!lesson.on)return;
 step.reading=true;paintSpot(step);
}
function beginTour(){
 if(!DEV.tutorials.customTour)return;
 resetTutorial("setup");lesson.on=true;
 const beat=setupDraft.mode==="challenge";
 tour={index:0,items:[
 [3,"cpRegular","Choose topics","Tap the categories you want, or tap Add all."],
 [3,"cpContinue","Check the deck","Extreme and 18+ cards are optional. Tap Next when ready."],
 [4,beat?"cpClock":"cpTime","Choose a time","Set the seconds per turn."+(beat?"":" Pick a winning score below.")],
 [4,beat?"cpTasks":"cpWildRate","Choose surprises","Special cards change one rule. Wild cards give you a task instead. Choose Off to leave either out."]
 ]};
 tourPage(setupDraft.page);
}
function tourPage(page){
 if(!tour)return;
 tour.index=tour.items.findIndex(x=>x[0]===page);
 teach("setup",...tour.items[tour.index].slice(1));
}
function nextTour(){
 if(!tour)return;
 const row=tour.items[tour.index+1];
 if(!row)return;
 if(row[0]!==setupDraft.page){
  if(!setupDraft.packs.size){lesson.step.copy.textContent="Choose a category or tap Add all first.";getElement("cpRegular").scrollIntoView?.({block:"center"});return;}
  return openSetupPage(4);
 }
 tour.index++;teach("setup",...row.slice(1));
}
function teachBid(index,ready){
  const step=lesson?.step;
  if(step?.stage!=="bid"||step.ready===ready)return;
  step.ready=ready;
  const solo=players.length===1;
  step.title=ready?"Start the countdown":solo?"Choose a target":"Enter "+seatName(index)+"’s bid";
  const count=automaticClassic()?countingTip(index):"Keep count aloud. ";
  step.tip=ready?count+"Tap Bet On It.": "Type how many answers "+(solo?"you promise.":"they promised.");
  if(!step.reading)paintSpot(step);
}
function teachChallenge(done=false){
  const t=beatTurn;
  if(!t)return;
  const title=done?"Mark the result":t.wild?"Check the task":seatName(t.i)+" needs "+t.target+" answers";
  const tip=done?"Tap Yes for success or No for a failed attempt.":t.card.personal?"Count agreed answers. You can skip this card without penalty.":t.card.memory?
    "Show the list for six seconds. Tap Check List after the attempt.":t.wild?
    "Check the task, then tap Yes or No.":"Tap once per new answer. Undo fixes a mistake.";
  teach(done?"judge":"attempt",done?"ccDecision":"ccCard",title,tip);
}
function teachQuick(){
  teach("quick","swipeActiveCard",swipeTurnComplete?"Next card":swipeTimerRunning?"Timer running":"Your card, your rules",
    swipeTurnComplete?"Swipe left or right to keep playing.":swipeTimerRunning?
    "Tap End Timer to stop early or swipe for a new card.":"Swipe for a new card. The timer is optional.");
}
function teachNext(){
  if(lastClassicRound())return teach("result","roundScorePanel","Final round","Check the count, then tap Show Results. Tied leaders play a tiebreaker.");
  teach("result","roundScorePanel","Check the score",players.length===1?"Tap Next Round to keep playing.":"Tap Next Round, then pass the phone left to "+seatName(roundNum%players.length)+".");
}
const coachCSS=`

body.learning49 #screenClassicStart #cpContinue{position:relative;bottom:0}
body.learning49 .tip49 .leave49{position:sticky;bottom:0;z-index:1}
body.learning49{padding-bottom:var(--coach-space,225px)!important}
.coach49{position:fixed;inset:0;z-index:5000;pointer-events:none}
.coach49[hidden],.coach49 [hidden]{display:none!important}
.mist49{position:absolute;inset:0;background:#02071d63;backdrop-filter:blur(2px);-webkit-backdrop-filter:blur(2px)}
.ring49{position:absolute;border:3px solid #ffe364;border-radius:15px;box-sizing:border-box;box-shadow:0 0 18px #ffd44266}
.tip49{position:absolute;left:50%;transform:translateX(-50%);width:min(100%,510px);padding:12px 15px max(12px,env(safe-area-inset-bottom));box-sizing:border-box;border:1px solid #667aa9;border-radius:20px 20px 0 0;background:#121f40;color:white;pointer-events:auto;text-align:left;box-shadow:0 -8px 30px #04091b80;max-height:48dvh;overflow:auto}
.tip49 strong,.tip49 span{display:block;font:700 16px/1.25 Arial;letter-spacing:0;text-transform:none}
.tip49 strong{color:#ffdc72;margin-bottom:4px}
.tip49 span{font-weight:500}
body .tip49 button,body #turnNotice #skipHostGuide{position:static;display:block;min-height:44px;width:100%;margin:8px auto 0;padding:9px;background:#ad1c3f!important;border:1px solid #ff97ac;color:white!important;font:800 16px Arial;text-transform:none;border-radius:12px;letter-spacing:0}
body .tip49 button.advance49{background:#ffda62!important;color:#111b31!important;border-color:#fff0a7}
body #turnNotice #skipHostGuide[hidden]{display:none!important}
.pixel-party .tip49,.pixel-party .tip49 button{border-radius:3px;border:3px solid #071431}
@media(max-height:500px){.tip49{padding:5px 10px}.tip49 span,.tip49 strong{font-size:14px}.tip49 button{margin-top:3px!important}}
`;

"use strict";
const palette49=["#70f3c7","#83caff","#d3a7ff","#ffb271","#ff9dd4","#ffdf68","#ff9097","#70eeff","#c0ec74","#b4b7ff","#ffd1b7","#91dca0"];
const shadeNames=["Mint","Sky blue","Purple","Orange","Pink","Gold","Coral","Cyan","Lime","Periwinkle","Peach","Sage"];
function assignColours(roster){
 const used=new Set();
 for(const p of roster){
  if(!palette49.includes(p.tint)||used.has(p.tint))p.tint=palette49.find(c=>!used.has(c));
  used.add(p.tint);
 }
}
function tint49(node,p){
 if(!node||!p)return;
 node.style.setProperty("--seat",p.tint||palette49[Math.max(0,players.indexOf(p))%12]);
 node.classList.add("seat49");
}
function setColour(roster,index,colour){
 const player=roster[index],other=roster.find(p=>p.tint===colour);
 if(!player||!palette49.includes(colour))return;
 if(other)other.tint=player.tint;
 player.tint=colour;
}
function editSeat(roster,index){
 const player=roster[index];
 const box=document.createElement("dialog");
 box.id="seatEditor";box.setAttribute("aria-label","Choose avatar and colour");
 box.innerHTML='<h2>Choose your look</h2><div class="faces49"></div><p>Choose a colour. Taken colours swap.</p><div class="tints49"></div><button class="done49">Done</button>';
 document.body.appendChild(box);
 const paint=()=>{
  box.querySelectorAll(".faces49 button").forEach((b,i)=>b.setAttribute("aria-pressed",String(player.avatar===AVATARS[i])));
  box.querySelectorAll(".tints49 button").forEach((b,i)=>{
   const owner=roster.findIndex(p=>p.tint===palette49[i]);
   b.setAttribute("aria-pressed",String(index===owner));
   b.textContent=owner===index?"✓":owner<0?"":String(owner+1);
  });
 };
 for(const [i,src] of AVATARS.entries()){
  const b=document.createElement("button"),img=document.createElement("img");img.src=src;img.alt="Avatar "+(i+1);b.appendChild(img);
  b.onclick=()=>{player.avatar=src;paint()};box.querySelector(".faces49").appendChild(b);
 }
 palette49.forEach((c,i)=>{
  const b=document.createElement("button");b.style.background=c;b.setAttribute("aria-label",shadeNames[i]);
  b.onclick=()=>{setColour(roster,index,c);paint()};box.querySelector(".tints49").appendChild(b);
 });
 box.querySelector(".done49").onclick=()=>box.close();
 box.onclose=()=>{box.remove();renderPlayerSetup("cpRoster",roster);getElement("cpRoster").querySelectorAll(".cycle-avatar")[index]?.focus?.({preventScroll:true})};
 paint();box.showModal();
}
function owner49(screen,i,role,detail,stage){
 const root=getElement(screen),p=players[i];
 if(!p||!root)return;
 let panel=root.querySelector?.(".owner49");
 if(!panel){
  panel=document.createElement("div");panel.className="owner49";panel.setAttribute("aria-live","polite");
  const nav=root.querySelector?.(".bo-nav");
  if(nav?.after)nav.after(panel);else root.prepend?.(panel);
 }
 panel.hidden=false;tint49(panel,p);
 panel.innerHTML='<div><img alt=""><div><strong></strong><small></small></div></div><span></span>';
 const name=panel.querySelector?.("strong");
 if(!name)return;
 name.textContent=seatName(i);
 panel.querySelector("img").src=p.avatar;
 panel.querySelector("small").textContent=role;
 panel.querySelector("span").textContent=detail;
 if(stage){
  const progress=document.createElement("div");progress.className="stages49";
  for(const word of ["Choose","Bid","Play","Score"]){
    const tag=document.createElement("b");tag.textContent=word;
    if(word===stage)tag.setAttribute("aria-current","step");
    progress.appendChild(tag);
  }
  panel.appendChild(progress);
 }
}
function host49(label,stage="Choose",index=(roundNum-1)%players.length){
 owner49("screenPlay",index,"is in control",label,stage);
}
let revealState=null;
// Classic oral bidding has its own clock. Never use the answer timer or its music.
const bidWindow=20;
let auction=null;
function bidBanner(){
  return '<section id="bidWindow" aria-labelledby="bidHeading"><div class="bidSignal"><div><small id="bidPhase">BIDS OPEN</small><h2 id="bidHeading">WHO’S BIDDING?</h2></div><strong id="bidSeconds" role="timer" aria-label="Bidding time remaining">20s</strong></div><div class="bidRail" aria-hidden="true"><i id="bidRemaining"></i></div><p id="bidPrompt" role="status">Call out your bids. Tap the highest bidder.</p></section>';
}
function bidBeep(n){
  if(!sfxEnabled||!mix7.effects||document.hidden||!cueBus||cueContext?.state!=="running")return;
  // Single ticks, an urgent double pulse in the last five seconds, then a low horn.
  const at=cueContext.currentTime;
  const pulses=n===0?[[180,0,.56],[240,0,.56]]:n===bidWindow?[[660,0,.11],[990,.13,.16]]:
    n<=5?[[990,0,.095],[990,.145,.095]]:[[n<=10?830:640,0,.075]];
  for(const [hz,offset,length] of pulses){
    const start=at+offset,osc=cueContext.createOscillator(),gain=cueContext.createGain();
    osc.type=n===0?"sawtooth":activeSkin==="pixel"?"square":"sine";
    osc.frequency.setValueAtTime(hz,start);
    const peak=n===0 ? .10 : (n<=5||n===bidWindow ? .24 : .14)*(activeSkin==="pixel" ? .6 : 1);
    gain.gain.setValueAtTime(0,start);
    gain.gain.linearRampToValueAtTime(peak,start+.008);
    gain.gain.setValueAtTime(peak,start+length*.58);
    gain.gain.exponentialRampToValueAtTime(.0001,start+length);
    osc.connect(gain);gain.connect(cueBus);
    osc.onended=()=>{osc.disconnect();gain.disconnect()};
    osc.start(start);osc.stop(start+length+.01);
  }
}
function clearAuction(){
  if(!auction)return;
  clearInterval(auction.timer);
  auction=null;
}
function selectBidder(){
  clearAuction();
  if(revealState){
    revealState.bidChosen=true;
    if(revealState.terms)setText("terms49",revealState.terms);
    if(!revealState.pending)host49("Check the bid","Bid");
  }
}
function tickAuction(run){
  if(run!==auction||pauseState)return;
  if(run.state!==revealState||run.state.card!==currentCard||challengeActive||musicScreen!=="screenPlay")return clearAuction();
  const left=Math.max(0,Math.ceil((run.deadline-Date.now())/1000));
  if(left===run.left)return;
  run.left=left;
  const banner=getElement("bidWindow");
  if(!banner)return clearAuction();
  banner.dataset.urgency=left===0?"closed":left<=5?"last":"open";
  setText("bidSeconds",left+"s");
  getElement("bidSeconds").setAttribute("aria-label",left+" seconds left to bid");
  getElement("bidRemaining").style.transform="scaleX("+left/bidWindow+")";
  if(run.state.pending)setText("terms49",left?"Bidding · "+left+"s left":"Bids closed");
  if(!left){
    clearInterval(run.timer);
    if(!run.state.pending)setText("terms49","Bids closed");
    setText("bidPhase","BIDS CLOSED");
    setText("bidHeading","TIME’S UP!");
    setText("bidPrompt","No more bids. Tap whoever bid highest.");
    if(run.state.pending)compactCard();
    else host49("Bids closed","Bid");
    if(lesson?.on&&lesson.step){
      lesson.step.title="Bids closed";
      lesson.step.tip="Tap the highest bidder.";
      paintSpot(lesson.step);
    }
    if(!document.hidden)pulseDevice(170);
  }
  if(left<=5)animateCue(getElement("bidSeconds"),[{transform:"scale(1.13)"},{transform:"scale(1)"}],210);
  bidBeep(left);
}
function beginAuction(state){
  if(state.bidChosen||auction||players.length<2||classicSpecial?.id==="lock"||!getElement("bidWindow"))return;
  const run=auction={state,deadline:Date.now()+bidWindow*1000,left:null};
  run.timer=setInterval(()=>tickAuction(run),100);
  tickAuction(run);
}

function showCardToggle(full){
 const b=getElement("viewToggle");
 b.hidden=false;
 b.textContent=full?"Tap for bidding":"Tap to view card";
 b.setAttribute("aria-expanded",String(full));
}
function cancelReveal(){
 clearAuction();
 if(revealState)clearTimeout(revealState.timer);
 revealState=null;
 const screen=getElement("screenPlay");
 screen?.classList.remove("reading49","compact49");
 getElement("viewToggle").hidden=true;
}
function openReveal(){
 cancelReveal();
 revealState={pending:true,card:currentCard};
 getElement("screenPlay").classList.add("reading49");
 const points=difficultyPoints(currentCard.difficulty);
 const bonus=classicSpecial?.id==="double"||classicSpecial?.id==="risk";
 setText("terms49",roundSeconds(duration,classicSpecial)+" sec · +"+(bonus?2:1)*points+" pts"+(classicSpecial?" · "+classicSpecial.name:""));
 revealState.terms=getElement("terms49")?.textContent;
 showCardToggle(true);
 host49("Read the card aloud","Bid");
 spotlightReading();resumeReveal();
}
function resumeReveal(){
 const state=revealState;
 if(!state?.pending||state.expanded||notice?.open||pauseState||lesson?.on&&lesson.step?.reading)return;
 clearTimeout(state.timer);
 state.timer=setTimeout(()=>{if(revealState===state&&!pauseState&&!notice?.open&&!(lesson?.on&&lesson.step?.reading))compactCard()},3500);
}
function compactCard(){
 const state=revealState;
 if(!state||state.card!==currentCard||!state.pending)return;
 clearTimeout(state.timer);state.pending=false;
 const screen=getElement("screenPlay"),stack=getElement("cardStackContainer");
 const before=stack?.offsetHeight;
 screen.classList.remove("reading49");screen.classList.add("compact49");
 if(before&&stack.animate&&motionOK()){
  const after=stack.offsetHeight;
  if(before>after)stack.animate([{transform:"translateY(0)",paddingBottom:(before-after)+"px"},{transform:"translateY(0)",paddingBottom:"5px"}],{duration:290,easing:"ease-out"});
 }
 showCardToggle(false);
 beginAuction(state);
 host49(state.bidChosen?"Check the bid":auction?.left===0?"Bids closed":auction?"Take bids aloud":"Set the target","Bid");
 if(lesson?.step?.reading){lesson.step.reading=false;paintSpot(lesson.step)}
 if(!lesson?.on)getElement("playerTurnPanel")?.scrollIntoView?.({block:"nearest",behavior:motionOK()?"smooth":"instant"});
}
function toggleCard49(){
 const s=revealState;
 if(!s||challengeActive||classicCallout||pauseState)return;
 if(s.pending)return compactCard();
 s.pending=true;s.expanded=true;
 if(auction)setText("terms49",auction.left?"Bidding · "+auction.left+"s left":"Bids closed");
 const screen=getElement("screenPlay");
 screen.classList.remove("compact49");screen.classList.add("reading49");
 showCardToggle(true);
 spotlightReading();getElement("activeCard").scrollIntoView?.({block:"center"});
}
function install49(){
 const card=getElement("activeCard");
 const terms=document.createElement("div");terms.id="terms49";card.appendChild(terms);
 bindClick("viewToggle",toggleCard49);
 setText("skipCardBtn","↻  Change category");
}
const identityCSS=`
body.pixel-party{overflow-x:clip}
body .screen .owner49>div:first-child>div{min-width:0}
body .screen .owner49{position:sticky;top:0;z-index:30;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,38%);align-items:center;gap:7px;padding:9px 12px;margin:6px auto 14px;width:100%;max-width:540px;background:linear-gradient(120deg,color-mix(in srgb,var(--seat) 19%,#101b38),#101b38 80%);background-color:#101b38;color:white;border:2px solid var(--seat);border-radius:17px;box-shadow:0 4px #070f27;text-align:left;box-sizing:border-box;grid-column:1/-1}
body .screen .owner49[hidden]{display:none}
.owner49>div:first-child{display:flex;align-items:center;gap:9px;min-width:0}
.owner49 img{width:38px;height:38px;object-fit:cover;border-radius:50%;border:2px solid var(--seat)}
body .screen .owner49 strong{display:block;color:var(--seat);font:900 clamp(20px,6vw,30px)/1.05 Arial;overflow-wrap:anywhere;text-transform:none;letter-spacing:-.3px}
body .screen .owner49 small,.owner49>span{display:block;font:700 14px/1.2 Arial;color:white;letter-spacing:0;text-transform:none;overflow-wrap:anywhere}
.owner49>span{text-align:right}
.stages49{display:flex;grid-column:1/-1;gap:3px}
.stages49 b{flex:1;text-align:center;border-radius:6px;padding:4px 0;background:#060d244f;color:#b8c6e1;font:800 12px Arial;text-transform:uppercase}
.stages49 [aria-current]{background:var(--seat);color:#10172b}
#seatEditor{width:min(94vw,410px);margin:auto;padding:16px;background:#131f42;color:white;border:2px solid #697cab;border-radius:20px;text-align:center}
#seatEditor::backdrop{background:#05081cd9}
#seatEditor>div{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:5px;margin:12px 0}
#seatEditor button{border-radius:12px;min-height:44px;color:#061338;font:bold 18px Arial;background:#273b69;padding:3px;border:2px solid transparent}
#seatEditor button[aria-pressed=true]{border-color:#fff;box-shadow:0 0 0 2px #ffcc50}
#seatEditor img{width:100%;max-width:56px}
#seatEditor .done49{background:#ffd762;width:100%}
@media(max-width:370px){#seatEditor>div{grid-template-columns:repeat(3,1fr)}}
body #cpRoster .seat49,body #screenPlay .score-player.seat49,body #finalStandingsList .seat49,body #ccRanks .seat49{border-left:5px solid var(--seat)!important}
body #cpRoster .seat49 input,body #screenPlay .seat49 .score-name,body #ccRanks .seat49,body #winnerName.seat49,body #actName.seat49,body #actRoles.seat49,body #passName.seat49,body #ccPlayer.seat49,body #bidName.seat49,body #stageName.seat49,body #noticeTitle.seat49,body #tieWho.seat49{color:var(--seat)!important}
body #screenPlay :is(#playerTurnChoices,#specialChoices) .player-turn-btn.seat49{display:flex!important;justify-content:center;align-items:center;gap:7px;min-height:64px;padding:9px!important;overflow-wrap:anywhere;min-width:0;text-transform:none;font:900 clamp(16px,4.6vw,21px)/1.15 Arial!important;letter-spacing:0;background:#192744!important;background:linear-gradient(120deg,color-mix(in srgb,var(--seat) 24%,#14203c),#14203c)!important;color:var(--seat)!important;border:2px solid var(--seat)!important;border-radius:16px;box-shadow:0 4px color-mix(in srgb,var(--seat) 56%,#070d24)!important}
body #screenPlay .seat49 img.pick49{width:33px;height:33px;border:2px solid var(--seat);border-radius:50%;object-fit:cover}
body #screenPlay .seat49:active{transform:translateY(3px)}
#terms49{display:none}
#screenPlay:is(.reading49,.compact49) #terms49{display:block;font:800 14px/1.3 Arial;color:#ffe68b;padding:6px 2px 0}
body #screenPlay #skipCardBtn{text-decoration:none}
body #screenPlay .card-controls{justify-content:center}
body #screenPlay #classicCardPicker:not(:empty){margin-top:clamp(12px,7svh,65px)}
body .screen .owner49>div:first-child>div{min-width:0}
body #screenChallengeCards #handover.seat49{border-color:var(--seat)}
body .pixel-podium strong.seat49,body #resultName.seat49,body #finalStandingsList .seat49,body #ccRanks .seat49 strong{color:var(--seat)!important}
body #screenPlay #cardHint{display:none!important}
body #screenPlay #skipCardBtn{width:fit-content!important;min-height:44px;margin:6px auto!important;padding:9px 19px!important;border:1px solid #85accd!important;border-radius:24px;background:#1b3051!important;color:#d2f5ff!important;font:800 15px Arial!important;text-transform:none!important;letter-spacing:0;box-shadow:0 3px #090f28}
body #screenPlay.reading49 #playerTurnPanel{display:none!important}
body #screenPlay:is(.reading49,.compact49) #activeCard{cursor:default;transition:min-height .32s ease,padding .32s ease}

body #screenPlay.compact49 :is(#cardStackContainer,#activeCard,.card-area,.card-content){min-height:0!important;height:auto!important;aspect-ratio:auto!important;padding-block:5px!important;margin-block:0!important}
body #screenPlay.compact49 #activeCard{display:block!important;border-radius:17px}
body #screenPlay.compact49 #categoryDisplay{font-size:clamp(20px,5.4vw,26px)!important;margin:3px auto!important;line-height:1.12!important}
body #screenPlay.compact49 :is(.card-shadow,.card-topline,.card-bottomline,#cardInstruction){display:none!important}
body #screenPlay.compact49 #categoryBadge{margin:0 auto 4px!important;font-size:13px!important}
body #screenPlay #bidSummary49{background:#0d1837;color:#ffde79;font:700 17px/1.3 Arial;border-radius:12px;padding:11px;text-transform:none;overflow-wrap:anywhere;white-space:pre-line}
#bidSummary49:empty{display:none}
body #turnNotice[data-kind=pass]{border:2px solid var(--seat,#ffda60)}
@keyframes pass49{from{transform:translateY(12px);opacity:.4}to{transform:none;opacity:1}}
@media(prefers-reduced-motion:no-preference){body:not(.party-still) :is(#turnNotice[open],.owner49,#screenPlay.compact49 #playerTurnPanel){animation:pass49 .28s ease-out}}
body.party-still #activeCard{transition:none!important}
@media(prefers-reduced-motion:reduce){body #activeCard{transition:none!important}}
body.pixel-party .screen .owner49,body.pixel-party #screenPlay #playerTurnChoices button.seat49,body.pixel-party #screenPlay #skipCardBtn,body.pixel-party #seatEditor{border-radius:3px!important;box-shadow:0 5px #060c26!important}
body.pixel-party .screen .owner49 strong{font-family:var(--pp-font);font-weight:400}

body #screenPlay #viewToggle:not([hidden]){display:block;width:min(100%,320px);margin:16px auto 6px;padding:13px 16px;border:2px solid #ffe59a;border-radius:15px;background:#ffda62;color:#151b35;box-shadow:0 4px #b7822b;font:900 18px/1.15 Arial;letter-spacing:0;text-transform:none;text-align:center;min-height:50px}
body #screenPlay.compact49 #viewToggle:not([hidden]){background:#253d68;color:#ffdf85;border-color:#ac9464;box-shadow:0 3px #081633;margin-top:10px}
body.pixel-party #screenPlay #viewToggle:not([hidden]){border-radius:3px!important;border:3px solid #0b1338!important;box-shadow:0 5px #071431!important}
body #screenChallengeCards [hidden]{display:none!important}
body #screenChallengeCards .bo-nav{margin-bottom:10px}
body #screenChallengeCards #ccRound{display:block;font-size:12px}
body #screenChallengeCards :is(#handover,.beatSheet){
 text-align:center;margin:0 auto;padding:clamp(16px,3svh,32px) 16px 14px;border:1px solid #425886;border-radius:24px;
 background:radial-gradient(ellipse at 50% 0%,#203860,#141c39 75%);color:white;overflow-wrap:anywhere;box-sizing:border-box
}
body #screenChallengeCards .beatSheet{margin-top:clamp(14px,8svh,84px);padding:clamp(26px,6svh,60px) 20px 22px}
.beatSheet small,#betLead,#betTime{font:800 clamp(16px,4.6vw,21px)/1.25 Arial;color:#edf3ff;text-transform:none;letter-spacing:0}
.beatSheet small{color:#ffda63;letter-spacing:1.5px;text-transform:uppercase}
body #screenChallengeCards .beatSheet h2{color:var(--seat);font:900 clamp(36px,10vw,56px)/1.08 Arial;margin:14px 0}
.beatSheet strong{font:800 21px/1.3 Arial}
.beatSheet p,#beatNext{color:#d6e3ff;font:600 17px/1.4 Arial;max-width:34ch;margin:14px auto;white-space:pre-line}
.beatSheet p:empty{display:none}
#beatNext{padding-top:18px;border-top:1px solid #ffffff30}
#beatBoard{white-space:pre-line;line-height:1.8;overflow-wrap:anywhere}
body #screenChallengeCards .beatSheet button{display:block;width:100%;margin:24px auto 0;padding:15px 10px;background:#ffda63;border:0;border-radius:15px;color:#0c1735;font:900 19px Arial;box-shadow:0 4px #bd8627}
#beatResult[data-win=yes]{--result:#7cf5c0}
#beatResult[data-win=no]{--result:#ff92a6}
#beatResult :is(small,strong){color:var(--result)}
#beatDelta{font-size:30px}
@media(prefers-reduced-motion:no-preference){
 #beatResult:not([hidden]) #beatDelta{display:block;animation:beatRise .34s ease-out}
 @keyframes beatRise{from{opacity:.25;transform:translateY(10px) scale(.8)}}
}
body #screenChallengeCards #handover #passTarget{font:1000 clamp(72px,13svh,112px)/1 Arial;color:#ffdb69;letter-spacing:-2px;background:none;border:0;padding:0;margin:4px auto}
body #screenChallengeCards #handover:is([data-kind=wild],:has(#passBeat:not(:empty))) #passTarget{font:800 clamp(20px,5.5vw,28px)/1.25 Arial;letter-spacing:0;margin:12px auto}
body #screenChallengeCards #handover #offerRule:not(:empty){border:0;color:#ffd195;font:bold 15px Arial;letter-spacing:.6px;border-radius:18px;margin:0 auto 12px;padding:6px 12px;width:fit-content;background:#613215}
body #screenChallengeCards #handover[data-kind=wild] #offerRule{background:#54266f;color:#f3d6ff}
body #turnNotice[data-kind=wild]{background:#36175a!important;border-color:#dc99ff!important}
body #turnNotice[data-kind=twist]{border-color:#ffae5e!important}
body #screenChallengeCards #betOptions{display:grid;gap:14px;margin:20px auto 0}
body #screenChallengeCards #betOptions button{margin:0;min-height:65px;width:100%;border-radius:14px;white-space:pre-line!important;font:700 clamp(14px,3.9vw,16px)/1.4 Arial!important;padding:11px 5px}
body #screenChallengeCards #betOptions button::first-line{font:900 19px/1.4 Arial}
body #screenChallengeCards :is(#phoneInstruction,#judgeAction){font:700 16px/1.32 Arial;letter-spacing:0;text-transform:none;text-align:center;overflow-wrap:anywhere;margin:17px auto 2px;color:#e1eaff}
body #screenChallengeCards #ccGame #judgeAction{margin-top:12px;color:white}
body #screenChallengeCards #ccCard{touch-action:pan-y;user-select:none}
body #screenChallengeCards #ccCard #ccType{font-size:20px}
body #screenChallengeCards #ccCounter:is([data-kind=wild],[data-kind=special]){padding:6px 9px;background:#54266f;color:#ffe4ff;border-radius:10px}
body #screenChallengeCards #ccCounter[data-kind=special]{background:#613215;color:#ffdbaf}
body #screenChallengeCards #ccDecision button{font-size:19px}
body #screenChallengeCards #beatPass #recipient,body #screenChallengeCards #beatResult #beatWho{color:var(--seat)!important}
body #screenChallengeCards #beatPass #beatReady,body #screenChallengeCards #beatResult #beatContinue{font-size:19px;min-height:54px}
body #screenChallengeCards :is(#ccRule,#ccTask,#ccFeedback):empty{display:none}
body #screenChallengeCards #beatCount{display:flex;gap:8px;margin:10px 0}
body #screenChallengeCards #beatCount button{padding:11px 12px;min-height:46px;border-radius:13px;background:#21385c;color:#edf5ff;border:1px solid #5576a4;font:800 16px Arial;margin:0}
#beatAdd{flex:1;touch-action:manipulation}
#beatUndo{width:auto}
#beatCount button:disabled{opacity:.65}
body.pixel-party #screenChallengeCards :is(.beatSheet,#handover,#turnRoles,#beatCount button,.beatSheet button){border-radius:2px!important}
body.pixel-party #screenChallengeCards :is(.beatSheet h2,#passTarget,#ccPlayer,#beatDelta){font-family:var(--pp-font)!important;font-weight:400!important;letter-spacing:0}
body.pixel-party #screenChallengeCards .beatSheet{background:#183e83;border:4px solid #0b1338;box-shadow:0 6px #071431}
body.pixel-party #screenChallengeCards .beatSheet button{border:3px solid #0b1338;box-shadow:0 4px #071431}

`;

const briefCSS=`
#boxAdult{width:22px;height:22px}

#screenChallengeCards #handover #passLabel{font:900 clamp(19px,5.7vw,26px)/1.2 Arial!important;letter-spacing:.05em;color:#ffdf72;margin:4px auto 8px;text-transform:uppercase}
#screenChallengeCards #handover #passName{font-size:clamp(30px,9vw,46px)!important;line-height:1.13;overflow-wrap:anywhere}
.pixel-party #screenChallengeCards #handover #passLabel{font:400 clamp(18px,5vw,24px)/1.25 var(--pp-font)!important;text-shadow:var(--pp-outline)}
#screenChallengeCards #handover #raiseBet.high-risk{color:white!important;background:linear-gradient(110deg,#8c123d,#c22d20)!important;border:2px solid #ffad46!important;box-shadow:0 4px #710d32,0 0 19px #ff542f66!important;font-size:15px!important}
#screenChallengeCards #handover #raiseBet.high-risk::first-line{color:#fff29d;font-weight:900;font-size:clamp(17px,5vw,21px)}
.pixel-party #screenChallengeCards #handover #raiseBet.high-risk{background:linear-gradient(#d23028 0 49%,#a81530 49%)!important;border:3px solid #ffda44!important;box-shadow:0 5px #570e29,0 8px var(--pp-ink)!important}
.pixel-party #screenChallengeCards #handover #raiseBet.high-risk::first-line{font:400 clamp(16px,4.8vw,20px)/1.45 var(--pp-font);text-shadow:var(--pp-outline)}
`;

"use strict";
// All three modes share one set of controls. The current mode determines the steps.
const setupScreen="screenClassicStart";
let setupRun=null;
function installSetup(){
  installBook();
  let screen=getElement("screenClassicStart");
  if(!screen){
    screen=document.createElement("section");
    screen.id="screenClassicStart";
    (document.querySelector(".app-shell")||document.body).appendChild(screen);
  }
  screen.classList.add("screen","mode-setup");
  screen.innerHTML=setupMarkup();
  bindClick("classicGuide",()=>setupDraft.page>=3?beginTour():openBook(setupRun.mode));
  installSetupButtons();
  installImprov();
}
const setupCSS=`
#screenChallengeCards #handover :is(#passReady,#raiseBet){white-space:pre-line;height:auto;padding:12px;line-height:1.35;font-size:15px;text-transform:none}
#screenChallengeCards #handover :is(#passReady,#raiseBet)::first-line{font-weight:900;font-size:17px;text-transform:uppercase}
body .screen.mode-setup{width:100%;max-width:470px;margin:0 auto;padding:0 0 max(24px,env(safe-area-inset-bottom));box-sizing:border-box;color:white;font:500 16px/1.4 Arial}
.mode-setup .start-nav{display:flex;justify-content:space-between}
body .mode-setup button{padding:10px 8px;background:none;color:#dbe7ff;border:0;border-radius:14px;font:800 15px Arial;min-height:44px;box-shadow:none;cursor:pointer;width:auto;letter-spacing:normal}
.mode-setup header{text-align:center;margin:12px 0 22px}
.mode-setup header small{color:#ffdb5c;font:900 12px Arial;letter-spacing:3px}
.mode-setup header h1{font:italic 1000 clamp(30px,9vw,46px)/1.1 Arial;letter-spacing:-1px;color:white;text-transform:uppercase;margin:4px 0}
.mode-setup .setup-surface{border-radius:23px;background:linear-gradient(150deg,#243863,#121b36);border:1px solid #5871ab;padding:clamp(14px,5vw,22px);box-shadow:0 5px #1a294a}
.mode-setup .setup-surface label,.mode-setup .setup-surface summary{display:block;margin:0 0 6px;text-align:left;font:800 16px/1.35 Arial;letter-spacing:normal;color:#f4f6ff}
body .mode-setup .go-play,body .mode-setup .go-custom{display:block;width:100%;min-height:52px;font:900 17px Arial}
body .mode-setup .go-play{background:#ffda56;box-shadow:0 4px #ad781e;color:#111b30}
body .mode-setup .go-custom{margin-top:14px;border:1px solid #6079ab;background:#202e50}
.mode-setup button:focus-visible,.mode-setup select:focus-visible{outline:3px solid #7ae1ff;outline-offset:3px}
`;

"use strict";
// Pixel Party is opt-in. The original theme never needs the sprite sheet or sky.
const vaultKey="betonit.theme.v1";
let activeSkin="original";
function installTheme(){
  const style=document.createElement("style");
  style.id="pixelPartyStyle";
  style.textContent=pixelCSS;
  document.head.appendChild(style);
  let saved=DEV.appearance.skin;
  try{saved=localStorage.getItem(vaultKey)||DEV.appearance.skin;}catch{}
  applySkin(saved);
}

function applySkin(name){
  const pixel=name==="pixel";
  const previous=activeSkin;
  activeSkin=pixel?"pixel":"original";
  if(previous!==activeSkin)switchSoundtrack();
  document.body.classList.toggle("pixel-party",pixel);
  const old=document.querySelector?.("#pixelSky");
  if(pixel&&!old)document.body.appendChild(pixelSky());
  if(!pixel)old?.remove();
  // Updating the theme from Pause leaves the turn, clock and open dialogs intact.
  if(pixel&&!document.body.classList.contains("pixel-art-ready")&&typeof Image!=="undefined"&&!window.matchMedia?.("(forced-colors: active)")?.matches){
    let loaded=0;
    for(const src of pixelSheets){
      const sheet=new Image();
      sheet.onload=()=>{if(++loaded===pixelSheets.length)document.body.classList.add("pixel-art-ready");};
      sheet.src=src;
    }
  }
}
function connectVault(){
  const toggle=getElement("vaultKey"),vault=getElement("themeVault");
  let taps=0,last=0;
  function paint(){
    vault.querySelectorAll("[data-skin]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.skin===activeSkin)));
  }
  toggle.onclick=()=>{
    if(!vault.hidden){
      vault.hidden=true;
      toggle.setAttribute("aria-expanded","false");
      taps=0;
      return;
    }
    const now=Date.now();
    taps=(now-last>1800?0:taps)+1;
    last=now;
    if(taps!==5)return;
    vault.hidden=false;
    toggle.setAttribute("aria-expanded","true");
    paint();
    vault.querySelector('[aria-pressed="true"]')?.focus({preventScroll:true});
    vault.scrollIntoView?.({block:"nearest"});
  };
  vault.querySelectorAll("[data-skin]").forEach(b=>b.onclick=()=>{
    applySkin(b.dataset.skin);
    cueSound("select");
    paint();
    let note="Saved on this device.";
    try{localStorage.setItem(vaultKey,activeSkin);}catch{note="For this session only.";}
    setText("vaultStatus",(activeSkin==="pixel"?"Pixel Party":"Original")+" selected. "+note);
    vault.scrollIntoView?.({block:"nearest"});
  });
}
function vaultMarkup(){
  return `<button id="vaultKey" type="button" aria-controls="themeVault" aria-expanded="false" aria-label="Bet On It version ${releaseVersion}. Activate five times for themes">BET ON IT! · v${releaseVersion}</button>
    <section id="themeVault" hidden aria-labelledby="vaultHeading">
      <h3 id="vaultHeading">Theme Vault</h3>
      <div class="vault-grid"><button type="button" data-skin="original"><i aria-hidden="true">★</i>Original</button>
        <button type="button" data-skin="pixel"><i aria-hidden="true">★</i>Pixel Party</button></div>
      <p id="vaultStatus" role="status">Pick a look for every mode.</p>
    </section>`;
}

// These are the hand-drawn sprite runs and positions from the approved sky.
function pixelSky(){
  const sky=document.createElement("div");
  sky.id="pixelSky";
  sky.setAttribute("aria-hidden","true");
 const shapes = [
  [
   [10,16,0],
   [8,18,0],
   [7,19,0,20,23,0],
   [4,9,0,9,10,1,10,24,0],
   [2,7,0,7,9,1,9,25,0],
   [1,20,0,20,23,1,23,27,0],
   [0,4,0,4,5,1,5,13,0,13,14,1,14,19,0,19,24,1,24,28,0],
   [0,2,0,2,8,1,8,12,0,12,28,1],
   [1,27,1],
   [3,25,2]
  ],
  [
   [7,11,0],
   [5,13,0],
   [4,14,0,15,18,0],
   [2,6,0,6,7,1,7,19,0],
   [0,5,0,5,6,1,6,14,0,14,16,1,16,21,0],
   [0,3,0,3,9,1,9,12,0,12,21,1],
   [1,20,1],
   [3,18,2]
  ]
 ];
 // Starting x, y, pixel size, sprite, speed, opacity, direction of the silhouette.
 const layers = [
   [463,35,5,1,10,.48,1],
   [562,304,6,1,12,.72,1],
   [90,582,6,0,11,.52,0],
   [708,981,6,1,12,.58,0],
   [86,166,8,0,21,.95,0],
   [658,409,8,0,20,.9,1],
   [715,782,9,0,22,.91,0],
   [311,1205,8,1,19,.85,1]
 ];
 for(const [x,y,u,id,v,alpha,flip] of layers){
   const w=id===0?28:21;
   const width=w*u;
   const span=750+width;
   const cloud=document.createElement("i");
   cloud.style.cssText="top:"+y/12.8+"%;width:"+width/7.2+"%;opacity:"+alpha+
     ";animation-duration:"+span/v+"s;animation-delay:"+((x-750)/v)+"s";
   let runs="";
   shapes[id].forEach((row,j)=>{
     for(let i=0;i<row.length;i+=3){
       const a=row[i],b=row[i+1],fill=["#fff","#def6ff","#b0e4ff"][row[i+2]];
       runs+='<rect x="'+(flip?w-b:a)+'" y="'+j+'" width="'+(b-a)+'" height="1" fill="'+fill+'"/>';
     }
   });
   cloud.innerHTML='<svg viewBox="0 0 '+w+' '+shapes[id].length+'" shape-rendering="crispEdges">'+runs+'</svg>';
   sky.appendChild(cloud);
 }
 return sky;
}

// The regular standings remain available, including everyone outside the top three.
function pixelPodium(anchor,leaders,ordered){
  const mount=getElement(anchor);
  if(!mount?.before)return;
  const id=anchor+"Podium";
  document.querySelector?.("#"+id)?.remove();
  if(!leaders.length)return;
  const root=document.createElement("div");
  root.className="pixel-podium";
  root.id=id;
  root.setAttribute("aria-hidden","true");
  let rank=1;
  for(const [index,p] of ordered.entries()){
    if(index && (p.score!==ordered[index-1].score||leaders.includes(p)!==leaders.includes(ordered[index-1])))rank=index+1;
    if(index>=3)break;
    const column=document.createElement("div");
    column.dataset.rank=String(rank);
    const pet=document.createElement("i");
    pet.className="pet-"+index;
    const place=document.createElement("b"),player=document.createElement("strong"),score=document.createElement("span");
    place.textContent=String(rank);
    player.textContent=playerLabel(p);tint49(player,p);
    score.textContent=p.score+" PTS";
    column.append(pet,place,player,score);
    root.appendChild(column);
  }
  mount.before(root);
}

"use strict";
// The junior deck never reads from the main or adult packs.
// A row is a spoken topic plus parent-only examples. Three age variants per row.
const toyThemes=[
["Animal Kingdom","Think of the zoo, countryside or a pet shop.",`
animals that live on a farm|sheep, cow
animals that live in water|seal, shark
animals with stripes|tiger, zebra
animals with long ears|rabbit, donkey
animals with tails|fox, cat
animals that lay eggs|duck, turtle
animals with spots|leopard, ladybird
animals with no legs|snake, worm
animals with wings|bat, owl
animals with fur|dog, bear
animals that jump|kangaroo, frog
animals you could keep as pets|fish, hamster
animals with four legs|horse, goat`],
["Yummy Food","Think about a shopping basket or your last meal.",`
fruits|apple, mango
vegetables|pea, carrot
foods that crunch|toast, crackers
things to put in a sandwich|cheese, cucumber
foods you eat with a spoon|soup, yoghurt
foods served hot|pizza, stew
ice cream flavours|mint, vanilla
things to put on a pizza|pepper, mushroom
foods that grow on trees|pear, plum
drinks|water, milk
breakfast foods|cereal, toast
foods you can peel|banana, potato
foods you can bake|bread, cake`],
["Colours & Shapes","Look for a colour or shape on your clothes or around the room.",`
red things|tomato, fire engine
yellow things|lemon, sun
green things|leaf, lime
blue things|sky, jeans
white things|snow, milk
orange things|carrot, pumpkin
purple things|plum, aubergine
brown things|mud, chocolate
things shaped like a circle|coin, plate
things shaped like a rectangle|door, book
things shaped like a ball|marble, orange
things with stripes|scarf, zebra
things with corners|box, table`],
["Around the House","Imagine walking through the front door. What do you see?",`
things in a kitchen|sink, pan
things in a bedroom|pillow, bed
things in a bathroom|soap, bath
things in a living room|sofa, lamp
things you sit on|bench, chair
things that open|door, drawer
things with handles|mug, cupboard
things that help you clean|brush, mop
things you hang up|coat, picture
things made of wood|shelf, desk
things you can fold|towel, sheet
things on a dinner table|fork, plate
things in a fridge|milk, butter`],
["Toys & Games","Picture a toy cupboard or a playground.",`
toys with wheels|toy train, little car
games with a ball|tennis, football
things children play on outside|slide, swing
toys you can cuddle|teddy, soft rabbit
things to build with|bricks, sand
games you can play with friends|tag, hide and seek
toys you can take to a park|kite, frisbee
things you can draw with|chalk, pencil
things you can make with paper|plane, hat
games you can play indoors|snap, charades
things you might dress up as|pirate, astronaut
things you can collect|shells, stickers
things you can make with play dough|snake, pizza`],
["On the Move","Picture a road, a station or a journey.",`
things with wheels|bike, bus
ways to travel on water|boat, raft
things that fly|plane, balloon
vehicles you see on a road|lorry, car
things at a train station|clock, track
things at an airport|suitcase, plane
places you can walk to|park, shop
vehicles that carry lots of people|coach, train
parts of a car|wheel, seat
things with lights|bike, bus
ways to move your body|crawl, hop
things you see from a car window|trees, houses
things you pack for a journey|snack, book`],
["Great Outdoors","Imagine a walk through a garden or a park.",`
things in a park|slide, grass
things in a garden|flowers, fence
things you see in a forest|moss, tree
little creatures outside|ant, beetle
things you can grow|cress, beans
things that fall from trees|leaves, apples
things you see by a pond|duck, reeds
things you might take on a picnic|blanket, sandwich
places to play outdoors|garden, field
things you can hear outdoors|birds, wind
things you see in spring|blossom, lambs
things you see in winter|frost, ice
things you can find under a tree|acorn, twig`],
["Getting Dressed","Start at your toes and work up to your head.",`
things you wear in winter|gloves, scarf
things you wear on your head|hat, crown
things you wear on your feet|shoes, socks
clothes for a hot day|shorts, vest
things you wear in the rain|wellies, coat
things with pockets|jeans, jacket
things with buttons|shirt, cardigan
things that come in pairs|mittens, boots
things you wear to play sport|trainers, shorts
things you wear to bed|pyjamas, nightdress
things you put in a wardrobe|dress, jumper
things you can tie|lace, tie
things with zips|bag, coat`],
["School Days","Think of learning, making things and playtime.",`
things in a school bag|book, lunchbox
things in a classroom|chair, board
things in a pencil case|rubber, pen
things you can learn|reading, counting
things to draw|house, person
things in a library|books, shelves
things you do at break time|play, chat
things to put in a lunchbox|sandwich, apple
things used for crafts|paper, glue
things you can read|comic, sign
things you can count|fingers, blocks
things you find on a desk|ruler, paper
people who help at school|teacher, cook`],
["Make Believe","There are many possible answers. Picture a storybook.",`
things a dragon might do|fly, roar
things in a castle|tower, throne
things a pirate might carry|map, compass
things a wizard could make appear|rabbit, cake
places a fairy could live|flower, mushroom
things inside a treasure chest|coins, jewels
things a giant might eat|huge pie, giant pear
things a dinosaur might step on|branch, stone
things a robot might do|dance, clean
things on a space ship|buttons, seats
things a mermaid might see|coral, fish
things a talking dog might say|hello, walk please
things a monster could look like|furry, purple`],
["Our World","Imagine looking out of the window in different weather.",`
things in the sky|cloud, moon
kinds of weather|rain, snow
things you see at night|stars, lamps
things that give light|sun, torch
things you find in the sea|seaweed, crab
things that move in the wind|leaves, flag
places where water collects|lake, puddle
things you find on a mountain|rock, snow
things you see in a town|bus, shop
things that grow in the ground|grass, potato
things you see after rain|rainbow, puddle
things you can do in snow|sledging, building
things made of rock|wall, statue`],
["Days Out","Imagine a day away from home, even a pretend one.",`
things you take to a beach|towel, bucket
things you see at a zoo|giraffe, sign
things you might buy at a market|flowers, fruit
things at a playground|seesaw, slide
places to have a picnic|park, beach
things to take camping|tent, torch
things you see at a fair|rides, lights
things to take swimming|towel, goggles
things in a museum|fossil, painting
things at a birthday party|cake, balloons
things at a cinema|seats, screen
things to pack in a suitcase|socks, brush
ways to have fun on a rainy day|drawing, dancing`],
["Superpowers","Think of something impossible or a way to help someone.",`
superpowers|flying, shrinking
things a hero could rescue|cat, toy
things a hero might wear|cape, boots
places a hero could hide|cave, tree
things you could see if you flew|roofs, clouds
things to lift with super strength|bus, castle
animals a hero could turn into|bird, tiger
ways to help a lost puppy|call a grown-up, look for its owner
things a tiny hero could ride|ant, leaf
things you could fix with magic|toy, chair
things to keep in a hero belt|torch, rope
places to fly to|moon, island
things an ice hero could make|snowman, rink`],
["Clever Thinking","Think about what an object does and what it feels like.",`
things that float|leaf, boat
things that sink in water|coin, rock
things that melt|ice, butter
things that need electricity|lamp, television
things that bounce|ball, trampoline
things that roll|wheel, marble
things that stick|tape, glue
things that are soft|pillow, wool
things that are cold|snow, ice cream
things you can see through|window, glasses
things that spin|top, fan
things smaller than your hand|pea, button
things bigger than a car|house, bus`],
["Sounds & Noises","Imagine closing your eyes. What might you hear?",`
things that make a loud noise|drum, thunder
animals that make loud noises|lion, elephant
musical instruments|piano, drum
things that ring|bell, phone
things that beep|alarm, timer
sounds you hear in a kitchen|sizzle, bubbling
things you hear in the morning|alarm, birds
sounds you can make with your hands|clap, tap
things that splash|waves, feet
sounds you hear at a party|music, laughter
sounds you can make with your mouth|hum, whistle
things that rustle|paper, leaves
sounds on a street|engines, footsteps`],
["Friends & Feelings","Think about small things that make somebody smile.",`
things that make you happy|playing, sunshine
kind things to say|thank you, well done
ways to help a friend|listen, share
things that make you laugh|jokes, tickles
things you can share|toys, crayons
ways to say hello|wave, smile
things you enjoy doing together|reading, games
ways to feel calm|rest, breathe slowly
things you are good at|drawing, helping
things you want to learn|swimming, singing
things to make for a friend|picture, card
things to be thankful for|friends, food
ways to cheer someone up|smile, kind words`]
];
const toyDeck=toyThemes.flatMap(([theme,hint,rows])=>rows.trim().split("\n").map(row=>{
 const [topic,examples]=row.split("|");return {theme,hint,topic,examples};
}));
const toySurprises=[
 ["Act It Out","Pretend to be @. Can the others guess?", "a waddling penguin|a sleeping cat|a hungry monkey|a robot dancing|a swimming frog|a busy bee|a tall giraffe|a slow snail|a bouncing kangaroo|a sleepy lion"],
 ["Make That Noise","Make the sound of @.","a train|a tiny mouse|rain|a drum|a car|a duck|a rocket|a trumpet|a squeaky door|a helicopter"],
 ["Find It!","Stay where you are. Point to something @.","blue|round|shiny|soft|with corners|made of wood|tall|tiny|with writing|stripy"],
 ["Team Up","With % take turns naming four @.","fruits|animals|games|colours|toys|foods|drinks|things with wheels|things in the sky|things with tails"],
 ["Silly Voices","Name two @.","foods like a robot|colours in a whisper|animals like a giant|toys like a pirate|fruits like a mouse|places like a duck|drinks like a singer|shapes like a sleepy bear|pets like an alien|games like a newsreader"],
 ["Freeze!","Everyone dance on the spot. Freeze @ when the sound stops!","like a statue|with jazz hands|like a tree|with a big grin|like a robot|like a star|with a silly face|like a penguin|with hands on your head|like a superhero"],
 ["Copy Me","Everyone copy %! Start with @, then invent two more moves.","a wink|a wave|a clap|a shoulder wiggle|a funny smile|a nod|a thumbs up|a little bow|a finger wiggle|a pretend yawn"],
 ["Imagine That!","Invent @. Tell us about it.","a new ice cream|a pet dragon|a flying shoe|a magic door|an underwater house|a silly hat|a new planet|a talking tree|a toy that cooks|a friendly monster"],
 ["Grown-Up Challenge","Grown-up, @! Kids, you’re the judges!","name five fruits in a robot voice|act like a dancing chicken|make three silly faces|sing about toast|pretend to be a washing machine|name four colours in a squeak|do a penguin dance|tell a joke to a sock|make three animal noises|pretend to eat a giant banana"],
 ["Believe in Yourself","@","animals|colours|foods|toys|fruits|things at home|foods you love|things outside|ways to travel|things with wheels"]
].flatMap(([title,pattern,list],type)=>list.split("|").map(item=>({title,type,line:pattern.replace("@",item)})));
studioSet(toyDeck,"kids");studioSet(toySurprises,"surprises");
const kidFaces=["Lion","Elephant","Zebra","Monkey","Penguin","Rabbit"],kidAges=["4–6","7–9","10–12"];
let kids,kAudio,kTimer;
const kidSafe=x=>String(x).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
function kBtn(action,label,cl=""){return '<button type="button" data-k="'+action+'" class="'+cl+'">'+label+'</button>'}
function kPic(x,y,w,h,src="box",cls=""){
 const [a,b]=src==="box"?[1627,967]:[1672,941];
 return '<span aria-hidden="true" class="kPic '+cls+'" style="aspect-ratio:'+w+'/'+h+';background-image:url(assets/'+src+'.png);background-size:'+a*100/w+'% '+b*100/h+'%;background-position:'+100*x/(a-w)+'% '+100*y/(b-h)+'%"></span>';
}
function kFace(i){return kPic([606,752,901][i%3],i<3?350:490,114,114,"box","face")}
function toyMusic(){
 if(!kAudio&&typeof Audio!=="undefined"){kAudio=new Audio("assets/toys.mp3");kAudio.loop=true;}
 if(!kAudio)return;
 kAudio.volume=mix7.game/140;
 if(musicScreen==="kids"&&kids.music&&!document.hidden&&!kids.pause&&!kids.frozen)kAudio.play().catch(()=>{});
 else kAudio.pause();
}
function openToys(){
 kids={phase:"menu",people:[],rounds:DEV.kids.rounds,special:DEV.kids.surprises,grown:DEV.kids.grown,clock:DEV.kids.timer,music:musicEnabled,sounds:sfxEnabled,index:0};
 showScreen("kids");paintKids();toyMusic();
}
function startKids(){
 const k=kids;
 k.people.forEach(p=>Object.assign(p,{stars:0,skills:{},tries:0}));
 Object.assign(k,{turn:0,stars:0,bag:shuffleArray([...toyDeck]),fun:[],pause:false,goal:Math.ceil(k.rounds*k.people.reduce((a,p)=>a+DEV.kids.targets[p.age],0)*.63)});
 nextKid();
}
function nextKid(){
 const k=kids;
 k.p=k.people[k.turn%k.people.length];k.s=null;k.golden=false;k.phase="ready";k.hint=0;k.frozen=false;paintKids();
}
function kidDraw(plain=false){
 const k=kids,p=k.p,round=Math.floor(k.turn/k.people.length);
 k.hint=0;k.count=0;k.frozen=false;k.remaining=0;k.phase="card";
 if(!k.bag.length)k.bag=shuffleArray([...toyDeck]);
 const special=!plain&&k.special&&(k.race?round%3===1:k.turn%3===1);
 if(special&&!k.fun.length)k.fun=shuffleArray(toySurprises.filter(s=>k.grown||s.type!==8));
 k.s=special?k.fun.pop():null;
 k.golden=!!(k.special&&!k.s&&!k.race&&!plain&&k.turn%7===4);
 k.card=k.s||k.bag.pop();k.target=k.s?1:DEV.kids.targets[p.age];
 if(k.s?.type===9)k.phase="choose";
 k.line=k.s?k.s.line.replace("%",()=>k.s.type===6?p.name:k.people.length>1?k.people[(k.turn+1)%k.people.length].name:"a grown-up"):"Name "+k.target+" "+k.card.topic+".";
 if(k.s?.type===5)k.phase="freeze";
 if(k.phase==="card")kidClock();paintKids();
}
function kidClock(){
 const k=kids;
 clearInterval(kTimer);
 k.remaining=k.phase==="dance"?4+Math.floor(Math.random()*5):k.clock?DEV.kids.seconds:0;
 if(!k.remaining)return;
 kTimer=setInterval(()=>{
  if(k.pause||document.hidden)return;
  if(k.phase==="dance"&&k.sounds&&!k.music)cueSound(k.remaining%2?"tap":"answer");
  if(--k.remaining<=0){
   clearInterval(kTimer);
   if(k.phase==="dance"){k.frozen=true;k.line="Freeze! Hold that pose.";k.phase="card";toyMusic()}
   else k.timeUp=true;
   if(k.sounds)cueSound("end");paintKids();
  }else setText("kClock",k.remaining+"s");
 },1000);
}
function finishKid(){
 const k=kids,p=k.p;clearInterval(kTimer);
 const extra=k.golden&&k.count===k.target?1:0;
 const earned=extra+(k.race?Math.round(DEV.kids.raceStars*k.count/k.target):k.s&&k.s.type!==9?k.count*DEV.kids.targets[p.age]:k.count);
 k.gain=earned;p.stars+=earned;k.stars+=earned;p.tries++;
 if(k.count){const tag=k.s?.title||k.card.theme;p.skills[tag]=(p.skills[tag]||0)+1}
 if(earned)sparks(false);
 k.phase="reward";k.timeUp=k.frozen=false;toyMusic();if(k.sounds)cueSound(earned?"target":"tap");paintKids();
}
function kidAct(raw){
 const [a,v]=raw.split("-"),k=kids,n=Number(v);
 if(k.sounds)cueSound("tap");
 if(a==="exit"){clearInterval(kTimer);showScreen("screenWelcome");toyMusic();kids=null;return}
 if(a==="pause")return openPause();
 if(a==="home")return askHome();
 if(a==="menu"){clearInterval(kTimer);k.pause=k.frozen=k.timeUp=false;k.phase="menu";toyMusic()}
 if(a==="rules")return openBook("kids");
 if(["options","size"].includes(a))k.phase=a;
 if(a==="game"){k.race=!!n;k.phase="size"}
 if(a==="num"){k.people=Array.from({length:n},(_,i)=>({name:"",age:0,face:i%6}));k.index=0;k.phase="name"}
 if(a==="face"||a==="age")k.people[k.index][a]=n;
 if(a==="prevEdit")k.phase="name";
 if(a==="prev"){if(k.index)k.index--;else k.phase="size"}
 if(a==="next"){
  const p=k.people[k.index];p.name=p.name.trim()||"Player "+(k.index+1);
  if(k.index<k.people.length-1)k.index++;else k.phase="brief";
 }
 if(a==="set"){
  k[v]=!k[v];
  if(v==="music"||v==="sounds"){
    musicEnabled=k.music;sfxEnabled=k.sounds;restoredAudio=null;applyPartyAudio(true);savePartyPrefs();
  }else toyMusic();
 }
 if(a==="length")k.rounds=n;
 if(a==="start")return startKids();
 if(a==="deal"||a==="swap"){clearInterval(kTimer);k.timeUp=k.frozen=false;toyMusic();return kidDraw(a==="swap")}
 if(a==="dance"){k.phase="dance";kidClock();toyMusic()}
 if(a==="pick"){k.phase="card";k.target=n;k.line="Name "+n+" "+k.s.line+".";kidClock()}
 if(a==="help")k.hint=(k.hint+1)%3;
 if(a==="add"){
  k.count=Math.min(k.target,k.count+1);
  if(k.sounds)cueSound(["tap","answer","bonus","target","win"][Math.min(4,k.count)]);
  if(k.s&&k.s.type!==9)return finishKid();
 }
 if(a==="undo")k.count=Math.max(0,k.count-1);
 if(a==="finish")return finishKid();
 if(a==="advance"){
  k.turn++;
  if(k.turn<k.rounds*k.people.length&&(k.race||k.stars<k.goal))return nextKid();
  k.phase="end";sparks(true);if(k.sounds)cueSound("win");
 }
 paintKids();
}
function kidAward(p){
 const best=Object.keys(p.skills).sort((a,b)=>p.skills[b]-p.skills[a])[0];
 return ({"Team Up":"Team Star","Animal Kingdom":"Animal Expert","Believe in Yourself":"Brave Explorer","Grown-Up Challenge":"Super Judge","Act It Out":"Drama Star"})[best]||(best?best+" Star":"Adventure Buddy");
}
function kidsRules(){return (
  "<p><b>1 · Grown-ups hold the phone</b><br>Choose a name, animal and age for each child. Read the card aloud.</p>"+
  "<p><b>2 · Take turns</b><br>Tap Correct answer once for each different answer. Hints and swaps are free.</p>"+
  "<p><b>3 · Collect stars</b><br>Play Together to reach the Moon as a team. In Friendly Competition, everyone gets equal turns. Most stars wins. Tied players share the win.</p>"+
  '<h3>Meet the cards</h3>'+
  "<p><b>Naming</b><br>Ask for examples, like animals on a farm.</p><p><b>Surprise</b><br>Follow the task together. If a grown-up plays, the children judge!</p><p><b>Golden Star</b><br>Finish this team card for an extra star.</p>");}
function paintKids(){
 const k=kids,B=kBtn,E=kidSafe,p=k.p,who=p?E(p.name):"",s=k.s;
 const stage=k.phase,root=getElement("kids");
 const title=x=>'<h2>'+x+'</h2>',picture=kPic(97,449,454,340,"farm","barn");
 const badge=p?kFace(p.face)+title(who+"’s turn"):"";
 const meter='<progress max="'+k.goal+'" value="'+k.stars+'"></progress>';
 const round=Math.floor(k.turn/k.people.length)+1;
 let html="",back=B("menu","Back","quiet");
 switch(stage){
 case "menu":
  back=B("exit","‹ Home","quiet");html=kPic(9,100,515,330,"box","logo")+'<h1 class="kidHidden">Just for Kids</h1>'+B("game-0","Play Together")+B("game-1","Friendly Competition")+B("rules","How to Play","quiet")+B("options","Grown-Up Settings","quiet")+kPic(8,819,520,142);break;

 case "options":html=title("Grown-Up Settings")+"<small>Music and sound switches apply to all games.</small>"+["special","grown","clock","music","sounds"].map((x,i)=>B("set-"+x,["Surprise cards","Grown-up challenges",DEV.kids.seconds+"-second timer","Music","Sound effects"][i]+" · "+(k[x]?"On":"Off"),k[x]?"":"quiet")).join("")+"<b>Turns each</b><div>"+[...new Set([3,5,8,DEV.kids.rounds])].sort((a,b)=>a-b).map(x=>B("length-"+x,x,k.rounds===x?"":"quiet")).join("")+"</div>"+B("menu","Done");break;
 case "size":html=title("How many children?")+'<div class="grid">'+Array.from({length:12},(_,i)=>B("num-"+(i+1),i+1)).join("")+'</div><p>Grown-ups hold the phone.</p>';break;
 case "name":{
  const child=k.people[k.index];back=B("prev","Back","quiet");
  html=title("Who’s playing?")+'<label>Player '+(k.index+1)+' of '+k.people.length+'<input id="kidName" maxlength="18" placeholder="First name or nickname" value="'+E(child.name)+'"></label><div class="grid">'+kidFaces.map((f,i)=>B("face-"+i,kFace(i)+'<span class="kidHidden">'+f+'</span>',child.face===i?"selected":"quiet")).join("")+'</div><b>Age group</b><div>'+kidAges.map((v,i)=>B("age-"+i,v,child.age===i?"":"quiet")).join("")+'</div>'+B("next","Next");break}
 case "brief":html=title(k.race?"Friendly Competition":"Play Together")+kPic(575,166,506,270,"moon")+"<p>"+(k.race?"Each turn earns up to "+DEV.kids.raceStars+" stars. Most stars wins!":"Collect stars together to land the rocket on the moon!")+"</p>"+B("start","Let’s play!");back=B("prevEdit","Edit players","quiet");break;
 case "ready":html=badge+"<p>Round "+round+" of "+k.rounds+"</p>"+B("deal","Let’s go!");break;
 case "choose":html=badge+title(s.title)+"<p>How many "+E(s.line)+" can you name?</p>"+[p.age+2,p.age+4].map(x=>B("pick-"+x,"I can name "+x+"!")).join("")+"<small>Every answer counts.</small>";break;
 case "dance":case "freeze":case "card":{
  const task=s&&s.type!==9;
  html=badge+(s?.type===8?kPic(10,162,533,253,"moon"):k.card.topic==="animals that live on a farm"?picture:"")+'<b class="kLabel">'+E(k.golden?"Golden Star · Finish for a bonus star":s?.title||k.card.theme)+'</b>'+title(stage==="dance"?"Dance!":E(k.line))+(k.remaining?'<b id="kClock">'+k.remaining+'s</b>':k.timeUp?"<b>Time’s up! Count the answers.</b>":"");
  if(stage==="dance")break;
  if(stage==="freeze"){html+=B("dance","Start dancing");break}
  if(task)html+=(s.type===8?"<p>Kids, you’re the judges!</p>":"")+B("add","We did it!","yes");
  else{
   html+='<div class="kStars" aria-live="polite">'+"★".repeat(k.count)+"☆".repeat(k.target-k.count)+'</div>'+ (k.count===k.target?B("finish","Great job!","yes"):B("add","Correct answer","yes"));
   if(k.hint)html+='<p class="hint">'+E(k.hint===1?k.card.hint||"Think about things you see every day.":k.card.examples||"Take turns giving clues.")+'</p>';
   html+='<div>'+B("help",["Hint","Examples","Hide"][k.hint],"quiet")+B("undo","Undo","quiet")+'</div>';
  }
  html+='<div>'+B("swap","Swap card","quiet")+B("finish",k.count?"Finish turn":"Skip","quiet")+"</div>";break}
 case "reward":html=title(k.gain?"Well done, "+who+"!":"Good try, "+who+"!")+'<strong class="kStars">+'+k.gain+' ★</strong>'+(k.race?"<p>"+who+" · "+p.stars+" stars</p>":'<div class="journey" style="--pct:'+Math.min(100,k.stars/k.goal*100)+'%"><i>🚀</i></div>'+meter+"<b>"+k.stars+" / "+k.goal+" stars</b>")+B("advance",(!k.race&&k.stars>=k.goal)||k.turn+1>=k.rounds*k.people.length?"See awards":"Next player");break;
 case "end":{
  const high=Math.max(...k.people.map(x=>x.stars));
  html=title(k.race?k.people.filter(x=>x.stars===high).map(x=>E(x.name)).join(" & ")+" win"+(k.people.filter(x=>x.stars===high).length===1?"s!":"!"):k.stars>=k.goal?"We made it!":"Our team · "+k.stars+" ★")+kPic(1138,147,515,255,"moon")+k.people.map(x=>'<div class="award">'+kFace(x.face)+'<b>'+E(x.name)+' · '+E(kidAward(x))+(k.race?" · "+x.stars+" ★":"")+'</b></div>').join("")+B("start","Play again")+B("menu","Change game settings","quiet")+B("exit","Home","quiet");break}
 }
 if(["ready","choose","freeze","card","dance","reward"].includes(stage)&&!k.pause)back='<header class="bo-nav">'+B("home","Home","quiet")+'<strong>Just for Kids</strong>'+B("pause","Pause","quiet")+'<button type="button" class="help72 quiet" aria-label="Help with this turn">?</button></header>';
 if(stage==="end")back="";
 root.dataset.stage=stage;
 const focusAction=document.activeElement?.dataset?.k;
 root.innerHTML=(stage==='rules'&&motionOK()?'<article class="learnMotion">':'<article>')+back+html+'</article>';
 if(focusAction&&root.querySelector){
   const same=root.querySelector('[data-k="'+focusAction+'"]');
   const first=root.querySelector('button:not(.quiet)');
   (same||first)?.focus?.({preventScroll:true});
 }
 const input=getElement("kidName");if(input)input.oninput=()=>k.people[k.index].name=input.value;
 if(!["card","name"].includes(stage))window.scrollTo(0,0);
}

"use strict";
let connection=null;
function publicFrame(){
 const read=id=>getElement(id)?.textContent||"";
 const frame=(top,title,detail="",foot="",extra={})=>({top,title,detail,foot,...extra});
 if(pauseState||kids?.pause||performanceRun?.paused&&musicScreen==="screenImprov")return frame("Bet On It!","Paused");
 if(musicScreen==="kids"&&kids){
  const k=kids,p=k.p;
  const extra={toy:true,face:p?.face,progress:p&&!k.race?k.stars+" / "+k.goal+" ★":""};
  const name=p?.name+"’s turn";
  if(["card","dance","freeze","choose"].includes(k.phase)){
   const what=k.phase==="choose"?"How many "+k.line+" can you name?":k.phase==="dance"?"Dance!":k.line;
   return frame(name,what,k.golden?"Golden Star":k.s?.title||k.card.theme,k.remaining?k.remaining+"s":"",{...extra,farm:k.card.topic==="animals that live on a farm",stars:k.s&&k.s.type!==9?"":"★".repeat(k.count)+"☆".repeat(k.target-k.count)});
  }
  if(k.phase==="ready")return frame(name,"Get ready!","","",extra);
  if(k.phase==="reward")return frame(p.name,k.gain?"+"+k.gain+" stars":"Good try!","",k.race?p.stars+" ★":"",extra);
  if(k.phase==="end")return frame("Our team",readKidsEnd(k),k.people.map(x=>x.name+" · "+kidAward(x)+(k.race?" "+x.stars+" ★":"")).join("   ·   "),"",{toy:true,win:true});
  return frame("Just for Kids","Big fun for little legends!","Your grown-up is setting up the game.","",{toy:true});
 }
 const scores=()=>players.map((p,i)=>({name:seatName(i),score:p.score})).sort((a,b)=>b.score-a.score).map(p=>p.name+" · "+p.score).join("     ");
 switch(musicScreen){
 case "screenPlay":
  if(auction)return frame(auction.left?"WHO’S BIDDING?":"BIDS CLOSED",read("categoryDisplay"),auction.left?"Call out your bids":"Who bid highest?",auction.left+"s");
  if(classicCallout)return frame(read("stageName"),read("stageCategory"),read("stageTerms"),read("stageBeat"));
  if(getElement("bidTarget")?.offsetHeight)return frame("Classic · "+read("bidName"),currentCard?.category||"Choose a bid","Bid · "+(getElement("bidTarget").value||"…"));
  if(!getElement("scoreboardPanel")?.hidden&&getElement("scoreboardPanel")?.offsetHeight)return frame("Classic","Scores",scores());
  return frame("Classic · "+read("roundDisplay"),currentCard?.category||"Pick a difficulty",challengeActive?read("challengePlayerName")+" · Name "+promisedAnswers:currentCard?"Bid aloud":"",challengeActive?read("timerDisplay")+"    "+(liveRound?.count||0)+" answers":"");
 case "screenCelebration":return frame("Classic",read("winnerName"),scores(),"",{win:true});
 case "screenTiebreak":return frame("Tiebreaker · "+read("tieWho"),read("tieTask")||"Get ready",read("tieClock"),read("tieCount"));
 case "screenChallengeCards":{
  if(challengeFinished)return frame("Final scores",read("ccWinner"),scores(),"",{win:true});
  const t=beatTurn;
  if(!t)break;
  const r=roles(t),who=r.player+"’s turn"+(r.solo?"":" · "+r.judge+(r.group?" records the vote":" judges"));
  if(t.phase==="pass")return frame("Beat the Bet",who,"Pass the phone to "+r.judge);
  if(t.phase==="result")return frame(read("beatOutcome"),r.player+"  "+read("beatDelta"),read("beatNext"),read("beatTotal"));
  if(t.phase==="bet")return frame(who,t.wild?"Wild card":"Name "+t.base+" in "+challengeModeDuration+"s",read("passReady")+"     "+read("raiseBet"),t.modifier);
  if(t.phase==="locked")return frame(who,read("passBeat"),read("betLead"));
  return frame(who,t.wild?t.card.memory||t.card.secret?"Watch the host":t.card.task:t.card.category,read("ccType"),read("ccTime")+(t.wild?"":" · "+t.count+" / "+t.target));
 }
 case "screenSwipe":return frame("Quickfire",read("swipeCardContent"),read("qLevel"),read("swipeTimerDisplay"));
 case "screenImprov":{
  const r=performanceRun;if(!r)break;
  const privateCard=r.card.secret||r.card.type==="Press Conference";
  return frame(r.lead+" · "+r.card.type,r.phase==="play"&&!privateCard?read("actTitle"):r.phase==="ready"?"Get ready":privateCard?"Can you guess?":r.card.type,read("actRoles")+" "+read("actPartner"),read("actTime")+"  "+read("actStyle"));
 }
 }
 return frame("Bet On It!","Ready to play?","Choose a game on the phone.");
}
function readKidsEnd(k){return k.race?"Top score · "+Math.max(...k.people.map(p=>p.stars)):k.stars>=k.goal?"We made it!":k.stars+" team stars"}
function showPublic(f){
 const e=kidSafe,out=getElement("tvStage");
 const face=Number.isInteger(f.face)&&f.face>=0&&f.face<6?kFace(f.face):"";
 const pic=f.farm?kPic(75,368,490,423,"farm","tvPic"):f.win&&f.toy?kPic(1138,147,515,255,"moon","tvPic"):"";
 out.className=(f.toy?"toyTV ":"")+(f.win?"winTV":"");
 out.innerHTML='<header>'+face+e(f.top)+'<b>'+e(f.progress||"")+'</b></header><article>'+pic+'<div><p>'+e(f.detail)+'</p><h1>'+e(f.title)+'</h1><strong>'+e(f.stars||f.foot)+'</strong>'+(f.stars?'<b>'+e(f.foot)+'</b>':'')+'</div></article>';
 if(f.win&&!connection.won){sparks(true);cueSound("win");}
 if(f.stars&&connection.stars&&f.stars!==connection.stars)cueSound("answer");
 connection.won=f.win;connection.stars=f.stars;
}
function roomStatus(msg){setText("roomStatus",msg);setText("roomLink",msg+" · Disconnect")}
function disconnectRoom(){
 const c=connection;connection=null;
 if(c){clearInterval(c.tick);clearTimeout(c.retry);if(c.sock.readyState===1)c.sock.send('{"leave":true}');c.sock.close()}
 getElement("roomLink").hidden=true;
 if(musicScreen==="tv")showScreen("screenWelcome");
}
function connectRoom(role,code){
 disconnectRoom();
 const c=connection={role,code,attempts:0};
 if(role==="tv"){showScreen("tv");setText("tvStage","Opening a room…")}
 function connect(){
  if(connection!==c)return;
  const url=new URL("/room",location.href);url.protocol=location.protocol==="https:"?"wss:":"ws:";
  let ws;
  try{ws=c.sock=new WebSocket(url)}catch{connection=null;showScreen("screenWelcome");GFail();return}
  function GFail(){getElement("connectPanel").hidden=false;roomStatus("Open the connected server in a browser that supports WebSockets.")}
  const timeout=setTimeout(()=>{if(ws.readyState===0)ws.close()},8500);
  ws.onopen=()=>ws.send(JSON.stringify(c.code?{role,code:c.code,key:c.key}:{create:true}));
  ws.onmessage=ev=>{
   if(connection!==c)return;
   const m=JSON.parse(ev.data);
   if(m.error||m.ended){disconnectRoom();getElement("connectPanel").hidden=false;roomStatus(m.error||"Room closed.");return}
   if(m.code){
    c.key=m.key;c.code=m.code;c.attempts=0;
    if(role==="tv"){
     const out=getElement("tvStage");out.className="";
     out.innerHTML='<article><img alt="Scan to join" src="data:image/svg+xml;charset=utf-8,'+encodeURIComponent(m.svg)+'"><div><p>Scan with your phone or enter this code</p><h1>'+kidSafe(m.code)+'</h1><p>'+kidSafe(m.url)+'</p></div></article>';
    }else{
     getElement("roomLink").hidden=false;getElement("connectPanel").hidden=true;roomStatus("Waiting for TV");
     clearInterval(c.tick);let last="";
     c.tick=setInterval(()=>{
      if(ws.readyState!==1)return;
      const payload=JSON.stringify({frame:publicFrame()});
      if(payload!==last){ws.send(payload);last=payload}
     },180);
    }
   }
   if(m.connected!==undefined){
    if(role==="host")roomStatus(m.connected?"TV linked":"Waiting for TV");
    else if(!m.connected)setText("tvStage","Reconnecting to the phone…");
   }
   if(role==="tv"&&m.frame)showPublic(m.frame);
  };
  ws.onclose=()=>{
   clearTimeout(timeout);
   if(connection!==c)return;
   clearInterval(c.tick);
   if(c.key&&c.attempts++<12){
    if(role==="tv")setText("tvStage","Reconnecting…");else roomStatus("Reconnecting");
    c.retry=setTimeout(connect,2000);
   }else{
    disconnectRoom();getElement("connectPanel").hidden=false;roomStatus("Pairing needs the connected server. Open its address on both devices.");
   }
  };
 }
 connect();
}
function installLivingRoom(){
 const G=getElement;
 G("kids").onclick=e=>{const b=e.target.closest("[data-k]");if(b)kidAct(b.dataset.k)};
 G("openKids").onclick=()=>chooseMode("kids");
 G("connectTV").onclick=()=>{G("connectPanel").hidden=!G("connectPanel").hidden;if(!G("connectPanel").hidden)G("startTV").focus()};
 G("startTV").onclick=()=>{primeCues();connectRoom("tv")};
 G("tvClose").onclick=G("roomLink").onclick=disconnectRoom;
 G("joinTV").onclick=()=>{const code=G("roomNumber").value.trim();if(/^\d{6}$/.test(code))connectRoom("host",code);else roomStatus("Enter all six digits.")};
 if(typeof location==="undefined"||!document.addEventListener)return;
 document.addEventListener("visibilitychange",()=>{if(kids)toyMusic()});
 const match=location.hash.match(/^#join=(\d{6})$/);
 if(match){history.replaceState(null,"",location.pathname);connectRoom("host",match[1])}
 document.addEventListener("keydown",e=>{
  const d=["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].indexOf(e.key);
  if(d<0||e.defaultPrevented||/INPUT|TEXTAREA/.test(e.target.tagName))return;
  e.preventDefault();
  const region=document.activeElement?.closest?.("dialog[open]")||document.querySelector("dialog[open]")||document;
  const list=[...region.querySelectorAll('button:not(:disabled),input,[tabindex="0"]')].filter(el=>el.getClientRects().length);
  const active=document.activeElement;
  if(!list.includes(active))return list[0]?.focus();
  function centre(el){const b=el.getBoundingClientRect();return [b.left+b.width/2,b.top+b.height/2]}
  const origin=centre(active),axis=d<2?0:1;
  const ranked=list.map(el=>{const delta=centre(el).map((x,i)=>x-origin[i]);const ahead=delta[axis]*(d%2?1:-1);return [el,ahead>2?ahead+2*Math.abs(delta[1-axis]):Infinity]}).sort((a,b)=>a[1]-b[1]);
  if(ranked[0][1]<Infinity)ranked[0][0].focus();
 });
}

"use strict";
// BET ON IT! — deck filters and game engine
const DIFFICULTIES = ["Easy","Medium","Hard","Extreme"];
const LEVEL_COLOURS = {Easy:DEV.appearance.easy,Medium:DEV.appearance.medium,Hard:DEV.appearance.hard,Extreme:DEV.appearance.extreme};
const ALL_CATEGORIES = {};
const THEMES = [...CATEGORIES,...ADULT];
for (const pack of THEMES) {
  ALL_CATEGORIES[pack.name] = STUDIO?studioRows("topics").filter(c=>STUDIO.cards.packs[c.pack].theme===pack.name).map(c=>({...c,category:c.title,theme:pack.name,icon:pack.icon,colour:pack.colour})):DIFFICULTIES.flatMap(difficulty =>
    pack.cards[difficulty].map(category=>({category,theme:pack.name,difficulty,icon:pack.icon,colour:pack.colour}))
  );
}
const TOTAL_CATEGORY_CARDS = Object.values(ALL_CATEGORIES).flat().length;
const CHALLENGE_CARDS = CHALLENGES;
const deckSettings = {
  classic:{adult:false,extreme:false},
  swipe:{adult:false,extreme:false},
  challenge:{extreme:false,adult:false}
};
function packsFor(mode) {
  return deckSettings[mode].adult ? THEMES : CATEGORIES;
}
function levelsFor(mode) {
  return deckSettings[mode].extreme ? DIFFICULTIES : DIFFICULTIES.slice(0,3);
}
function cardsFor(mode,theme="ALL") {
  const picks=deckSettings[mode].packs;
  return packsFor(mode).filter(p=>(!picks||picks.has(p.name))&&(theme==="ALL"||p.name===theme))
    .flatMap(p=>ALL_CATEGORIES[p.name]).filter(c=>(!c.modes||c.modes.includes(mode))&&(deckSettings[mode].extreme || c.difficulty!=="Extreme"));
}
const AVATARS = [
  "assets/1798242549536.png",
  "assets/1798242554060.png",
  "assets/1798242595102.png",
  "assets/1798242603893.png",
  "assets/1798242610268.png",
  "assets/1798242616107.png"
];

/* =========================================================
   GAME STATE
   ========================================================= */

let players = [];
let gameMode = "solo";
let activePlayMode = "classic";

let duration = 30;
let selectedThemes = ["ALL"];


let deck = [];
let currentCard = null;
let roundNum = 1;

let timeLeft = 30;
let timerInterval = null;
let timerRunning = false;
let timerDeadline = 0;



let selectedPlayerIndex = -1;

let challengeActive = false;
let cardRevealed = false;

let modalConfirmAction = null;
let toastTimeout = null;

let musicEnabled = DEV.audio.music;
let sfxEnabled = DEV.audio.effects;

/* Swipe state */

let swipeDeck = [];
let swipeCurrentCard = null;

let swipeTurnComplete = false;

let swipeDuration = 30;
let swipeTimeLeft = 30;
let swipeTimerInterval = null;
let swipeTimerRunning = false;
let swipeTimerDeadline = 0;
let swipePointerStartX = 0;
let swipePointerStartY = 0;

/* Challenge Cards state */


let challengeCurrentCard = null;
let challengeCardIndex = 0;
let challengeModeDuration = 45;
let challengeModeTimeLeft = 45;
let challengeModeTimer = null;
let challengeModeRunning = false;
let challengeModeDeadline = 0;
let challengeModeScore = 0;

let challengeCardJudged = false;

/* =========================================================
   PLAYER CREATION
   ========================================================= */

function createPlayer(name) {
  const avatarIndex = players.length % AVATARS.length;

  return {
    name,
    score: 0,
    avatar: AVATARS[avatarIndex]
  };
}

players = [createPlayer("Player 1")];

/* =========================================================
   DOM HELPERS
   ========================================================= */

function getElement(id) {
  return document.getElementById(id);
}

function firstElement(...ids) {
  for (const id of ids) {
    const element = getElement(id);
    if (element) return element;
  }
  return null;
}

function showElement(id) {
  const element = getElement(id);
  if (element) element.style.display = "";
}

function hideElement(id) {
  const element = getElement(id);
  if (element) element.style.display = "none";
}

function setText(id, value) {
  const element = getElement(id);
  if (element) element.textContent = value;
}

function setHTML(id, value) {
  const element = getElement(id);
  if (element) element.innerHTML = value;
}

function setButtonDisabled(id, disabled) {
  const button = getElement(id);
  if (button) button.disabled = Boolean(disabled);
}

function bindClick(id, handler) {
  const element = getElement(id);
  if (!element || element.dataset.gameBound === "true") return;

  element.addEventListener("click", handler);
  element.dataset.gameBound = "true";
}

function showScreen(screenId) {
  if(screenId!=="screenPlay")cancelReveal();
  if(screenId===setupScreen&&setupDraft?.page<3)tour=null;
  clearStep();
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  if(notice?.open)notice.close();
  if(screenId==="screenWelcome"){
    setupRun=null;
    setupDraft=null;
  }
  if(["screenPlay","screenSwipe","screenChallengeCards"].includes(screenId))setupRun=null;
  const target = getElement(screenId);

  if (target) {
    target.classList.add("active");
    if(screenId==="screenPlayers")setText("playersContinueBtn","Start Beat the Bet →");
    musicScreen=screenId;
    syncWake();
    refreshMusic();
    window.scrollTo({ top: 0, behavior: "instant" });
    if (screenId==="screenWelcome") syncPartyAudio();
  } else {
    console.warn("BET ON IT!: screen not found:", screenId);
  }

  updateClassicDiscardButton();
}

/* =========================================================
   SOUND
   ========================================================= */

function playSound(name) {
  if(name==="success"||name==="fail")return resultSound(name==="success");
  if(name==="timeUp")pulseDevice(55);
  if (!sfxEnabled) return;

  try {
    const fallback={card:"reveal",cardFlip:"reveal",timeUp:"end",tick:"clock",timerStart:"go",success:"target",fail:"miss",victory:"win",bid:"call",discard:"undo",keep:"answer"};
    if(activeSkin==="pixel")return cueSound(({select:"select",start:"start",challenge:"call",pause:"pause",discard:"discard",pass:"undo"})[name]||fallback[name]);
    if (!window.Sound) return cueSound(fallback[name]);

    const soundMap = {
      select: "click",
      card: "cardFlip",
      cardFlip: "cardFlip",
      discard: "cardDiscard",
      keep: "cardAccept",
      bid: "bid",
      pass: "pass",
      challenge: "raiseBid",
      timerStart: "startGame",
      tick: "timerTick",
      timeUp: "timerEnd",
      pause: "click",
      success: "success",
      fail: "failure",
      victory: "celebration",
      start: "startGame"
    };

    const method = soundMap[name] || name;

    if (typeof window.Sound[method] === "function") {
      window.Sound[method]();
    }else cueSound(fallback[name]);
  } catch (error) {
    console.warn("Sound playback unavailable:", error);
  }
}

function stopMusic(){fadeMusic();}
function startMusic(){refreshMusic();}

function updateAudioButtons() {
  syncCueBus();
  refreshMusic();
  syncPartyAudio();

}

/* =========================================================
   TOAST AND MODAL
   ========================================================= */

function showToast(message) {
  const toast = getElement("toastMessage");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimeout);

  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}

function openModal(title, message, confirmText, action, icon = "!") {
  setText("modalTitle", title);
  setText("modalMessage", message);
  setText("modalConfirmBtn", confirmText || "CONFIRM");
  setText("modalIcon", icon);

  modalConfirmAction = typeof action === "function" ? action : null;

  const confirmButton = getElement("modalConfirmBtn");
  const cancelButton = getElement("modalCancelBtn");

  if (confirmButton) {
    confirmButton.onclick = confirmModal;
  }

  if (cancelButton) {
    cancelButton.onclick = closeModal;
  }

  getElement("gameModal")?.classList.add("show");
}

function closeModal() {
  getElement("gameModal")?.classList.remove("show");
  modalConfirmAction = null;
}

function confirmModal() {
  const action = modalConfirmAction;
  closeModal();

  if (action) action();
}

/* =========================================================
   PLAYER SETUP
   ========================================================= */

/* =========================================================
   PLAYER SETUP
   ========================================================= */

function setGameMode(mode) {
  gameMode = mode === "group" ? "group" : "solo";

  getElement("modeSoloBtn")?.classList.toggle("selected", gameMode === "solo");
  getElement("modeGroupBtn")?.classList.toggle("selected", gameMode === "group");

  const countSection = getElement("playerCountSection");
  if (countSection) {
    countSection.style.display = gameMode === "group" ? "" : "none";
  }

  if (gameMode === "solo") {
    players = [players[0] || createPlayer("Player 1")];
  } else {
    while (players.length < 2) {
      players.push(createPlayer("Player " + (players.length + 1)));
    }
  }

  renderPlayerSetup();
}

function setPlayerCount(count) {
  const total = Math.max(2, Math.min(12, Number(count) || 2));

  while (players.length < total) {
    players.push(createPlayer("Player " + (players.length + 1)));
  }

  players = players.slice(0, total);
  renderPlayerSetup();
}

function renderPlayerSetup(id="playerSetupList",roster=players) {
  const list = getElement(id);
  if (!list) return;

  list.innerHTML = "";

  assignColours(roster);
  roster.forEach((player, index) => {
    const row = document.createElement("div");
    row.className = "player-setup-item";tint49(row,player);
     player.avatar = player.avatar || AVATARS[index % AVATARS.length];

const avatar = document.createElement("img");
avatar.className = "player-setup-avatar";
avatar.src = player.avatar;
avatar.alt = "";
const cycle=document.createElement("button");
cycle.type="button";
cycle.className="cycle-avatar";
cycle.setAttribute("aria-label", "Change avatar and colour for player "+(index+1));
cycle.appendChild(avatar);
cycle.addEventListener("click",()=>{
  if(id==="cpRoster")return editSeat(roster,index);
  player.avatar=AVATARS[(AVATARS.indexOf(player.avatar)+1)%AVATARS.length];
  avatar.src=player.avatar;
  playSound("select");
});
row.appendChild(cycle);

    const label = document.createElement("label");
    label.className = "player-setup-name";
    label.textContent = id==="cpRoster"||gameMode === "group"
      ? "PLAYER / TEAM " + (index + 1)
      : "YOUR NAME";

    const input = document.createElement("input");
    input.type = "text";
    input.className = "player-name-field";
    input.maxLength = 20;
    input.value = player.name;
    input.placeholder = "Enter a name...";
    if(id==="cpRoster")input.addEventListener("focus",()=>{
      if(input.value==="Player "+(index+1))input.select();
    });
    input.setAttribute("aria-label", label.textContent);

    input.addEventListener("input", () => {
      player.name = input.value;
    });

    label.appendChild(input);
    row.appendChild(label);
    list.appendChild(row);
  });

  if(id==="cpRoster")return;
  setText(
    "playerCount",
    players.length + (players.length === 1 ? " PLAYER" : " PLAYERS / TEAMS")
  );

    document.querySelectorAll(".player-count-btn").forEach(button => {
    button.classList.toggle(
      "selected",
      Number(button.dataset.playerCount) === players.length
    );
  });
}



/* =========================================================
   SIMPLE CLASSIC CATEGORY SETUP
   ========================================================= */

function categoryKey(card) {
  return card.theme + "::" + card.category;
}

// Special cards modify one reveal. Keep base timer settings intact.
const specialCards = [
  {id:"fast",name:"⚡ HALF TIME",rule:"You get half the normal time. Check the clock before bidding."},
  {id:"double",name:"×2 DOUBLE DOWN",rule:"Meet your bid to double the card’s points. Miss it and lose the usual amount."},
  {id:"extra",name:"TIME BONUS",rule:"You get "+DEV.classic.bonusSeconds+" extra seconds. Bid with the longer clock in mind."},
  {id:"team",name:"★ TAG TEAM",group:true,rule:"The highest bidder picks a helper. Take turns answering. Only the bidder scores."},
  {id:"risk",name:"DOUBLE OR NOTHING",rule:"Double the reward or double the loss. The bonus stays the same."},
  {id:"lock",name:"ONE SHOT",rule:"Everyone bids once. Highest bid plays. First bid wins a tie. Miss and score zero."},
  {id:"ban",name:"FORBIDDEN WORD",group:true,rule:"After bidding, the group bans one word. Say it and score zero."},
  {id:"sudden",name:"SUDDEN DEATH",rule:"An invalid or repeated answer ends the attempt. Tap Mistake to stop and lose the bid."},
  {id:"blind",name:"BLIND BID",rule:"Bid using only the category and difficulty. The topic appears when the bid is locked."},
  {id:"steal",group:true,name:"STEAL",rule:"If the bidder misses, the next player can try the same target. They earn the card points on a hit and lose nothing on a miss."},
  {id:"duel",group:true,name:"HEAD TO HEAD",rule:"The highest bidder plays first, then the next player tries the same card. Most answers wins the card points. Ties score zero."}
];
let classicChance = 25;
let classicSpecial = null;

let specialBidPending=false;
let specialTarget = 0;
let specialNote = "";

function rollSpecial(swipe) {
  if (swipe || Math.random()*100 >= classicChance) return null;
  const pool=specialCards.filter(s=>DEV.classic.modifiers.includes(s.id)).filter(s=>(s.id!=="team"||players.length>=3)&&(players.length>1||!s.group)&&(automaticClassic()||!["steal","duel","blind"].includes(s.id)));
  return pool[Math.floor(Math.random()*pool.length)]||null;
}

function roundSeconds(base, special) {
  return special?.id === "fast" ? Math.ceil(base/2) : special?.id==="extra"?base+DEV.classic.bonusSeconds:base;
}

function specialBanner(s) {
  if (!s) return "";
  const rule=specialText(s);
  return `<div class="special-banner" role="status"><strong>${s.name}</strong>${rule}</div>`;
}

function specialSetup(panel) {
  const s = classicSpecial;
  function pick(prompt, exclude, done) {
    const clock=exclude<0&&players.length>1&&!revealState?.bidChosen;
    panel.innerHTML = specialBanner(s)+(clock?bidBanner():'<h2 id="specialQuestion"></h2>')+'<div class="player-turn-choices" id="specialChoices"></div>';
    if(!clock)setText("specialQuestion",prompt);
    teach("special","playerTurnPanel",prompt,exclude<0?"Ask for bids, then tap the highest bidder.":"Tap one name.");
    players.forEach((p,i)=>{
      if (i===exclude) return;
      const b=document.createElement("button");
      b.type="button";
      b.className="primary-btn player-turn-btn";
      b.textContent=seatName(i);tint49(b,p);
      if(b.prepend){const face=document.createElement("img");face.className="pick49";face.alt="";face.src=p.avatar;b.prepend(face)}
      b.addEventListener("click",()=>done(i));
      getElement("specialChoices").appendChild(b);
    });
  }
  function ask(prompt, word, done) {
    panel.innerHTML = specialBanner(s)+`
      <label class="section-label" for="specialValue" id="specialQuestion"></label>
      <input id="specialValue" autocomplete="off" ${word?'type="text" maxlength="30"':'type="number" inputmode="numeric" min="1" step="1"'}>
      <button type="button" class="primary-btn" id="specialSubmit">LOCK IN</button>`;
    setText("specialQuestion",prompt);
    teach("special","playerTurnPanel",prompt,word?"Type the word they must avoid, then tap Lock In.":"Enter one number, then tap Lock In.");
    const input=getElement("specialValue");
    const button=getElement("specialSubmit");
    button.addEventListener("click",()=>{
      if(button.disabled) return;
      const value=input.value.trim();
      if (word ? !value : !/^\d+$/.test(value) || !Number.isSafeInteger(Number(value)) || Number(value)<1) {
        showToast(word?"ENTER A FORBIDDEN WORD":"ENTER A POSITIVE WHOLE NUMBER");
        return;
      }
      button.disabled=true;
      done(word?value:Number(value));
    });
    input.addEventListener("keydown",e=>{
      if(e.key==="Enter"){e.preventDefault();button.click();}
    });
  }
  if (s.id==="lock") {
    let winner=-1, best=0;
    function bid(i) {
      ask(seatName(i)+" — enter your only bid",false,n=>{
        if(winner<0 || n>best){winner=i;best=n;}
        specialBidPending=i+1<players.length;
        updateClassicDiscardButton();
        if(specialBidPending) return bid(i+1);
        specialTarget=best;
        specialNote="Miss the bid and score zero";
        prepareCallout(winner);
      });
    }
    bid(0);
  } else {
    pick("Who bid highest?",-1,i=>{
      selectBidder();
      if(s.id==="team") {
        pick(seatName(i)+", choose your helper",i,j=>{
          classicSpecial={...s,helper:j};
          specialNote="Helper · "+seatName(j)+" · Alternate answers";
          prepareCallout(i);
        });
      } else if(s.id==="ban") {
        ask("Opponents, choose a forbidden word",true,word=>{
          specialNote="Forbidden · "+word;
          prepareCallout(i);
        });
      }
    });
  }
}

function specialPoints(raw, forbidden) {
  if (classicSpecial?.id==="ban" && forbidden) return 0;
  if (raw<specialTarget) return 0;
  return classicSpecial?.id==="double"?raw*2:raw;
}

function getFilteredCategories(){
  const selected=new Set(selectedThemes);
  return cardsFor("classic").filter(card=>selected.has("ALL")||selected.has(card.theme));
}

function shuffleArray(array) {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

function getAvailableCategories(theme = "ALL") {
  return cardsFor(activePlayMode==="swipe"?"swipe":"classic",theme);
}

function buildDeck() {
  deck = shuffleArray(getFilteredCategories());
}

function drawCategory() {
  if (deck.length === 0) {
    buildDeck();
    showToast("CATEGORY DECK SHUFFLED!");
  }

  return deck.pop() || null;
}

/* =========================================================
   CLASSIC MODE
   ========================================================= */

function updateClassicDiscardButton() {
  const button = getElement("skipCardBtn");
  if (!button) return;

  const gameStarted =
    activePlayMode === "classic" &&
    getElement("screenPlay")?.classList.contains("active");

  button.style.display = gameStarted && currentCard ? "" : "none";

  const locked = reviewingWin || specialBidPending || challengeActive;
  button.disabled = !gameStarted || locked;

  button.setAttribute("aria-disabled", String(!gameStarted || locked));
  button.title = locked
    ? "Finish the current bid or challenge before discarding"
    : "Discard this category and draw another";
}

function beginGame() {
  resetFriends();
  if (players.length === 0) {
    showToast("ADD A PLAYER FIRST");
    return;
  }

  if (getFilteredCategories().length === 0) {
    showToast("SELECT AT LEAST ONE CATEGORY");
    return;
  }

  stopAllTimers();
  stopMusic();

  activePlayMode = "classic";

  players.forEach(player => {
    player.score = 0;
  });

  wildClassic=false;wildPool=[];
  resetTutorial("classic");

  resetMatch();
  roundNum = 1;
  handedRound=0;
  timeLeft = duration;
  currentCard = null;
  cardRevealed = false;

  cancelReveal();resetRoundState();
buildDeck();

hideElement("classicCardPicker");
showElement("cardStackContainer");

  hideElement("scoreboardPanel");
  hideElement("biddingPanel");
  hideElement("challengePanel");
  hideElement("roundResultPanel");

  setText("roundDisplay",roundTitle());
  setText("categoryBadge", "CATEGORY");
  setText("categoryDisplay", "READY?");
  setText("cardInstruction", "REVEAL YOUR CATEGORY TO BEGIN");
  setText("cardHint", "REVEAL YOUR NEXT CATEGORY");

  showElement("nextCardBtn");
  setText("nextCardBtn", "DRAW CARDS");

  renderScoreboard();
  showScreen("screenPlay");

  startMusic();
  playSound("start");
  dealCard();
}

function resetRoundState() {
  clearLiveRound();
  paintMatch();
  cancelCallout();
  promisedAnswers=0;
  specialBidPending=false;
  contest=null;
  classicSpecial=null;
  specialTarget=0;
  specialNote="";
  hideElement("playerTurnPanel");
  hideElement("roundScorePanel");
  getElement("screenPlay")?.classList.remove("challenge-live-layout");
  getElement("screenPlay")?.querySelector(".game-content")?.classList.remove("challenge-live-layout");
  stopClassicTimer();

  timeLeft = duration;

  challengeActive = false;
  timerRunning = false;

  hideElement("biddingPanel");
  hideElement("challengePanel");
  hideElement("roundResultPanel");

  setText("currentBidText", "NO BID YET");
  setText("bidStatus", "WAITING TO START BIDDING");
  setText("timerDisplay", String(duration));
  setText("timerMessage", "GET READY!");

  getElement("timerDisplay")?.classList.remove(
    "timer-warning",
    "timer-finished"
  );

  setButtonDisabled("startTimerBtn", false);
  setButtonDisabled("pauseTimerBtn", true);

  showElement("nextCardBtn");
  updateClassicDiscardButton();
}

function dealCard() {
  if (activePlayMode !== "classic" || matchEnded || tieRun) return;

  if (challengeActive) {
    showToast("FINISH THE CURRENT ROUND FIRST");
    return;
  }

  cancelReveal();resetRoundState();
  currentCard = null;
  cardRevealed = false;

  const choices = levelsFor("classic").map(difficulty => {
    let index = deck.findIndex(
      card => card.difficulty === difficulty
    );

    if (index === -1) {
      const fresh = shuffleArray(
        getFilteredCategories().filter(
          card => card.difficulty === difficulty
        )
      );
      deck.push(...fresh);
      index = deck.findIndex(
        card => card.difficulty === difficulty
      );
    }

    return index === -1 ? null : deck[index];
  });

  if (choices.some(card => !card)) {
    showToast("NOT ENOUGH CARDS IN THIS THEME");
    return;
  }

  const stack = getElement("cardStackContainer");
  if (!stack) return;

  let picker = getElement("classicCardPicker");

  if (!picker) {
    picker = document.createElement("div");
    picker.id = "classicCardPicker";
    picker.className = "classic-card-picker";
    stack.parentNode.insertBefore(picker, stack);
  }

  picker.classList.toggle("four-levels",choices.length===4);
  picker.innerHTML = "";
  picker.style.display = "";

  hideElement("cardStackContainer");
  hideElement("nextCardBtn");
  hideElement("skipCardBtn");

  if(getElement("cardHint"))picker.before?.(getElement("cardHint"));
  const event=classicPersonal();
  const hot=event?.hot;
  picker.classList.toggle("hot-seat",!!hot);
  if(hot){
    handedRound=roundNum;
    startLesson(roundNum,(roundNum-1)%players.length);
    host49("Pick a topic to judge","Choose",event.judge);
    const name=seatName(event.judge);
    getElement("cardHint").dataset.host=name+" · Hot Seat";
    setText("cardHint","♛ "+name+" · Choose a topic to judge");
    announce("Hot Seat · Pass the phone to",name,"Choose one of three topics. Everyone else bids. You decide what counts.");
    notice.dataset.kind="personal";
    cueSound("personal");
    teach("pick","classicCardPicker","Choose a topic","You are the judge. Pass the phone back after choosing.");
  }else{
  passClassic();
  teach("pick","classicCardPicker","Tap one difficulty",players.length===1?"Choose a level, then set your own target.":automaticClassic()?"A harder card earns more points.":"The card you pick sets the topic for this round.");

  }
  (hot?choices.slice(0,3):choices).forEach(original => {
    let card=hot?personalised("classic",original.difficulty,event.judge,true):original;
    const button = document.createElement("button");
    button.type = "button";
    button.className =hot?"hot-topic":
      "classic-choice-card choice-" + card.difficulty.toLowerCase();

    const brand = document.createElement("span");
    brand.textContent = automaticClassic() ? "+"+difficultyPoints(card.difficulty)+" PTS" : "BET ON IT!";

    const star = document.createElement("strong");
    star.textContent = "★";
    star.dataset.stars="★".repeat(DIFFICULTIES.indexOf(card.difficulty)+1);
    star.setAttribute("aria-hidden","true");

    const level = document.createElement("span");
    level.textContent = card.difficulty.toUpperCase();

    if(hot)button.textContent="+"+difficultyPoints(card.difficulty)+" pts · "+card.difficulty+" · "+card.category;
    else button.append(brand, star, level);

    button.addEventListener("click", () => {
      if (currentCard || challengeActive || !deck.includes(original)) return;

      // Only the chosen difficulty spends a card.
      if(!event)deck.splice(deck.indexOf(original),1);
      else if(!hot)card=personalised("classic",original.difficulty,event.judge);
      revealClassic(picker,card,event,hot);
    });

    picker.appendChild(button);
  });
  if(hot){
    const skip=document.createElement("button");
    skip.textContent="Skip Hot Seat";
    skip.addEventListener("click",()=>{if(!currentCard)dealCard()});
    picker.appendChild(skip);
  }

  playSound("card");
}

function revealClassic(picker,card,event,hot){
  picker.classList.remove("hot-seat");
  currentCard = card;
  classicSpecial=event?null:rollSpecial(false);
  cardRevealed = true;

  picker.innerHTML = "";
  picker.style.display = "none";
  showElement("cardStackContainer");

  setText(
    "categoryBadge",
    (card.personal?"Personal card":classicSpecial?"Special card":"Topic card")+" · "+card.icon+" "+card.theme.toUpperCase() + " · " +
    card.difficulty.toUpperCase()
  );
  setText("categoryDisplay",classicSpecial?.id==="blind"?"Topic hidden":card.category);
  setText("cardInstruction",classicSpecial?.id==="blind"?"Bid on the theme above.":explain(card));
  colourCard("activeCard",card);
  setText("cardHint", "");

  const activeCard = getElement("activeCard");
  if (activeCard) {
    activeCard.classList.remove("card-deal-animation");
    void activeCard.offsetWidth;
    activeCard.classList.add("card-deal-animation");
  }

  hideElement("biddingPanel");
  startPlayerSelection();
  openReveal();
  if(event&&!hot)showJudge(card);else showSpecial(classicSpecial);
  updateClassicDiscardButton();
  if(event)cueSound("personal");else feedback(classicSpecial?"special":"reveal","categoryDisplay");
}

function skipCategory() {
  if (activePlayMode !== "classic" || matchEnded || tieRun || reviewingWin) return;

  if (challengeActive) {
    showToast("FINISH THE CURRENT CHALLENGE FIRST");
    return;
  }

  if (specialBidPending||contest) {
    showToast("A BID HAS BEEN PLACED — FINISH THIS ROUND FIRST");
    return;
  }

  hideElement("biddingPanel");
  playSound("discard");
  showToast("CARD DISCARDED!");

  dealCard();
}

/* =========================================================
   CLASSIC BIDDING
   ========================================================= */

function startPlayerSelection() {
  selectedPlayerIndex = -1;

  hideElement("biddingPanel");

  let panel = getElement("playerTurnPanel");

  if (!panel) {
    panel = document.createElement("section");
    panel.id = "playerTurnPanel";
    panel.className = "bidding-panel";

    const challengePanel = getElement("challengePanel");

    if (challengePanel) {
      challengePanel.parentNode.insertBefore(panel, challengePanel);
    } else {
      getElement("cardStackContainer")?.parentNode.appendChild(panel);
    }
  }

  panel.style.display="";
  if (classicSpecial && ["lock","team","ban"].includes(classicSpecial.id)) {
    specialSetup(panel);
    return;
  }
  panel.innerHTML = `
    ${specialBanner(classicSpecial)}
    ${revealState?.bidChosen?'<div class="panel-heading"><h2>Change bidder</h2></div>':bidBanner()}
    <div id="playerTurnChoices" class="player-turn-choices"></div>
  `;

  if(players.length===1) return prepareCallout(0);
  teach("choose","playerTurnPanel","Who bid highest?", "Bid aloud for 20 seconds, then tap the highest bidder.");
  const choices = getElement("playerTurnChoices");

  if(currentCard?.personal){
    const rule=document.createElement("p");rule.textContent=currentCard.rule;
    panel.appendChild(rule);
  }
  players.forEach((player, index) => {
    if(currentCard?.judge===index)return;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "primary-btn player-turn-btn";
    button.textContent = seatName(index);
    tint49(button,player);
    if(button.prepend){const photo=document.createElement("img");photo.alt="";photo.src=player.avatar;photo.className="pick49";button.prepend(photo)}

    button.addEventListener("click", () => {
      if (selectedPlayerIndex !== -1 || challengeActive) return;

      prepareCallout(index);
    });

    choices.appendChild(button);
  });

  panel.style.display = "";
  playSound("select");
}

function startChallenge(playerIndex) {
  if(classicSpecial?.id==="blind")setText("categoryDisplay",currentCard.category);
  selectedPlayerIndex = playerIndex;
  challengeActive = true;
   getElement("screenPlay")
  ?.querySelector(".game-content")
  ?.classList.add("challenge-live-layout");
   getElement("screenPlay")?.classList.add("challenge-live-layout");

  stopClassicTimer();
  timeLeft = roundSeconds(duration,classicSpecial);

  const challenger = players[selectedPlayerIndex];

  if (!challenger) {
    challengeActive = false;
    showToast("PLAYER NOT FOUND");
    return;
  }

  setText("challengePlayerName",seatName(playerIndex));
  cancelReveal();
  const counter=countingSeat(playerIndex);
  owner49("screenPlay",playerIndex,"is playing",currentCard?.judge===-1?"Everyone judges":"Judge · "+seatName(counter),"Play");
  const guide=getElement("challengePanel").querySelector?.(".challenge-heading .eyebrow");
  if(guide)guide.textContent=players.length===1?"Your turn":(currentCard?.judge===-1?"Everyone judges · ":"")+("Judge · ")+seatName(counter);
  
  setText("challengeInstruction",classicSpecial?.id==="duel"?(contest?specialNote:"Set the score to beat"):promisedAnswers?"TARGET · "+bidTerms(promisedAnswers):"TAKE ON THE CATEGORY!");
  let live=getElement("liveSpecial");
  if (!live) {
    live=document.createElement("div");
    live.id="liveSpecial";
    getElement("challengePanel").prepend(live);
  }
  live.innerHTML=classicSpecial?specialBanner(classicSpecial)+'<div id="specialNote"></div>':"";
  setText("specialNote",specialNote);
  live.style.display=classicSpecial?"":"none";

  setText("timerDisplay", String(timeLeft));
  setText("timerMessage", "GET READY!");

  setText(
    "cardInstruction",
    explain(currentCard)
  );

  hideElement("playerTurnPanel");
  hideElement("biddingPanel");
  hideElement("nextCardBtn");
  hideElement("challengeResultControls");

  showElement("challengePanel");

  setButtonDisabled("startTimerBtn", false);
  setButtonDisabled("pauseTimerBtn", true);
   setButtonDisabled("finishRoundBtn", false);

  getElement("timerDisplay")?.classList.remove(
    "timer-warning",
    "timer-finished"
  );

  updateClassicDiscardButton();
  setupLiveRound();
  if(!promisedAnswers)playSound("challenge");
}

function showRoundScoreEntry() {
  if(!challengeActive || liveRound?.closed)return;
  const player = players[selectedPlayerIndex];

  if (!player) {
    showToast("PLAYER NOT FOUND");
    return;
  }

  owner49("screenPlay",selectedPlayerIndex,"played this turn","Check the count","Score");
  challengeActive = false;
   getElement("screenPlay")
  ?.querySelector(".game-content")
  ?.classList.remove("challenge-live-layout");
   getElement("screenPlay")?.classList.remove("challenge-live-layout");
  stopClassicTimer();
   setButtonDisabled("finishRoundBtn", true);

  hideElement("challengePanel");
  hideElement("challengeResultControls");
  hideElement("playerTurnPanel");

  let panel = getElement("roundScorePanel");

  if (!panel) {
    panel = document.createElement("section");
    panel.id = "roundScorePanel";
    panel.className = "setup-section";

    const challengePanel = getElement("challengePanel");

    if (challengePanel) {
      challengePanel.parentNode.insertBefore(
        panel,
        challengePanel.nextSibling
      );
    } else {
      getElement("cardStackContainer")?.parentNode.appendChild(panel);
    }
  }

  if(liveRound)return settleRound(panel);
  panel.innerHTML = `
    <h2>ROUND COMPLETE!</h2>
    <p id="roundScorePlayer"></p>
    ${specialBanner(classicSpecial)}
    <div id="scoreNote"></div>
    ${classicSpecial?.id==="ban"?'<label><input type="checkbox" id="saidForbidden"> Forbidden word was said</label>':""}
    <label for="roundScoreInput">${specialTarget?"ENTER VALID ANSWERS":classicSpecial?.id==="double"?"ENTER POINTS BEFORE DOUBLING":"ENTER POINTS EARNED"}</label>
    <input
      id="roundScoreInput"
      type="number"
      min="0"
      step="1"
      value="0"
    >
    <div class="quick-score-buttons">
  <button type="button" class="quick-score-btn" data-points="1">+1</button>
  <button type="button" class="quick-score-btn" data-points="5">+5</button>
  <button type="button" class="quick-score-btn" data-points="10">+10</button>
</div>
    <button id="saveRoundScoreBtn" class="primary-btn">
      SAVE SCORE
    </button>
  `;

  setText("roundScorePlayer", playerLabel(player).toUpperCase());

  panel.style.display = "";

  setText("scoreNote",[promisedAnswers?"Target · "+promisedAnswers:"",specialNote].filter(Boolean).join(" · "));
  teach("score","roundScorePanel",specialTarget?"Enter the number of valid answers":"Enter the points earned","Type the score, then tap Save Score.");
  const scoreInput = getElement("roundScoreInput");

panel.querySelectorAll(".quick-score-btn").forEach(button => {
  button.addEventListener("click", () => {
    const current = Number(scoreInput.value) || 0;
    const addition = Number(button.dataset.points);

    scoreInput.value = current + addition;
  });
});

  let saved=false;
  getElement("saveRoundScoreBtn").addEventListener("click", () => {
    if(saved)return;
    const input = getElement("roundScoreInput");
    const raw = Number(input.value);
    const score = specialPoints(raw,getElement("saidForbidden")?.checked);
    if (input.value==="" || !Number.isSafeInteger(raw) || raw < 0 || !Number.isSafeInteger(score)) {
      showToast("ENTER A VALID SCORE");
      return;
    }

    saved=true;
    if(specialTarget||getElement("saidForbidden")?.checked)resultSound(score>0);
    player.score = (Number(player.score) || 0) + score;

    if (typeof renderScoreboard === "function") {
      renderScoreboard();
    }

    const banned=!!getElement("saidForbidden")?.checked;
    recordClassic(score,specialTarget?raw:null,banned?false:specialTarget?raw>=specialTarget:null,banned);
    checkMatch();
    if(matchEnded||tieRun)return;
    const updatedTotal = Number(player.score) || 0;

panel.innerHTML = `
  <h2>SCORE SAVED!</h2>
  <p id="earnedPoints"></p><div id="manualRating"></div>
  <div class="score-total-display">
    <span>UPDATED TOTAL</span>
    <strong>${updatedTotal}</strong>
    <span>POINTS</span>
  </div>
  <button id="continueNextRoundBtn" class="primary-btn">
    NEXT ROUND
  </button>
`;

    teachNext();
    offerRating("manualRating",currentCard);
    setText("earnedPoints",playerLabel(player)+" · "+(score>0?"+":"")+score+" points this round");
    getElement("continueNextRoundBtn").addEventListener("click", () => {
      panel.style.display = "none";
      selectedPlayerIndex = -1;
      nextRound();
    });

    playSound("select");
  });

  playSound("timeUp");
}
/* =========================================================
   CLASSIC TIMER
   ========================================================= */

function updateTimerDisplay() {
  setText("timerDisplay", String(timeLeft));

  const timer = getElement("timerDisplay");
  if (!timer) return;

  timer.classList.toggle(
    "timer-warning",
    timeLeft <= 10 && timeLeft > 0
  );

  timer.classList.toggle("timer-finished", timeLeft <= 0);
}

function startTimer() {
  if (
    activePlayMode !== "classic" ||
    !challengeActive ||
    timerRunning ||
    timeLeft <= 0
  ) return;

  teach("live","challengePanel",liveRound?"Count each answer":"Keep count aloud",liveRound?"Tap the counter once per valid answer.":"Count different answers. Enter the score when time runs out.");
  timerRunning = true;
  timerDeadline = Date.now() + timeLeft * 1000;
    refreshMusic();
  paintJudge();

  setText("timerMessage", "GO! GO! GO!");
  setButtonDisabled("startTimerBtn", true);
  setButtonDisabled("pauseTimerBtn", false);

  feedback("go","timerDisplay");
  stopClassicTimerInterval();

  timerInterval = setInterval(() => {
    if(pauseState)return;
    if (!challengeActive || activePlayMode !== "classic") {
      stopClassicTimer();
      return;
    }

    const remaining = Math.max(
      0,
      Math.ceil((timerDeadline - Date.now()) / 1000)
    );

    if (remaining !== timeLeft) {
    refreshMusic();
      timeLeft = remaining;
      updateTimerDisplay();

      if (timeLeft <= 10 && timeLeft > 0) {
        finalTick(timeLeft,"timerDisplay");
      }
    }

    if (timeLeft <= 0) {
      stopClassicTimer();
      updateTimerDisplay();

      setText("timerMessage", "TIME'S UP!");
      setButtonDisabled("startTimerBtn", true);
      setButtonDisabled("pauseTimerBtn", true);

      showRoundScoreEntry();
    }
  }, 200);
}

function stopClassicTimerInterval() {
  if (timerInterval !== null) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function pauseTimer() {
  if (!timerRunning) return;

  timeLeft = Math.max(
    0,
    Math.ceil((timerDeadline - Date.now()) / 1000)
  );

  stopClassicTimer();

  updateTimerDisplay();
  if(timeLeft<=0)return showRoundScoreEntry();
  paintJudge();
  teach("live","challengePanel","Timer paused","Tap Resume when everyone is ready.");
  setText("timerMessage", "TIMER PAUSED");

  setButtonDisabled("startTimerBtn", timeLeft <= 0);
  setButtonDisabled("pauseTimerBtn", true);

  playSound("pause");
}

function stopClassicTimer() {
  stopClassicTimerInterval();
  timerRunning = false;
  timerDeadline = 0;
    refreshMusic();
}

function nextRound() {
  if(matchEnded||tieRun)return;
  if(goalReached() || (lastClassicRound()&&liveRound?.closed&&!liveRound.follow))return finishGame();
  if(reviewingWin){reviewingWin=false;startMusic();}
  if (challengeActive) {
    showToast("FINISH THE CURRENT ROUND FIRST");
    return;
  }

  roundNum++;
  currentCard = null;
  cardRevealed = false;

  cancelReveal();resetRoundState();
  setText("roundDisplay",roundTitle());
  if(!tryClassicWild())dealCard();
}

/* =========================================================
   SCOREBOARD AND END GAME
   ========================================================= */

function renderScoreboard() {
  const grid = getElement("gamePlayerGrid");
  if (!grid) return;

  grid.innerHTML = "";

  const sortedPlayers = players
    .map((player, index) => ({
      ...player,
      originalIndex: index
    }))
    .sort((a, b) => b.score - a.score || a.originalIndex - b.originalIndex);

  const topScore = sortedPlayers[0]?.score || 0;
  let previousScore = null;
  let currentRank = 0;

  sortedPlayers.forEach((player, position) => {
    if (player.score !== previousScore) currentRank = position + 1;

    previousScore = player.score;

    const item = document.createElement("div");
    item.className = "score-player";
     item.style.setProperty("--row-order", position);

if (player.originalIndex === selectedPlayerIndex) {
  item.classList.add("score-just-updated");
}

    if (topScore > 0 && player.score === topScore) {
      item.classList.add("score-leader");
    }

    if (currentRank <= 3) {
      item.classList.add("rank-" + currentRank);
    }

    const rank = document.createElement("span");
    rank.className = "score-rank";

    rank.textContent =
      currentRank === 1 && topScore > 0 ? "🥇" :
      currentRank === 2 && topScore > 0 ? "🥈" :
      currentRank === 3 && topScore > 0 ? "🥉" :
      String(currentRank);

    const name = document.createElement("span");
    name.className = "score-name";
    name.textContent = seatName(player.originalIndex);

    const score = document.createElement("strong");
    score.className = "score-value";
    score.textContent = player.score;

    tint49(item,players[player.originalIndex]);item.append(rank, name, score);
    grid.appendChild(item);
  });
}

function toggleScoreboard() {
  const panel = getElement("scoreboardPanel");
  if (!panel) return;

  const isOpen = panel.style.display !== "none";
  panel.style.display = isOpen ? "none" : "block";

  if (!isOpen) renderScoreboard();
  lesson?.step?.align?.();
}

function closeScoreboard() {
  hideElement("scoreboardPanel");
}

function playAgain() {
  closeModal();
  stopAllTimers();
  beginGame();
}

function backToHome() {
  wildClassic=false;beatTurn=null;
  clearTimeout(challengeAdvance);
  clearTie();
  matchEnded=reviewingWin=false;
  stopAllTimers();
  stopMusic();
  closeModal();
  closeScoreboard();

  challengeActive = false;
  activePlayMode = "classic";

  cancelReveal();resetRoundState();

  hideElement("biddingPanel");
  hideElement("challengePanel");
  hideElement("roundResultPanel");
  hideElement("scoreboardPanel");

  showScreen("screenWelcome");
}

/* =========================================================
   SWIPE MODE — SCREEN SETUP
   ========================================================= */

function createSwipeModeScreen() {
  let screen = firstElement("screenSwipe", "screenSwipeMode");

  if (!screen) {
    screen = document.createElement("section");
    screen.id = "screenSwipe";
    (document.querySelector(".app-shell") || document.body)
      .appendChild(screen);
  }

  screen.id = "screenSwipe";
  screen.classList.add("screen");

  screen.innerHTML = `
    <div class="swipe-mode-shell">

      <style>
        :is(#screenSwipe,#screenOptions,#screenPlay) .special-banner {
          width:100%;box-sizing:border-box;margin:10px auto;padding:11px 13px;border-radius:14px;
          border:1px solid #ffd84d99;background:linear-gradient(115deg,#443369,#242547);
          text-align:center;color:#f8f1ff;font:600 14px/1.35 Arial;letter-spacing:0;text-transform:none;
        }
        .special-banner strong {display:block;color:#ffd84d;font:italic 1000 17px/1.3 Arial;margin-bottom:3px}
        #specialValue,#specialChance {width:100%;box-sizing:border-box;padding:12px;border:1px solid #7186bf;border-radius:11px;color:white;background:#152043;font:bold 16px Arial;margin:10px 0}
        #specialSubmit {width:100%}
        #specialGuide summary {cursor:pointer;padding:9px;color:#ffd84d}
        #specialNote,#scoreNote {font:700 15px Arial;color:#ffd84d;text-align:center;overflow-wrap:anywhere;margin:6px auto}
        #specialNote:empty,#scoreNote:empty {display:none}
        #screenPlay #roundScorePanel #saidForbidden {width:20px;height:20px;min-height:20px;vertical-align:middle}
        @media(prefers-reduced-motion:no-preference){
          #screenPlay .special-banner,#screenSwipe .special-banner {animation:specialPop .32s ease-out}
        }
        @keyframes specialPop {from{opacity:0;transform:scale(.86) rotate(-3deg)}70%{transform:scale(1.025)}}
        .deck-options {margin:14px auto;padding:10px 14px;border-radius:16px;background:#141d39;border:1px solid #465881;text-align:left}
        .deck-options label {display:flex;gap:10px;align-items:center;color:white;font:bold 14px/1.35 Arial;min-height:44px;cursor:pointer}
        .deck-options label:first-child {color:#d5abff}
        .deck-options input[type=checkbox] {width:21px;height:21px;min-height:0;margin:0;accent-color:#ffd84d;flex:none;appearance:auto}
        .deck-options small {display:block;color:#bfd1ff;padding:6px 0;font:600 12px/1.4 Arial}
        #screenOptions #classicThemeButtons .classic-theme-btn {border-left:4px solid var(--pack);white-space:normal;overflow-wrap:anywhere}
        #screenOptions #classicThemeButtons .classic-theme-btn:first-child {grid-column:1/-1}
        #screenPlay .classic-card-picker.four-levels {grid-template-columns:repeat(2,minmax(0,1fr))}
        #screenPlay .four-levels .classic-choice-card {min-height:clamp(135px,21svh,192px);padding:12px;height:auto;gap:6px}
        #screenPlay .choice-extreme {--choice-accent:#cd94ff}
        #qLevel[data-level="Extreme"] {color:#cd94ff}
        #screenSwipe {overflow-x:clip;padding:0 4px 22px}
        #screenSwipe .q-row {display:flex;align-items:center;justify-content:space-between;gap:10px}

        #screenSwipe .q-times, #screenSwipe .q-controls {display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
        #screenSwipe .q-times button {background:#171e3b;border:1px solid #3e4c77;color:#c3cbe1;border-radius:12px;font:bold 13px Arial;min-height:44px}
        #screenSwipe .q-times .selected {color:#ffd84d;border-color:#ffd84d;background:#373142;opacity:1}
        #screenSwipe .q-controls {grid-template-columns:1fr 1fr}
        #screenSwipe .q-controls button {min-height:52px;border-radius:13px;font-weight:900}
        #screenSwipe #swipeEndTurnBtn:enabled {background:#ff7888;color:#20182b}
        #screenSwipe #swipeActiveCard {
          position:relative;overflow:hidden;margin:19px 0 24px;cursor:grab;
          min-height:clamp(300px,43svh,440px);padding:clamp(15px,5vw,25px);
          background:radial-gradient(ellipse at 50% 0%,#364984,transparent 72%),linear-gradient(140deg,#1b274b,#10152c);
          border:1px solid #657bb3;border-radius:24px;touch-action:pan-y;
          box-shadow:0 8px 0 -2px #28355c,0 15px 0 -5px #17203e,0 16px 25px #07092466;
        }
        #swipeActiveCard:focus-visible {outline:3px solid #ffd84d}
        #swipeActiveCard.is-dragging {cursor:grabbing}
        #screenSwipe #swipeCardTheme {font:bold 11px Arial;letter-spacing:1.3px;text-align:left;color:#ffd84d}
        #qLevel {font:900 11px Arial;letter-spacing:1px;padding:6px 10px;border-radius:30px;background:#10152ccc;color:#dbe4ff;border:1px solid currentColor}
        #qLevel[data-level="Easy"] {color:#63edbd}
        #qLevel[data-level="Medium"] {color:#ffba67}
        #qLevel[data-level="Hard"] {color:#ff8799}
        #screenSwipe #swipeCardContent {display:grid;place-content:center;flex:1;padding:22px 0;text-align:center;font:900 clamp(25px,7.7vw,38px)/1.1 Arial;letter-spacing:-.8px;text-transform:uppercase;text-wrap:balance;overflow-wrap:anywhere;color:white}

        #qClock {color:#ffd84d;border-top:1px solid #ffffff24;padding-top:12px}
        #qClock small {font:800 10px Arial;color:#bcc8e9;letter-spacing:1px}
        #qClock #swipeTimerDisplay {font:900 28px Arial;font-variant-numeric:tabular-nums;color:inherit}
        #qTrack {background:#394260;height:9px;border-radius:10px;overflow:hidden;margin-top:9px}
        #qBar {height:100%;background:currentColor;transform-origin:left}
        #screenSwipe #swipeTimerMessage {text-align:center;margin:16px auto;color:#cad5f4;font:bold 11px Arial;letter-spacing:1px}

      </style>
      <header class="bo-nav"><button id="swipeHomeBtn">Home</button><strong id="swipeTitle">Quickfire</strong><button id="quickPause">Pause</button><button type="button" class="help72" aria-label="Help with this turn">?</button><button id="undoCard" class="aux7" disabled>Undo</button></header>
      <div id="swipeActionButtons">

        <p class="box-tag">You make the rules, we bring the cards</p>
        <div id="swipeActiveCard" class="swipe-card is-revealed" role="group" tabindex="0">
          <div class="q-row"><span id="swipeCardTheme"></span><span id="qLevel"></span></div>
          <div id="swipeCardContent" aria-live="polite"></div>


          <div id="qClock">
            <div class="q-row"><small>TIME REMAINING</small><span id="swipeTimerDisplay" role="timer"></span></div>
            <div id="qTrack"><div id="qBar"></div></div>
          </div>
        </div>
        <div class="q-times" aria-label="Timer duration" role="group">
          <button type="button" class="swipe-duration-btn" data-swipe-duration="30">30 SEC</button>
          <button type="button" class="swipe-duration-btn" data-swipe-duration="45">45 SEC</button>
          <button type="button" class="swipe-duration-btn" data-swipe-duration="60">60 SEC</button>
        </div>
        <button class="secondary-btn" type="button" id="editTimes">Customise times</button>
        <div class="q-controls">
          <button id="swipeStartTimerBtn" class="primary-btn" type="button">START TIMER</button>
          <button id="swipeEndTurnBtn" class="secondary-btn" type="button" disabled>END TIMER</button>
        </div>
        <div id="swipeHint">← Swipe either way →</div>
        <div id="swipeTimerMessage" role="status"></div>
      </div>

    </div>
  `;

  bindSwipeEvents();
}

let quickDraws=0;
let swipeExit=null;
let previousSwipe=null;
let hintSeen=false;
const hintKey="betonit.swiped.v1";
function startSwipeMode(){
  resetFriends();
  stopAllTimers();
  activePlayMode="swipe";
  clearTimeout(swipeExit);
  const face=getElement("swipeActiveCard");
  delete face.dataset.swiping;
  face.style.transition="none";
  face.style.transform=face.style.opacity="";
  previousSwipe=swipeCurrentCard=null;quickDraws=0;
  swipeDeck=[];
  try {hintSeen ||= localStorage.getItem(hintKey)==="1";} catch {}
  resetTutorial("swipe");
  showScreen("screenSwipe");
  swipeDealNextCard();
}

function swipeDealNextCard(undo=false) {
  if(activePlayMode!=="swipe"||pauseState)return;
  const face=getElement("swipeActiveCard");
  if(face.dataset.swiping || face.classList.contains("is-dragging"))return;

  if(undo){
    if(!previousSwipe)return;

    swipeDeck.push(swipeCurrentCard);
    swipeCurrentCard=previousSwipe;
    previousSwipe=null;
  }else{
    if(!swipeDeck.length){
      swipeDeck=quickPack();
      if(swipeDeck.length>1 && swipeDeck.at(-1).category===swipeCurrentCard?.category)
        swipeDeck.unshift(swipeDeck.pop());
    }
    previousSwipe=swipeCurrentCard;

    swipeCurrentCard=swipeDeck.pop();quickDraws++;
  }
  startLesson(swipeCurrentCard,"quick");
  setButtonDisabled("undoCard",!previousSwipe);
  window.scrollTo(0,0);
  getElement("swipeHint").hidden=hintSeen;
  swipeTurnComplete=false;
  document.querySelectorAll("#screenSwipe .swipe-duration-btn").forEach(b=>{
    b.disabled=false;
    b.classList.toggle("selected",Number(b.dataset.swipeDuration)===swipeDuration);
  });



  setText("swipeCardTheme",swipeCurrentCard.icon+" "+swipeCurrentCard.theme.toUpperCase());
  getElement("swipeCardTheme").style.color=swipeCurrentCard.colour;
  setText("qLevel", swipeCurrentCard.difficulty.toUpperCase());
  getElement("qLevel").dataset.level = swipeCurrentCard.difficulty;
  setText("swipeCardContent", swipeCurrentCard.category);
  colourCard("swipeActiveCard",swipeCurrentCard);


  const card = getElement("swipeActiveCard");

  card.setAttribute("aria-label", swipeCurrentCard.category + ", " + swipeCurrentCard.difficulty + ". Swipe or use arrow keys for next card.");

  resetSwipeTimer();
  if(swipeCurrentCard.personal)cueSound("personal");else feedback("reveal","swipeCardContent");

  teachQuick();
  if(DEV.quickfire.autoTimer)startSwipeTimer();
  card?.focus({ preventScroll: true });

}
function endSwipeTurn() {
  if (
    activePlayMode !== "swipe" ||
    swipeTurnComplete
  ) return;

  setButtonDisabled("swipeStartTimerBtn",true);
  swipeTurnComplete = true;
  stopSwipeTimer();

  setButtonDisabled("swipeEndTurnBtn", true);
  setText("swipeTimerMessage", "Swipe for the next card");
  teachQuick();

  playSound("select");
}

function animateSwipeCard(direction) {
  if (
    activePlayMode !== "swipe" ||
    !swipeCurrentCard
  ) return;

  const card = getElement("swipeActiveCard");

  if (!card || card.dataset.swiping || pauseState) return;

  stopSwipeTimer();
  setButtonDisabled("swipeStartTimerBtn",true);
  swipeTurnComplete = true;
  setButtonDisabled("swipeEndTurnBtn", true);



  setButtonDisabled("undoCard",true);
  card.dataset.swiping = "true";

  // Commit the drag transform before transitioning from it.
  card.style.transition = "none";
  void card.offsetWidth;

  const targetX =
    direction === "left"
      ? -(window.innerWidth + card.offsetWidth)
      : window.innerWidth + card.offsetWidth;

  const slide=motionOK();
  card.style.transition = slide?`transform ${DEV.quickfire.swipeAnimation}ms ease-in, opacity ${DEV.quickfire.swipeAnimation}ms ease-in`:"none";

  card.style.transform =
    `translateX(${targetX}px) rotate(${direction === "left" ? -18 : 18}deg)`;

  card.style.opacity = "0";

  pulseDevice(10);
  if(!hintSeen){
    hintSeen=true;
    getElement("swipeHint").hidden=true;
    try {localStorage.setItem(hintKey,"1");} catch {}
  }

  swipeExit=setTimeout(() => {
    delete card.dataset.swiping;

    card.style.transition = "none";
    card.style.transform = "";
    card.style.opacity = "";
    void card.offsetWidth;
    card.style.transition = "";

    if (activePlayMode === "swipe" && card === getElement("swipeActiveCard")) {
      if(pauseState)pauseState.advance=()=>swipeDealNextCard();
      else swipeDealNextCard();
    }
  }, slide?DEV.quickfire.swipeAnimation:0);
}

function updateSwipeTimerDisplay() {
  const seconds = swipeTimeLeft;
  const pad = n => String(n).padStart(2, "0");
  setText("swipeTimerDisplay", pad(Math.floor(seconds / 60)) + ":" + pad(seconds % 60));
  const clock = getElement("qClock");
  if (!clock) return;
  clock.style.color = seconds <= 5 ? "#ff6478" : seconds <= 10 ? "#ff9b45" : "#ffd84d";
  const bar = getElement("qBar");
  bar.style.transition = swipeTimerRunning ? "transform 200ms linear" : "none";
  const remaining = swipeTimerRunning ? (swipeTimerDeadline - Date.now()) / 1000 : seconds;
  bar.style.transform = "scaleX(" + Math.max(0, Math.min(1, remaining / swipeDuration)) + ")";
}

function selectSwipeDuration(seconds) {
  const next=Number(seconds);
  if (swipeTimerRunning || pauseState || getElement("swipeActiveCard")?.dataset.swiping ||
      !quickTimes.includes(next) || (next===swipeDuration&&!swipeTurnComplete)) return;
  swipeDuration=next;
  document.querySelectorAll("#screenSwipe .swipe-duration-btn").forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.swipeDuration)===next)));

  document.querySelectorAll(".swipe-duration-btn").forEach(button => {
    button.classList.toggle(
      "selected",
      Number(button.dataset.swipeDuration) === swipeDuration
    );
  });

  resetSwipeTimer();
  teachQuick();
  playSound("select");
}

function resetSwipeTimer() {
  stopSwipeTimer();

  swipeTimeLeft = swipeDuration;
  updateSwipeTimerDisplay();

  getElement("swipeTimerDisplay")?.classList.remove(
    "timer-warning",
    "timer-finished"
  );
  swipeTurnComplete=false;
  setButtonDisabled("swipeStartTimerBtn",false);
  setButtonDisabled("swipeEndTurnBtn",true);
  setText("swipeTimerMessage","Timer optional · Swipe for a new card");
}

function startSwipeTimer() {
  if (
    activePlayMode !== "swipe" ||
    pauseState || swipeTimerRunning || swipeTurnComplete ||
    !swipeCurrentCard ||
    swipeTimeLeft <= 0
  ) return;

  setButtonDisabled("swipeStartTimerBtn",true);
  swipeTimerRunning = true;
  setButtonDisabled("editTimes",true);
  teachQuick();
  document.querySelectorAll("#screenSwipe .swipe-duration-btn").forEach(b=>b.disabled=true);
  setButtonDisabled("swipeEndTurnBtn", false);
  swipeTimerDeadline = Date.now() + swipeTimeLeft * 1000;
    refreshMusic();

  setText("swipeTimerMessage", "");


  playSound("timerStart");
  if (swipeTimerInterval !== null) {
    clearInterval(swipeTimerInterval);
  }

  swipeTimerInterval = setInterval(() => {
    if(pauseState)return;
    if (activePlayMode !== "swipe" || !swipeCurrentCard) {
      stopSwipeTimer();
      return;
    }

    const remaining = Math.max(
      0,
      Math.ceil((swipeTimerDeadline - Date.now()) / 1000)
    );

    const changed = remaining !== swipeTimeLeft;
    swipeTimeLeft = remaining;
    refreshMusic();
    updateSwipeTimerDisplay();
    if (changed) {

      if (swipeTimeLeft <= 10 && swipeTimeLeft > 0) {
        finalTick(swipeTimeLeft,"swipeTimerDisplay");
      }
    }

    if (swipeTimeLeft <= 0) {
  stopSwipeTimer();
  setButtonDisabled("swipeStartTimerBtn",true);
  swipeTurnComplete = true;
  updateSwipeTimerDisplay();

  setText("swipeTimerMessage", "Time’s up!");
  teachQuick();

  setButtonDisabled("swipeEndTurnBtn", true);

  playSound("timeUp");
}
  }, 200);
}

function stopSwipeTimer() {
  if (swipeTimerInterval !== null) {
    clearInterval(swipeTimerInterval);
    swipeTimerInterval = null;
  }

  swipeTimerRunning = false;
  setButtonDisabled("editTimes",false);
  document.querySelectorAll("#screenSwipe .swipe-duration-btn").forEach(b=>b.disabled=false);
  swipeTimerDeadline = 0;
    refreshMusic();
}

function bindSwipeEvents() {
  initialiseQuickTimes();
  bindClick("undoCard",()=>swipeDealNextCard(true));
  bindClick("swipeHomeBtn",askHome);bindClick("quickPause",openPause);

  bindClick("swipeStartTimerBtn",startSwipeTimer);
  bindClick("swipeEndTurnBtn", endSwipeTurn);

  document.querySelectorAll(".swipe-duration-btn").forEach(button => {
    if (button.dataset.gameBound === "true") return;

    button.addEventListener("click", () => {
      selectSwipeDuration(button.dataset.swipeDuration);
    });

    button.dataset.gameBound = "true";
  });

  const card = getElement("swipeActiveCard");

  if (!card || card.dataset.gameBound === "true") return;

  card.dataset.gameBound = "true";
   
  let pointer = null;
  card.style.userSelect = "none";
  card.style.webkitUserSelect = "none";
  card.addEventListener("pointerdown", event => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (!swipeCurrentCard || pointer !== null || card.dataset.swiping) return;
    pointer = event.pointerId;

    card.style.transition = "none";
    swipePointerStartX = event.clientX;
    swipePointerStartY = event.clientY;

    card.setPointerCapture(event.pointerId);
    card.classList.add("is-dragging");
  });

  card.addEventListener("pointermove", event => {
    if (event.pointerId !== pointer) return;

    const deltaX = event.clientX - swipePointerStartX;
    const rotation = Math.max(-18, Math.min(18, deltaX / 12));

    const zoom=Number(getElement("screenSwipe")?.style?.zoom)||1;
    card.style.transform = `translateX(${deltaX/zoom}px) rotate(${rotation}deg)`;
  });

  card.addEventListener("pointerup", event => {
    if (event.pointerId !== pointer) return;
    pointer = null;

    card.classList.remove("is-dragging");

    const deltaX = event.clientX - swipePointerStartX;
    const deltaY = event.clientY - swipePointerStartY;

    if (
      Math.abs(deltaX) < DEV.quickfire.swipeThreshold ||
      Math.abs(deltaX) <= Math.abs(deltaY)
    ) {
      snapBack();
      return;
    }

    animateSwipeCard(deltaX < 0 ? "left" : "right");
  });

  function snapBack() {

    card.style.transition = motionOK()?"transform 220ms ease":"none";
    card.style.transform = "";
  }

  function cancelDrag(event) {
    if (event.pointerId !== pointer) return;
    pointer = null;

    card.classList.remove("is-dragging");
    snapBack();
  }

  card.addEventListener("pointercancel", cancelDrag);
  card.addEventListener("lostpointercapture", cancelDrag);
  card.addEventListener("keydown", event => {
    if (pointer !== null || event.repeat) return;

    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      animateSwipeCard(event.key === "ArrowLeft" ? "left" : "right");
    }
  });
}
/* =========================================================
   CHALLENGE CARDS — SCREEN SETUP
   ========================================================= */

let challengeAdvance = null;
let challengeFinished = false;

function createChallengeCardsScreen() {
  let screen = getElement("screenChallengeCards");
  if (!screen) {
    screen = document.createElement("section");
    screen.id = "screenChallengeCards";
    (document.querySelector(".app-shell") || document.body).appendChild(screen);
  }
  screen.classList.add("screen");
  screen.innerHTML = `
    <style>
    #screenChallengeCards {
      --face:radial-gradient(ellipse at 50% 0%,#364984,transparent 72%),linear-gradient(140deg,#1b274b,#10152c);
      --depth:0 8px 0 -2px #28355c,0 15px 0 -5px #17203e,0 16px 25px #07092466;
      max-width:470px;margin:0 auto;padding:4px 0 22px;color:white;overflow-wrap:anywhere;
    }
    #screenChallengeCards .cc-card {
      border:1px solid #657bb3;border-radius:24px;background:var(--face);box-shadow:var(--depth);
      padding:clamp(15px,5vw,24px);margin:15px 0 24px;text-align:center;
    }
    #screenChallengeCards button {min-height:46px;border-radius:13px;font-weight:900;font-size:12px;padding:9px}
    #screenChallengeCards .cc-title {font:italic 1000 clamp(19px,5.6vw,28px)/1.1 Arial;margin:0;letter-spacing:-.7px}
    #screenChallengeCards .cc-title::before {content:"// ";color:#ffd84d}
    #screenChallengeCards .cc-label {font:bold 11px Arial;letter-spacing:1px;color:#ffd84d}
    #screenChallengeCards .cc-row {display:flex;align-items:center;gap:11px;text-align:left}
    #screenChallengeCards .cc-player {
      padding:12px;margin:9px 0;background:#151f3d;border:1px solid #425684;border-radius:16px;color:#cbd6f3;font-size:14px;
    }
    #screenChallengeCards #ccAgain {width:100%;margin-top:12px;min-height:52px}
    #screenChallengeCards .cc-row {justify-content:space-between}
    #screenChallengeCards .cc-player img {width:43px;height:43px;object-fit:contain;border-radius:11px;background:#293e70}
    #screenChallengeCards .cc-player strong {flex:1;min-width:0;color:white;font-size:16px}
    #screenChallengeCards .cc-player small {display:block;font-size:10px;color:#afbfeb;letter-spacing:1px}
    #screenChallengeCards .cc-player b {color:#ffd84d;font-size:15px}
    #screenChallengeCards .cc-grid {display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:10px 0}
    #screenChallengeCards .cc-grid button {width:100%;min-width:0}
    #screenChallengeCards .cc-grid .selected {color:#ffd84d;border-color:#ffd84d;background:#373142;opacity:1}
    #screenChallengeCards .cc-judge {grid-template-columns:1fr 1fr}
    #screenChallengeCards .cc-judge button {min-height:54px}
    #ccLevel {border-radius:22px;padding:5px 10px;border:1px solid currentColor;background:#10152ccc;font:bold 11px Arial}
    #ccPrompt {display:grid;align-content:center;min-height:clamp(145px,22svh,225px);padding:15px 0;gap:13px;text-wrap:balance}
    #ccPrompt h2 {font:1000 clamp(24px,7.5vw,37px)/1.08 Arial;letter-spacing:-1px;margin:0}
    #ccPrompt p {font:600 clamp(16px,4.6vw,21px)/1.35 Arial;color:#e0e8ff;margin:0}
    #ccClock {border-top:1px solid #ffffff33;padding-top:11px}
    #ccClock strong {font:bold 29px Arial;font-variant-numeric:tabular-nums}
    #ccClock small {color:#c5d1ef;font:bold 11px Arial;letter-spacing:1px}
    #ccTrack {height:9px;background:#394260;overflow:hidden;border-radius:12px;margin-top:9px}
    #ccFill {height:100%;transform-origin:left;background:currentColor}
    #ccFeedback {text-align:center;min-height:20px;margin:10px 0;color:#ffd84d;font-weight:800}
    #ccResults .cc-player:first-child {border-color:#ffd84d}
    #ccWinner {font:italic 1000 29px/1.1 Arial;margin:15px 0 5px}
    #screenChallengeCards .cc-enter {animation:ccEnter .24s ease-out}
    @keyframes ccEnter {from{transform:translateY(9px) scale(.98);opacity:0}}
    </style>
    <header class="bo-nav"><button type="button" id="challengeHomeBtn">Home</button><div><strong id="ccMode">Beat the Bet</strong><small id="ccRound"></small></div><button type="button" id="beatPause">Pause</button><button type="button" class="help72" aria-label="Help with this turn">?</button><button class="aux7" id="beatScores" type="button">Scores</button></header>
    <section id="beatPass" class="beatSheet" hidden>
      <small>Pass the phone to</small><h2 id="recipient"></h2>
      <strong id="beatDuty"></strong><p id="beatHelp"></p>
      <button type="button" class="primary-btn" id="beatReady">I'm ready</button>
    </section>
    <section id="beatResult" class="beatSheet" hidden>
      <small id="beatOutcome"></small><h2 id="beatWho"></h2>
      <strong id="beatDelta"></strong><p id="beatTotal"></p>
      <div id="beatNext"></div><button type="button" class="primary-btn" id="beatContinue"></button>
    </section>
    <section id="turnRoles" aria-label="Turn roles" aria-live="polite" hidden>
      <div id="playingSeat"><img id="beatPlayerFace" alt=""><small id="playingRole">Player</small><strong id="ccPlayer"></strong></div>
      <div id="holdingSeat"><img id="beatJudgeFace" alt=""><small id="passLabel">Judge</small><strong id="passName"></strong></div>
    </section>
    <section id="handover" hidden>
      
      <p id="offerRule"></p>
      <div id="betLead"></div><div id="passTarget"></div><div id="betTime"></div><div id="passBeat" role="status"></div>
      <div id="betOptions">
      <button aria-describedby="phoneInstruction passTarget" type="button" id="passReady" class="primary-btn">Accept</button><button type="button" class="secondary-btn" id="raiseBet" aria-describedby="phoneInstruction passTarget">Double down</button></div>
      <p id="phoneInstruction"></p>
    </section>

    <div id="ccGame">
      
      <article class="cc-card" id="ccCard">
        <div class="cc-row"><span class="cc-label" id="ccCounter"></span><span id="ccLevel"></span></div>
        <div id="ccPrompt" aria-live="polite"><span class="cc-label" id="ccType"></span><h2 id="ccTitle"></h2><small id="ccRule"></small><p id="ccTask"></p>
          <button hidden id="ccCheck" type="button" class="secondary-btn">CHECK LIST</button></div>
        <div id="ccClock">
          <div class="cc-row"><small id="ccStatus"></small><strong id="ccTime" role="timer"></strong></div>
          <div id="ccTrack"><div id="ccFill"></div></div>
        </div>
      </article>
      <div id="beatCount" hidden><button id="beatAdd" type="button"></button><button id="beatUndo" type="button">Undo</button></div>
      <p id="judgeAction"></p>
      <div class="cc-grid cc-judge" id="ccDecision">
        <button type="button" id="ccNo" class="failed-btn">← No</button>
        <button type="button" id="ccYes" class="success-btn">Yes →</button>
      </div>
      <button type="button" hidden class="secondary-btn" id="skipPersonalBeat">Skip card · No penalty</button>
      <div id="ccFeedback" role="status"></div>

    </div>
    <div id="ccResults" hidden>
      <div class="cc-card"><span class="cc-label" id="ccResultLabel"></span><h2 id="ccWinner" tabindex="-1"></h2><p id="ccSummary"></p></div>
      <h3 class="cc-label">FINAL STANDINGS</h3>
      <details class="standings72"><summary>Full scores</summary><div id="ccRanks"></div></details><details class="recap72"><summary>Highlights &amp; player stats</summary><div class="match-highlights" id="challengeHighlights"></div></details>
      <button type="button" class="primary-btn" id="ccAgain">PLAY AGAIN</button>
      <button type="button" class="text-btn" id="ccChange">Change game settings</button><button type="button" id="beatFinishHome">Home</button>
    </div>`;
  bindClick("skipPersonalBeat",skipPersonalBeat);
  bindClick("ccCheck",()=>{
    if(!challengeCurrentCard?.memory || challengeCardJudged || getElement("ccCheck").hidden) return;
    stopChallengeModeTimer();
    challengeModeTimeLeft=0;
    paintChallengeClock("CHECK YOUR ANSWER");
    syncChallengeControls();
    getElement("ccCheck").hidden=true;
    setText("ccTask",challengeCurrentCard.task);
    teachChallenge(true);
  });
  bindClick("beatReady",beginOffer);
  bindClick("beatContinue",continueBeat);
  bindClick("beatScores",beatScores);bindClick("beatPause",openPause);
  bindClick("beatAdd",()=>countBeat(1));
  bindClick("beatUndo",()=>countBeat(-1));
  bindResultSwipe();
  bindClick("ccYes",()=>judgeChallengeCard(true));
  bindClick("ccNo",()=>judgeChallengeCard(false));
  bindClick("ccAgain",startChallengeCardsMode);
  bindClick("beatFinishHome",backToHome);bindClick("ccChange",()=>{
    const count=players.length;
    
    enterSetup("challenge",count);
  });
  bindClick("challengeHomeBtn",()=>challengeFinished?backToHome():askHome());
  bindClick("passReady",()=>commitBet(false));
  bindClick("raiseBet",()=>commitBet(true));
}

function paintChallengeClock(status) {
  const s=Math.ceil(challengeModeTimeLeft);
  setText("ccTime",String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0"));
  getElement("ccClock").style.color=s<=5?"#ff6478":s<=10?"#ff9b45":"#ffd84d";
  getElement("ccFill").style.transform="scaleX("+challengeModeTimeLeft/challengeModeDuration+")";
  if (status) setText("ccStatus",status);
}

function syncChallengeControls() {
  const locked=challengeCardJudged || challengeFinished;
  for(const id of ["ccYes","ccNo"])setButtonDisabled(id,locked);
}

function resetChallengeModeTimer() {
  if (challengeCardJudged || challengeFinished) return;
  stopChallengeModeTimer();
  getElement("ccCheck").hidden=true;
  setText("ccTask",challengeCurrentCard.task||explain(challengeCurrentCard));
  challengeModeTimeLeft=challengeModeDuration;
    refreshMusic();
  paintChallengeClock("READY WHEN YOU ARE");
  syncChallengeControls();
}

function stopChallengeModeTimer() {
  clearInterval(challengeModeTimer);
  challengeModeTimer=null;
  challengeModeRunning=false;
  challengeModeDeadline=0;
    refreshMusic();
}

function startChallengeModeTimer() {
  if (!challengeCurrentCard || activePlayMode!=="challenge" || challengeFinished || challengeModeRunning || challengeCardJudged || challengeModeTimeLeft<=0) return;
  updateMemoryTask();
  challengeModeRunning=true;
  challengeModeDeadline=Date.now()+challengeModeTimeLeft*1000;
    refreshMusic();
  syncChallengeControls();
  paintChallengeClock("TIME REMAINING");
  playSound("timerStart");
  challengeModeTimer=setInterval(()=>{
    if(pauseState)return;
    if (activePlayMode!=="challenge") return stopChallengeModeTimer();
    const before=Math.ceil(challengeModeTimeLeft);
    refreshMusic();
    challengeModeTimeLeft=Math.max(0,(challengeModeDeadline-Date.now())/1000);
    updateMemoryTask();
    paintChallengeClock();
    if (!challengeModeTimeLeft) {
      stopChallengeModeTimer();
      paintChallengeClock("TIME'S UP!");
      teachChallenge(true);
      syncChallengeControls();
      playSound("timeUp");
    } else if (before!==Math.ceil(challengeModeTimeLeft) && challengeModeTimeLeft<=10) finalTick(Math.ceil(challengeModeTimeLeft),"ccTime");
  },100);
}

function pauseChallengeModeTimer() {
  if (!challengeModeRunning) return;
  challengeModeTimeLeft=Math.max(0,(challengeModeDeadline-Date.now())/1000);
  stopChallengeModeTimer();
  paintChallengeClock(challengeModeTimeLeft?"PAUSED":"TIME'S UP!");
  syncChallengeControls();
  playSound(challengeModeTimeLeft?"pause":"timeUp");
}

function finishChallengeCardsMode() {
  cancelReady();
  if (challengeFinished || activePlayMode!=="challenge") return;
  if(wildClassic){
    wildClassic=false;activePlayMode="classic";
    clearTimeout(challengeAdvance);
    return finishGame();
  }
  clearStep();
  challengeFinished=true;
  for(const id of ["beatPass","beatResult","beatScores","beatPause"])getElement(id).hidden=true;
  setText("ccRound","Results");
  clearTimeout(challengeAdvance);
  stopChallengeModeTimer();
  stopMusic();
  getElement("handover").hidden=true;
  getElement("ccGame").hidden=true;
  syncWake();
  getElement("ccResults").hidden=false;
  getElement("turnRoles").hidden=true;
  const sorted=[...players].sort((a,b)=>b.score-a.score);
  const leaders=sorted.filter(p=>p.score===sorted[0].score);
  const solo=players.length===1;
  const ranked=challengeCardIndex>0 && !solo;
  pixelPodium("ccRanks",challengeCardIndex?leaders:[],sorted);
  setText("ccResultLabel",ranked?(leaders.length>1?"JOINT WINNERS":"WINNER"):solo?"SOLO RESULT":"GAME ENDED");
  setText("ccWinner",ranked?leaders.map(p=>seatName(players.indexOf(p))).join(" & "):solo?players[0].name:"No cards judged");
  setText("ccSummary",challengeModeScore+" of "+challengeCardIndex+" bets won"+(ranked?winningMargin(leaders):""));
  const list=getElement("ccRanks");
  list.replaceChildren();
  sorted.forEach(player=>{
    const row=document.createElement("div");
    row.className="cc-player cc-row";
    const avatar=document.createElement("img");
    avatar.src=player.avatar;
    avatar.alt="";
    const name=document.createElement("strong");
    name.textContent=playerLabel(player);
    const points=document.createElement("b");
    points.textContent=player.score+" PTS";
    const rank=document.createElement("span");
    rank.textContent="#"+(1+sorted.findIndex(p=>p.score===player.score));
    tint49(row,player);row.append(rank,avatar,name,points);
    list.appendChild(row);
  });
  const ranks72=getElement("ccRanks")?.closest?.("details");if(ranks72)ranks72.open=false;
  renderRecap("challengeHighlights",true);
  getElement("ccWinner").focus();
  if (challengeCardIndex){
    feedback("win","ccWinner");
    animateCue(getElement("ccWinner"),[{opacity:.55,translate:"0 8px"},{opacity:1,translate:"0 0"}],280);
  }
}

function bindModeSelection() {
  document.querySelectorAll("[data-game-mode]").forEach(button => {
    if (button.dataset.gameBound === "true") return;

    button.addEventListener("click", () => {
      const mode = button.dataset.gameMode;
      activePlayMode = ["challenge","challenge-cards","challengeCards"].includes(mode) ? "challenge" : "classic";

      document.querySelectorAll("[data-game-mode]").forEach(option => {
        option.classList.toggle("selected", option === button);
      });

      playSound("select");

      chooseMode(partyModes.some(([id])=>id===mode)?mode:"challenge");
    });

    button.dataset.gameBound = "true";
  });
}

/* =========================================================
   GLOBAL TIMER CLEANUP
   ========================================================= */

function stopAllTimers() {
  clearAuction();
  if(performanceRun)endImprov();
  cancelReady();
  cancelCallout();
  stopClassicTimer();
  stopSwipeTimer();
  stopChallengeModeTimer();
}

/* =========================================================
   QUIT AND RESTART
   ========================================================= */

/* =========================================================
   MAIN EVENT LISTENERS
   ========================================================= */

function bindEvents() {

  bindClick("nextCardBtn", () => {
    if (activePlayMode !== "classic") return;

    if (challengeActive) {
      showToast("FINISH THE CURRENT ROUND FIRST");
      return;
    }

    if (currentCard && !challengeActive) {
      nextRound();
    } else {
      dealCard();
    }
  });

  bindClick("skipCardBtn", skipCategory);

  bindClick("startTimerBtn", startTimer);
  bindClick("pauseTimerBtn", pauseTimer);
  bindClick("finishRoundBtn", () => {
  if (!challengeActive) return;

  stopClassicTimer();
  updateTimerDisplay();

  setText("timerMessage", "ROUND FINISHED!");
  setButtonDisabled("startTimerBtn", true);
  setButtonDisabled("pauseTimerBtn", true);
  setButtonDisabled("finishRoundBtn", true);

  showRoundScoreEntry();
});

  bindClick("continueRoundBtn", nextRound);

  bindClick("showScoreboardBtn", toggleScoreboard);
  bindClick("closeScoreboardBtn", closeScoreboard);

  bindClick("playAgainBtn",playAgain);
  bindClick("classicChange",()=>{const n=players.length;backToHome();enterSetup("classic",n)});
  bindClick("backToHomeBtn", backToHome);

  const gameModal = getElement("gameModal");

if (gameModal && !gameModal.dataset.actionsBound) {
  gameModal.addEventListener("click", event => {
    const button = event.target.closest("#modalConfirmBtn, #modalCancelBtn");

    if (!button) return;

    event.preventDefault();

    if (button.id === "modalConfirmBtn") {
      confirmModal();
    } else {
      closeModal();
    }
  });

  gameModal.dataset.actionsBound = "true";
}

  if (!document.body.dataset.escapeBound) {
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && !pauseState) {
        closeModal();
        closeScoreboard();
      }
    });

    document.body.dataset.escapeBound = "true";
  }
}

/* =========================================================
   INITIALISE
   ========================================================= */

const finish7=`body{--go7:#ffda60;--yes7:#79f3c9;--no7:#ae2143;--ink7:#111933;--blue7:#273b63;--edge7:14px}
body.pixel-party{--edge7:4px}
body .screen .bo-nav{width:100%;max-width:510px;box-sizing:border-box;grid-template-columns:minmax(62px,1fr) minmax(0,2fr) minmax(62px,1fr);height:auto;overflow-wrap:anywhere}
body .screen .bo-nav .aux7,body #screenPlay .bo-nav #showScoreboardBtn.aux7{grid-column:1/-1;width:auto;justify-self:center;min-width:46%;padding:5px 15px;min-height:44px;background:var(--blue7);color:#fff}
body .bo-nav #roundDisplay{display:block;color:#dfebff;letter-spacing:.3px}
body #boPause{overflow:auto;overscroll-behavior:contain}
body #boPause button,body .screen .bo-nav button,body .screen :is(#ccAgain,#ccChange,#beatFinishHome,#classicChange,#playAgainBtn,#backToHomeBtn,#ccYes,#ccNo,#actGo,#passReady,#swipeStartTimerBtn){border-radius:var(--edge7);min-height:46px;cursor:pointer;overflow-wrap:anywhere;touch-action:manipulation}
body.pixel-party #screenPlay .bo-nav #roundDisplay{color:#101831!important;text-shadow:none!important}
body #boPause button.resume,body:not(.pixel-party) .screen :is(#ccAgain,#playAgainBtn,#actGo,#passReady,#swipeStartTimerBtn){background:var(--go7)!important;color:var(--ink7)!important;text-shadow:none!important}
body .screen #ccDecision #ccYes{background:var(--yes7)!important;color:var(--ink7)!important;text-shadow:none!important}
body .screen #ccDecision #ccNo,body #boPause button.danger{background:var(--no7)!important;color:white!important}
body #boPause button.finish{background:#383248;color:var(--go7)}
body #screenCelebration .celebration-actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
body #screenCelebration .celebration-actions button{width:100%;margin:0;min-width:0}
body #screenCelebration #playAgainBtn{grid-column:1/-1}
body .screen :is(#classicChange,#backToHomeBtn,#ccChange,#beatFinishHome){background:var(--blue7);color:#fff;border:1px solid #718ac1;padding:10px;font:bold 16px Arial}
body #screenChallengeCards #ccResults :is(#ccChange,#beatFinishHome){display:block;width:100%;margin-top:10px}
body #kids article .bo-nav{--accent:#182953;--bo-panel:#fffbdb}
body #kids .bo-nav button.quiet{padding:6px!important;font-size:15px!important;margin:0!important}
body #screenChallengeCards #turnRoles img{width:32px;height:32px;object-fit:cover;align-self:center;border-radius:50%;border:2px solid var(--seat)}
body #screenChallengeCards #turnRoles:not([hidden]){display:grid;text-align:center;color:white;margin:0 auto 8px;grid-template-columns:repeat(auto-fit,minmax(min(132px,100%),1fr));gap:8px;align-items:stretch;padding:0;background:none}
body #screenChallengeCards #turnRoles :is(#playingSeat,#holdingSeat):not([hidden]){display:flex;flex-direction:column;justify-content:center;gap:4px;background:#14233c;border:1px solid var(--seat,#7995cc);border-radius:var(--edge7);padding:9px 6px;min-width:0;overflow-wrap:anywhere}
body #screenChallengeCards #turnRoles :is(#playingSeat,#holdingSeat) small{display:block!important;font:700 13px/1.25 Arial!important;color:white!important;letter-spacing:0!important}
body #screenChallengeCards #turnRoles :is(#playingSeat,#holdingSeat) strong{display:block;overflow-wrap:anywhere;color:var(--seat,#fff)!important;font-size:clamp(21px,6vw,30px)!important;line-height:1.15!important}
body .screen :is(#activeCard,#ccCard,#swipeActiveCard,#actPanel){overflow-wrap:anywhere}
body .screen [data-family=special]{border-color:#c994ff!important}
body .screen [data-family=wild]{border-color:#ffae60!important}
body .screen [data-family=personal]{border-color:#ff93c9!important}
body #partyContent .mix7{padding:12px 0}

body #partyContent .mix7 label{flex-wrap:wrap;padding:9px 0}
body #partyContent .mix7 input{width:100%;min-height:32px;accent-color:var(--go7)}
body :is(button,a,summary,input):focus-visible{outline:3px solid #8fffe2!important;outline-offset:3px}
body button:disabled{cursor:default}
body :is(.bo-nav,#boPause,.celebration-actions) button:not(:disabled):active{filter:brightness(.85)}
@media(prefers-reduced-motion:reduce){body :is(.screen,dialog) *{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important}}
`;
function initialiseGame() {
  if (initialiseGame.hasRun) return;
  initialiseGame.hasRun = true;

  installPartyHome();
  installEffects();
  installMusic();
  installCallout();
  installScoring();
  installMatch();
  installRecap();
  installSetup();
  // Ensure no confirmation popup is visible when the game opens.
  closeModal();

  renderPlayerSetup();

  updateAudioButtons();

  hideElement("biddingPanel");
  hideElement("challengePanel");
  hideElement("roundResultPanel");
  hideElement("scoreboardPanel");

  bindModeSelection();
  installPolish();
  installGuide();install49();
  for(const id of ["playersBackBtn","optionsBackBtn","confirmBackBtn"]){
    setText(id,"← BACK");
  }

  bindEvents();

  createSwipeModeScreen();
  createChallengeCardsScreen();
  installTheme();
  const finishStyle=document.createElement("style");finishStyle.textContent=finish7;document.head.appendChild(finishStyle);

  showScreen("screenWelcome");installLivingRoom();studioTheme();
  if(!DEV.kids.enabled)getElement("openKids").hidden=true;

  console.log(
    "BET ON IT! ready. " +
    TOTAL_CATEGORY_CARDS +
    " category cards loaded across " +
    Object.keys(ALL_CATEGORIES).length +
    " themes."
  );

  if (!STUDIO && TOTAL_CATEGORY_CARDS !== 1299) {
    console.warn(
      "Category library check: expected 1299 cards, found " +
      TOTAL_CATEGORY_CARDS
    );
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initialiseGame, {
    once: true
  });
} else {
  initialiseGame();
}

/* BET ON IT! — Classic presentation. No game state or controls are replaced. */
;(() => {
  function installClassicStyle() {
    if (document.getElementById("classicQuickfireStyle")) return;
    const style = document.createElement("style");
    style.id = "classicQuickfireStyle";
    style.textContent = `
:is(#screenWelcome,#screenRules,#screenPlayers,#screenOptions,#screenConfirm,#screenPlay,#screenCelebration) {
  --ink:#10152c;
  --gold:#ffd84d;
  --soft:#c5d1ef;
  --line:#435786;
  --surface:linear-gradient(145deg,#202e54,#131b36);
  --face:radial-gradient(ellipse at 50% 0%,#364984,transparent 72%),linear-gradient(140deg,#1b274b,#10152c);
  --depth:0 7px 0 -2px #28355c,0 13px 0 -5px #17203e,0 16px 25px #07092466;
  width:100%;max-width:500px;margin-inline:auto;padding-bottom:22px;
}
:is(#screenWelcome,#screenRules,#screenPlayers,#screenOptions,#screenConfirm,#screenPlay,#screenCelebration) button {
  border-radius:13px;min-width:0;overflow-wrap:anywhere;font-weight:900;
}
:is(#screenWelcome,#screenRules,#screenPlayers,#screenOptions,#screenConfirm,#screenPlay,#screenCelebration) :is(button,input):focus-visible {
  outline:3px solid #83dcff;outline-offset:2px;
}
:is(#screenRules,#screenPlayers,#screenOptions,#screenConfirm,#screenCelebration) :is(.screen-heading,.classic-rules-hero) {
  background:var(--face);border:1px solid #657bb3;border-radius:21px;
  box-shadow:var(--depth);padding:18px 12px;margin:8px 0 23px;text-align:center;
}
:is(#screenRules,#screenPlayers,#screenOptions,#screenConfirm,#screenCelebration) :is(.screen-heading,.classic-rules-hero) h1,
#screenPlay :is(#roundScorePanel,#roundResultPanel) h2 {
  font:italic 1000 clamp(23px,6.6vw,32px)/1.06 Arial;color:white;letter-spacing:-.8px;
  text-transform:uppercase;text-shadow:none;margin:5px 0;text-wrap:balance;
}
:is(#screenRules,#screenPlayers,#screenOptions,#screenConfirm,#screenCelebration) :is(.screen-heading,.classic-rules-hero) h1::before,
#screenPlay #roundScorePanel h2::before {content:"// ";color:var(--gold)}
:is(#screenRules,#screenPlayers,#screenOptions,#screenConfirm,#screenCelebration) :is(.eyebrow,.classic-rules-eyebrow,.section-label,.winner-label) {
  color:var(--gold);font-size:11px;letter-spacing:1.5px;font-weight:900;
}
:is(#screenPlayers,#screenOptions,#screenConfirm,#screenPlay) :is(.setup-panel,.options-panel,.confirmation-panel,.bidding-panel,#challengePanel,#roundScorePanel,#roundResultPanel,#scoreboardPanel) {
  border:1px solid var(--line);border-radius:20px;background:var(--surface);
  padding:clamp(11px,3.6vw,18px);box-shadow:0 8px 22px #07092444;
}
:is(#screenRules,#screenPlayers,#screenOptions,#screenConfirm,#screenCelebration) :is(.screen-actions,.celebration-actions) {gap:10px;margin-top:18px}
:is(#screenRules,#screenPlayers,#screenOptions,#screenConfirm,#screenCelebration) :is(.screen-actions,.celebration-actions) .primary-btn,
#screenPlay :is(#startTimerBtn,#nextCardBtn,#saveRoundScoreBtn,#continueNextRoundBtn,#placeBidBtn,#continueRoundBtn) {
  min-height:50px;background:var(--gold);color:var(--ink);border:1px solid #ffeb95;
  box-shadow:0 4px 0 #98701b;font-size:14px;letter-spacing:.4px;border-radius:13px;
}
:is(#screenRules,#screenPlayers,#screenOptions,#screenConfirm,#screenCelebration) .screen-actions .text-btn {
  color:var(--soft);min-height:44px;margin:0 auto;
}
/* Menu and rules */
#screenWelcome .welcome-content {padding:6px 0 18px}
#screenWelcome .main-logo {max-height:clamp(112px,21svh,180px);object-fit:contain}
#screenWelcome .welcome-tagline {color:var(--gold);box-shadow:none;margin:6px auto;letter-spacing:1.5px}
#screenWelcome .welcome-description {margin:10px auto 16px;font-size:14px;color:var(--soft);line-height:1.45}
#screenWelcome .game-mode-options {gap:13px;margin:16px 0}
#screenWelcome .game-mode-option {
  min-height:88px;padding:14px;gap:13px;border-radius:19px;background:var(--face);
  border:1px solid #576d9f;box-shadow:0 5px 0 -1px #202c4c;
}
#screenWelcome .game-mode-option:is(.selected,:hover,:focus-visible) {border-color:var(--gold);box-shadow:0 5px 0 -1px #746138}
#screenWelcome .game-mode-icon {background:#111a36;border:1px solid #5871ac;border-radius:14px}
#screenWelcome .game-mode-info strong {color:white;font-size:clamp(16px,4.6vw,21px);font-style:italic}
#screenWelcome .game-mode-info span,#screenRules .classic-rule-tile p,#screenRules .rule-content p {
  font-size:13px;color:var(--soft);line-height:1.45;
}

/* Setup, themes and confirmation */
#screenPlayers :is(.mode-btn,.player-count-btn),#screenOptions .classic-theme-btn,
#screenConfirm .confirmation-item,#screenPlay .player-turn-choices button {
  background:#141e3b;border:1px solid var(--line);color:#e4ebff;box-shadow:none;border-radius:13px;
  min-height:44px;font-size:13px;
}
#screenPlayers .mode-btn {min-height:76px}
#screenOptions .classic-theme-btn {min-height:54px}
#screenPlayers :is(.mode-btn,.player-count-btn).selected,#screenOptions .classic-theme-btn.selected,
#screenPlay .player-turn-choices button:is(:hover,:focus-visible) {
  color:var(--gold);border-color:var(--gold);background:#373142;box-shadow:inset 0 0 0 1px #ffd84d44;
}
#screenPlayers #playerSetupList .player-setup-item,#screenConfirm .confirm-player {
  border-radius:14px;border:1px solid #405583;background:#121b34;padding:9px;overflow-wrap:anywhere;font-size:14px;
}
#screenPlayers #playerSetupList .player-name-field {font-size:16px;min-height:44px;background:#0d152c;border-radius:10px}
#screenPlayers #playerSetupList .player-setup-avatar,#screenConfirm .confirm-player-avatar {
  border-radius:12px;background:#293e70;border:1px solid #526ba4;object-fit:contain;
}
#screenConfirm .confirmation-players {border-radius:16px;background:var(--face);border-color:#576fa6}
#screenConfirm .confirmation-label {color:var(--soft);font-size:10px}
#screenConfirm .confirmation-item > strong {font-size:14px;color:var(--gold)}
/* Draw, bid and play */
#screenPlay #roundDisplay {font:bold italic 15px Arial;color:var(--gold)}
#screenPlay :is(#showScoreboardBtn,#skipCardBtn,#pauseTimerBtn,#passBidBtn,.player-turn-btn) {
  color:#e4ebff;background:#202e54;border:1px solid #576fa6;min-height:44px;box-shadow:none;
}
#screenPlay .classic-choice-card {background:var(--face);border:1px solid var(--choice-accent);border-radius:17px;
  box-shadow:0 6px 0 -2px #27365f;min-height:clamp(170px,28svh,245px);padding:15px 4px}
#screenPlay .choice-medium {--choice-accent:#ffba67}
#screenPlay .choice-hard {--choice-accent:#ff8799}
#screenPlay .classic-choice-card strong {color:var(--choice-accent);text-shadow:0 0 18px #ffffff25}
#screenPlay .classic-choice-card span:last-child {font-size:clamp(10px,2.8vw,13px);letter-spacing:.4px}
#screenPlay #cardStackContainer {height:auto;margin-bottom:18px}
#screenPlay #activeCard {
  height:auto;min-height:clamp(235px,35svh,350px);padding:18px;border:1px solid #657bb3;
  background:var(--face);border-radius:24px;box-shadow:var(--depth);text-align:center;
}
#screenPlay .card-shadow {border-radius:22px}
#screenPlay #categoryDisplay {
  color:white;font:900 clamp(24px,7vw,36px)/1.12 Arial;letter-spacing:-.7px;
  text-transform:uppercase;text-wrap:balance;overflow-wrap:anywhere;text-shadow:none;
}
#screenPlay #categoryBadge {
  color:var(--level-color,var(--gold));background:#10152ccc;border:1px solid currentColor;
  font:bold 11px/1.35 Arial;letter-spacing:1px;max-width:100%;padding:6px 11px;border-radius:22px;
}
#screenPlay :is(#cardInstruction,#cardHint,#bidStatus,#currentBidText) {color:var(--soft);font-size:12px;overflow-wrap:anywhere}
#screenPlay .player-turn-choices button {overflow-wrap:anywhere;padding:12px}
#screenPlay.challenge-live-layout #cardStackContainer {height:auto;min-height:116px;margin-bottom:7px}
#screenPlay.challenge-live-layout #activeCard {min-height:116px;height:auto;padding:14px}
#screenPlay.challenge-live-layout #categoryDisplay {font-size:clamp(20px,5.7vw,28px)}
#screenPlay #challengePanel {background:var(--face);border-color:#657bb3;box-shadow:var(--depth);margin-bottom:18px}
#screenPlay #challengePlayerName {color:white;font-size:clamp(20px,6vw,28px);overflow-wrap:anywhere}
#screenPlay #timerDisplay {
  display:block;width:100%;height:auto;min-height:0;max-width:none;min-width:0;margin:12px auto 6px;padding:0 0 19px;
  position:relative;background:none;border:none;border-radius:0;box-shadow:none;text-shadow:none;
  color:var(--clock-color,var(--gold));font:900 clamp(46px,12vw,66px)/1 Arial;
  font-variant-numeric:tabular-nums;text-align:center;animation:none;
}
#screenPlay #timerDisplay::before,#screenPlay #timerDisplay::after {
  content:"";position:absolute;bottom:0;left:0;width:100%;height:9px;border-radius:10px;background:#394260;pointer-events:none;
}
#screenPlay #timerDisplay::after {background:currentColor;transform-origin:left;transform:scaleX(var(--fraction,1));transition:transform .18s linear}
#screenPlay #timerDisplay[data-reset]::after {transition:none}
#screenPlay #finishRoundBtn:enabled {background:#ff8495;color:#21162c;border-color:#ffafbb;box-shadow:none}
/* Round results, standings and winner */
#screenPlay :is(#roundScorePanel,#roundResultPanel) {background:var(--face);text-align:center;overflow-wrap:anywhere}
#screenPlay #roundScorePanel input {min-height:60px;margin:14px auto;border:1px solid var(--gold);box-shadow:none}
#screenPlay #roundScorePanel .quick-score-btn {
  min-height:44px;min-width:0;background:#141e3b;color:#70e8bc;border:1px solid #429f89;box-shadow:none;font-size:17px;
}
#screenPlay #roundScorePanel .score-total-display {background:#101a35;border:1px solid var(--line);margin:16px auto}
#screenPlay #roundPointsChange.points-negative {color:#ff8799}
#screenPlay #scoreboardPanel .score-player,#screenCelebration #finalStandingsList > * {
  background:#141e3b;border:1px solid var(--line);border-radius:13px;min-height:46px;
  padding:11px 13px;color:#f3f6ff;overflow-wrap:anywhere;font-size:14px;
}
#screenPlay #scoreboardPanel .score-name {min-width:0;white-space:normal;overflow-wrap:anywhere}
#screenPlay #scoreboardPanel .score-value {color:var(--gold);font-variant-numeric:tabular-nums}
#screenPlay #scoreboardPanel .score-player.rank-1,#screenCelebration #finalStandingsList > :first-child {
  border-color:var(--gold);background:linear-gradient(115deg,#413622,#232747);color:var(--gold);
}
#screenPlay #scoreboardPanel .score-player.rank-2,#screenCelebration #finalStandingsList > :nth-child(2) {border-color:#aabde0}
#screenPlay #scoreboardPanel .score-player.rank-3,#screenCelebration #finalStandingsList > :nth-child(3) {border-color:#bc855c}
#screenCelebration .winner-card {
  padding:24px 16px;border-radius:24px;border:1px solid #ffd84d;
  background:radial-gradient(ellipse at 50% 0%,#ffd84d2e,transparent 62%),var(--face);
  box-shadow:var(--depth);margin:16px auto 26px;
}
#screenCelebration .winner-trophy {font-size:clamp(48px,15vw,72px);filter:drop-shadow(0 5px 12px #ffd84d44)}
#screenCelebration #winnerName {color:white;font:italic 1000 clamp(28px,8vw,42px)/1.08 Arial;overflow-wrap:anywhere}
#screenCelebration #winnerScore {color:var(--gold);font-size:23px}
#screenCelebration .celebration-actions button {min-height:48px}
@media(max-width:360px){
  #screenPlayers .player-count-buttons {grid-template-columns:repeat(4,minmax(0,1fr))}
  #screenPlay .classic-card-picker {gap:6px}
  #screenWelcome .game-mode-option {padding:10px;gap:8px}
}
    `;
    document.head.appendChild(style);

    // Mirror the existing readouts. The game remains the only source of time and difficulty.
    function mirror(id, paint) {
      const node = document.getElementById(id);
      if (!node) return;
      const refresh = () => paint(node, node.textContent.trim());
      refresh();
      new MutationObserver(refresh).observe(node, {childList:true, characterData:true, subtree:true});
    }
    mirror("categoryBadge", (node, text) => {
      const level = text.split("·").pop().trim().toUpperCase();
      const colour = LEVEL_COLOURS[DIFFICULTIES.find(d=>d.toUpperCase()===level)];
      node.style.setProperty("--level-color", colour || "#ffd84d");
    });
    mirror("timerDisplay", (node, text) => {
      const seconds = Number(text);
      if (!Number.isFinite(seconds) || duration <= 0) return;
      const limit=roundSeconds(duration,classicSpecial);
      node.toggleAttribute("data-reset", seconds >= limit);
      node.style.setProperty("--fraction", String(Math.max(0, Math.min(1, seconds / limit))));
      node.style.setProperty("--clock-color", seconds <= 5 ? "#ff6478" : seconds <= 10 ? "#ff9b45" : "#ffd84d");
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", installClassicStyle, {once:true});
  } else {
    installClassicStyle();
  }
})();