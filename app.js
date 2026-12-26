"use strict";

/* =========================================================
   BET ON IT!
   Main game engine
   Classic Mode + Swipe Mode
   ========================================================= */


/* =========================================================
   CATEGORY LIBRARY
   ========================================================= */

const ALL_CATEGORIES = {

  "General": [
    "Things You Find in a Kitchen",
    "Things You Find in a Bathroom",
    "Things That Are Red",
    "Things That Are Round",
    "Things That Make a Noise",
    "Things You Wear",
    "Things You Take on Holiday",
    "Things Found in a Supermarket",
    "Things You Find in a Garden",
    "Things That Can Fly",
    "Things That Are Cold",
    "Things That Are Hot",
    "Things That Have Wheels",
    "Things You Find at a Party",
    "Things That Come in Pairs",
    "Things You Can Collect",
    "Things That Smell",
    "Things You Can Switch On",
    "Things You Can Break",
    "Things You Find in a Bedroom",
    "Things You Find in a School",
    "Things You Find at the Beach",
    "Things That Are Made of Wood",
    "Things That Have a Button",
    "Things That Can Be Recycled",
    "Things You Might Lose",
    "Things You Keep in Your Bag",
    "Things That Are Expensive",
    "Things That Are Tiny",
    "Things That Are Huge"
  ],

  "Pop Culture": [
    "Famous Celebrities",
    "Reality TV Stars",
    "Famous Couples",
    "Famous Families",
    "Famous Influencers",
    "Popular TV Shows",
    "Famous Talk Show Hosts",
    "Famous Comedians",
    "Superheroes",
    "Villains",
    "Famous Fictional Characters",
    "Popular Video Games",
    "Famous Cartoon Characters",
    "Famous Internet Memes",
    "Popular Streaming Shows",
    "Famous Boy Bands",
    "Famous Girl Groups",
    "Celebrity Chefs",
    "Famous Models",
    "Famous YouTubers",
    "Famous Social Media Platforms",
    "Famous Animated Films",
    "Famous Game Show Hosts",
    "Famous Award Shows",
    "Famous Catchphrases"
  ],

  "Movies": [
    "Disney Films",
    "Pixar Films",
    "Harry Potter Characters",
    "Marvel Characters",
    "DC Characters",
    "James Bond Films",
    "Horror Films",
    "Romantic Comedies",
    "Animated Films",
    "Oscar-Winning Films",
    "Films Starring Tom Hanks",
    "Films Starring Julia Roberts",
    "Films with a Sequel",
    "Films Set in Space",
    "Films About Animals",
    "Films with a Famous Dance Scene",
    "Famous Film Villains",
    "Famous Film Heroes",
    "Famous Film Directors",
    "Famous Movie Quotes",
    "Films Released in the 1990s",
    "Films Released in the 2000s",
    "Musical Films",
    "Christmas Films",
    "Films Based on Books"
  ],

  "The 90s": [
    "90s Pop Stars",
    "90s Boy Bands",
    "90s Girl Groups",
    "90s TV Shows",
    "90s Cartoons",
    "90s Films",
    "90s Fashion Trends",
    "90s Toys",
    "90s Video Games",
    "90s Sitcom Characters",
    "90s One-Hit Wonders",
    "90s Dance Songs",
    "90s Supermodels",
    "90s R&B Singers",
    "90s Hip-Hop Artists",
    "90s Teen Idols",
    "90s Advertisements",
    "90s Slang",
    "Things You Had in a 90s Bedroom",
    "Things You Used Before Smartphones"
  ],

  "The 2010s": [
    "2010s Pop Stars",
    "2010s Hit Songs",
    "2010s TV Shows",
    "2010s Films",
    "2010s Reality Shows",
    "2010s Viral Trends",
    "2010s Internet Memes",
    "2010s Social Media Apps",
    "2010s Dance Challenges",
    "2010s Celebrity Couples",
    "2010s Boy Bands",
    "2010s Girl Groups",
    "2010s Video Games",
    "2010s Fashion Trends",
    "2010s Netflix Shows",
    "2010s Award-Winning Films",
    "2010s Famous YouTubers",
    "2010s One-Hit Wonders",
    "2010s Sporting Stars",
    "2010s News Stories"
  ],

  "Geography": [
    "Countries in Europe",
    "Countries in Africa",
    "Countries in Asia",
    "Countries in South America",
    "Countries in North America",
    "Countries in Oceania",
    "Capital Cities",
    "European Capital Cities",
    "US States",
    "Cities in the UK",
    "Cities in the USA",
    "Islands",
    "Rivers",
    "Mountains",
    "Oceans and Seas",
    "Deserts",
    "Famous Landmarks",
    "Countries That Start With S",
    "Countries That Start With A",
    "Countries That Start With B",
    "Countries With Red in Their Flag",
    "Countries With Blue in Their Flag",
    "Countries That Have a Coastline",
    "Famous Bridges",
    "Famous Waterfalls"
  ],

  "History": [
    "Ancient Civilisations",
    "Famous Kings and Queens",
    "British Monarchs",
    "Famous Historical Leaders",
    "Famous Explorers",
    "Famous Inventors",
    "Ancient Roman Gods",
    "Ancient Greek Gods",
    "Historical Battles",
    "Historical Empires",
    "Famous Historical Events",
    "Famous Scientists from History",
    "Famous Women in History",
    "Famous World Leaders",
    "Historical Discoveries",
    "Famous Pirates",
    "Famous Castles",
    "Ancient Wonders of the World",
    "Famous Archaeological Sites",
    "Historical Inventions"
  ],

  "Sport": [
    "Olympic Sports",
    "Football Teams",
    "Premier League Teams",
    "Famous Footballers",
    "Tennis Players",
    "Formula One Drivers",
    "Famous Boxers",
    "Golfers",
    "Cricket Teams",
    "Rugby Teams",
    "Basketball Teams",
    "NBA Players",
    "Famous Athletes",
    "Winter Olympic Sports",
    "Sports Played With a Ball",
    "Sports Played in Water",
    "Sports Equipment",
    "Famous Stadiums",
    "Grand Slam Tennis Tournaments",
    "Countries That Have Hosted the Olympics",
    "Famous Sporting Events",
    "Women's Sports Stars",
    "Football Managers",
    "Famous Sports Commentators",
    "Sports That Use a Racquet"
  ],

  "Science & Nature": [
    "Planets",
    "Animals in the Jungle",
    "Animals in the Ocean",
    "Birds",
    "Dog Breeds",
    "Cat Breeds",
    "Types of Fish",
    "Types of Insects",
    "Dinosaurs",
    "Flowers",
    "Trees",
    "Fruits",
    "Vegetables",
    "Types of Weather",
    "Natural Disasters",
    "Human Body Parts",
    "Bones in the Human Body",
    "Chemical Elements",
    "Constellations",
    "Types of Clouds",
    "Things Found in Space",
    "Endangered Animals",
    "Animals That Lay Eggs",
    "Animals That Hibernate",
    "Things That Grow in the Ground"
  ],

  "Music": [
    "Famous Singers",
    "Famous Bands",
    "Female Pop Singers",
    "Male Pop Singers",
    "Rock Bands",
    "R&B Singers",
    "Rap Artists",
    "Country Singers",
    "Music Festivals",
    "Musical Instruments",
    "Songs with a Number in the Title",
    "Songs with a Colour in the Title",
    "Songs with a Person's Name in the Title",
    "Songs About Love",
    "Christmas Songs",
    "Eurovision Winners",
    "Grammy Award Winners",
    "Famous DJs",
    "One-Hit Wonders",
    "Songs from Musicals",
    "Famous Album Titles",
    "Songs from the 1980s",
    "Songs from the 1990s",
    "Songs from the 2000s",
    "Songs from the 2010s"
  ],

  "Arts & Literature": [
    "Famous Authors",
    "Classic Novels",
    "Children's Books",
    "Fairy Tales",
    "Shakespeare Plays",
    "Famous Poets",
    "Famous Paintings",
    "Famous Painters",
    "Art Movements",
    "Literary Characters",
    "Book-to-Film Adaptations",
    "Famous Museums",
    "Famous Sculptures",
    "Types of Poetry",
    "Fictional Detectives",
    "Famous Book Series",
    "Famous Playwrights",
    "Musical Theatre Shows",
    "Famous Ballets",
    "Famous Opera Composers"
  ]

};


/* =========================================================
   AVATARS
   ========================================================= */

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
let selectedTheme = "ALL";
let duration = 30;

let deck = [];
let totalDeckSize = 0;
let currentCard = null;
let roundNum = 1;

let wager = 1;
let timeLeft = 30;
let timerInterval = null;
let timerRunning = false;

let selectedAvatarIdx = 0;

let currentBidderIndex = 0;
let highestBidderIndex = -1;
let highestBid = 0;
let eligibleBidders = [];

let biddingActive = false;
let challengeActive = false;
let cardRevealed = false;

let modalConfirmAction = null;
let toastTimeout = null;

let musicEnabled = true;
let sfxEnabled = true;

// Swipe Mode state
let activePlayMode = "classic";
let swipeDeck = [];
let swipeCurrentCard = null;
let swipeCardRevealed = false;
let swipeCardCount = 0;
let swipeSelectedTheme = "ALL";

let swipePointerStartX = 0;
let swipePointerStartY = 0;
let swipePointerActive = false;

let suppressSwipeClick = false;
let suppressSwipeClickTimeout = null;


/* =========================================================
   DEFAULT PLAYERS
   ========================================================= */

function createPlayer(name, avatarIndex) {
  return {
    name,
    avatar: AVATARS[avatarIndex % AVATARS.length],
    score: 0
  };
}

players = [
  createPlayer("Player 1", 0)
];


/* =========================================================
   DOM HELPERS
   ========================================================= */

function getElement(id) {
  return document.getElementById(id);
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

function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  const target = getElement(screenId);

  if (target) {
    target.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  updateClassicDiscardButton();
}

function setButtonDisabled(id, disabled) {
  const button = getElement(id);
  if (button) button.disabled = disabled;
}


/* =========================================================
   SOUND HELPERS
   ========================================================= */

function playSound(name) {
  if (!sfxEnabled) return;

  try {
    if (!window.Sound) return;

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
    }
  } catch (error) {
    console.warn("Sound playback unavailable:", error);
  }
}

function stopMusic() {
  try {
    window.Sound?.stopMusic();
  } catch (error) {
    console.warn("Music stop unavailable:", error);
  }
}

function startMusic() {
  if (!musicEnabled) return;

  try {
    window.Sound?.startMusic();
  } catch (error) {
    console.warn("Music playback unavailable:", error);
  }
}

function updateAudioButtons() {
  const musicButton = getElement("toggleMusicBtn");
  const sfxButton = getElement("toggleSfxBtn");

  if (musicButton) {
    musicButton.textContent = musicEnabled ? "♫ MUSIC: ON" : "♫ MUSIC: OFF";
    musicButton.classList.toggle("audio-off", !musicEnabled);
  }

  if (sfxButton) {
    sfxButton.textContent = sfxEnabled ? "🔊 SFX: ON" : "🔇 SFX: OFF";
    sfxButton.classList.toggle("audio-off", !sfxEnabled);
  }
}


/* =========================================================
   TOAST NOTIFICATIONS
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


/* =========================================================
   MODAL
   ========================================================= */

function openModal(title, message, confirmText, action, icon = "!") {
  setText("modalTitle", title);
  setText("modalMessage", message);
  setText("modalConfirmBtn", confirmText || "CONFIRM");
  setText("modalIcon", icon);

  modalConfirmAction = typeof action === "function" ? action : null;

  const modal = getElement("gameModal");
  if (modal) modal.classList.add("show");
}

function closeModal() {
  const modal = getElement("gameModal");
  if (modal) modal.classList.remove("show");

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

function setGameMode(mode) {
  gameMode = mode;

  getElement("modeSoloBtn")?.classList.toggle("selected", mode === "solo");
  getElement("modeGroupBtn")?.classList.toggle("selected", mode === "group");

  if (mode === "solo") {
    if (players.length > 1) {
      players = [players[0]];
    }

    if (players.length === 0) {
      players.push(createPlayer("Player 1", 0));
    }
  } else if (players.length < 2) {
    players.push(createPlayer("Player 2", 1));
  }

  renderPlayerSetup();
}

function addPlayer() {
  const input = getElement("playerNameInput");
  if (!input) return;

  const name = input.value.trim();

  if (!name) {
    showToast("ENTER A PLAYER OR TEAM NAME");
    input.focus();
    return;
  }

  if (gameMode === "solo") {
    showToast("SWITCH TO PLAYERS / TEAMS TO ADD MORE");
    return;
  }

  if (players.length >= 12) {
    showToast("MAXIMUM 12 PLAYERS OR TEAMS");
    return;
  }

  const duplicate = players.some(player =>
    player.name.toLowerCase() === name.toLowerCase()
  );

  if (duplicate) {
    showToast("THAT NAME IS ALREADY IN THE LINE-UP");
    return;
  }

  players.push(createPlayer(name, selectedAvatarIdx));

  input.value = "";
  selectedAvatarIdx = (selectedAvatarIdx + 1) % AVATARS.length;

  updateAvatarPreview();
  renderPlayerSetup();

  playSound("select");
}

function removePlayer(index) {
  if (players.length <= 1) {
    showToast("YOU NEED AT LEAST ONE PLAYER");
    return;
  }

  players.splice(index, 1);
  renderPlayerSetup();
}

function renderPlayerSetup() {
  const list = getElement("playerSetupList");
  if (!list) return;

  list.innerHTML = "";

  players.forEach((player, index) => {
    const row = document.createElement("div");
    row.className = "player-setup-item";

    const avatar = document.createElement("img");
    avatar.src = player.avatar;
    avatar.alt = "";

    const name = document.createElement("span");
    name.className = "player-setup-name";
    name.textContent = player.name;

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove-player-btn";
    remove.textContent = "×";
    remove.setAttribute("aria-label", "Remove " + player.name);
    remove.disabled = players.length <= 1 || gameMode === "solo";
    remove.addEventListener("click", () => removePlayer(index));

    row.append(avatar, name, remove);
    list.appendChild(row);
  });

  setText(
    "playerCount",
    players.length + (players.length === 1 ? " PLAYER" : " PLAYERS")
  );
}

function updateAvatarPreview() {
  const image = getElement("selectedAvatar");
  if (image) image.src = AVATARS[selectedAvatarIdx];
}

function changeAvatar(direction) {
  selectedAvatarIdx =
    (selectedAvatarIdx + direction + AVATARS.length) % AVATARS.length;

  updateAvatarPreview();
}


/* =========================================================
   OPTIONS AND CONFIRMATION
   ========================================================= */

function selectTheme(theme) {
  selectedTheme = theme;

  document.querySelectorAll(".theme-btn").forEach(button => {
    button.classList.toggle("selected", button.dataset.theme === theme);
  });
}

function selectDuration(seconds) {
  duration = Number(seconds);

  document.querySelectorAll(".duration-btn").forEach(button => {
    button.classList.toggle(
      "selected",
      Number(button.dataset.duration) === duration
    );
  });
}

function prepareConfirmation() {
  if (players.length === 0) {
    showToast("ADD AT LEAST ONE PLAYER");
    return;
  }

  setText("confirmMode", gameMode === "solo" ? "SOLO" : "PLAYERS / TEAMS");
  setText("confirmPlayerCount", String(players.length));
  setText(
    "confirmCategory",
    selectedTheme === "ALL" ? "ALL CATEGORIES" : selectedTheme.toUpperCase()
  );
  setText("confirmDuration", duration + " SECONDS");

  const list = getElement("confirmPlayerList");

  if (list) {
    list.innerHTML = "";

    players.forEach(player => {
      const item = document.createElement("div");
      item.className = "confirm-player";

      const image = document.createElement("img");
      image.src = player.avatar;
      image.alt = "";

      const name = document.createElement("span");
      name.textContent = player.name;

      item.append(image, name);
      list.appendChild(item);
    });
  }

  showScreen("screenConfirm");
}


/* =========================================================
   CATEGORY DECK
   ========================================================= */

function getAvailableCategories(theme = selectedTheme) {
  if (theme === "ALL") {
    return Object.entries(ALL_CATEGORIES).flatMap(([categoryTheme, categories]) =>
      categories.map(category => ({
        theme: categoryTheme,
        category
      }))
    );
  }

  const categories = ALL_CATEGORIES[theme] || [];

  return categories.map(category => ({
    theme,
    category
  }));
}

function shuffleArray(array) {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

function buildDeck() {
  deck = shuffleArray(getAvailableCategories());
  totalDeckSize = deck.length;
}

function drawCategory() {
  if (deck.length === 0) {
    buildDeck();
    showToast("NEW CATEGORY DECK!");
  }

  currentCard = deck.pop();

  return currentCard;
}


/* =========================================================
   CLASSIC MODE — DISCARD BUTTON STATE
   ========================================================= */

function updateClassicDiscardButton() {
  const button = getElement("skipCardBtn");
  if (!button) return;

  const gameStarted =
    activePlayMode === "classic" &&
    getElement("screenPlay")?.classList.contains("active");

  button.style.display = gameStarted ? "" : "none";

  const locked =
    challengeActive ||
    (biddingActive && highestBid > 0);

  button.disabled = !gameStarted || locked;
  button.setAttribute("aria-disabled", String(!gameStarted || locked));

  button.title = locked
    ? "Finish the current bid or challenge before discarding"
    : "Discard this category and draw another";
}


/* =========================================================
   CLASSIC MODE — START GAME
   ========================================================= */

function beginGame() {
  activePlayMode = "classic";

  if (players.length === 0) {
    showToast("ADD A PLAYER FIRST");
    return;
  }

  stopTimer();

  players.forEach(player => {
    player.score = 0;
  });

  roundNum = 1;
  wager = 1;
  timeLeft = duration;

  currentCard = null;
  cardRevealed = false;

  resetRoundState();
  buildDeck();

  hideElement("scoreboardPanel");
  hideElement("biddingPanel");
  hideElement("challengePanel");
  hideElement("roundResultPanel");

  setText("roundDisplay", "ROUND " + roundNum);
  setText("categoryBadge", "CATEGORY");
  setText("categoryDisplay", "READY?");
  setText("cardInstruction", "REVEAL YOUR CATEGORY TO BEGIN");
  setText("cardHint", "REVEAL YOUR NEXT CATEGORY");

  showElement("nextCardBtn");
  setText("nextCardBtn", "REVEAL CATEGORY");

  renderScoreboard();

  showScreen("screenPlay");

  // Refresh after activating the gameplay screen.
  updateClassicDiscardButton();

  startMusic();
  playSound("start");
}


/* =========================================================
   ROUND STATE
   ========================================================= */

function resetRoundState() {
  stopTimer();

  wager = 1;
  timeLeft = duration;

  currentBidderIndex = 0;
  highestBidderIndex = -1;
  highestBid = 0;

  eligibleBidders = [];

  biddingActive = false;
  challengeActive = false;
  timerRunning = false;

  hideElement("biddingPanel");
  hideElement("challengePanel");
  hideElement("roundResultPanel");

  setText("wagerDisplay", "1");
  setText("currentBidText", "NO BID YET");
  setText("bidStatus", "WAITING TO START BIDDING");
  setText("timerDisplay", String(duration));
  setText("timerMessage", "GET READY!");

  const timer = getElement("timerDisplay");
  if (timer) timer.classList.remove("timer-warning", "timer-finished");

  showElement("nextCardBtn");

  updateClassicDiscardButton();
}


/* =========================================================
   CLASSIC MODE — CARD DEALING AND DISCARDING
   ========================================================= */

function dealCard() {
  if (activePlayMode !== "classic") return;

  if (biddingActive || challengeActive) {
    showToast("FINISH THE CURRENT ROUND FIRST");
    return;
  }

  resetRoundState();

  const card = drawCategory();

  if (!card) {
    showToast("NO CATEGORIES AVAILABLE");
    return;
  }

  cardRevealed = true;

  setText("categoryBadge", card.theme.toUpperCase());
  setText("categoryDisplay", card.category);
  setText("cardInstruction", "HOW MANY CAN YOU NAME?");
  setText("cardHint", "PLACE YOUR BET!");

  const activeCard = getElement("activeCard");

  if (activeCard) {
    activeCard.classList.remove("card-deal-animation");
    void activeCard.offsetWidth;
    activeCard.classList.add("card-deal-animation");
  }

  hideElement("nextCardBtn");
  showElement("biddingPanel");

  startBiddingRound();

  updateClassicDiscardButton();

  playSound("card");
}

function skipCategory() {
  if (activePlayMode !== "classic") return;

  if (challengeActive) {
    showToast("FINISH THE CURRENT CHALLENGE FIRST");
    updateClassicDiscardButton();
    return;
  }

  if (biddingActive && highestBid > 0) {
    showToast("A BID HAS BEEN PLACED — FINISH THIS ROUND FIRST");
    updateClassicDiscardButton();
    return;
  }

  // A category can be discarded during bidding
  // only if nobody has placed a bid.
  if (biddingActive && highestBid === 0) {
    biddingActive = false;
    eligibleBidders = [];

    hideElement("biddingPanel");

    setButtonDisabled("placeBidBtn", true);
    setButtonDisabled("passBidBtn", true);
  }

  playSound("discard");
  showToast("CARD DISCARDED!");

  dealCard();
}

function discardCard() {
  if (activePlayMode === "swipe") {
    swipeDiscard();
    return;
  }

  skipCategory();
}


/* =========================================================
   BIDDING SYSTEM
   ========================================================= */

function startBiddingRound() {
  highestBid = 0;
  highestBidderIndex = -1;

  wager = 1;

  eligibleBidders = players.map((player, index) => index);
  currentBidderIndex = eligibleBidders[0];

  biddingActive = true;

  updateBidDisplay();

  if (players.length === 1) {
    setText("bidStatus", players[0].name + " — PLACE YOUR BID");
  } else {
    setText("bidStatus", players[currentBidderIndex].name + " — YOUR TURN");
  }

  setText("currentBidText", "NO BID YET — START THE BIDDING");

  setButtonDisabled("placeBidBtn", false);
  setButtonDisabled("passBidBtn", false);

  updateClassicDiscardButton();
}

function updateBidDisplay() {
  setText("wagerDisplay", String(wager));

  if (highestBid > 0) {
    setText(
      "currentBidText",
      players[highestBidderIndex].name.toUpperCase() +
      " IS CURRENTLY BIDDING " +
      highestBid
    );
  } else {
    setText("currentBidText", "NO BID YET");
  }
}

function changeWager(amount) {
  if (!biddingActive) return;

  const minimum = highestBid > 0 ? highestBid + 1 : 1;

  wager = Math.max(minimum, wager + amount);

  updateBidDisplay();
}

function placeBid() {
  if (!biddingActive) return;

  if (wager <= highestBid) {
    showToast("YOUR BID MUST BE HIGHER THAN " + highestBid);
    return;
  }

  highestBid = wager;
  highestBidderIndex = currentBidderIndex;

  playSound("bid");

  updateClassicDiscardButton();

  if (players.length === 1) {
    eligibleBidders = [];
    finishBidding();
    return;
  }

  eligibleBidders = players
    .map((player, index) => index)
    .filter(index => index !== highestBidderIndex);

  currentBidderIndex = eligibleBidders[0];

  updateBidDisplay();

  setText(
    "bidStatus",
    players[currentBidderIndex].name + " — BEAT THE BID OR PASS"
  );

  setText(
    "cardInstruction",
    players[highestBidderIndex].name.toUpperCase() +
    " HAS BID " + highestBid
  );
}

function passBid() {
  if (!biddingActive) return;

  if (eligibleBidders.length === 0) {
    finishBidding();
    return;
  }

  eligibleBidders = eligibleBidders.filter(
    index => index !== currentBidderIndex
  );

  playSound("pass");

  if (eligibleBidders.length === 0) {
    finishBidding();
    return;
  }

  currentBidderIndex = eligibleBidders[0];

  wager = highestBid > 0 ? highestBid + 1 : 1;

  updateBidDisplay();

  setText(
    "bidStatus",
    players[currentBidderIndex].name + " — YOUR TURN"
  );
}

function finishBidding() {
  biddingActive = false;

  setButtonDisabled("placeBidBtn", true);
  setButtonDisabled("passBidBtn", true);

  if (highestBidderIndex === -1) {
    setText("bidStatus", "EVERYONE PASSED!");
    setText("cardInstruction", "NO CHALLENGE THIS ROUND");

    hideElement("biddingPanel");

    showElement("nextCardBtn");
    setText("nextCardBtn", "NEXT CATEGORY");

    updateClassicDiscardButton();

    showToast("NO BIDS — CHOOSE YOUR NEXT CATEGORY");

    return;
  }

  startChallenge();

  updateClassicDiscardButton();
}


/* =========================================================
   CHALLENGE
   ========================================================= */

function startChallenge() {
  challengeActive = true;

  timeLeft = duration;

  const challenger = players[highestBidderIndex];

  setText("challengePlayerName", challenger.name.toUpperCase());
  setText(
    "challengeInstruction",
    "NAME AT LEAST " + highestBid + " VALID ANSWERS!"
  );

  setText("timerDisplay", String(timeLeft));
  setText("timerMessage", "GET READY!");

  setText(
    "cardInstruction",
    challenger.name.toUpperCase() +
    " MUST NAME " + highestBid + "!"
  );

  hideElement("biddingPanel");
  hideElement("nextCardBtn");

  showElement("challengePanel");
  showElement("challengeResultControls");

  setButtonDisabled("startTimerBtn", false);
  setButtonDisabled("pauseTimerBtn", true);

  const timer = getElement("timerDisplay");
  if (timer) timer.classList.remove("timer-warning", "timer-finished");

  updateClassicDiscardButton();

  playSound("challenge");
}


/* =========================================================
   TIMER
   ========================================================= */

function updateTimerDisplay() {
  setText("timerDisplay", String(timeLeft));

  const timer = getElement("timerDisplay");

  if (!timer) return;

  timer.classList.toggle("timer-warning", timeLeft <= 10 && timeLeft > 0);
  timer.classList.toggle("timer-finished", timeLeft <= 0);
}

function startTimer() {
  if (!challengeActive || timerRunning) return;

  timerRunning = true;

  setText("timerMessage", "GO! GO! GO!");

  setButtonDisabled("startTimerBtn", true);
  setButtonDisabled("pauseTimerBtn", false);

  playSound("timerStart");

  timerInterval = setInterval(() => {
    timeLeft--;

    updateTimerDisplay();

    if (timeLeft <= 10 && timeLeft > 0) {
      playSound("tick");
    }

    if (timeLeft <= 0) {
      stopTimer();

      timeLeft = 0;
      updateTimerDisplay();

      setText("timerMessage", "TIME'S UP! JUDGE THE CHALLENGE!");

      setButtonDisabled("startTimerBtn", true);
      setButtonDisabled("pauseTimerBtn", true);

      playSound("timeUp");
    }

  }, 1000);
}

function pauseTimer() {
  if (!timerRunning) return;

  stopTimer();

  setText("timerMessage", "TIMER PAUSED");

  setButtonDisabled("startTimerBtn", false);
  setButtonDisabled("pauseTimerBtn", true);

  playSound("pause");
}

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }

  timerRunning = false;
}

function toggleTimer() {
  if (timerRunning) {
    pauseTimer();
  } else {
    startTimer();
  }
}


/* =========================================================
   CHALLENGE JUDGEMENT
   ========================================================= */

function judgeChallenge(success) {
  if (!challengeActive) return;

  stopTimer();

  challengeActive = false;

  const challenger = players[highestBidderIndex];

  let pointsChange;

  if (success) {
    pointsChange = highestBid;
    challenger.score += pointsChange;

    setText("roundResultIcon", "🏆");
    setText("roundResultTitle", "CHALLENGE COMPLETE!");
    setText(
      "roundResultMessage",
      challenger.name + " successfully completed the challenge!"
    );
    setText("roundPointsChange", "+" + pointsChange + " POINTS");

    playSound("success");

  } else {
    pointsChange = -highestBid;
    challenger.score += pointsChange;

    setText("roundResultIcon", "💥");
    setText("roundResultTitle", "CHALLENGE FAILED!");
    setText(
      "roundResultMessage",
      challenger.name + " didn't complete the challenge."
    );
    setText("roundPointsChange", pointsChange + " POINTS");

    playSound("fail");
  }

  const pointsElement = getElement("roundPointsChange");

  if (pointsElement) {
    pointsElement.classList.toggle("points-positive", success);
    pointsElement.classList.toggle("points-negative", !success);
  }

  setText("timerMessage", success ? "WELL PLAYED!" : "BETTER LUCK NEXT TIME!");

  hideElement("challengePanel");
  hideElement("biddingPanel");

  showElement("roundResultPanel");
  showElement("nextCardBtn");

  setText("nextCardBtn", "NEXT CATEGORY");

  updateClassicDiscardButton();

  renderScoreboard();
}


/* =========================================================
   NEXT ROUND
   ========================================================= */

function nextRound() {
  if (biddingActive || challengeActive) {
    showToast("FINISH THE CURRENT ROUND FIRST");
    return;
  }

  roundNum++;

  resetRoundState();

  setText("roundDisplay", "ROUND " + roundNum);
  setText("categoryBadge", "CATEGORY");
  setText("categoryDisplay", "READY?");
  setText("cardInstruction", "REVEAL YOUR NEXT CATEGORY");
  setText("cardHint", "REVEAL YOUR NEXT CATEGORY");

  showElement("nextCardBtn");
  setText("nextCardBtn", "REVEAL CATEGORY");

  updateClassicDiscardButton();

  playSound("select");
}


/* =========================================================
   SCOREBOARD
   ========================================================= */

function renderScoreboard() {
  const grid = getElement("gamePlayerGrid");
  if (!grid) return;

  grid.innerHTML = "";

  const sortedPlayers = players
    .map((player, index) => ({ ...player, originalIndex: index }))
    .sort((a, b) => b.score - a.score);

  sortedPlayers.forEach((player, position) => {
    const item = document.createElement("div");
    item.className = "score-player";

    if (position === 0 && player.score > 0) {
      item.classList.add("score-leader");
    }

    const rank = document.createElement("span");
    rank.className = "score-rank";
    rank.textContent = position + 1;

    const avatar = document.createElement("img");
    avatar.src = player.avatar;
    avatar.alt = "";

    const name = document.createElement("span");
    name.className = "score-name";
    name.textContent = player.name;

    const score = document.createElement("strong");
    score.className = "score-value";
    score.textContent = player.score;

    item.append(rank, avatar, name, score);
    grid.appendChild(item);
  });
}

function toggleScoreboard() {
  const panel = getElement("scoreboardPanel");
  if (!panel) return;

  panel.classList.toggle("show");
}

function closeScoreboard() {
  const panel = getElement("scoreboardPanel");
  if (panel) panel.classList.remove("show");
}


/* =========================================================
   END GAME
   ========================================================= */

function finishGame() {
  stopTimer();

  biddingActive = false;
  challengeActive = false;

  updateClassicDiscardButton();

  openCelebration();
}

function openCelebration() {
  stopMusic();

  const sortedPlayers = [...players].sort((a, b) => b.score - a.score);

  const topScore = sortedPlayers.length ? sortedPlayers[0].score : 0;

  const winners = sortedPlayers.filter(player => player.score === topScore);

  const winnerNames = winners.map(player => player.name).join(" & ");

  setText(
    "winnerHeading",
    winners.length > 1 ? "IT'S A TIE!" : "WE HAVE A WINNER!"
  );

  setText("winnerName", winnerNames);
  setText("winnerScore", topScore + (topScore === 1 ? " POINT" : " POINTS"));

  const list = getElement("finalStandingsList");

  if (list) {
    list.innerHTML = "";

    sortedPlayers.forEach((player, index) => {
      const row = document.createElement("div");
      row.className = "final-standing-item";

      const rank = document.createElement("span");
      rank.className = "final-rank";
      rank.textContent = index + 1;

      const avatar = document.createElement("img");
      avatar.src = player.avatar;
      avatar.alt = "";

      const name = document.createElement("span");
      name.className = "final-player-name";
      name.textContent = player.name;

      const score = document.createElement("strong");
      score.className = "final-player-score";
      score.textContent = player.score + " PTS";

      row.append(rank, avatar, name, score);
      list.appendChild(row);
    });
  }

  showScreen("screenCelebration");

  playSound("victory");
}

function playAgain() {
  players.forEach(player => {
    player.score = 0;
  });

  beginGame();
}

function backToHome() {
  stopTimer();
  stopMusic();

  activePlayMode = "classic";

  resetRoundState();

  showScreen("screenWelcome");
}


/* =========================================================
   SWIPE MODE — SCREEN CREATION
   ========================================================= */

function createSwipeModeScreen() {
  if (getElement("screenSwipeMode")) return;

  const screen = document.createElement("section");
  screen.id = "screenSwipeMode";
  screen.className = "screen";

  screen.innerHTML = `
    <div class="swipe-mode-shell">

      <button id="swipeHomeBtn"
              class="secondary-btn"
              type="button">
        ← MAIN MENU
      </button>

      <div class="swipe-mode-header">
        <h1>SWIPE MODE</h1>

        <p class="swipe-mode-intro">
          REVEAL IT. KEEP IT. OR THROW IT AWAY.
        </p>
      </div>

      <div class="swipe-category-picker">
        <label for="swipeThemeSelect">CHOOSE YOUR CATEGORIES</label>

        <select id="swipeThemeSelect" class="swipe-category-select">
          <option value="ALL">ALL CATEGORIES</option>
        </select>
      </div>

      <div id="swipeCardCounter" class="swipe-card-counter">
        CARDS REMAINING
      </div>

      <div id="swipeActiveCard"
           class="swipe-card"
           role="button"
           tabindex="0"
           aria-label="Tap or press Enter to reveal category">

        <div id="swipeCardTheme" class="swipe-card-theme">
          BET ON IT!
        </div>

        <div id="swipeCardContent" class="swipe-card-content">
          TAP TO REVEAL
        </div>

        <div id="swipeCardHint" class="swipe-card-hint">
          YOUR NEXT CATEGORY IS WAITING
        </div>
      </div>

      <div id="swipeActionButtons" class="swipe-action-buttons">

        <button id="swipeDiscardBtn"
                class="secondary-btn swipe-discard-btn"
                type="button">
          ✕ DISCARD
        </button>

        <button id="swipeNextBtn"
                class="success-btn swipe-next-btn"
                type="button">
          ✓ KEEP / NEXT
        </button>

      </div>

      <button id="swipeRevealBtn"
              class="primary-btn swipe-reveal-btn"
              type="button">
        REVEAL CATEGORY
      </button>

      <div id="swipeDeckFinished" class="swipe-deck-finished">
        <h2>YOU'VE SEEN THEM ALL!</h2>

        <p>Want to shuffle the deck and start again?</p>

        <button id="swipeRestartBtn"
                class="primary-btn swipe-next-btn"
                type="button">
          SHUFFLE AND RESTART
        </button>
      </div>

    </div>
  `;

  // Append exactly once.
  const appShell =
    document.querySelector(".app-shell") ||
    document.querySelector("#app") ||
    document.body;

  appShell.appendChild(screen);

  populateSwipeThemeSelect();
  bindSwipeEvents();
}


/* =========================================================
   SWIPE MODE — MENU
   ========================================================= */

function createModeMenu() {
  const welcome = getElement("screenWelcome");

  if (!welcome || getElement("modeChoicePanel")) return;

  const panel = document.createElement("div");
  panel.id = "modeChoicePanel";
  panel.className = "mode-choice-panel";

  const classicButton = document.createElement("button");
  classicButton.type = "button";
  classicButton.id = "chooseClassicModeBtn";
  classicButton.className = "primary-btn";
  classicButton.textContent = "CLASSIC MODE";

  const swipeButton = document.createElement("button");
  swipeButton.type = "button";
  swipeButton.id = "chooseSwipeModeBtn";
  swipeButton.className = "secondary-btn";
  swipeButton.textContent = "SWIPE MODE";

  const description = document.createElement("p");
  description.className = "mode-choice-description";
  description.textContent =
    "CLASSIC: PLAYERS, BIDDING AND POINTS. SWIPE: JUST THE CATEGORIES.";

  panel.append(classicButton, swipeButton, description);
  welcome.appendChild(panel);

  classicButton.addEventListener("click", () => {
    showScreen("screenRules");
    playSound("select");
  });

  swipeButton.addEventListener("click", startSwipeMode);

  const originalStart = getElement("startGameBtn");

  if (originalStart) {
    originalStart.style.display = "none";
  }
}


/* =========================================================
   SWIPE MODE — CATEGORY SELECTOR
   ========================================================= */

function populateSwipeThemeSelect() {
  const select = getElement("swipeThemeSelect");
  if (!select) return;

  select.innerHTML = "";

  const allOption = document.createElement("option");
  allOption.value = "ALL";
  allOption.textContent = "ALL CATEGORIES";

  select.appendChild(allOption);

  Object.keys(ALL_CATEGORIES).forEach(theme => {
    const option = document.createElement("option");

    option.value = theme;
    option.textContent = theme.toUpperCase();

    select.appendChild(option);
  });

  select.value = swipeSelectedTheme;
}

function changeSwipeTheme(theme) {
  if (
    !Object.prototype.hasOwnProperty.call(ALL_CATEGORIES, theme) &&
    theme !== "ALL"
  ) {
    theme = "ALL";
  }

  swipeSelectedTheme = theme;

  const select = getElement("swipeThemeSelect");
  if (select) select.value = theme;

  buildSwipeDeck();

  showElement("swipeActiveCard");
  showElement("swipeActionButtons");
  showElement("swipeRevealBtn");
  hideElement("swipeDeckFinished");

  swipeDealNextCard();

  playSound("select");

  showToast(
    theme === "ALL"
      ? "ALL CATEGORIES SELECTED"
      : theme.toUpperCase() + " SELECTED"
  );
}


/* =========================================================
   SWIPE MODE — DECK
   ========================================================= */

function buildSwipeDeck() {
  swipeDeck = shuffleArray(
    getAvailableCategories(swipeSelectedTheme)
  );

  swipeCurrentCard = null;
  swipeCardRevealed = false;
  swipeCardCount = 0;
}

function updateSwipeCounter() {
  const remaining = swipeDeck.length;

  setText(
    "swipeCardCounter",
    remaining + (remaining === 1 ? " CARD REMAINING" : " CARDS REMAINING")
  );
}

function startSwipeMode() {
  stopTimer();
  stopMusic();

  activePlayMode = "swipe";

  createSwipeModeScreen();

  const themeSelect = getElement("swipeThemeSelect");

  if (themeSelect) {
    themeSelect.value = swipeSelectedTheme;
  }

  buildSwipeDeck();

  showElement("swipeActiveCard");
  showElement("swipeActionButtons");
  showElement("swipeRevealBtn");

  hideElement("swipeDeckFinished");

  startMusic();

  showScreen("screenSwipeMode");

  swipeDealNextCard();

  playSound("start");
}

function swipeDealNextCard() {
  if (activePlayMode !== "swipe") return;

  if (swipeDeck.length === 0) {
    swipeCurrentCard = null;
    showSwipeDeckFinished();
    return;
  }

  swipeCurrentCard = swipeDeck.pop();
  swipeCardRevealed = false;
  swipeCardCount++;

  setText("swipeCardTheme", "BET ON IT!");
  setText("swipeCardContent", "TAP TO REVEAL");

  setText(
    "swipeCardHint",
    "SWIPE LEFT TO DISCARD · RIGHT TO KEEP"
  );

  setText("swipeRevealBtn", "REVEAL CATEGORY");

  const card = getElement("swipeActiveCard");

  if (card) {
    card.setAttribute(
      "aria-label",
      "Tap or press Enter to reveal category"
    );

    card.classList.remove(
      "is-revealed",
      "is-discarding",
      "is-keeping"
    );
  }

  updateSwipeCounter();

  showElement("swipeActiveCard");
  showElement("swipeActionButtons");
  showElement("swipeRevealBtn");

  hideElement("swipeDeckFinished");

  if (card) {
    card.classList.remove("card-deal-animation");

    void card.offsetWidth;

    card.classList.add("card-deal-animation");
  }
}

function swipeRevealCard() {
  if (activePlayMode !== "swipe" || !swipeCurrentCard) return;

  if (swipeCardRevealed) return;

  swipeCardRevealed = true;

  setText("swipeCardTheme", swipeCurrentCard.theme.toUpperCase());
  setText("swipeCardContent", swipeCurrentCard.category);

  setText(
    "swipeCardHint",
    "SWIPE LEFT TO DISCARD · RIGHT TO KEEP"
  );

  setText("swipeRevealBtn", "CATEGORY REVEALED");

  const card = getElement("swipeActiveCard");

  if (card) {
    card.classList.add("is-revealed");

    card.setAttribute(
      "aria-label",
      swipeCurrentCard.category +
      ". Swipe left to discard or right to keep."
    );
  }

  playSound("cardFlip");
}

function swipeDiscard() {
  if (activePlayMode !== "swipe" || !swipeCurrentCard) return;

  const card = getElement("swipeActiveCard");

  if (card) {
    card.classList.add("is-discarding");
  }

  playSound("discard");

  swipeDealNextCard();
}

function swipeNext() {
  if (activePlayMode !== "swipe" || !swipeCurrentCard) return;

  // Keeping a card moves to the next one.
  // The category does not need to be revealed first.
  const card = getElement("swipeActiveCard");

  if (card) {
    card.classList.add("is-keeping");
  }

  playSound("keep");

  swipeDealNextCard();
}

function showSwipeDeckFinished() {
  hideElement("swipeActiveCard");
  hideElement("swipeActionButtons");
  hideElement("swipeRevealBtn");

  showElement("swipeDeckFinished");

  setText(
    "swipeCardCounter",
    "ALL " + swipeCardCount + " CARDS VIEWED"
  );

  playSound("success");
}

function restartSwipeDeck() {
  buildSwipeDeck();

  showElement("swipeActiveCard");
  showElement("swipeActionButtons");
  showElement("swipeRevealBtn");

  hideElement("swipeDeckFinished");

  swipeDealNextCard();

  playSound("select");
}


/* =========================================================
   SWIPE MODE — CATEGORY CHANGE
   ========================================================= */

function swipeChangeTheme() {
  const select = getElement("swipeThemeSelect");

  if (select) {
    select.focus();

    select.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }
}


/* =========================================================
   SWIPE MODE — POINTER / TOUCH HANDLING
   ========================================================= */

function suppressNextSwipeClick() {
  suppressSwipeClick = true;

  clearTimeout(suppressSwipeClickTimeout);

  suppressSwipeClickTimeout = setTimeout(() => {
    suppressSwipeClick = false;
  }, 350);
}

function bindSwipeEvents() {
  const card = getElement("swipeActiveCard");

  getElement("swipeRevealBtn")?.addEventListener(
    "click",
    swipeRevealCard
  );

  getElement("swipeDiscardBtn")?.addEventListener(
    "click",
    swipeDiscard
  );

  getElement("swipeNextBtn")?.addEventListener(
    "click",
    swipeNext
  );

  getElement("swipeRestartBtn")?.addEventListener(
    "click",
    restartSwipeDeck
  );

  getElement("swipeChangeThemeBtn")?.addEventListener(
    "click",
    swipeChangeTheme
  );

  getElement("swipeHomeBtn")?.addEventListener("click", () => {
    stopMusic();

    activePlayMode = "classic";

    showScreen("screenWelcome");
  });

  getElement("swipeThemeSelect")?.addEventListener(
    "change",
    event => {
      changeSwipeTheme(event.target.value);
    }
  );

  if (!card) return;

  // A tap reveals the category. A completed horizontal swipe
  // is handled by pointer events and suppresses the follow-up click.
  card.addEventListener("click", () => {
    if (suppressSwipeClick) {
      suppressSwipeClick = false;

      clearTimeout(suppressSwipeClickTimeout);

      return;
    }

    if (!swipeCardRevealed) {
      swipeRevealCard();
    }
  });

  card.addEventListener("pointerdown", event => {
    if (event.pointerType === "mouse" && event.button !== 0) {
      return;
    }

    swipePointerStartX = event.clientX;
    swipePointerStartY = event.clientY;

    swipePointerActive = true;
  });

  card.addEventListener("pointerup", event => {
    if (!swipePointerActive) return;

    swipePointerActive = false;

    const deltaX = event.clientX - swipePointerStartX;
    const deltaY = event.clientY - swipePointerStartY;

    const horizontalSwipe =
      Math.abs(deltaX) >= 55 &&
      Math.abs(deltaX) > Math.abs(deltaY);

    if (!horizontalSwipe) return;

    suppressNextSwipeClick();

    if (deltaX < 0) {
      swipeDiscard();
    } else {
      swipeNext();
    }
  });

  card.addEventListener("pointercancel", () => {
    swipePointerActive = false;
  });

  card.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();

      swipeRevealCard();
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();

      swipeDiscard();
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();

      swipeNext();
    }
  });
}


/* =========================================================
   QUIT AND RESTART
   ========================================================= */

function quitGame() {
  openModal(
    "QUIT GAME?",
    "Are you sure you want to leave this game? Your current scores will be lost.",
    "QUIT GAME",
    backToHome,
    "?"
  );
}


/* =========================================================
   EVENT LISTENERS
   ========================================================= */

function bindEvents() {

  // Welcome and rules
  getElement("startGameBtn")?.addEventListener("click", () => {
    showScreen("screenRules");
    playSound("select");
  });

  getElement("rulesContinueBtn")?.addEventListener("click", () => {
    showScreen("screenPlayers");
    renderPlayerSetup();
  });

  getElement("rulesBackBtn")?.addEventListener("click", () => {
    showScreen("screenWelcome");
  });


  // Player setup
  getElement("modeSoloBtn")?.addEventListener("click", () => {
    setGameMode("solo");
  });

  getElement("modeGroupBtn")?.addEventListener("click", () => {
    setGameMode("group");
  });

  getElement("addPlayerBtn")?.addEventListener("click", addPlayer);

  getElement("playerNameInput")?.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      addPlayer();
    }
  });

  getElement("avatarPrevBtn")?.addEventListener("click", () => {
    changeAvatar(-1);
  });

  getElement("avatarNextBtn")?.addEventListener("click", () => {
    changeAvatar(1);
  });

  getElement("playersContinueBtn")?.addEventListener("click", () => {
    if (players.length === 0) {
      showToast("ADD AT LEAST ONE PLAYER");
      return;
    }

    showScreen("screenOptions");
  });

  getElement("playersBackBtn")?.addEventListener("click", () => {
    showScreen("screenRules");
  });


  // Classic category themes
  document.querySelectorAll(".theme-btn").forEach(button => {
    button.addEventListener("click", () => {
      selectTheme(button.dataset.theme);
    });
  });


  // Timer duration
  document.querySelectorAll(".duration-btn").forEach(button => {
    button.addEventListener("click", () => {
      selectDuration(button.dataset.duration);
    });
  });


  // Options and confirmation
  getElement("optionsContinueBtn")?.addEventListener(
    "click",
    prepareConfirmation
  );

  getElement("optionsBackBtn")?.addEventListener("click", () => {
    showScreen("screenPlayers");
  });

  getElement("beginGameBtn")?.addEventListener("click", beginGame);

  getElement("confirmBackBtn")?.addEventListener("click", () => {
    showScreen("screenOptions");
  });


  // Classic Mode cards
  getElement("nextCardBtn")?.addEventListener("click", dealCard);

  getElement("skipCardBtn")?.addEventListener("click", discardCard);


  // Bidding
  getElement("wagerMinus")?.addEventListener("click", () => {
    changeWager(-1);
  });

  getElement("wagerPlus")?.addEventListener("click", () => {
    changeWager(1);
  });

  getElement("placeBidBtn")?.addEventListener("click", placeBid);

  getElement("passBidBtn")?.addEventListener("click", passBid);


  // Challenge timer
  getElement("startTimerBtn")?.addEventListener("click", startTimer);

  getElement("pauseTimerBtn")?.addEventListener("click", pauseTimer);


  // Manual challenge result
  getElement("challengeSuccessBtn")?.addEventListener("click", () => {
    judgeChallenge(true);
  });

  getElement("challengeFailedBtn")?.addEventListener("click", () => {
    judgeChallenge(false);
  });


  // Round progression
  getElement("continueRoundBtn")?.addEventListener("click", nextRound);


  // Scoreboard
  getElement("showScoreboardBtn")?.addEventListener(
    "click",
    toggleScoreboard
  );

  getElement("closeScoreboardBtn")?.addEventListener(
    "click",
    closeScoreboard
  );


  // End game
  getElement("finishGameBtn")?.addEventListener("click", () => {
    openModal(
      "END THE GAME?",
      "Are you ready to see the final scores and crown the winner?",
      "END GAME",
      finishGame,
      "🏆"
    );
  });

  getElement("quitGameBtn")?.addEventListener("click", quitGame);


  // Celebration
  getElement("playAgainBtn")?.addEventListener("click", playAgain);

  getElement("backToHomeBtn")?.addEventListener("click", backToHome);


  // Modal
  getElement("modalConfirmBtn")?.addEventListener("click", confirmModal);

  getElement("modalCancelBtn")?.addEventListener("click", closeModal);


  // Audio
  getElement("toggleMusicBtn")?.addEventListener("click", () => {
    musicEnabled = !musicEnabled;

    if (musicEnabled) {
      startMusic();
    } else {
      stopMusic();
    }

    window.Sound?.setMusic(musicEnabled);

    updateAudioButtons();
  });

  getElement("toggleSfxBtn")?.addEventListener("click", () => {
    sfxEnabled = !sfxEnabled;

    window.Sound?.setSfx(sfxEnabled);

    updateAudioButtons();
  });


  // Escape closes modal and scoreboard
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeModal();
      closeScoreboard();
    }
  });
}


/* =========================================================
   INITIALISE
   ========================================================= */

function initialiseGame() {
  renderPlayerSetup();

  updateAvatarPreview();
  updateAudioButtons();

  selectTheme("ALL");
  selectDuration(30);

  hideElement("biddingPanel");
  hideElement("challengePanel");
  hideElement("roundResultPanel");
  hideElement("scoreboardPanel");

  showScreen("screenWelcome");

  bindEvents();

  createSwipeModeScreen();
  createModeMenu();

  updateClassicDiscardButton();

  console.log("BET ON IT! is ready to play.");
}

document.addEventListener("DOMContentLoaded", initialiseGame);
