const ALL_CATEGORIES = {
  "General": ["US States", "Capital cities", "Sea creatures", "Chocolate bars or sweets", "Things you find in a school classroom", "Countries in South America", "Ice cream flavors", "Office supplies", "Types of soup", "Things that are round", "Things made of glass", "Herbs and spices", "Languages spoken around the world", "Things found in a hotel room", "Household chores", "Things you pack in a suitcase", "Islands", "Sports played with a ball", "Things you find at a campsite", "Cartoon dogs", "Board games", "Video game franchises", "Animated TV shows", "Famous scientists or inventors", "Animals at a zoo", "Things you see at an airport", "Elements on the Periodic Table", "Movies with a number in the title", "Planets, moons, or space terms", "Songs with a color in the title", "Fast-food chains", "Bodies of water", "Modes of transportation", "Car brands", "Colors in a crayon box", "Famous landmarks", "Historic empires or civilizations", "Things you take to the beach", "Bugs and insects", "Things you put on a burger", "Oscar Best Picture winners", "Superheroes", "Books turned into movies", "Countries in Europe", "Types of nuts", "Things with wheels", "Things in a bathroom cabinet", "Things in a kitchen drawer", "Fruits with seeds", "Video game consoles", "Phobias", "Airlines", "Types of pasta", "Famous bridges", "Foods you eat with your hands", "Musical instruments", "National parks", "Things that are sticky", "Disney or Pixar movies", "Clothing items you wear in winter", "Sitcoms from the 90s or 2000s", "Types of cheese", "Vegetables that are green", "Types of shoes", "Olympic sports", "Breakfast foods", "Things you find in a glovebox", "Countries starting with the letter B", "Types of weather", "Movies starting with the letter A", "Pizza toppings", "Flowers", "Currencies of the world", "Dinosaurs", "Mountain ranges", "Things that fly", "Bands with one-word names", "Things you find in a wallet or purse", "UK Prime Ministers or US Presidents", "Types of furniture", "Tools in a toolbox", "Pokémon", "Famous movie villains", "Mythological gods or creatures", "Types of birds", "Cocktails or mixed drinks", "Cities in the UK", "Things that smell bad", "Types of bread", "Things you plug into an outlet", "Types of trees", "Coffee shop drinks", "Salad dressings or sauces", "Reality TV shows", "Actors named Chris", "Horror movies", "Parts of the human body", "Breakfast cereals", "Sodas or fizzy drinks", "Dog breeds"],
  "Pop Culture": ["Boy bands", "Girl groups", "Reality TV competition shows", "Famous YouTubers", "TikTok trends or dances", "Celebrity couples", "Superheroes", "Supervillains", "Video game characters", "Taylor Swift songs", "Disney Channel stars", "Fashion brands", "Social media platforms", "Music festivals", "Famous TV hosts", "Awards shows", "Celebrity chefs", "Sitcom catchphrases", "Famous podcasts", "Marvel characters", "DC Comics characters", "Viral memes", "Video game consoles", "Anime series", "Stand-up comedians", "Rappers", "Rock bands", "Pop divas", "TV talent show judges", "Famous fictional pets", "Makeup or beauty brands", "Late-night talk shows", "WWE wrestlers", "Toy brands", "Board games", "Card games", "Famous DJs", "Netflix original series", "HBO shows", "British TV soaps", "Star Wars characters", "Harry Potter spells or characters", "Lord of the Rings characters", "Simpsons characters", "Friends characters", "Video game weapons or items", "Pokémon", "Celebrity perfumes", "Famous fashion designers", "Magazine titles"],
  "Movies": ["Movies starting with the letter S", "Movies starting with the letter M", "Movies with a color in the title", "Movies with a number in the title", "Pixar movies", "Disney animated classics", "Horror movie villains", "Romantic comedies", "Action movie stars", "Oscar Best Picture winners", "Movies set in New York City", "Movies set in space", "Time travel movies", "Zombie movies", "Musical movies", "Movies based on books", "Movies based on video games", "Movies based on true stories", "Superhero movies", "James Bond movies", "Quentin Tarantino movies", "Steven Spielberg movies", "Christopher Nolan movies", "Tim Burton movies", "Adam Sandler movies", "Tom Hanks movies", "Leonardo DiCaprio movies", "Meryl Streep movies", "Movies with a one-word title", "Animated movies from DreamWorks", "Sports movies", "War movies", "Western movies", "Heist movies", "Disaster movies", "High school movies", "Christmas movies", "Halloween movies", "Movie sequels", "Movie trilogies", "Movies featuring talking animals", "Spy movies", "Sci-fi movies", "Fantasy movies", "Mafia or gangster movies", "Courtroom dramas", "Biopics", "Movie soundtracks", "Disney villains", "Movies that won Best Animated Feature"],
  "The 90s": ["90s sitcoms", "90s cartoons", "90s boy bands", "90s one-hit wonders", "90s toys", "90s video games", "90s movies", "90s fashion trends", "90s snacks or sweets", "90s slang words", "90s rock bands", "90s R&B artists", "90s teen heartthrobs", "90s TV commercials", "90s kids TV shows", "90s board games", "90s sports stars", "90s pop songs", "90s action movies", "90s romantic comedies", "90s horror movies", "90s Disney movies", "90s PlayStation games", "90s Nintendo 64 games", "90s Game Boy games", "90s Nickelodeon shows", "90s Cartoon Network shows", "90s British bands (Britpop)", "90s dance tracks", "90s hairstyles", "90s magazines", "90s technology or gadgets", "90s school supplies", "90s fast-food toys", "90s supermodels", "90s TV theme songs", "90s sci-fi shows", "90s wrestling stars", "90s comedy movies", "90s book series for kids", "90s cereal brands", "90s drinks", "90s arcade games", "90s movie villains", "90s famous couples", "90s reality shows", "90s news events", "90s car models", "90s catchphrases", "90s musical instruments or DJ gear"],
  "The 2010s": ["2010s pop songs", "2010s movies", "2010s TV shows", "2010s viral challenges", "2010s memes", "2010s video games", "2010s apps", "2010s fashion trends", "2010s rappers", "2010s EDM DJs", "2010s indie bands", "2010s slang words", "2010s Marvel movies", "2010s animated movies", "2010s Netflix shows", "2010s reality TV shows", "2010s YouTubers", "2010s Vine stars", "2010s beauty trends", "2010s dance crazes", "2010s book-to-movie adaptations", "2010s young adult novels", "2010s mobile games", "2010s PlayStation 4 games", "2010s Xbox One games", "2010s Nintendo Switch games", "2010s boy bands or girl groups", "2010s Disney Channel shows", "2010s horror movies", "2010s comedy movies", "2010s sci-fi movies", "2010s sports moments", "2010s tech gadgets", "2010s social media trends", "2010s TV theme songs", "2010s sitcoms", "2010s crime dramas", "2010s food trends", "2010s hairstyles", "2010s sneakers or shoes", "2010s music festivals", "2010s celebrity scandals", "2010s awards show moments", "2010s British TV shows", "2010s animated TV shows", "2010s country songs", "2010s rock songs", "2010s collaborations or featuring tracks", "2010s one-hit wonders", "2010s emojis"],
  "Geography": ["Countries in Europe", "Capital cities in Europe", "Countries in Africa", "Countries in Asia", "Countries in South America", "US States", "Cities in the UK", "English counties", "Scottish islands", "London Underground stations", "Motorways in the UK", "Famous rivers", "Mountain ranges", "Deserts of the world", "Seas and oceans", "Islands in the Mediterranean", "Countries starting with the letter S", "Countries starting with the letter M", "Landlocked countries", "Currencies of the world", "National parks in the UK", "Famous volcanoes", "Capital cities starting with B", "US cities", "Australian cities or states", "Canadian provinces", "Famous bridges", "World wonders or landmarks", "Flags with red white and blue", "Flags with stars on them", "Languages spoken in Europe", "Countries that drive on the left", "Famous waterfalls", "Airports in the UK", "Seaside towns in the UK", "Countries bordering France", "Countries bordering Brazil", "Caribbean islands", "Ski resorts", "Famous stadiums around the world", "Microstates or tiny countries", "Peninsulas", "Straits or channels", "Lakes in the UK", "Famous palaces or castles", "Tube lines in London", "Australian animals", "Regions of France or Italy", "Countries with a coastline on the Atlantic", "World capitals south of the equator"],
  "History": ["UK Prime Ministers", "Kings and Queens of England", "Roman Emperors", "Ancient civilizations", "US Presidents", "Famous battles", "World War II leaders", "Tudor monarchs", "Wives of Henry VIII", "Famous inventors", "Historic ships", "Ancient Greek gods", "Egyptian pharaohs", "Famous explorers", "Medieval weapons", "Historic London landmarks", "Events of the 20th century", "Cold War leaders", "Famous revolutions", "Historic treaties or documents", "Castles in the UK", "Viking terms or figures", "Roman gods", "Historic plagues or diseases", "Famous assassins or outlaws", "Historic queens", "Empires of history", "1960s historical events", "1980s historical events", "Space race milestones", "Famous archaeologists or discoveries", "Historic currencies", "Knights of the Round Table", "Industrial Revolution inventions", "Famous speeches", "Historic royal houses (e.g. Tudor, Stuart)", "Civil Rights leaders", "World War I battles", "Famous spies", "Historic universities", "Wonders of the Ancient World", "Pirates of history", "Scottish clans or historical figures", "Famous trials", "Historic disasters", "Nobel Peace Prize winners", "Renaissance artists", "Philosophers", "Famous historical quotes", "British monarchs before 1066"],
  "Sport": ["Premier League football clubs", "Championship football clubs", "Football World Cup winners", "Olympic sports", "Winter Olympic sports", "Tennis Grand Slam winners", "Formula 1 teams", "Formula 1 drivers", "Golf majors or famous golfers", "Rugby Union nations", "Cricket test nations", "Boxing weight classes", "Snooker players", "Darts players", "Famous racehorses or races", "Olympic host cities", "Sports played with a racket", "Sports played on ice", "Sports played in water", "Football stadiums in the UK", "Managers of the England football team", "Ballon d'Or winners", "Tour de France winners or terms", "Athletics track events", "Athletics field events", "Gymnastics apparatus", "Martial arts", "NFL teams", "NBA teams", "Baseball teams", "Sports brands", "Famous sports commentators", "Footballers who played for Manchester United", "Footballers who played for Liverpool", "Footballers who played for Arsenal", "Footballers who played for Chelsea", "World Cup golden boot winners", "Ashes cricket venues", "Famous tennis tournaments", "Snooker terms", "Golf clubs (irons, woods, etc.)", "Swimming strokes", "Equestrian events", "Cycling events", "Extreme sports", "Sports movies", "Stadiums in London", "Famous sports trophies", "Chess pieces or terms", "Card games"],
  "Science & Nature": ["Elements on the Periodic Table", "Planets and dwarf planets", "Bones in the human body", "Organs in the human body", "Dog breeds", "Cat breeds", "Types of trees", "British garden birds", "Birds of prey", "Big cats", "Sharks", "Whales and dolphins", "Dinosaurs", "Poisonous plants or animals", "Types of clouds", "Rocks and minerals", "Gemstones", "Space missions or spacecraft", "Moons in our solar system", "Constellations", "Famous scientists", "Nobel Prize winners in science", "Units of measurement", "Parts of a flower", "Insects", "Spiders or arachnids", "Reptiles", "Amphibians", "Farm animals", "Nocturnal animals", "Animals native to Africa", "Animals native to Australia", "Types of weather", "Phobias", "Medical specialties", "Vitamins", "Gases in the atmosphere", "Scientific instruments", "Types of energy", "Mathematical shapes", "Computer programming languages", "Tech companies", "Chemical compounds", "Parts of a cell", "Blood types", "Infectious diseases", "Marsupials", "Primates", "Freshwater fish", "Crustaceans or shellfish"],
  "Music": ["UK Number 1 singles", "Bands from Manchester", "Bands from London", "British rock bands", "80s pop bands", "90s Britpop bands", "Boy bands", "Girl groups", "Solo female pop stars", "Solo male pop stars", "Beatles songs", "Queen songs", "David Bowie songs", "Elton John songs", "Taylor Swift songs", "Musical instruments", "Brass instruments", "Woodwind instruments", "String instruments", "Percussion instruments", "Classical composers", "Opera titles", "Musical theatre shows", "West End musicals", "Eurovision winners", "Glastonbury headliners", "Music genres", "Record labels", "Famous guitarists", "Famous drummers", "Rap or hip-hop artists", "Motown artists", "Reggae artists", "Country music stars", "Punk bands", "Heavy metal bands", "Bands with a color in their name", "Bands with an animal in their name", "Bands with a number in their name", "Songs with a girl's name in the title", "Songs with a city in the title", "One-hit wonders", "Christmas songs", "James Bond theme songs", "Duets", "Music festivals in the UK", "Famous music venues", "DJs or electronic artists", "Classical instruments", "Grammy Award categories"],
  "Arts & Literature": ["William Shakespeare plays", "Shakespeare characters", "Charles Dickens novels", "Roald Dahl books", "Harry Potter characters", "Harry Potter spells", "Agatha Christie novels", "Jane Austen novels", "Stephen King books", "Classic children's books", "Famous painters", "Art movements (e.g. Impressionism)", "Famous paintings", "Sculptors", "Famous museums or galleries", "Poets", "Fairy tales", "Greek mythology monsters", "Literary genres", "Poetry forms (e.g. sonnet, haiku)", "Famous fictional detectives", "Comic book publishers", "Graphic novels", "Books won the Booker Prize", "Fantasy book series", "Sci-fi novels", "Famous autobiographies", "Greek tragedies", "Ballet productions", "Famous architects", "Buildings in London", "Types of paint", "Photography terms", "Fashion designers", "Famous plays", "Theatre terms", "Fictional islands", "Fictional schools", "Literary villains", "Classic Russian novels", "American authors", "British authors", "Irish authors", "Graphic design or font names", "Colours on a traditional artist's palette", "Famous statues", "Musicals based on books", "Books banned in history", "Famous opening lines or quotes", "Magazines or newspapers in the UK"]
};

const AVATARS = [
  "assets/1798242549536.png",
  "assets/1798242554060.png",
  "assets/1798242595102.png",
  "assets/1798242603893.png",
  "assets/1798242610268.png",
  "assets/1798242616107.png"
];

/* ==========================================
   BET ON IT
   GAME ENGINE - UPDATED VERSION
   ========================================== */

"use strict";

/* GAME STATE */

const MAX_BID = 20;

let deck = [];
let totalDeckSize = 0;
let currentCard = null;

let isCardRevealed = false;
let isCurrentCardAccepted = false;
let isAnimatingCard = false;

let roundNum = 1;

let wager = 1;
let duration = 30;
let timeLeft = 30;
let timerInterval = null;

let selectedAvatarIdx = 0;

/* BIDDING STATE */

let currentBidderIndex = 0;
let highestBidderIndex = -1;
let highestBid = 0;

let bidTurnOrder = [];
let bidTurnPosition = 0;

let biddingActive = false;
let challengeActive = false;

/* PLAYERS */

let players = [
  {
    name: "Player 1",
    score: 0,
    avatar: AVATARS[0]
  },
  {
    name: "Player 2",
    score: 0,
    avatar: AVATARS[1]
  }
];

/* HELPERS */

function $(id) {
  return document.getElementById(id);
}

function playSound(method, ...args) {
  if (
    window.ArcadeAudio &&
    typeof window.ArcadeAudio[method] === "function"
  ) {
    window.ArcadeAudio...args;
  }
}

function showScreen(screenId) {
  document.querySelectorAll(".game-screen").forEach(screen => {
    screen.classList.remove("active");
  });

  const target = $(screenId);

  if (target) {
    target.classList.add("active");
  }

  window.scrollTo(0, 0);
}

/* ==========================================
   SETUP FLOW
   ========================================== */

function showRules() {
  showScreen("screenRules");
  playSound("playClick");
}

function showPlayersSetup() {
  $("playersError").textContent = "";

  showScreen("screenPlayers");
  playSound("playClick");
}

function updateConfirmation() {
  const theme = $("themeSelect").value;

  $("confirmTheme").textContent =
    theme === "ALL"
      ? "ALL THEMES SHUFFLED"
      : theme.toUpperCase();

  $("confirmDuration").textContent =
    `${duration} SECONDS`;

  $("confirmPlayerCount").textContent =
    `${players.length} PLAYER${players.length === 1 ? "" : "S"}`;

  const list = $("confirmPlayerList");

  list.innerHTML = "";

  players.forEach(player => {
    const item = document.createElement("div");
    item.className = "confirm-player";

    const avatar = document.createElement("img");
    avatar.src = player.avatar;
    avatar.alt = "";

    const name = document.createElement("span");
    name.textContent = player.name;

    item.append(avatar, name);
    list.appendChild(item);
  });
}

function showConfirmation() {
  const error = $("playersError");

  if (players.length < 1) {
    error.textContent =
      "ADD AT LEAST ONE PLAYER TO CONTINUE.";

    playSound("playError");
    return;
  }

  error.textContent = "";

  updateConfirmation();
  showScreen("screenConfirm");

  playSound("playClick");
}

function beginGame() {
  if (!players.length) return;

  players.forEach(player => {
    player.score = 0;
  });

  roundNum = 1;

  $("roundCounter").textContent = "ROUND 1";

  resetTimer();
  resetAuction();
  resetDeck();

  renderGamePlayers();

  // Load the first card before showing gameplay.
  dealCard();

  showScreen("screenPlay");

  playSound("playClick");
  playSound("startMusic", "gameplay");
}

/* ==========================================
   DECK MANAGEMENT
   ========================================== */

function resetDeck() {
  const selected = $("themeSelect").value;

  deck = [];

  if (selected === "ALL") {
    for (const [theme, items] of Object.entries(ALL_CATEGORIES)) {
      items.forEach(item => {
        deck.push({
          theme,
          text: item
        });
      });
    }
  } else {
    const items = ALL_CATEGORIES[selected] || [];

    items.forEach(item => {
      deck.push({
        theme: selected,
        text: item
      });
    });
  }

  totalDeckSize = deck.length;

  // Fisher-Yates shuffle.
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [deck[i], deck[j]] = [deck[j], deck[i]];
  }

  currentCard = null;

  isCardRevealed = false;
  isCurrentCardAccepted = false;
  isAnimatingCard = false;

  const card = $("activeCard");

  if (card) {
    clearPixelFragments(card);

    card.classList.remove(
      "revealed",
      "swipe-left",
      "swipe-right",
      "crumbling",
      "dragging",
      "pixel-destroying"
    );

    card.style.transform = "";
    card.style.opacity = "";

    const inner = card.querySelector(".card-inner");

    if (inner) {
      inner.style.transform = "";
    }
  }

  $("categoryTheme").textContent = "READY";
  $("categoryDisplay").textContent = "TAP TO REVEAL";

  updateDeckCount();
}

function updateDeckCount() {
  $("deckRemaining").textContent =
    `${deck.length} / ${totalDeckSize}`;
}

/* ==========================================
   PIXEL CARD DESTRUCTION
   ========================================== */

function clearPixelFragments(activeCard) {
  if (!activeCard) return;

  const layer = activeCard.querySelector(
    ".pixel-fragment-layer"
  );

  if (layer) {
    layer.remove();
  }

  activeCard.classList.remove("pixel-destroying");
}

function createPixelDestruction(activeCard) {
  clearPixelFragments(activeCard);

  const original = activeCard.querySelector(".card-inner");

  if (!original) return 560;

  const width = original.offsetWidth;
  const height = original.offsetHeight;

  if (!width || !height) {
    return 560;
  }

  const columns = 5;
  const rows = 6;

  const tileWidth = width / columns;
  const tileHeight = height / rows;

  const layer = document.createElement("div");

  layer.className = "pixel-fragment-layer";
  layer.setAttribute("aria-hidden", "true");

  activeCard.appendChild(layer);
  activeCard.classList.add("pixel-destroying");

  const random = (min, max) =>
    Math.random() * (max - min) + min;

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < columns; col++) {
      const x = col * tileWidth;
      const y = row * tileHeight;

      const fragment = document.createElement("div");

      fragment.className = "pixel-fragment";

      const tile = original.cloneNode(true);

      tile.removeAttribute("id");

      tile.querySelectorAll("[id]").forEach(el => {
        el.removeAttribute("id");
      });

      tile.style.position = "absolute";
      tile.style.left = `${-x}px`;
      tile.style.top = `${-y}px`;
      tile.style.width = `${width}px`;
      tile.style.height = `${height}px`;
      tile.style.margin = "0";
      tile.style.pointerEvents = "none";

      fragment.appendChild(tile);

      fragment.style.left = `${x}px`;
      fragment.style.top = `${y}px`;

      fragment.style.width = `${tileWidth + 1}px`;
      fragment.style.height = `${tileHeight + 1}px`;

      const centreX =
        x + tileWidth / 2 - width / 2;

      const centreY =
        y + tileHeight / 2 - height / 2;

      const dx =
        centreX * 0.45 + random(-18, 18);

      const dy =
        centreY * 0.45 + random(-20, 20);

      fragment.style.setProperty(
        "--dx",
        `${dx}px`
      );

      fragment.style.setProperty(
        "--dy",
        `${dy}px`
      );

      fragment.style.setProperty(
        "--dx-mid",
        `${dx * 0.45}px`
      );

      fragment.style.setProperty(
        "--dy-mid",
        `${dy * 0.45}px`
      );

      fragment.style.setProperty(
        "--rot",
        `${random(-14, 14)}deg`
      );

      fragment.style.setProperty(
        "--rot-mid",
        `${random(-6, 6)}deg`
      );

      fragment.style.animationDelay =
        `${random(0, 45)}ms`;

      fragment.style.animationDuration =
        `${random(400, 470)}ms`;

      layer.appendChild(fragment);
    }
  }

  return 560;
}

/* ==========================================
   AUCTION RESET
   ========================================== */

function resetAuction() {
  resetTimer();

  biddingActive = false;
  challengeActive = false;

  currentBidderIndex = 0;

  highestBidderIndex = -1;
  highestBid = 0;

  bidTurnOrder = [];
  bidTurnPosition = 0;

  wager = 1;

  $("wagerDisplay").textContent = wager;

  $("placeBidBtn").style.display = "none";
  $("passBidBtn").style.display = "none";

  $("challengeResultControls").style.display = "none";

  $("bidStatus").textContent =
    "REVEAL THE CATEGORY TO START BIDDING.";

  $("currentBidText").textContent =
    "CURRENT HIGH BID: NO BIDS";
}

/* ==========================================
   CARD PROGRESSION
   ========================================== */

function dealCard(direction = null) {
  if (isAnimatingCard) return;

  const activeCard = $("activeCard");

  if (!activeCard) return;

  // Players can change cards even during bidding.
  // An unfinished auction or challenge is cancelled.
  if (direction !== null) {
    resetAuction();
  }

  const completedAcceptedRound =
    direction === "right";

  function loadNextCard() {
    clearPixelFragments(activeCard);

    activeCard.classList.remove(
      "swipe-left",
      "swipe-right",
      "revealed",
      "dragging",
      "crumbling",
      "pixel-destroying"
    );

    activeCard.style.transform = "";
    activeCard.style.opacity = "";

    const inner = activeCard.querySelector(".card-inner");

    if (inner) {
      inner.style.transform = "";
    }

    if (completedAcceptedRound) {
      roundNum += 1;

      $("roundCounter").textContent =
        `ROUND ${roundNum}`;
    }

    isCardRevealed = false;
    isCurrentCardAccepted = false;

    if (deck.length === 0) {
      resetDeck();
    }

    currentCard = deck.pop() || null;

    if (!currentCard) {
      isAnimatingCard = false;
      return;
    }

    $("categoryTheme").textContent =
      currentCard.theme;

    $("categoryDisplay").textContent =
      currentCard.text;

    resetAuction();
    updateDeckCount();

    isAnimatingCard = false;
  }

  if (!direction) {
    loadNextCard();
    return;
  }

  isAnimatingCard = true;

  if (direction === "left") {
    playSound("playSwipe");

    const animationDuration =
      createPixelDestruction(activeCard);

    setTimeout(
      loadNextCard,
      animationDuration
    );

  } else if (direction === "right") {
    isCurrentCardAccepted = true;

    playSound("playSwipe");

    activeCard.classList.add("swipe-right");

    setTimeout(loadNextCard, 300);

  } else {
    isAnimatingCard = false;
  }
}

function nextCard() {
  if (!currentCard || isAnimatingCard) return;

  dealCard("right");
}

function discardCard() {
  if (!currentCard || isAnimatingCard) return;

  dealCard("left");
}

function revealCard() {
  if (
    !currentCard ||
    isAnimatingCard ||
    isCardRevealed
  ) {
    return;
  }

  isCardRevealed = true;

  $("activeCard").classList.add("revealed");

  playSound("playReveal");

  startBiddingRound();
}

/* ==========================================
   SWIPE GESTURES
   ========================================== */

function setupSwipeGestures() {
  const card = $("activeCard");

  if (!card) return;

  let startX = 0;
  let currentX = 0;

  let dragging = false;
  let activePointerId = null;

  function resetDrag() {
    dragging = false;
    activePointerId = null;

    card.classList.remove("dragging");

    if (!isAnimatingCard) {
      card.style.transform = "";
    }

    currentX = 0;
  }

  card.addEventListener("pointerdown", e => {
    if (isAnimatingCard || dragging) return;

    if (
      e.pointerType === "mouse" &&
      e.button !== 0
    ) {
      return;
    }

    dragging = true;

    activePointerId = e.pointerId;
    startX = e.clientX;
    currentX = 0;

    card.classList.add("dragging");

    try {
      card.setPointerCapture(e.pointerId);
    } catch (error) {
      // Pointer capture is optional.
    }
  });

  card.addEventListener("pointermove", e => {
    if (
      !dragging ||
      e.pointerId !== activePointerId
    ) {
      return;
    }

    currentX = e.clientX - startX;

    card.style.transform =
      `translateX(${currentX}px) rotate(${currentX * 0.045}deg)`;
  });

  card.addEventListener("pointerup", e => {
    if (
      !dragging ||
      e.pointerId !== activePointerId
    ) {
      return;
    }

    const swipeDistance = currentX;

    resetDrag();

    if (isAnimatingCard) return;

    if (swipeDistance < -90) {
      discardCard();

    } else if (swipeDistance > 90) {
      nextCard();

    } else if (Math.abs(swipeDistance) < 10) {
      revealCard();
    }
  });

  card.addEventListener("pointercancel", e => {
    if (
      dragging &&
      e.pointerId === activePointerId
    ) {
      resetDrag();
    }
  });

  card.addEventListener("lostpointercapture", e => {
    if (
      dragging &&
      e.pointerId === activePointerId
    ) {
      resetDrag();
    }
  });
}

/* ==========================================
   BIDDING SYSTEM
   ========================================== */

function changeWager(delta) {
  if (!biddingActive) return;

  const minimumBid = highestBid + 1;

  if (minimumBid > MAX_BID) {
    return;
  }

  wager = Math.min(
    MAX_BID,
    Math.max(minimumBid, wager + delta)
  );

  $("wagerDisplay").textContent = wager;

  playSound("playClick");
}

function startBiddingRound() {
  if (!players.length) return;

  currentBidderIndex = 0;

  highestBidderIndex = -1;
  highestBid = 0;

  bidTurnOrder = players.map(
    (player, index) => index
  );

  bidTurnPosition = 0;

  biddingActive = true;
  challengeActive = false;

  wager = 1;

  $("wagerDisplay").textContent = wager;

  $("placeBidBtn").style.display = "inline-block";
  $("passBidBtn").style.display = "inline-block";

  $("challengeResultControls").style.display = "none";

  updateBidDisplay();
}

function updateBidDisplay() {
  if (!biddingActive) return;

  if (highestBid >= MAX_BID) {
    finishBidding();
    return;
  }

  if (bidTurnPosition >= bidTurnOrder.length) {
    finishBidding();
    return;
  }

  currentBidderIndex =
    bidTurnOrder[bidTurnPosition];

  const currentPlayer =
    players[currentBidderIndex];

  if (!currentPlayer) {
    finishBidding();
    return;
  }

  $("bidStatus").textContent =
    `${currentPlayer.name.toUpperCase()} — YOUR TURN TO BID`;

  $("currentBidText").textContent =
    highestBid > 0
      ? `CURRENT HIGH BID: ${highestBid} — ${players[highestBidderIndex].name.toUpperCase()}`
      : "CURRENT HIGH BID: NO BIDS";

  wager = Math.min(
    MAX_BID,
    Math.max(1, highestBid + 1)
  );

  $("wagerDisplay").textContent = wager;
}

function placeBid() {
  if (!biddingActive) return;

  if (
    wager <= highestBid ||
    wager > MAX_BID
  ) {
    $("bidStatus").textContent =
      `BID MUST BE BETWEEN ${highestBid + 1} AND ${MAX_BID}.`;

    playSound("playError");
    return;
  }

  highestBid = wager;
  highestBidderIndex = currentBidderIndex;

  playSound("playClick");

  if (highestBid === MAX_BID) {
    finishBidding();
    return;
  }

  // Everyone except the current high bidder
  // gets another opportunity to bid.
  bidTurnOrder = players
    .map((player, index) => index)
    .filter(index => index !== highestBidderIndex);

  bidTurnPosition = 0;

  if (bidTurnOrder.length === 0) {
    finishBidding();
    return;
  }

  updateBidDisplay();
}

function passBid() {
  if (!biddingActive) return;

  playSound("playClick");

  bidTurnPosition += 1;

  if (bidTurnPosition >= bidTurnOrder.length) {
    finishBidding();
    return;
  }

  updateBidDisplay();
}

function finishBidding() {
  biddingActive = false;

  $("placeBidBtn").style.display = "none";
  $("passBidBtn").style.display = "none";

  if (highestBidderIndex === -1) {
    $("bidStatus").textContent =
      "EVERYONE PASSED!";

    $("currentBidText").textContent =
      "NO CHALLENGE THIS ROUND. TAP NEXT CARD.";

    $("challengeResultControls").style.display = "none";

    return;
  }

  challengeActive = true;

  const challenger =
    players[highestBidderIndex];

  $("bidStatus").textContent =
    `${challenger.name.toUpperCase()} TAKES THE CHALLENGE!`;

  $("currentBidText").textContent =
    `TARGET: ${highestBid} VALID ANSWERS — WAGER: ${highestBid} POINTS`;

  $("challengeResultControls").style.display = "block";

  resetTimer();

  playSound("playClick");
}

/* ==========================================
   CHALLENGE RESULTS
   ========================================== */

function judgeChallenge(success) {
  if (
    !challengeActive ||
    highestBidderIndex === -1
  ) {
    return;
  }

  const challenger =
    players[highestBidderIndex];

  if (success) {
    challenger.score += highestBid;
  } else {
    challenger.score -= highestBid;
  }

  challengeActive = false;

  resetTimer();
  renderGamePlayers();

  $("challengeResultControls").style.display = "none";

  if (success) {
    $("bidStatus").textContent =
      `${challenger.name.toUpperCase()} COMPLETED THE CHALLENGE!`;

    $("currentBidText").textContent =
      `+${highestBid} POINTS AWARDED!`;

    playSound("playScoreUp");

  } else {
    $("bidStatus").textContent =
      `${challenger.name.toUpperCase()} FAILED THE CHALLENGE!`;

    $("currentBidText").textContent =
      `-${highestBid} POINTS!`;

    playSound("playError");
  }
}

/* ==========================================
   TIMER
   ========================================== */

function setTimerDuration(sec) {
  if (![30, 45, 60].includes(sec)) return;

  duration = sec;

  document.querySelectorAll(".duration-btn").forEach(btn => {
    btn.classList.toggle(
      "active",
      parseInt(btn.dataset.sec, 10) === sec
    );
  });

  resetTimer();
}

function updateTimerDisplay() {
  const el = $("timerDisplay");

  el.textContent = timeLeft;

  el.classList.toggle(
    "low",
    timeLeft > 0 && timeLeft <= 10
  );
}

function toggleTimer() {
  if (!challengeActive) {
    playSound("playError");

    $("bidStatus").textContent =
      "THE TIMER IS ONLY AVAILABLE DURING A CHALLENGE.";

    return;
  }

  if (timeLeft <= 0) {
    $("bidStatus").textContent =
      "TIME'S UP! JUDGE THE CHALLENGE.";

    playSound("playError");
    return;
  }

  const btn = $("timerStartBtn");

  if (timerInterval !== null) {
    clearInterval(timerInterval);
    timerInterval = null;

    btn.textContent = "RESUME TIMER";

    playSound("playPause", true);

  } else {
    btn.textContent = "PAUSE TIMER";

    playSound("playPause", false);

    timerInterval = setInterval(() => {
      timeLeft = Math.max(0, timeLeft - 1);

      updateTimerDisplay();

      if (timeLeft > 0 && timeLeft <= 10) {
        playSound("playWarningTick");

      } else if (timeLeft > 10) {
        playSound("playTick");
      }

      if (timeLeft <= 0) {
        clearInterval(timerInterval);
        timerInterval = null;

        btn.textContent = "START TIMER";

        playSound("playBuzzer");

        $("bidStatus").textContent =
          "TIME'S UP! JUDGE THE CHALLENGE.";
      }
    }, 1000);
  }
}

function resetTimer() {
  if (timerInterval !== null) {
    clearInterval(timerInterval);
    timerInterval = null;
  }

  timeLeft = duration;

  updateTimerDisplay();

  $("timerStartBtn").textContent = "START TIMER";
}

/* ==========================================
   AVATARS AND PLAYERS
   ========================================== */

function updateAvatarPreview() {
  $("currentAvatarImg").src =
    AVATARS[selectedAvatarIdx];
}

function renderSetupPlayers() {
  const wrap = $("setupPlayerList");

  wrap.innerHTML = "";

  players.forEach((p, idx) => {
    const chip = document.createElement("div");

    chip.className = "setup-player-chip";

    const info = document.createElement("div");

    info.style.cssText =
      "display:flex;align-items:center;gap:8px;min-width:0;";

    const avatar = document.createElement("img");

    avatar.src = p.avatar;
    avatar.alt = "";

    const name = document.createElement("span");

    name.style.cssText =
      "font-weight:800;font-size:.85rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;";

    name.textContent = p.name;

    info.append(avatar, name);

    const remove = document.createElement("button");

    remove.className =
      "arcade-btn danger-btn small-btn";

    remove.textContent = "✕";

    remove.setAttribute(
      "aria-label",
      `Remove ${p.name}`
    );

    remove.addEventListener("click", () => {
      removePlayer(idx);
    });

    chip.append(info, remove);
    wrap.appendChild(chip);
  });
}

function addPlayer() {
  const input = $("newPlayerName");
  const name = input.value.trim();

  if (!name) {
    playSound("playError");
    input.focus();
    return;
  }

  if (
    players.some(
      p => p.name.toLowerCase() === name.toLowerCase()
    )
  ) {
    $("playersError").textContent =
      "THAT PLAYER NAME IS ALREADY IN USE.";

    playSound("playError");
    return;
  }

  players.push({
    name,
    score: 0,
    avatar: AVATARS[selectedAvatarIdx]
  });

  input.value = "";

  $("playersError").textContent = "";

  playSound("playClick");

  renderSetupPlayers();
  renderGamePlayers();

  input.focus();
}

function removePlayer(idx) {
  if (players.length <= 1) {
    $("playersError").textContent =
      "YOU NEED AT LEAST ONE PLAYER.";

    playSound("playError");
    return;
  }

  players.splice(idx, 1);

  playSound("playClick");

  renderSetupPlayers();
  renderGamePlayers();
}

/* ==========================================
   SCOREBOARD
   ========================================== */

function renderGamePlayers() {
  const grid = $("gamePlayerGrid");

  grid.innerHTML = "";

  players.forEach(p => {
    const card = document.createElement("div");

    card.className = "player-card-8bit";

    const info = document.createElement("div");

    info.className = "player-card-info";

    const avatar = document.createElement("img");

    avatar.src = p.avatar;
    avatar.alt = "";

    const details = document.createElement("div");

    const name = document.createElement("div");

    name.className = "player-card-name";
    name.textContent = p.name;

    const score = document.createElement("div");

    score.className = "player-card-score";
    score.textContent = `${p.score} PTS`;

    details.append(name, score);
    info.append(avatar, details);

    card.appendChild(info);
    grid.appendChild(card);
  });
}

/* ==========================================
   END GAME AND WINNER
   ========================================== */

function finishGame() {
  if (biddingActive || challengeActive) {
    playSound("playError");

    $("bidStatus").textContent =
      "FINISH THE CURRENT ROUND BEFORE ENDING THE GAME.";

    return;
  }

  if (!players.length) return;

  const sorted = [...players].sort(
    (a, b) => b.score - a.score
  );

  openCelebration(sorted[0]);
}

function openCelebration(winner) {
  resetTimer();

  biddingActive = false;
  challengeActive = false;

  playSound("stopMusic");
  playSound("playVictory");

  $("winnerAvatarImg").src = winner.avatar;

  $("winnerNameText").textContent =
    winner.name.toUpperCase();

  $("winnerScoreText").textContent =
    `SCORE: ${winner.score} PTS`;

  const sorted = [...players].sort(
    (a, b) => b.score - a.score
  );

  const podium = $("finalStandingsPodium");

  podium.innerHTML = "";

  sorted.forEach((p, i) => {
    const row = document.createElement("div");

    row.className = "podium-row";

    const playerName = document.createElement("span");

    playerName.textContent =
      `#${i + 1} ${p.name}`;

    const playerScore = document.createElement("span");

    playerScore.textContent =
      `${p.score} PTS`;

    row.append(playerName, playerScore);

    podium.appendChild(row);
  });

  showScreen("screenCelebration");
}

/* ==========================================
   EVENT BINDINGS
   ========================================== */

function bindEvents() {
  $("startGameBtn").addEventListener(
    "click",
    showRules
  );

  $("continueRulesBtn").addEventListener(
    "click",
    showPlayersSetup
  );

  $("rulesBackBtn").addEventListener("click", () => {
    showScreen("screenSetup");
  });

  $("playersBackBtn").addEventListener("click", () => {
    showScreen("screenRules");
  });

  $("playersContinueBtn").addEventListener(
    "click",
    showConfirmation
  );

  $("confirmBackBtn").addEventListener("click", () => {
    showScreen("screenPlayers");
  });

  $("beginGameBtn").addEventListener(
    "click",
    beginGame
  );

  /* AVATARS */

  $("prevAvatarBtn").addEventListener("click", () => {
    selectedAvatarIdx =
      (selectedAvatarIdx - 1 + AVATARS.length) %
      AVATARS.length;

    updateAvatarPreview();
    playSound("playClick");
  });

  $("nextAvatarBtn").addEventListener("click", () => {
    selectedAvatarIdx =
      (selectedAvatarIdx + 1) % AVATARS.length;

    updateAvatarPreview();
    playSound("playClick");
  });

  /* PLAYERS */

  $("addPlayerBtn").addEventListener(
    "click",
    addPlayer
  );

  $("newPlayerName").addEventListener("keydown", e => {
    if (e.key === "Enter") {
      addPlayer();
    }
  });

  /* TIMER DURATION */

  document.querySelectorAll(".duration-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      setTimerDuration(
        parseInt(btn.dataset.sec, 10)
      );

      playSound("playClick");
    });
  });

  /* CARD BUTTONS */

  $("btnDiscard").addEventListener(
    "click",
    discardCard
  );

  $("btnAccept").addEventListener(
    "click",
    nextCard
  );

  /* WAGERS */

  $("wagerMinus").addEventListener("click", () => {
    changeWager(-1);
  });

  $("wagerPlus").addEventListener("click", () => {
    changeWager(1);
  });

  /* BIDDING */

  $("placeBidBtn").addEventListener(
    "click",
    placeBid
  );

  $("passBidBtn").addEventListener(
    "click",
    passBid
  );

  /* CHALLENGE RESULTS */

  $("challengeSuccessBtn").addEventListener("click", () => {
    judgeChallenge(true);
  });

  $("challengeFailedBtn").addEventListener("click", () => {
    judgeChallenge(false);
  });

  /* TIMER */

  $("timerStartBtn").addEventListener(
    "click",
    toggleTimer
  );

  $("timerResetBtn").addEventListener("click", () => {
    // Do not allow an expired challenge to restart.
    if (challengeActive && timeLeft <= 0) {
      $("bidStatus").textContent =
        "TIME'S UP! JUDGE THE CHALLENGE.";

      playSound("playError");
      return;
    }

    resetTimer();
    playSound("playClick");
  });

  /* END GAME */

  $("finishGameBtn").addEventListener(
    "click",
    finishGame
  );

  /* EXIT GAME */

  $("quitGameBtn").addEventListener("click", () => {
    resetAuction();

    playSound("stopMusic");

    showScreen("screenSetup");

    playSound("playClick");
  });

  /* PLAY AGAIN */

  $("playAgainBtn").addEventListener("click", () => {
    beginGame();
  });

  /* MAIN MENU */

  $("returnMenuBtn").addEventListener("click", () => {
    players.forEach(p => {
      p.score = 0;
    });

    resetAuction();

    renderSetupPlayers();
    renderGamePlayers();

    playSound("stopMusic");

    showScreen("screenSetup");
  });

  /* AUDIO CONTROLS */

  $("toggleMusicBtn").addEventListener("click", () => {
    if (!window.ArcadeAudio) return;

    const enabled = ArcadeAudio.toggleMusic();

    $("toggleMusicBtn").classList.toggle(
      "muted",
      !enabled
    );

    $("toggleMusicBtn")
      .querySelector(".btn-text")
      .textContent =
      `MUSIC: ${enabled ? "ON" : "OFF"}`;
  });

  $("toggleSfxBtn").addEventListener("click", () => {
    if (!window.ArcadeAudio) return;

    const enabled = ArcadeAudio.toggleSfx();

    $("toggleSfxBtn").classList.toggle(
      "muted",
      !enabled
    );

    $("toggleSfxBtn")
      .querySelector(".btn-text")
      .textContent =
      `SFX: ${enabled ? "ON" : "OFF"}`;
  });
}

/* ==========================================
   STARTUP
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {
  resetDeck();

  updateAvatarPreview();

  renderSetupPlayers();
  renderGamePlayers();

  setupSwipeGestures();
  bindEvents();

  $("placeBidBtn").style.display = "none";
  $("passBidBtn").style.display = "none";

  $("challengeResultControls").style.display = "none";
});
