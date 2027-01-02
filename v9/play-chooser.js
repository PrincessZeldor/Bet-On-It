/* Bet On It! — shared edition chooser. This file does not manage game or room state. */
(() => {
  "use strict";
  const chooser = document.getElementById("boiPlayChooser");
  const app = document.getElementById("boiApp");
  if (!chooser || !app) return;
  const edition = chooser.dataset.edition;
  if (edition !== "single" && edition !== "multiplayer") return;

  // These are the existing, separate deployments. Cross-edition links explicitly
  // select their destination so the user never encounters a second chooser.
  const destinations = {
    single: "https://princesszeldor.github.io/Bet-On-It/?play=single",
    multiplayer: "https://bet-on-it-multiplayer.onrender.com/?play=multiplayer"
  };
  const invitation = /^#join=\d{6}$/.test(location.hash);
  let resuming = false;
  if (edition === "multiplayer") {
    try {
      // The multiplayer game owns this credential and its validation. Merely
      // bypass the chooser if that game will try resuming an existing seat.
      resuming = Boolean(JSON.parse(sessionStorage.getItem("bet.multiplayer.tab.1")));
    } catch {}
  }
  const hosting = edition==="single" && new URLSearchParams(location.search).get("play")==="host";
  const direct = hosting || new URLSearchParams(location.search).get("play") === edition;

  function displayChoice(show) {
    chooser.hidden = !show;
    app.hidden = show;
    app.inert = show;
  }

  // Mount the single-phone home switch after the existing game builds its
  // dynamic home. Do not replace the home, its controls, or the engine.
  function mountSingleSwitch() {
    const home = document.getElementById("partyHome");
    const brand = home?.querySelector(".party-brand");
    if (!home || !brand) return false;
    if (document.getElementById("boiSwitchEdition")) return true;
    const panel = document.createElement("div");
    panel.className = "boi-home-switch";
    const label = document.createElement("span");
    label.className = "boi-current-edition";
    label.textContent = hosting?"Host Mode":"Pass the Phone";
    const link = document.createElement("a");
    link.id = "boiSwitchEdition";
    link.className = "boi-switch-link";
    link.tabIndex = 0;
    link.href = destinations.multiplayer;
    link.textContent = "Switch to multiplayer →";
    const change=document.createElement("a");
    change.className="boi-switch-link";
    change.href=(hosting?"?play=single":"?play=host")+"&trial="+encodeURIComponent(new URLSearchParams(location.search).get("trial")||"");
    change.textContent=hosting?"Pass the Phone":"Host Mode";
    link.textContent="Online Multiplayer";
    panel.append(label,change,link);
    brand.after(panel);
    const oldLabel = home.querySelector(".party-top > span");
    if (oldLabel) oldLabel.textContent = "CHOOSE A GAME";
    return true;
  }
  if (edition === "single" && !mountSingleSwitch()) {
    const homeScreen = document.getElementById("screenWelcome");
    if (homeScreen && typeof MutationObserver !== "undefined") {
      const observer = new MutationObserver(() => {
        if (mountSingleSwitch()) observer.disconnect();
      });
      observer.observe(homeScreen, { childList: true, subtree: true });
    }
  }

  const local = chooser.querySelector('[data-play="' + edition + '"]');
  if (local) {
    local.addEventListener("click", (event) => {
      // Retain native new-tab and modified-click behaviour.
      if (event.defaultPrevented || event.button > 0 || event.metaKey ||
          event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      try {
        const url = new URL(location.href);
        url.searchParams.set("play", edition);
        history.replaceState(history.state, "", url);
      } catch {}
      displayChoice(false);
      window.scrollTo(0, 0);
      const heading = app.querySelector("#partyHome .party-brand h1, #home h1") || app;
      if (!heading.hasAttribute("tabindex")) heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
    });
  }

  // Existing invited players and reconnecting seats must not be sent through
  // the welcome screen. Offline/TV invitation handling is preserved as well.
  const show = !direct && !invitation && !resuming;
  displayChoice(show);
  if (show) {
    document.getElementById("boiChooseTitle")?.focus({ preventScroll: true });
  }
})();
