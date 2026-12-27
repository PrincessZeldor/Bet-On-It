"use strict";

/* =========================================================
   BET ON IT!
   Complete game engine
   Classic Mode • Swipe Mode • Challenge Cards
   12 themes • 240 category cards • 3 difficulty levels
   ========================================================= */

/* =========================================================
   CATEGORY LIBRARY
   ========================================================= */

const CATEGORY_SOURCE = {
  "Everyday Life": [
    "Things You Find in a Kitchen",
    "Things You Find in a Bathroom",
    "Things You Wear",
    "Things You Take on Holiday",
    "Things Found in a Supermarket",
    "Things You Find in a Garden",
    "Things You Keep in Your Bag",
    "Things You Find in a Bedroom",
    "Things You Find in a School",
    "Things You Find at the Beach",
    "Things That Have Wheels",
    "Things That Come in Pairs",
    "Things You Can Collect",
    "Things You Can Switch On",
    "Things You Might Lose",
    "Things That Need Batteries",
    "Things You Find in an Office",
    "Things You Use Every Morning",
    "Things That Make a Noise",
    "Things You Would Pack for a Camping Trip"
  ],

  "Food & Drink": [
    "Types of Cheese",
    "Pizza Toppings",
    "Types of Pasta",
    "Things You Put in a Sandwich",
    "Popular Cocktails",
    "Types of Cake",
    "Breakfast Foods",
    "Fruits",
    "Vegetables",
    "Types of Bread",
    "Popular Fast Food Restaurants",
    "Flavours of Ice Cream",
    "Things You Find on a Dessert Menu",
    "Types of Coffee",
    "Soft Drinks",
    "Herbs and Spices",
    "Foods Eaten Around the World",
    "Things You Put on Chips",
    "Popular Crisps and Snacks",
    "Foods You Eat at Christmas"
  ],

  "Funny & Random": [
    "Things You Shouldn't Say on a First Date",
    "Things That Would Be Awkward to Forget",
    "Bad Excuses for Being Late",
    "Things You Wouldn't Want in Your Bed",
    "Things That Make You Cringe",
    "Things You Might Shout at a Football Match",
    "Unusual Things to Collect",
    "Things You Shouldn't Do at a Wedding",
    "Things That Would Be Strange to Name a Pet",
    "Things You Might Find in a Grandparent's House",
    "Things That Could Ruin a Holiday",
    "Things You Wouldn't Want to Step On",
    "Ridiculous Superpowers",
    "Things You Could Pretend to Be",
    "Things That Are Hard to Do Quietly",
    "Things You Might Hide from Your Parents",
    "Unusual Reasons to Call in Sick",
    "Things You Wouldn't Put in a Smoothie",
    "Things That Could Start an Argument",
    "Things You Might Find in a Junk Drawer"
  ],

  "Film & TV": [
    "Disney Films",
    "Pixar Films",
    "Harry Potter Characters",
    "Marvel Characters",
    "DC Characters",
    "James Bond Films",
    "Horror Films",
    "Romantic Comedies",
    "Oscar-Winning Films",
    "Films Starring Tom Hanks",
    "Films Starring Julia Roberts",
    "Films Set in Space",
    "Films About Animals",
    "Famous Film Villains",
    "Famous Film Directors",
    "Christmas Films",
    "Films Based on Books",
    "Popular Reality TV Shows",
    "Famous Sitcoms",
    "Famous TV Detectives"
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
    "Songs About Love",
    "Christmas Songs",
    "Eurovision Winners",
    "Famous DJs",
    "One-Hit Wonders",
    "Songs from Musicals",
    "Famous Album Titles",
    "Songs from the 1990s"
  ],

  "Pop Culture": [
    "Famous Celebrities",
    "Reality TV Stars",
    "Famous Couples",
    "Famous Families",
    "Famous Influencers",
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
    "Famous Game Show Hosts"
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
    "Famous Sporting Events"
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
    "Countries With Red in Their Flag",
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

  "Animals & Nature": [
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
    "Types of Weather",
    "Natural Disasters",
    "Human Body Parts",
    "Chemical Elements",
    "Constellations",
    "Types of Clouds",
    "Things Found in Space",
    "Endangered Animals",
    "Animals That Lay Eggs",
    "Animals That Hibernate"
  ],

  "Arts & Entertainment": [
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
  ],

  "The 90s & 2010s": [
    "90s Pop Stars",
    "90s Boy Bands",
    "90s Girl Groups",
    "90s TV Shows",
    "90s Cartoons",
    "90s Films",
    "90s Fashion Trends",
    "90s Toys",
    "90s Video Games",
    "90s One-Hit Wonders",
    "2010s Pop Stars",
    "2010s Hit Songs",
    "2010s TV Shows",
    "2010s Films",
    "2010s Viral Trends",
    "2010s Internet Memes",
    "2010s Social Media Apps",
    "2010s Dance Challenges",
    "2010s Video Games",
    "2010s Fashion Trends"
  ]
};

const DIFFICULTIES = ["Easy", "Medium", "Hard"];

const ALL_CATEGORIES = {};

Object.entries(CATEGORY_SOURCE).forEach(([theme, categories]) => {
  ALL_CATEGORIES[theme] = categories.map((category, index) => ({
    category,
    theme,
    difficulty: DIFFICULTIES[index % 3]
  }));
});

const TOTAL_CATEGORY_CARDS = Object.values(ALL_CATEGORIES)
  .reduce((total, cards) => total + cards.length, 0);

/* =========================================================
   CHALLENGE CARDS
   ========================================================= */

const CHALLENGE_CARDS = [
  { title: "THE QUICK DRAW", task: "Name as many animals as you can.", difficulty: "Easy" },
  { title: "NO REPEATS", task: "Name different countries without repeating one.", difficulty: "Medium" },
  { title: "THE ALPHABET GAME", task: "Name an animal for as many letters as possible.", difficulty: "Medium" },
  { title: "MOVIE MARATHON", task: "Name as many films as you can.", difficulty: "Easy" },
  { title: "SING IT OUT", task: "Sing a line from as many songs as you can.", difficulty: "Easy" },
  { title: "FOOD FRENZY", task: "Name foods beginning with different letters.", difficulty: "Medium" },
  { title: "THINK FAST", task: "Name things you might find in a supermarket.", difficulty: "Easy" },
  { title: "BRAIN POWER", task: "Name as many capital cities as possible.", difficulty: "Hard" },
  { title: "TV TIME", task: "Name as many TV shows as you can.", difficulty: "Easy" },
  { title: "SPORTS STAR", task: "Name different Olympic sports.", difficulty: "Medium" },
  { title: "THE MEMORY TEST", task: "Name as many things as possible that you would pack for a holiday.", difficulty: "Medium" },
  { title: "SOUND IT OUT", task: "Make different animal noises. The group must identify them.", difficulty: "Easy" },
  { title: "WORD WIZARD", task: "Name words beginning with the letter S.", difficulty: "Medium" },
  { title: "THE IMPRESSIONIST", task: "Do as many celebrity impressions as you can.", difficulty: "Hard" },
  { title: "HISTORY BUFF", task: "Name famous historical figures.", difficulty: "Hard" },
  { title: "MUSIC MASTER", task: "Name bands or singers from different decades.", difficulty: "Medium" },
  { title: "THE ODD ONE OUT", task: "Name things that are usually found in pairs.", difficulty: "Easy" },
  { title: "WILD CARD", task: "Invent as many unusual ice cream flavours as possible.", difficulty: "Medium" },
  { title: "THE STORYTELLER", task: "Tell a complete story using five random words chosen by the group.", difficulty: "Hard" },
  { title: "THE FINAL COUNTDOWN", task: "Name as many things that can fly as possible.", difficulty: "Easy" }
];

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
let activePlayMode = "classic";

let duration = 30;
let selectedDifficulties = ["Easy", "Medium", "Hard"];
let selectedThemes = Object.keys(ALL_CATEGORIES);
let selectedIndividualCategories = [];

let deck = [];
let currentCard = null;
let roundNum = 1;

let wager = 1;
let timeLeft = 30;
let timerInterval = null;
let timerRunning = false;
let timerDeadline = 0;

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

/* Swipe state */

let swipeDeck = [];
let swipeCurrentCard = null;
let swipeCardRevealed = false;
let swipeCardCount = 0;
let swipeSelectedTheme = "ALL";
let swipeDuration = 30;
let swipeTimeLeft = 30;
let swipeTimerInterval = null;
let swipeTimerRunning = false;
let swipeTimerDeadline = 0;
let swipePointerStartX = 0;
let swipePointerStartY = 0;
let swipePointerActive = false;
let suppressSwipeClick = false;
let suppressSwipeClickTimeout = null;

/* Challenge Cards state */

let challengeDeck = [];
let challengeCurrentCard = null;
let challengeCardIndex = 0;
let challengeModeDuration = 45;
let challengeModeTimeLeft = 45;
let challengeModeTimer = null;
let challengeModeRunning = false;
let challengeModeDeadline = 0;
let challengeModeScore = 0;
let challengeModePlayerIndex = 0;
let challengeCardJudged = false;

/* =========================================================
   PLAYER CREATION
   ========================================================= */

function createPlayer(name, avatarIndex) {
  return {
    name,
    avatar: AVATARS[avatarIndex % AVATARS.length],
    score: 0
  };
}

players = [createPlayer("Player 1", 0)];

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
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  const target = getElement(screenId);

  if (target) {
    target.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    console.warn("BET ON IT!: screen not found:", screenId);
  }

  updateClassicDiscardButton();
}

/* =========================================================
   SOUND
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

function setGameMode(mode) {
  gameMode = mode === "group" ? "group" : "solo";

  getElement("modeSoloBtn")?.classList.toggle("selected", gameMode === "solo");
  getElement("modeGroupBtn")?.classList.toggle("selected", gameMode === "group");

  if (gameMode === "solo") {
    if (players.length > 1) players = [players[0]];
    if (players.length === 0) players.push(createPlayer("Player 1", 0));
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

  if (players.some(player => player.name.toLowerCase() === name.toLowerCase())) {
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
   CATEGORY OPTIONS
   ========================================================= */

function categoryKey(card) {
  return card.theme + "::" + card.category;
}

function createAdvancedOptions() {
  const optionsPanel = getElement("screenOptions")
    ?.querySelector(".options-panel");

  if (!optionsPanel || getElement("advancedOptionsPanel")) {
    renderAdvancedOptions();
    return;
  }

    
  // Hide the old category and difficulty controls so the
  // advanced selector is the only setup interface shown.
  const legacyCategorySections = [
    getElement("themeSelectionGrid")?.closest(".setup-section"),
    getElement("categoryBrowser")?.closest(".setup-section"),
    getElement("selectionSummary"),
    getElement("screenOptions")?.querySelector(".difficulty-options")
      ?.closest(".setup-section")
  ];

  legacyCategorySections.forEach(section => {
    if (section) {
      section.style.display = "none";
    }
  });

  const panel = document.createElement("div");
  panel.id = "advancedOptionsPanel";
  panel.className = "setup-section advanced-options-panel";

  panel.innerHTML = `
    <div class="advanced-option-block">
      <label class="section-label">DIFFICULTY LEVELS</label>
      <p class="option-description">Choose one, two or all three difficulty levels.</p>
      <div id="difficultyChoices" class="difficulty-choices">
        <button type="button" data-difficulty="Easy" class="difficulty-btn selected">EASY</button>
        <button type="button" data-difficulty="Medium" class="difficulty-btn selected">MEDIUM</button>
        <button type="button" data-difficulty="Hard" class="difficulty-btn selected">HARD</button>
      </div>
    </div>

    <div class="advanced-option-block">
      <label class="section-label">CATEGORY THEMES</label>
      <p class="option-description">Choose as many themes as you like, or select individual cards.</p>
      <div class="selection-shortcuts">
        <button type="button" id="selectAllThemesBtn" class="text-btn">SELECT ALL</button>
        <button type="button" id="clearThemesBtn" class="text-btn">CLEAR ALL</button>
      </div>
      <div id="newThemeChoices" class="new-theme-choices"></div>
    </div>

    <div class="advanced-option-block">
      <div class="individual-category-heading">
        <label class="section-label" for="individualThemeSelect">PICK INDIVIDUAL CATEGORIES</label>
        <span id="individualSelectionCount" class="player-count">0 SELECTED</span>
      </div>
      <p class="option-description">Choose a theme below, then tick the exact cards you want included.</p>
      <select id="individualThemeSelect" class="swipe-category-select"></select>
      <div class="selection-shortcuts">
        <button type="button" id="selectAllCardsBtn" class="text-btn">SELECT ALL IN THEME</button>
        <button type="button" id="clearIndividualCardsBtn" class="text-btn">CLEAR INDIVIDUAL PICKS</button>
      </div>
      <div id="individualCategoryChoices" class="individual-category-choices"></div>
    </div>

    <div id="deckSelectionSummary" class="deck-selection-summary"></div>
  `;

  optionsPanel.insertBefore(panel, optionsPanel.firstChild);

  renderAdvancedOptions();
  bindAdvancedOptions();
}

function renderAdvancedOptions() {
  const themeHost = getElement("newThemeChoices");
  const themeSelect = getElement("individualThemeSelect");

  if (themeHost) {
    themeHost.innerHTML = "";

    Object.keys(ALL_CATEGORIES).forEach(theme => {
      const label = document.createElement("label");
      label.className = "theme-choice";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.value = theme;
      checkbox.checked = selectedThemes.includes(theme);

      checkbox.addEventListener("change", () => {
        if (checkbox.checked) {
          if (!selectedThemes.includes(theme)) selectedThemes.push(theme);
        } else {
          selectedThemes = selectedThemes.filter(item => item !== theme);
        }

        updateDeckSelectionSummary();
      });

      const text = document.createElement("span");
      text.textContent = theme;

      const count = document.createElement("small");
      count.textContent = "20 CARDS";

      label.append(checkbox, text, count);
      themeHost.appendChild(label);
    });
  }

  if (themeSelect) {
    const previousValue = themeSelect.value;
    themeSelect.innerHTML = "";

    Object.keys(ALL_CATEGORIES).forEach(theme => {
      const option = document.createElement("option");
      option.value = theme;
      option.textContent = theme;
      themeSelect.appendChild(option);
    });

    if (ALL_CATEGORIES[previousValue]) {
      themeSelect.value = previousValue;
    }
  }

  renderIndividualCategories();
  updateDifficultyButtons();
  updateDeckSelectionSummary();
}

function updateDifficultyButtons() {
  document.querySelectorAll(".difficulty-btn").forEach(button => {
    button.classList.toggle(
      "selected",
      selectedDifficulties.includes(button.dataset.difficulty)
    );
  });
}

function bindAdvancedOptions() {
  const panel = getElement("advancedOptionsPanel");
  if (!panel || panel.dataset.eventsBound === "true") return;

  panel.dataset.eventsBound = "true";

  panel.addEventListener("click", event => {
    const difficultyButton = event.target.closest(".difficulty-btn");
    if (difficultyButton) {
      const difficulty = difficultyButton.dataset.difficulty;

      if (selectedDifficulties.includes(difficulty)) {
        if (selectedDifficulties.length === 1) {
          showToast("CHOOSE AT LEAST ONE DIFFICULTY");
          return;
        }

        selectedDifficulties = selectedDifficulties.filter(
          item => item !== difficulty
        );
      } else {
        selectedDifficulties.push(difficulty);
      }

      updateDifficultyButtons();
      updateDeckSelectionSummary();
      return;
    }

    if (event.target.closest("#selectAllThemesBtn")) {
      selectedThemes = Object.keys(ALL_CATEGORIES);
      panel.querySelectorAll("#newThemeChoices input").forEach(input => {
        input.checked = true;
      });
      updateDeckSelectionSummary();
      return;
    }

    if (event.target.closest("#clearThemesBtn")) {
      selectedThemes = [];
      panel.querySelectorAll("#newThemeChoices input").forEach(input => {
        input.checked = false;
      });
      updateDeckSelectionSummary();
      return;
    }

    if (event.target.closest("#selectAllCardsBtn")) {
      const theme = getElement("individualThemeSelect")?.value;
      if (!theme || !ALL_CATEGORIES[theme]) return;

      ALL_CATEGORIES[theme].forEach(card => {
        const key = categoryKey(card);
        if (!selectedIndividualCategories.includes(key)) {
          selectedIndividualCategories.push(key);
        }
      });

      renderIndividualCategories();
      updateDeckSelectionSummary();
      return;
    }

    if (event.target.closest("#clearIndividualCardsBtn")) {
      selectedIndividualCategories = [];
      renderIndividualCategories();
      updateDeckSelectionSummary();
    }
  });

  panel.addEventListener("change", event => {
    if (event.target.matches("#newThemeChoices input")) {
      const theme = event.target.value;

      if (event.target.checked) {
        if (!selectedThemes.includes(theme)) selectedThemes.push(theme);
      } else {
        selectedThemes = selectedThemes.filter(item => item !== theme);
      }

      updateDeckSelectionSummary();
    }

    if (event.target.matches("#individualThemeSelect")) {
      renderIndividualCategories();
    }

    if (event.target.matches("#individualCategoryChoices input")) {
      const theme = getElement("individualThemeSelect")?.value;
      const category = event.target.value;
      const key = theme + "::" + category;

      if (event.target.checked) {
        if (!selectedIndividualCategories.includes(key)) {
          selectedIndividualCategories.push(key);
        }
      } else {
        selectedIndividualCategories =
          selectedIndividualCategories.filter(item => item !== key);
      }

      updateDeckSelectionSummary();
    }
  });
}

function renderIndividualCategories() {
  const host = getElement("individualCategoryChoices");
  const theme = getElement("individualThemeSelect")?.value;

  if (!host || !theme || !ALL_CATEGORIES[theme]) return;

  host.innerHTML = "";

  ALL_CATEGORIES[theme].forEach(card => {
    const label = document.createElement("label");
    label.className = "individual-category-item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.value = card.category;
    checkbox.checked = selectedIndividualCategories.includes(categoryKey(card));

    const name = document.createElement("span");
    name.textContent = card.category;

    const difficulty = document.createElement("small");
    difficulty.textContent = card.difficulty.toUpperCase();
    difficulty.className =
      "difficulty-label difficulty-" + card.difficulty.toLowerCase();

    label.append(checkbox, name, difficulty);
    host.appendChild(label);
  });

  setText(
    "individualSelectionCount",
    selectedIndividualCategories.length + " SELECTED"
  );
}

function getFilteredCategories() {
  const hasIndividualPicks = selectedIndividualCategories.length > 0;

  let cards = Object.values(ALL_CATEGORIES).flat();

  cards = cards.filter(card =>
    selectedDifficulties.includes(card.difficulty)
  );

  if (hasIndividualPicks) {
    cards = cards.filter(card =>
      selectedIndividualCategories.includes(categoryKey(card))
    );
  } else {
    cards = cards.filter(card =>
      selectedThemes.includes(card.theme)
    );
  }

  return cards;
}

function updateDeckSelectionSummary() {
  const count = getFilteredCategories().length;

  setText(
    "deckSelectionSummary",
    count + " CATEGORY CARDS IN YOUR DECK · " +
    selectedDifficulties.join(", ").toUpperCase()
  );

  setText(
    "individualSelectionCount",
    selectedIndividualCategories.length + " SELECTED"
  );
}

/* =========================================================
   LEGACY OPTIONS SUPPORT
   ========================================================= */

function selectTheme(theme) {
  selectedThemes = theme === "ALL"
    ? Object.keys(ALL_CATEGORIES)
    : [theme];

  selectedIndividualCategories = [];

  document.querySelectorAll(".theme-btn").forEach(button => {
    button.classList.toggle(
      "selected",
      button.dataset.theme === theme
    );
  });

  renderAdvancedOptions();
}

function selectDuration(seconds) {
  const selected = Number(seconds);

  if (![15, 30, 45, 60, 90].includes(selected)) return;

  duration = selected;

  document.querySelectorAll(".duration-btn").forEach(button => {
    button.classList.toggle(
      "selected",
      Number(button.dataset.duration) === duration
    );
  });
}

/* =========================================================
   CONFIRMATION
   ========================================================= */

function prepareConfirmation() {
  if (players.length === 0) {
    showToast("ADD AT LEAST ONE PLAYER");
    return;
  }

  const available = getFilteredCategories();

  if (available.length === 0) {
    showToast("YOUR SELECTION HAS NO CARDS — CHANGE YOUR FILTERS");
    return;
  }

  setText("confirmMode", gameMode === "solo" ? "SOLO" : "PLAYERS / TEAMS");
  setText("confirmPlayerCount", String(players.length));

  const themeText = selectedIndividualCategories.length
    ? selectedIndividualCategories.length + " INDIVIDUAL CATEGORIES"
    : selectedThemes.length === Object.keys(ALL_CATEGORIES).length
      ? "ALL 12 THEMES"
      : selectedThemes.join(", ");

  setText("confirmCategory", themeText.toUpperCase());

  setText(
    "confirmDifficulty",
    selectedDifficulties.join(" / ").toUpperCase()
  );

  setText(
    "confirmDuration",
    duration + " SECONDS"
  );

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
   SHARED DECK HELPERS
   ========================================================= */

function shuffleArray(array) {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

function getAvailableCategories(theme = "ALL") {
  if (theme === "ALL") {
    return Object.values(ALL_CATEGORIES).flat();
  }

  return ALL_CATEGORIES[theme] || [];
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

  button.style.display = gameStarted ? "" : "none";

  const locked = challengeActive || (biddingActive && highestBid > 0);
  button.disabled = !gameStarted || locked;

  button.setAttribute("aria-disabled", String(!gameStarted || locked));
  button.title = locked
    ? "Finish the current bid or challenge before discarding"
    : "Discard this category and draw another";
}

function beginGame() {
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

  startMusic();
  playSound("start");
}

function resetRoundState() {
  stopClassicTimer();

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
  if (activePlayMode !== "classic") return;

  if (biddingActive || challengeActive) {
    showToast("FINISH THE CURRENT ROUND FIRST");
    return;
  }

  resetRoundState();

  currentCard = drawCategory();

  if (!currentCard) {
    showToast("NO CATEGORIES AVAILABLE");
    return;
  }

  cardRevealed = true;

  setText(
    "categoryBadge",
    currentCard.theme.toUpperCase() + " · " +
    currentCard.difficulty.toUpperCase()
  );

  setText("categoryDisplay", currentCard.category);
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
    return;
  }

  if (biddingActive && highestBid > 0) {
    showToast("A BID HAS BEEN PLACED — FINISH THIS ROUND FIRST");
    return;
  }

  biddingActive = false;
  eligibleBidders = [];

  hideElement("biddingPanel");
  playSound("discard");
  showToast("CARD DISCARDED!");

  dealCard();
}

function discardCard() {
  if (activePlayMode === "swipe") {
    swipeDiscard();
  } else {
    skipCategory();
  }
}

/* =========================================================
   CLASSIC BIDDING
   ========================================================= */

function startBiddingRound() {
  highestBid = 0;
  highestBidderIndex = -1;
  wager = 1;

  eligibleBidders = players.map((player, index) => index);
  currentBidderIndex = eligibleBidders[0];
  biddingActive = true;

  updateBidDisplay();

  setText(
    "bidStatus",
    players.length === 1
      ? players[0].name + " — PLACE YOUR BID"
      : players[currentBidderIndex].name + " — YOUR TURN"
  );

  setText("currentBidText", "NO BID YET — START THE BIDDING");

  setButtonDisabled("placeBidBtn", false);
  setButtonDisabled("passBidBtn", false);

  updateClassicDiscardButton();
}

function updateBidDisplay() {
  setText("wagerDisplay", String(wager));

  if (highestBid > 0 && players[highestBidderIndex]) {
    setText(
      "currentBidText",
      players[highestBidderIndex].name.toUpperCase() +
      " IS CURRENTLY BIDDING " + highestBid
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

  updateClassicDiscardButton();
}

function passBid() {
  if (!biddingActive) return;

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
  if (!biddingActive) return;

  biddingActive = false;

  setButtonDisabled("placeBidBtn", true);
  setButtonDisabled("passBidBtn", true);

  if (highestBidderIndex === -1) {
    setText("bidStatus", "EVERYONE PASSED!");
    setText("cardInstruction", "NO CHALLENGE THIS ROUND");

    hideElement("biddingPanel");
    hideElement("challengePanel");
    hideElement("roundResultPanel");

    showElement("nextCardBtn");
    setText("nextCardBtn", "NEXT CATEGORY");

    updateClassicDiscardButton();
    showToast("NO BIDS — CHOOSE YOUR NEXT CATEGORY");
    return;
  }

  startChallenge();
}

function startChallenge() {
  challengeActive = true;
  stopClassicTimer();

  timeLeft = duration;

  const challenger = players[highestBidderIndex];

  if (!challenger) {
    challengeActive = false;
    showToast("CHALLENGER NOT FOUND");
    return;
  }

  setText("challengePlayerName", challenger.name.toUpperCase());
  setText(
    "challengeInstruction",
    "NAME AT LEAST " + highestBid + " VALID ANSWERS!"
  );

  setText("timerDisplay", String(timeLeft));
  setText("timerMessage", "GET READY!");

  setText(
    "cardInstruction",
    challenger.name.toUpperCase() + " MUST NAME " + highestBid + "!"
  );

  hideElement("biddingPanel");
  hideElement("nextCardBtn");
  showElement("challengePanel");
  showElement("challengeResultControls");

  setButtonDisabled("startTimerBtn", false);
  setButtonDisabled("pauseTimerBtn", true);

  getElement("timerDisplay")?.classList.remove(
    "timer-warning",
    "timer-finished"
  );

  updateClassicDiscardButton();
  playSound("challenge");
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

  timerRunning = true;
  timerDeadline = Date.now() + timeLeft * 1000;

  setText("timerMessage", "GO! GO! GO!");
  setButtonDisabled("startTimerBtn", true);
  setButtonDisabled("pauseTimerBtn", false);

  playSound("timerStart");
  stopClassicTimerInterval();

  timerInterval = setInterval(() => {
    if (!challengeActive || activePlayMode !== "classic") {
      stopClassicTimer();
      return;
    }

    const remaining = Math.max(
      0,
      Math.ceil((timerDeadline - Date.now()) / 1000)
    );

    if (remaining !== timeLeft) {
      timeLeft = remaining;
      updateTimerDisplay();

      if (timeLeft <= 10 && timeLeft > 0) {
        playSound("tick");
      }
    }

    if (timeLeft <= 0) {
      stopClassicTimer();
      updateTimerDisplay();

      setText("timerMessage", "TIME'S UP! JUDGE THE CHALLENGE!");
      setButtonDisabled("startTimerBtn", true);
      setButtonDisabled("pauseTimerBtn", true);

      playSound("timeUp");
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
  setText("timerMessage", "TIMER PAUSED");

  setButtonDisabled("startTimerBtn", timeLeft <= 0);
  setButtonDisabled("pauseTimerBtn", true);

  playSound("pause");
}

function stopClassicTimer() {
  stopClassicTimerInterval();
  timerRunning = false;
  timerDeadline = 0;
}

function stopTimer() {
  stopClassicTimer();
}

function toggleTimer() {
  if (timerRunning) pauseTimer();
  else startTimer();
}

/* =========================================================
   CLASSIC CHALLENGE JUDGEMENT
   ========================================================= */

function judgeChallenge(success) {
  if (!challengeActive) return;

  stopClassicTimer();
  challengeActive = false;

  const challenger = players[highestBidderIndex];

  if (!challenger) return;

  const pointsChange = success ? highestBid : -highestBid;
  challenger.score += pointsChange;

  if (success) {
    setText("roundResultIcon", "🏆");
    setText("roundResultTitle", "CHALLENGE COMPLETE!");
    setText(
      "roundResultMessage",
      challenger.name + " successfully completed the challenge!"
    );
    setText("roundPointsChange", "+" + pointsChange + " POINTS");
    playSound("success");
  } else {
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

  pointsElement?.classList.toggle("points-positive", success);
  pointsElement?.classList.toggle("points-negative", !success);

  setText(
    "timerMessage",
    success ? "WELL PLAYED!" : "BETTER LUCK NEXT TIME!"
  );

  hideElement("challengePanel");
  hideElement("biddingPanel");

  showElement("roundResultPanel");
  showElement("nextCardBtn");
  setText("nextCardBtn", "NEXT CATEGORY");

  updateClassicDiscardButton();
  renderScoreboard();
}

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
  getElement("scoreboardPanel")?.classList.toggle("show");
}

function closeScoreboard() {
  getElement("scoreboardPanel")?.classList.remove("show");
}

function finishGame() {
  stopAllTimers();

  biddingActive = false;
  challengeActive = false;

  updateClassicDiscardButton();
  openCelebration();
}

function openCelebration() {
  stopMusic();

  const sortedPlayers = [...players].sort(
    (a, b) => b.score - a.score
  );

  const topScore = sortedPlayers.length
    ? sortedPlayers[0].score
    : 0;

  const winners = sortedPlayers.filter(
    player => player.score === topScore
  );

  const winnerNames = winners
    .map(player => player.name)
    .join(" & ");

  setText(
    "winnerHeading",
    winners.length > 1 ? "IT'S A TIE!" : "WE HAVE A WINNER!"
  );

  setText("winnerName", winnerNames);

  setText(
    "winnerScore",
    topScore + (topScore === 1 ? " POINT" : " POINTS")
  );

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

  if (activePlayMode === "challenge") {
    startChallengeCardsMode();
  } else {
    beginGame();
  }
}

function backToHome() {
  stopAllTimers();
  stopMusic();

  activePlayMode = "classic";
  resetRoundState();

  showScreen("screenWelcome");
}

/* =========================================================
   SWIPE MODE — SCREEN SETUP
   ========================================================= */

function createSwipeModeScreen() {
  let screen = firstElement("screenSwipe", "screenSwipeMode");

  if (screen) {
    screen.id = "screenSwipe";
  } else {
    screen = document.createElement("section");
    screen.id = "screenSwipe";
    screen.className = "screen";

    screen.innerHTML = `
      <div class="swipe-mode-shell">
        <button id="swipeHomeBtn" class="secondary-btn" type="button">← MAIN MENU</button>

        <div class="swipe-mode-header">
          <h1>SWIPE MODE</h1>
          <p class="swipe-mode-intro">REVEAL IT. KEEP IT. OR THROW IT AWAY.</p>
        </div>

        <div class="swipe-category-picker">
          <label for="swipeThemeSelect">CHOOSE YOUR CATEGORIES</label>
          <select id="swipeThemeSelect" class="swipe-category-select"></select>
        </div>

        <div class="swipe-timer-panel">
          <div class="swipe-timer-label">CHALLENGE TIMER</div>
          <div class="swipe-duration-options">
            <button type="button" class="swipe-duration-btn selected" data-swipe-duration="30">30 SEC</button>
            <button type="button" class="swipe-duration-btn" data-swipe-duration="45">45 SEC</button>
            <button type="button" class="swipe-duration-btn" data-swipe-duration="60">60 SEC</button>
          </div>
          <div id="swipeTimerDisplay" class="swipe-timer-display">30</div>
          <div class="swipe-timer-controls">
            <button id="swipeStartTimerBtn" class="primary-btn" type="button">START</button>
            <button id="swipePauseTimerBtn" class="secondary-btn" type="button" disabled>PAUSE</button>
            <button id="swipeResetTimerBtn" class="secondary-btn" type="button">RESET</button>
          </div>
          <div id="swipeTimerMessage" class="swipe-timer-message">READY WHEN YOU ARE</div>
        </div>

        <div id="swipeCardCounter" class="swipe-card-counter">CARDS REMAINING</div>

        <div id="swipeActiveCard" class="swipe-card" role="button" tabindex="0">
          <div id="swipeCardTheme" class="swipe-card-theme">BET ON IT!</div>
          <div id="swipeCardContent" class="swipe-card-content">TAP TO REVEAL</div>
          <div id="swipeCardHint" class="swipe-card-hint">SWIPE LEFT TO DISCARD · RIGHT TO KEEP</div>
        </div>

        <div id="swipeActionButtons" class="swipe-action-buttons">
          <button id="swipeDiscardBtn" class="secondary-btn swipe-discard-btn" type="button">✕ DISCARD</button>
          <button id="swipeNextBtn" class="success-btn swipe-next-btn" type="button">✓ KEEP / NEXT</button>
        </div>

        <button id="swipeRevealBtn" class="primary-btn swipe-reveal-btn" type="button">REVEAL CATEGORY</button>

        <div id="swipeDeckFinished" class="swipe-deck-finished">
          <h2>YOU'VE SEEN THEM ALL!</h2>
          <p>Want to shuffle the deck and start again?</p>
          <button id="swipeRestartBtn" class="primary-btn swipe-next-btn" type="button">SHUFFLE AND RESTART</button>
        </div>
      </div>
    `;

    (document.querySelector(".app-shell") || document.body)
      .appendChild(screen);
  }

  populateSwipeThemeSelect();
  bindSwipeEvents();
}

function populateSwipeThemeSelect() {
  const select = firstElement(
    "swipeThemeSelect",
    "swipeCategorySelect"
  );

  if (!select) return;

  const previous = select.value || swipeSelectedTheme;
  select.innerHTML = "";

  const all = document.createElement("option");
  all.value = "ALL";
  all.textContent = "ALL CATEGORIES";
  select.appendChild(all);

  Object.keys(ALL_CATEGORIES).forEach(theme => {
    const option = document.createElement("option");
    option.value = theme;
    option.textContent = theme.toUpperCase();
    select.appendChild(option);
  });

  select.value = ALL_CATEGORIES[previous] ? previous : "ALL";
  swipeSelectedTheme = select.value;
}

/* =========================================================
   SWIPE MODE — DECK AND CARDS
   ========================================================= */

function buildSwipeDeck() {
  swipeDeck = shuffleArray(getAvailableCategories(swipeSelectedTheme));
  swipeCurrentCard = null;
  swipeCardRevealed = false;
  swipeCardCount = 0;
}

function changeSwipeTheme(theme) {
  if (theme !== "ALL" && !ALL_CATEGORIES[theme]) {
    theme = "ALL";
  }

  stopSwipeTimer();
  swipeSelectedTheme = theme;

  const select = firstElement(
    "swipeThemeSelect",
    "swipeCategorySelect"
  );

  if (select) select.value = theme;

  buildSwipeDeck();

  showElement("swipeActiveCard");
  showElement("swipeActionButtons");
  showElement("swipeRevealBtn");
  hideElement("swipeDeckFinished");

  resetSwipeTimer();
  swipeDealNextCard();
  playSound("select");
}

function startSwipeMode() {
  stopAllTimers();
  stopMusic();

  activePlayMode = "swipe";

  createSwipeModeScreen();
  buildSwipeDeck();

  showElement("swipeActiveCard");
  showElement("swipeActionButtons");
  showElement("swipeRevealBtn");
  hideElement("swipeDeckFinished");

  resetSwipeTimer();
  startMusic();

  showScreen("screenSwipe");
  swipeDealNextCard();

  playSound("start");
}

function swipeDealNextCard() {
  if (activePlayMode !== "swipe") return;

  stopSwipeTimer();
  resetSwipeTimer();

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

  card?.classList.remove(
    "is-revealed",
    "is-discarding",
    "is-keeping"
  );

  card?.setAttribute(
    "aria-label",
    "Tap or press Enter to reveal category"
  );

  setText(
    "swipeCardCounter",
    swipeDeck.length +
    (swipeDeck.length === 1 ? " CARD REMAINING" : " CARDS REMAINING")
  );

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
  if (
    activePlayMode !== "swipe" ||
    !swipeCurrentCard ||
    swipeCardRevealed
  ) return;

  swipeCardRevealed = true;

  setText(
    "swipeCardTheme",
    swipeCurrentCard.theme.toUpperCase() +
    " · " +
    swipeCurrentCard.difficulty.toUpperCase()
  );

  setText("swipeCardContent", swipeCurrentCard.category);

  setText(
    "swipeCardHint",
    "SWIPE LEFT TO DISCARD · RIGHT TO KEEP"
  );

  setText("swipeRevealBtn", "CATEGORY REVEALED");

  const card = getElement("swipeActiveCard");

  card?.classList.add("is-revealed");
  card?.setAttribute("aria-label", swipeCurrentCard.category);

  playSound("cardFlip");
}

function swipeDiscard() {
  if (activePlayMode !== "swipe" || !swipeCurrentCard) return;

  getElement("swipeActiveCard")
    ?.classList.add("is-discarding");

  playSound("discard");
  swipeDealNextCard();
}

function swipeNext() {
  if (activePlayMode !== "swipe" || !swipeCurrentCard) return;

  getElement("swipeActiveCard")
    ?.classList.add("is-keeping");

  playSound("keep");
  swipeDealNextCard();
}

function showSwipeDeckFinished() {
  stopSwipeTimer();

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
  stopSwipeTimer();
  buildSwipeDeck();

  showElement("swipeActiveCard");
  showElement("swipeActionButtons");
  showElement("swipeRevealBtn");
  hideElement("swipeDeckFinished");

  resetSwipeTimer();
  swipeDealNextCard();

  playSound("select");
}

/* =========================================================
   SWIPE TIMER
   ========================================================= */

function updateSwipeTimerDisplay() {
  setText("swipeTimerDisplay", String(swipeTimeLeft));

  const display = getElement("swipeTimerDisplay");
  if (!display) return;

  display.classList.toggle(
    "timer-warning",
    swipeTimeLeft <= 10 && swipeTimeLeft > 0
  );

  display.classList.toggle(
    "timer-finished",
    swipeTimeLeft <= 0
  );
}

function selectSwipeDuration(seconds) {
  stopSwipeTimer();

  swipeDuration = Number(seconds);

  if (![30, 45, 60].includes(swipeDuration)) {
    swipeDuration = 30;
  }

  document.querySelectorAll(".swipe-duration-btn").forEach(button => {
    button.classList.toggle(
      "selected",
      Number(button.dataset.swipeDuration) === swipeDuration
    );
  });

  resetSwipeTimer();
  playSound("select");
}

function resetSwipeTimer() {
  stopSwipeTimer();

  swipeTimeLeft = swipeDuration;
  updateSwipeTimerDisplay();

  setText("swipeTimerMessage", "READY WHEN YOU ARE");

  setButtonDisabled("swipeStartTimerBtn", false);
  setButtonDisabled("swipePauseTimerBtn", true);

  getElement("swipeTimerDisplay")?.classList.remove(
    "timer-warning",
    "timer-finished"
  );
}

function startSwipeTimer() {
  if (
    activePlayMode !== "swipe" ||
    swipeTimerRunning ||
    !swipeCurrentCard ||
    swipeTimeLeft <= 0
  ) return;

  swipeTimerRunning = true;
  swipeTimerDeadline = Date.now() + swipeTimeLeft * 1000;

  setText("swipeTimerMessage", "GO! GO! GO!");

  setButtonDisabled("swipeStartTimerBtn", true);
  setButtonDisabled("swipePauseTimerBtn", false);

  playSound("timerStart");

  if (swipeTimerInterval !== null) {
    clearInterval(swipeTimerInterval);
  }

  swipeTimerInterval = setInterval(() => {
    if (activePlayMode !== "swipe" || !swipeCurrentCard) {
      stopSwipeTimer();
      return;
    }

    const remaining = Math.max(
      0,
      Math.ceil((swipeTimerDeadline - Date.now()) / 1000)
    );

    if (remaining !== swipeTimeLeft) {
      swipeTimeLeft = remaining;
      updateSwipeTimerDisplay();

      if (swipeTimeLeft <= 10 && swipeTimeLeft > 0) {
        playSound("tick");
      }
    }

    if (swipeTimeLeft <= 0) {
      stopSwipeTimer();
      updateSwipeTimerDisplay();

      setText("swipeTimerMessage", "TIME'S UP!");

      setButtonDisabled("swipeStartTimerBtn", true);
      setButtonDisabled("swipePauseTimerBtn", true);

      playSound("timeUp");
    }
  }, 200);
}

function pauseSwipeTimer() {
  if (!swipeTimerRunning) return;

  swipeTimeLeft = Math.max(
    0,
    Math.ceil((swipeTimerDeadline - Date.now()) / 1000)
  );

  stopSwipeTimer();

  updateSwipeTimerDisplay();
  setText("swipeTimerMessage", "TIMER PAUSED");

  setButtonDisabled("swipeStartTimerBtn", swipeTimeLeft <= 0);
  setButtonDisabled("swipePauseTimerBtn", true);

  playSound("pause");
}

function stopSwipeTimer() {
  if (swipeTimerInterval !== null) {
    clearInterval(swipeTimerInterval);
    swipeTimerInterval = null;
  }

  swipeTimerRunning = false;
  swipeTimerDeadline = 0;
}

function suppressNextSwipeClick() {
  suppressSwipeClick = true;
  clearTimeout(suppressSwipeClickTimeout);

  suppressSwipeClickTimeout = setTimeout(() => {
    suppressSwipeClick = false;
  }, 350);
}

/* =========================================================
   SWIPE MODE — EVENT BINDING
   ========================================================= */

function bindSwipeEvents() {
  bindClick("swipeRevealBtn", swipeRevealCard);
  bindClick("swipeDiscardBtn", swipeDiscard);
  bindClick("swipeNextBtn", swipeNext);
  bindClick("swipeRestartBtn", restartSwipeDeck);

  bindClick("swipeHomeBtn", () => {
    stopSwipeTimer();
    stopMusic();
    activePlayMode = "classic";
    showScreen("screenWelcome");
  });

  bindClick("swipeStartTimerBtn", startSwipeTimer);
  bindClick("swipePauseTimerBtn", pauseSwipeTimer);
  bindClick("swipeResetTimerBtn", resetSwipeTimer);

  const themeSelect = firstElement(
    "swipeThemeSelect",
    "swipeCategorySelect"
  );

  if (themeSelect && themeSelect.dataset.gameBound !== "true") {
    themeSelect.addEventListener("change", event => {
      changeSwipeTheme(event.target.value);
    });

    themeSelect.dataset.gameBound = "true";
  }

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
    if (event.pointerType === "mouse" && event.button !== 0) return;

    swipePointerStartX = event.clientX;
    swipePointerStartY = event.clientY;
    swipePointerActive = true;
  });

  card.addEventListener("pointerup", event => {
    if (!swipePointerActive) return;

    swipePointerActive = false;

    const deltaX = event.clientX - swipePointerStartX;
    const deltaY = event.clientY - swipePointerStartY;

    if (
      Math.abs(deltaX) < 55 ||
      Math.abs(deltaX) <= Math.abs(deltaY)
    ) return;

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
   CHALLENGE CARDS — SCREEN SETUP
   ========================================================= */

function createChallengeCardsScreen() {
  let screen = getElement("screenChallengeCards");

  if (!screen) {
    screen = document.createElement("section");
    screen.id = "screenChallengeCards";
    screen.className = "screen";

    screen.innerHTML = `
      <div class="challenge-cards-shell">
        <button id="challengeHomeBtn" class="secondary-btn" type="button">← MAIN MENU</button>

        <div class="swipe-mode-header">
          <h1>CHALLENGE CARDS</h1>
          <p class="swipe-mode-intro">QUICK-FIRE TASKS. BIG ENERGY. BEAT THE CLOCK.</p>
        </div>

        <div class="challenge-player-panel">
          <label for="challengePlayerSelect">WHO'S TAKING THE CHALLENGE?</label>
          <select id="challengePlayerSelect" class="swipe-category-select"></select>
        </div>

        <div class="swipe-timer-panel">
          <div class="swipe-timer-label">CHALLENGE TIME</div>
          <div class="swipe-duration-options">
            <button type="button" class="challenge-duration-btn" data-challenge-duration="30">30 SEC</button>
            <button type="button" class="challenge-duration-btn selected" data-challenge-duration="45">45 SEC</button>
            <button type="button" class="challenge-duration-btn" data-challenge-duration="60">60 SEC</button>
          </div>
        </div>

        <div id="challengeCardCounter" class="swipe-card-counter">CHALLENGE 1</div>

        <article class="challenge-task-card">
          <div id="challengeTaskDifficulty" class="challenge-task-difficulty">MEDIUM</div>
          <h2 id="challengeTaskTitle">READY?</h2>
          <p id="challengeTaskDescription">Press NEXT CHALLENGE to begin.</p>
        </article>

        <div class="challenge-mode-timer">
          <div id="challengeModeTimerDisplay" class="swipe-timer-display">45</div>
          <div class="timer-label">SECONDS REMAINING</div>
          <div class="swipe-timer-controls">
            <button id="challengeModeStartBtn" class="primary-btn" type="button">START TIMER</button>
            <button id="challengeModePauseBtn" class="secondary-btn" type="button" disabled>PAUSE</button>
            <button id="challengeModeResetBtn" class="secondary-btn" type="button">RESET</button>
          </div>
          <div id="challengeModeTimerMessage" class="swipe-timer-message">READY WHEN YOU ARE</div>
        </div>

        <div class="challenge-mode-actions">
          <button id="challengeModeSuccessBtn" class="success-btn" type="button">✓ COMPLETED</button>
          <button id="challengeModeFailedBtn" class="failed-btn" type="button">✕ NOT COMPLETED</button>
        </div>

        <div id="challengeModeResult" class="challenge-mode-result"></div>

        <div class="challenge-mode-navigation">
          <button id="challengeModeNextBtn" class="primary-btn" type="button">NEXT CHALLENGE</button>
          <button id="challengeModeFinishBtn" class="secondary-btn" type="button">FINISH MODE</button>
        </div>

        <div id="challengeModeScore" class="challenge-mode-score">SCORE: 0</div>
      </div>
    `;

    (document.querySelector(".app-shell") || document.body)
      .appendChild(screen);
  }

  bindChallengeCardsEvents();
}

/* =========================================================
   CHALLENGE CARDS — GAME FLOW
   ========================================================= */

function startChallengeCardsMode() {
  stopAllTimers();
  stopMusic();

  activePlayMode = "challenge";

  createChallengeCardsScreen();

  challengeDeck = shuffleArray(CHALLENGE_CARDS);
  challengeCardIndex = 0;
  challengeModeScore = 0;
  challengeModePlayerIndex = 0;
  challengeCardJudged = false;

  populateChallengePlayers();
  resetChallengeModeTimer();
  showChallengeCard();

  showScreen("screenChallengeCards");

  startMusic();
  playSound("start");
}

function populateChallengePlayers() {
  const select = getElement("challengePlayerSelect");
  if (!select) return;

  select.innerHTML = "";

  players.forEach((player, index) => {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = player.name;
    select.appendChild(option);
  });

  select.value = String(challengeModePlayerIndex);
}

function showChallengeCard() {
  if (challengeDeck.length === 0) {
    challengeDeck = shuffleArray(CHALLENGE_CARDS);
    challengeCardIndex = 0;
  }

  challengeCurrentCard = challengeDeck[challengeCardIndex];
  challengeCardJudged = false;

  setText(
    "challengeCardCounter",
    "CHALLENGE " + (challengeCardIndex + 1) +
    " OF " + challengeDeck.length
  );

  setText(
    "challengeTaskDifficulty",
    challengeCurrentCard.difficulty.toUpperCase()
  );

  setText("challengeTaskTitle", challengeCurrentCard.title);
  setText("challengeTaskDescription", challengeCurrentCard.task);

  setText("challengeModeResult", "");

  setButtonDisabled("challengeModeSuccessBtn", false);
  setButtonDisabled("challengeModeFailedBtn", false);

  resetChallengeModeTimer();
}

function resetChallengeModeTimer() {
  stopChallengeModeTimer();

  challengeModeTimeLeft = challengeModeDuration;
  updateChallengeModeTimerDisplay();

  setText("challengeModeTimerMessage", "READY WHEN YOU ARE");

  setButtonDisabled("challengeModeStartBtn", false);
  setButtonDisabled("challengeModePauseBtn", true);

  getElement("challengeModeTimerDisplay")?.classList.remove(
    "timer-warning",
    "timer-finished"
  );
}

function updateChallengeModeTimerDisplay() {
  setText(
    "challengeModeTimerDisplay",
    String(challengeModeTimeLeft)
  );

  const display = getElement("challengeModeTimerDisplay");
  if (!display) return;

  display.classList.toggle(
    "timer-warning",
    challengeModeTimeLeft <= 10 &&
    challengeModeTimeLeft > 0
  );

  display.classList.toggle(
    "timer-finished",
    challengeModeTimeLeft <= 0
  );
}

function startChallengeModeTimer() {
  if (
    activePlayMode !== "challenge" ||
    challengeModeRunning ||
    challengeModeTimeLeft <= 0 ||
    challengeCardJudged
  ) return;

  challengeModeRunning = true;
  challengeModeDeadline =
    Date.now() + challengeModeTimeLeft * 1000;

  setText("challengeModeTimerMessage", "GO! GO! GO!");

  setButtonDisabled("challengeModeStartBtn", true);
  setButtonDisabled("challengeModePauseBtn", false);

  playSound("timerStart");

  if (challengeModeTimer !== null) {
    clearInterval(challengeModeTimer);
  }

  challengeModeTimer = setInterval(() => {
    if (activePlayMode !== "challenge") {
      stopChallengeModeTimer();
      return;
    }

    const remaining = Math.max(
      0,
      Math.ceil((challengeModeDeadline - Date.now()) / 1000)
    );

    if (remaining !== challengeModeTimeLeft) {
      challengeModeTimeLeft = remaining;
      updateChallengeModeTimerDisplay();

      if (
        challengeModeTimeLeft <= 10 &&
        challengeModeTimeLeft > 0
      ) {
        playSound("tick");
      }
    }

    if (challengeModeTimeLeft <= 0) {
      stopChallengeModeTimer();
      updateChallengeModeTimerDisplay();

      setText("challengeModeTimerMessage", "TIME'S UP!");

      setButtonDisabled("challengeModeStartBtn", true);
      setButtonDisabled("challengeModePauseBtn", true);

      playSound("timeUp");
    }
  }, 200);
}

function pauseChallengeModeTimer() {
  if (!challengeModeRunning) return;

  challengeModeTimeLeft = Math.max(
    0,
    Math.ceil((challengeModeDeadline - Date.now()) / 1000)
  );

  stopChallengeModeTimer();
  updateChallengeModeTimerDisplay();

  setText("challengeModeTimerMessage", "TIMER PAUSED");

  setButtonDisabled(
    "challengeModeStartBtn",
    challengeModeTimeLeft <= 0
  );

  setButtonDisabled("challengeModePauseBtn", true);

  playSound("pause");
}

function stopChallengeModeTimer() {
  if (challengeModeTimer !== null) {
    clearInterval(challengeModeTimer);
    challengeModeTimer = null;
  }

  challengeModeRunning = false;
  challengeModeDeadline = 0;
}

function setChallengeModeDuration(seconds) {
  challengeModeDuration = Number(seconds);

  if (![30, 45, 60].includes(challengeModeDuration)) {
    challengeModeDuration = 45;
  }

  document.querySelectorAll(".challenge-duration-btn").forEach(button => {
    button.classList.toggle(
      "selected",
      Number(button.dataset.challengeDuration) ===
      challengeModeDuration
    );
  });

  resetChallengeModeTimer();
}

function judgeChallengeCard(success) {
  if (
    activePlayMode !== "challenge" ||
    !challengeCurrentCard ||
    challengeCardJudged
  ) return;

  challengeCardJudged = true;
  stopChallengeModeTimer();

  const playerIndex = Number(
    getElement("challengePlayerSelect")?.value || 0
  );

  const player = players[playerIndex];

  if (success) {
    challengeModeScore += 1;

    if (player) {
      player.score += 1;
    }

    setText(
      "challengeModeResult",
      "✓ CHALLENGE COMPLETED! +1 POINT"
    );

    playSound("success");
  } else {
    setText(
      "challengeModeResult",
      "✕ CHALLENGE NOT COMPLETED"
    );

    playSound("fail");
  }

  setButtonDisabled("challengeModeSuccessBtn", true);
  setButtonDisabled("challengeModeFailedBtn", true);

  setText(
    "challengeModeScore",
    "MODE SCORE: " + challengeModeScore
  );

  if (player) renderScoreboard();
}

function nextChallengeCard() {
  if (activePlayMode !== "challenge") return;

  if (!challengeCardJudged) {
    showToast("JUDGE THIS CHALLENGE BEFORE MOVING ON");
    return;
  }

  challengeCardIndex++;

  if (challengeCardIndex >= challengeDeck.length) {
    challengeDeck = shuffleArray(CHALLENGE_CARDS);
    challengeCardIndex = 0;

    showToast("CHALLENGE DECK SHUFFLED!");
  }

  showChallengeCard();
  playSound("card");
}

function finishChallengeCardsMode() {
  stopChallengeModeTimer();
  stopMusic();

  openModal(
    "FINISH CHALLENGE MODE?",
    "Return to the main menu? Your player scores will remain available for this session.",
    "FINISH",
    () => {
      activePlayMode = "classic";
      showScreen("screenWelcome");
    },
    "★"
  );
}

function bindChallengeCardsEvents() {
  bindClick("challengeHomeBtn", () => {
    stopChallengeModeTimer();
    stopMusic();

    activePlayMode = "classic";
    showScreen("screenWelcome");
  });

  bindClick("challengeModeStartBtn", startChallengeModeTimer);
  bindClick("challengeModePauseBtn", pauseChallengeModeTimer);
  bindClick("challengeModeResetBtn", resetChallengeModeTimer);

  bindClick("challengeModeSuccessBtn", () => {
    judgeChallengeCard(true);
  });

  bindClick("challengeModeFailedBtn", () => {
    judgeChallengeCard(false);
  });

  bindClick("challengeModeNextBtn", nextChallengeCard);
  bindClick("challengeModeFinishBtn", finishChallengeCardsMode);

  const playerSelect = getElement("challengePlayerSelect");

  if (playerSelect && playerSelect.dataset.gameBound !== "true") {
    playerSelect.addEventListener("change", event => {
      challengeModePlayerIndex = Number(event.target.value);
    });

    playerSelect.dataset.gameBound = "true";
  }

  document.querySelectorAll(".challenge-duration-btn").forEach(button => {
    if (button.dataset.gameBound === "true") return;

    button.addEventListener("click", () => {
      setChallengeModeDuration(button.dataset.challengeDuration);
    });

    button.dataset.gameBound = "true";
  });
}

/* =========================================================
   MODE SELECTION
   ========================================================= */

function bindModeSelection() {
  document.querySelectorAll("[data-game-mode]").forEach(button => {
    if (button.dataset.gameBound === "true") return;

    button.addEventListener("click", () => {
      const mode = button.dataset.gameMode;

      playSound("select");

      if (mode === "classic") {
        showScreen("screenRules");
      } else if (mode === "swipe") {
        startSwipeMode();
      } else if (
        mode === "challenge" ||
        mode === "challenge-cards" ||
        mode === "challengeCards"
      ) {
        startChallengeCardsMode();
      }
    });

    button.dataset.gameBound = "true";
  });
}

/* =========================================================
   GLOBAL TIMER CLEANUP
   ========================================================= */

function stopAllTimers() {
  stopClassicTimer();
  stopSwipeTimer();
  stopChallengeModeTimer();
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
   MAIN EVENT LISTENERS
   ========================================================= */

function bindEvents() {
  bindClick("startGameBtn", () => {
    showScreen("screenRules");
    playSound("select");
  });

  bindClick("rulesContinueBtn", () => {
    showScreen("screenPlayers");
    renderPlayerSetup();
  });

  bindClick("rulesBackBtn", () => {
    showScreen("screenWelcome");
  });

  bindClick("modeSoloBtn", () => setGameMode("solo"));
  bindClick("modeGroupBtn", () => setGameMode("group"));

  bindClick("addPlayerBtn", addPlayer);

  const playerInput = getElement("playerNameInput");

  if (playerInput && playerInput.dataset.gameBound !== "true") {
    playerInput.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        event.preventDefault();
        addPlayer();
      }
    });

    playerInput.dataset.gameBound = "true";
  }

  bindClick("avatarPrevBtn", () => changeAvatar(-1));
  bindClick("avatarNextBtn", () => changeAvatar(1));

  bindClick("playersContinueBtn", () => {
    if (players.length === 0) {
      showToast("ADD AT LEAST ONE PLAYER");
      return;
    }

    showScreen("screenOptions");
    createAdvancedOptions();
  });

  bindClick("playersBackBtn", () => {
    showScreen("screenRules");
  });

  document.querySelectorAll(".theme-btn").forEach(button => {
    if (button.dataset.gameBound === "true") return;

    button.addEventListener("click", () => {
      selectTheme(button.dataset.theme);
    });

    button.dataset.gameBound = "true";
  });

  document.querySelectorAll(".duration-btn").forEach(button => {
    if (button.dataset.gameBound === "true") return;

    button.addEventListener("click", () => {
      selectDuration(button.dataset.duration);
    });

    button.dataset.gameBound = "true";
  });

  bindClick("optionsContinueBtn", prepareConfirmation);

  bindClick("optionsBackBtn", () => {
    showScreen("screenPlayers");
  });

  bindClick("beginGameBtn", beginGame);

  bindClick("confirmBackBtn", () => {
    showScreen("screenOptions");
  });

  bindClick("nextCardBtn", () => {
    if (activePlayMode !== "classic") return;

    if (biddingActive || challengeActive) {
      showToast("FINISH THE CURRENT ROUND FIRST");
      return;
    }

    if (currentCard && !challengeActive && !biddingActive) {
      nextRound();
    } else {
      dealCard();
    }
  });

  bindClick("skipCardBtn", discardCard);

  bindClick("wagerMinus", () => changeWager(-1));
  bindClick("wagerPlus", () => changeWager(1));

  bindClick("placeBidBtn", placeBid);
  bindClick("passBidBtn", passBid);

  bindClick("startTimerBtn", startTimer);
  bindClick("pauseTimerBtn", pauseTimer);

  bindClick("challengeSuccessBtn", () => {
    judgeChallenge(true);
  });

  bindClick("challengeFailedBtn", () => {
    judgeChallenge(false);
  });

  bindClick("continueRoundBtn", nextRound);

  bindClick("showScoreboardBtn", toggleScoreboard);
  bindClick("closeScoreboardBtn", closeScoreboard);

  bindClick("finishGameBtn", () => {
    openModal(
      "END THE GAME?",
      "Are you ready to see the final scores and crown the winner?",
      "END GAME",
      finishGame,
      "🏆"
    );
  });

  bindClick("quitGameBtn", quitGame);
  bindClick("playAgainBtn", playAgain);
  bindClick("backToHomeBtn", backToHome);

  bindClick("modalConfirmBtn", confirmModal);
  bindClick("modalCancelBtn", closeModal);

  bindClick("toggleMusicBtn", () => {
    musicEnabled = !musicEnabled;

    if (musicEnabled) {
      startMusic();
    } else {
      stopMusic();
    }

    window.Sound?.setMusic?.(musicEnabled);
    updateAudioButtons();
  });

  bindClick("toggleSfxBtn", () => {
    sfxEnabled = !sfxEnabled;

    window.Sound?.setSfx?.(sfxEnabled);
    updateAudioButtons();
  });

  if (!document.body.dataset.escapeBound) {
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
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

function initialiseGame() {
  if (initialiseGame.hasRun) return;
  initialiseGame.hasRun = true;

  // Ensure no confirmation popup is visible when the game opens.
  closeModal();

  renderPlayerSetup();
  updateAvatarPreview();
  updateAudioButtons();

  hideElement("biddingPanel");
  hideElement("challengePanel");
  hideElement("roundResultPanel");
  hideElement("scoreboardPanel");

  bindEvents();
  bindModeSelection();

  createSwipeModeScreen();
  createChallengeCardsScreen();

  showScreen("screenWelcome");

  console.log(
    "BET ON IT! ready. " +
    TOTAL_CATEGORY_CARDS +
    " category cards loaded across " +
    Object.keys(ALL_CATEGORIES).length +
    " themes."
  );

  if (TOTAL_CATEGORY_CARDS !== 240) {
    console.warn(
      "Category library check: expected 240 cards, found " +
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
