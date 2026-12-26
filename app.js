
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

let deck = [];
let totalDeckSize = 0;
let currentCard = null;
let isCardRevealed = false;
let isAnimatingCard = false;
let roundNum = 1;
let wager = 5;
let duration = 30;
let timeLeft = 30;
let timerInterval = null;
let revealCountdownInterval = null;
let selectedAvatarIdx = 0;
let players = [
  { name: "Player 1", score: 0, avatar: AVATARS[0] },
  { name: "Player 2", score: 0, avatar: AVATARS[1] }
];

function $(id) {
  return document.getElementById(id);
}

/* SCREEN NAVIGATION */

function showScreen(screenId) {
  document.querySelectorAll(".game-screen").forEach(screen => {
    screen.classList.remove("active");
  });

  const target = $(screenId);
  if (target) target.classList.add("active");

  window.scrollTo({ top: 0, behavior: "instant" });
}

function showRules() {
  showScreen("screenRules");
  ArcadeAudio.playClick();
}

function showPlayersSetup() {
  $("playersError").textContent = "";
  showScreen("screenPlayers");
  ArcadeAudio.playClick();
}

/* PLAYER SETUP AND CONFIRMATION */

function updateConfirmation() {
  const theme = $("themeSelect").value;

  $("confirmTheme").textContent =
    theme === "ALL" ? "ALL THEMES SHUFFLED" : theme.toUpperCase();

  $("confirmDuration").textContent = `${duration} SECONDS`;
  $("confirmPlayerCount").textContent =
    `${players.length} PLAYER${players.length === 1 ? "" : "S"}`;

  const list = $("confirmPlayerList");
  list.innerHTML = "";

  players.forEach(player => {
    const item = document.createElement("li");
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
  if (players.length < 1) {
    $("playersError").textContent = "ADD AT LEAST ONE PLAYER TO CONTINUE.";
    ArcadeAudio.playError();
    return;
  }

  $("playersError").textContent = "";
  updateConfirmation();
  showScreen("screenConfirm");
  ArcadeAudio.playClick();
}

function beginGame() {
  if (!players.length) return;

  players.forEach(player => player.score = 0);

  roundNum = 1;
  wager = 5;
  $("roundCounter").textContent = "1";
  $("wagerDisplay").textContent = wager;

  resetDeck();
  dealCard();
  renderGamePlayers();

  showScreen("screenPlay");
  ArcadeAudio.playClick();
  ArcadeAudio.startMusic("gameplay");
}

/* DECK */

function resetDeck() {
  const selected = $("themeSelect").value;
  deck = [];

  if (selected === "ALL") {
    for (const [theme, items] of Object.entries(ALL_CATEGORIES)) {
      items.forEach(item => deck.push({ theme, text: item }));
    }
  } else {
    (ALL_CATEGORIES[selected] || []).forEach(item => {
      deck.push({ theme: selected, text: item });
    });
  }

  totalDeckSize = deck.length;

  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }

  currentCard = null;
  isCardRevealed = false;

  $("activeCard").classList.remove("revealed", "swipe-left", "swipe-right");
  $("activeCard").style.transform = "";

  $("categoryTheme").textContent = "READY";
  $("categoryDisplay").textContent = "TAP TO REVEAL";

  $("btnAccept").textContent = "REVEAL CARD";

  resetTimer();
  updateDeckCount();
}

function updateDeckCount() {
  $("deckRemaining").textContent = `${deck.length} / ${totalDeckSize}`;
}

/* TIMER AND REVEAL COUNTDOWN */

function stopRevealCountdown() {
  if (revealCountdownInterval !== null) {
    clearInterval(revealCountdownInterval);
    revealCountdownInterval = null;
  }

  const display = $("timerDisplay");
  if (display) display.classList.remove("countdown-active");
}

function updateTimerDisplay() {
  const display = $("timerDisplay");
  display.textContent = timeLeft;
  display.classList.toggle("low", timeLeft > 0 && timeLeft <= 10);
}

function startGameTimer() {
  if (timerInterval !== null) {
    clearInterval(timerInterval);
    timerInterval = null;
  }

  timeLeft = duration;
  updateTimerDisplay();

  timerInterval = setInterval(() => {
    timeLeft -= 1;
    updateTimerDisplay();

    if (timeLeft > 0 && timeLeft <= 10) {
      ArcadeAudio.playWarningTick();
    } else if (timeLeft > 10) {
      ArcadeAudio.playTick();
    }

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      timeLeft = 0;
      updateTimerDisplay();
      ArcadeAudio.playBuzzer();
    }
  }, 1000);
}

function startRevealCountdown() {
  stopRevealCountdown();

  if (timerInterval !== null) {
    clearInterval(timerInterval);
    timerInterval = null;
  }

  let count = 3;
  const display = $("timerDisplay");

  display.classList.add("countdown-active");
  display.textContent = count;

  ArcadeAudio.playWarningTick();

  revealCountdownInterval = setInterval(() => {
    count -= 1;

    if (count > 0) {
      display.textContent = count;
      ArcadeAudio.playWarningTick();
      return;
    }

    clearInterval(revealCountdownInterval);
    revealCountdownInterval = null;

    display.classList.remove("countdown-active");

    ArcadeAudio.playClick();
    startGameTimer();
  }, 1000);
}

function resetTimer() {
  stopRevealCountdown();

  if (timerInterval !== null) {
    clearInterval(timerInterval);
    timerInterval = null;
  }

  timeLeft = duration;
  updateTimerDisplay();
}

function setTimerDuration(seconds) {
  duration = seconds;

  document.querySelectorAll(".duration-btn").forEach(button => {
    button.classList.toggle(
      "active",
      Number(button.dataset.duration) === seconds
    );
  });

  resetTimer();
}

/* CARD PROGRESSION */


function revealCard() {
  if (!currentCard || isAnimatingCard || isCardRevealed) return;

  isCardRevealed = true;

  const activeCard = $("activeCard");
  const categoryTheme = $("categoryTheme");
  const categoryDisplay = $("categoryDisplay");

  categoryTheme.textContent = currentCard.theme;
  categoryDisplay.textContent = currentCard.text;

  activeCard.classList.add("revealed");
  $("btnAccept").textContent = "NEXT CARD";

  ArcadeAudio.playReveal();
  startRevealCountdown();
}

function dealCard(direction = null) {
  if (isAnimatingCard) return;

  resetTimer();

  const activeCard = $("activeCard");

  function loadNextCard() {
    activeCard.classList.remove("revealed", "swipe-left", "swipe-right");
    activeCard.style.transform = "";

    isCardRevealed = false;

    if (direction === "right") {
      roundNum += 1;
      $("roundCounter").textContent = roundNum;
    }

    if (deck.length === 0) {
      resetDeck();
    }

    currentCard = deck.pop();

    if (!currentCard) {
      isAnimatingCard = false;
      return;
    }

    $("categoryTheme").textContent = currentCard.theme;
    $("categoryDisplay").textContent = currentCard.text;
    $("btnAccept").textContent = "REVEAL CARD";

    updateDeckCount();
    resetTimer();

    isAnimatingCard = false;
  }

  if (!direction) {
    loadNextCard();
    return;
  }

  isAnimatingCard = true;

  if (direction === "left") {
    ArcadeAudio.playSwipe();
    activeCard.classList.add("swipe-left");
  } else {
    ArcadeAudio.playSwipe();
    activeCard.classList.add("swipe-right");
  }

  setTimeout(loadNextCard, 300);
}


function nextCard() {
  if (!currentCard || isAnimatingCard) return;

  if (!isCardRevealed) {
    revealCard();
    return;
  }

  ArcadeAudio.playClick();
  dealCard("right");
}

/* CARD SWIPES */

function setupSwipeGestures() {
  const card = $("activeCard");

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

  card.addEventListener("pointerdown", event => {
    if (isAnimatingCard || dragging) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;

    dragging = true;
    activePointerId = event.pointerId;
    startX = event.clientX;
    currentX = 0;

    card.classList.add("dragging");

    if (card.setPointerCapture) {
      card.setPointerCapture(event.pointerId);
    }
  });

  card.addEventListener("pointermove", event => {
    if (!dragging || event.pointerId !== activePointerId) return;

    currentX = event.clientX - startX;
    card.style.transform =
      `translateX(${currentX}px) rotate(${currentX * 0.045}deg)`;
  });

  card.addEventListener("pointerup", event => {
    if (!dragging || event.pointerId !== activePointerId) return;

    const distance = currentX;
    resetDrag();

    if (isAnimatingCard) return;

    if (distance < -90) {
      dealCard("left");
    } else if (distance > 90) {
      dealCard("right");
    } else if (Math.abs(distance) < 10) {
      revealCard();
    }
  });

  card.addEventListener("pointercancel", resetDrag);
}

/* WAGER */

function changeWager(amount) {
  wager = Math.max(1, Math.min(20, wager + amount));
  $("wagerDisplay").textContent = wager;
  ArcadeAudio.playClick();
}

/* AVATARS AND PLAYER LIST */

function updateAvatarPreview() {
  $("currentAvatarImg").src = AVATARS[selectedAvatarIdx];
}

function renderSetupPlayers() {
  const list = $("setupPlayerList");
  list.innerHTML = "";

  players.forEach((player, index) => {
    const item = document.createElement("li");

    const avatar = document.createElement("img");
    avatar.src = player.avatar;
    avatar.alt = "";
    avatar.style.width = "34px";
    avatar.style.height = "34px";
    avatar.style.objectFit = "contain";
    avatar.style.verticalAlign = "middle";
    avatar.style.marginRight = "10px";

    const name = document.createElement("span");
    name.textContent = player.name;

    const remove = document.createElement("button");
    remove.textContent = "✕";
    remove.className = "secondary-btn";
    remove.style.float = "right";
    remove.style.padding = "5px 10px";
    remove.setAttribute("aria-label", `Remove ${player.name}`);

    remove.addEventListener("click", () => removePlayer(index));

    item.append(avatar, name, remove);
    list.appendChild(item);
  });
}

function addPlayer() {
  const input = $("newPlayerName");
  const name = input.value.trim();

  if (!name) {
    $("playersError").textContent = "PLEASE ENTER A PLAYER NAME.";
    ArcadeAudio.playError();
    input.focus();
    return;
  }

  if (players.some(player => player.name.toLowerCase() === name.toLowerCase())) {
    $("playersError").textContent = "THAT PLAYER NAME IS ALREADY IN USE.";
    ArcadeAudio.playError();
    return;
  }

  players.push({
    name,
    score: 0,
    avatar: AVATARS[selectedAvatarIdx]
  });

  input.value = "";
  $("playersError").textContent = "";

  ArcadeAudio.playClick();
  renderSetupPlayers();
  renderGamePlayers();
  input.focus();
}

function removePlayer(index) {
  if (players.length <= 1) {
    $("playersError").textContent = "YOU NEED AT LEAST ONE PLAYER.";
    ArcadeAudio.playError();
    return;
  }

  players.splice(index, 1);

  ArcadeAudio.playClick();
  renderSetupPlayers();
  renderGamePlayers();
}

/* SCOREBOARD */

function renderGamePlayers() {
  const grid = $("gamePlayerGrid");
  grid.innerHTML = "";

  players.forEach((player, index) => {
    const card = document.createElement("div");
    card.className = "player-card";

    const avatar = document.createElement("img");
    avatar.src = player.avatar;
    avatar.alt = "";
    avatar.style.width = "34px";
    avatar.style.height = "34px";
    avatar.style.objectFit = "contain";

    const name = document.createElement("div");
    name.textContent = player.name;
    name.style.fontWeight = "bold";

    const score = document.createElement("div");
    score.textContent = `${player.score} PTS`;

    const minus = document.createElement("button");
    minus.textContent = "−1";
    minus.className = "secondary-btn";
    minus.style.padding = "5px 10px";
    minus.addEventListener("click", () => updateScore(index, -1));

    const plus = document.createElement("button");
    plus.textContent = "+1";
    plus.className = "primary-btn";
    plus.style.padding = "5px 10px";
    plus.addEventListener("click", () => updateScore(index, 1));

    card.append(avatar, name, score, minus, plus);
    grid.appendChild(card);
  });
}

/* SCORING AND WINNER */

function updateScore(index, amount) {
  if (!players[index]) return;

  players[index].score = Math.max(0, players[index].score + amount);

  if (amount > 0) {
    ArcadeAudio.playScoreUp();
  } else {
    ArcadeAudio.playClick();
  }

  renderGamePlayers();

  if (players[index].score >= 10) {
    openCelebration(players[index]);
  }
}

function openCelebration(winner) {
  resetTimer();

  ArcadeAudio.stopMusic();
  ArcadeAudio.playVictory();

  $("winnerAvatar").src = winner.avatar;
  $("winnerName").textContent = winner.name.toUpperCase();
  $("winnerScoreText").textContent = `SCORE: ${winner.score} PTS`;

  showScreen("screenCelebration");
}

/* AUDIO BUTTONS */

function updateAudioButtons() {
  const musicButton = $("toggleMusicBtn");
  const sfxButton = $("toggleSfxBtn");

  if (musicButton && !musicButton.dataset.ready) {
    musicButton.dataset.ready = "true";
  }

  if (sfxButton && !sfxButton.dataset.ready) {
    sfxButton.dataset.ready = "true";
  }
}

/* EVENT BINDINGS */

function bindEvents() {
  $("startGameBtn").addEventListener("click", showRules);

  $("continueRulesBtn").addEventListener("click", showPlayersSetup);

  $("rulesBackBtn").addEventListener("click", () => {
    showScreen("screenSetup");
  });

  $("playersBackBtn").addEventListener("click", () => {
    showScreen("screenRules");
  });

  $("playersContinueBtn").addEventListener("click", showConfirmation);

  $("confirmBackBtn").addEventListener("click", () => {
    showScreen("screenPlayers");
  });

  $("beginGameBtn").addEventListener("click", beginGame);

  $("prevAvatarBtn").addEventListener("click", () => {
    selectedAvatarIdx =
      (selectedAvatarIdx - 1 + AVATARS.length) % AVATARS.length;

    updateAvatarPreview();
    ArcadeAudio.playClick();
  });

  $("nextAvatarBtn").addEventListener("click", () => {
    selectedAvatarIdx = (selectedAvatarIdx + 1) % AVATARS.length;

    updateAvatarPreview();
    ArcadeAudio.playClick();
  });

  $("addPlayerBtn").addEventListener("click", addPlayer);

  $("newPlayerName").addEventListener("keydown", event => {
    if (event.key === "Enter") addPlayer();
  });

  document.querySelectorAll(".duration-btn").forEach(button => {
    button.addEventListener("click", () => {
      setTimerDuration(Number(button.dataset.duration));
      ArcadeAudio.playClick();
    });
  });

  $("btnDiscard").addEventListener("click", () => {
    if (!currentCard || isAnimatingCard) return;
    dealCard("left");
  });

  $("btnAccept").addEventListener("click", nextCard);

  $("wagerMinus").addEventListener("click", () => changeWager(-1));
  $("wagerPlus").addEventListener("click", () => changeWager(1));

  $("timerResetBtn").addEventListener("click", () => {
    resetTimer();
    ArcadeAudio.playClick();
  });

  $("quitGameBtn").addEventListener("click", () => {
    resetTimer();
    ArcadeAudio.stopMusic();
    showScreen("screenSetup");
    ArcadeAudio.playClick();
  });

  $("playAgainBtn").addEventListener("click", () => {
    players.forEach(player => player.score = 0);
    beginGame();
  });

  $("backToSetupBtn").addEventListener("click", () => {
    players.forEach(player => player.score = 0);

    renderSetupPlayers();
    renderGamePlayers();

    ArcadeAudio.stopMusic();
    showScreen("screenSetup");
  });

  $("toggleMusicBtn").addEventListener("click", () => {
    const enabled = ArcadeAudio.toggleMusic();

    $("toggleMusicBtn").textContent =
      `MUSIC: ${enabled ? "ON" : "OFF"}`;

    $("toggleMusicBtn").classList.toggle("muted", !enabled);
  });

  $("toggleSfxBtn").addEventListener("click", () => {
    const enabled = ArcadeAudio.toggleSfx();

    $("toggleSfxBtn").textContent =
      `SFX: ${enabled ? "ON" : "OFF"}`;

    $("toggleSfxBtn").classList.toggle("muted", !enabled);
  });
}

/* STARTUP */

document.addEventListener("DOMContentLoaded", () => {
  bindEvents();
  updateAvatarPreview();
  renderSetupPlayers();
  renderGamePlayers();
  setupSwipeGestures();
  updateAudioButtons();

  resetDeck();
  resetTimer();
});
