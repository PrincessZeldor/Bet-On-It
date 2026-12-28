"use strict";
const CATEGORIES = [
  {
    "name": "Around the World",
    "icon": "🌍",
    "colour": "#5ddac6",
    "cards": {
      "Easy": [
        "Countries",
        "World capitals",
        "European cities",
        "Languages",
        "US states",
        "Things in a suitcase",
        "Places to stay overnight",
        "Beach activities",
        "Things at an airport",
        "Famous landmarks",
        "Cities in Britain",
        "Countries with beaches",
        "Holiday souvenirs",
        "Things on a map",
        "Modes of transport",
        "Things to photograph abroad",
        "Places to eat on holiday",
        "Things on a campsite",
        "Islands",
        "Reasons flights get delayed"
      ],
      "Medium": [
        "African countries",
        "Asian capital cities",
        "Currencies",
        "Countries with red on their flag",
        "Cities with underground trains",
        "International airlines",
        "Named seas, bays and gulfs",
        "Cities in Spain",
        "Landmarks in London",
        "Countries with Spanish as an official or main language",
        "Mountain ranges",
        "Places to visit in Italy",
        "World rivers",
        "French cities",
        "National parks",
        "Countries containing the letter U",
        "Major ports",
        "Cities in Germany",
        "Island nations",
        "Countries in North, Central or South America"
      ],
      "Hard": [
        "Landlocked countries",
        "Walled cities",
        "Capital cities in Africa",
        "Countries with a star on their flag",
        "Rivers of Europe",
        "UK cathedral cities",
        "Countries smaller than Ireland",
        "UNESCO World Heritage Sites",
        "Cities that hosted an Olympics",
        "Countries on the Mediterranean",
        "World deserts",
        "Countries with two official languages or more",
        "Capital cities beginning with B, M or S",
        "Islands in the Pacific",
        "Countries crossed by the equator or either tropic"
      ],
      "Extreme": [
        "Capitals paired with their rivers",
        "Countries with their currency and capital",
        "Countries ending in A paired with a neighbour",
        "Countries and their flag colours, without looking",
        "Mountain peaks paired with their countries"
      ]
    }
  },
  {
    "name": "Screen Time",
    "icon": "🎬",
    "colour": "#ff92af",
    "cards": {
      "Easy": [
        "Disney films",
        "Animated characters",
        "TV comedies",
        "Film stars",
        "Superheroes",
        "TV presenters",
        "Things in a cinema",
        "Film villains",
        "Reality shows",
        "Cartoons",
        "Action films",
        "Christmas films",
        "TV detectives",
        "Films with animals",
        "Cooking shows",
        "Fictional families",
        "Things in a superhero costume",
        "Film genres",
        "TV game shows",
        "Famous screen couples"
      ],
      "Medium": [
        "Films starring Tom Hanks",
        "British sitcoms",
        "Animated sidekicks",
        "Horror films",
        "Film directors",
        "Fictional schools",
        "Films based on books",
        "Sci-fi TV shows",
        "Films with sequels",
        "Movie robots",
        "Actors who played superheroes",
        "Fictional pubs or cafés",
        "Musical films",
        "TV talent show judges",
        "Films set in space",
        "On-screen doctors",
        "Films featuring time travel",
        "Films named after a character",
        "Movie monsters",
        "Shows set in workplaces"
      ],
      "Hard": [
        "Films with numbers in their titles",
        "Actors who played real people",
        "Films set in London",
        "Silent film stars",
        "Films with a wedding scene and the couple’s names",
        "Animated films outside Disney",
        "Film remakes",
        "TV spin-offs",
        "Actors turned directors",
        "One-word film titles with their lead actor",
        "Oscar-winning actors",
        "Foreign-language films",
        "Films set on islands",
        "Actors who voiced animated animals",
        "Films with colours in their titles"
      ],
      "Extreme": [
        "Best Picture winners",
        "Directors paired with two of their films",
        "Films paired with their original novelists",
        "Actors paired with two characters they played",
        "TV shows paired with their composers"
      ]
    }
  },
  {
    "name": "On Repeat",
    "icon": "🎧",
    "colour": "#c79aff",
    "cards": {
      "Easy": [
        "Singers",
        "Bands",
        "Musical instruments",
        "Music genres",
        "Places to hear music",
        "Songs about love",
        "Things at a concert",
        "Pop stars",
        "Songs to dance to",
        "Rappers",
        "Things musicians wear on stage",
        "Songs with names in the title",
        "Karaoke favourites",
        "British artists",
        "Songs from films",
        "Instruments you blow into",
        "Things at a festival",
        "Artists from America",
        "Music video locations",
        "Songs you hear at weddings"
      ],
      "Medium": [
        "Artists with one-word names",
        "Rock bands",
        "Girl groups",
        "Songs with colours in the title",
        "String instruments",
        "Artists known for playing guitar",
        "Christmas songs",
        "Duets",
        "Bands or solo acts with numbers in their names",
        "DJs",
        "Classical composers",
        "Music festivals",
        "Artists from outside the UK and USA",
        "Songs about places",
        "Bands fronted by women",
        "Musical theatre shows",
        "Songs with animals in their titles",
        "Famous drummers",
        "Artists who also act",
        "Boy bands"
      ],
      "Hard": [
        "Debut albums paired with the artist",
        "Eurovision acts",
        "Songs named after cities",
        "Bands named after a real or fictional person",
        "Singers who left a group",
        "Artists with stage names",
        "Songs featuring a day of the week",
        "Film composers",
        "Albums named after the artist",
        "Songs with questions as titles",
        "Artists who headlined Glastonbury",
        "Bands with siblings",
        "Songs with food in the title",
        "Music producers",
        "Songs over six minutes long"
      ],
      "Extreme": [
        "Albums paired with their opening tracks",
        "Cover songs paired with both artists",
        "Artists paired with their real full names",
        "Eurovision winners paired with countries",
        "Operas paired with composers"
      ]
    }
  },
  {
    "name": "Game On",
    "icon": "🏆",
    "colour": "#80df88",
    "cards": {
      "Easy": [
        "Sports",
        "Football clubs",
        "Olympic events",
        "Sports equipment",
        "Ball games",
        "Famous athletes",
        "Things at a stadium",
        "Water sports",
        "Team sports",
        "Sportswear brands",
        "Actions a referee or umpire takes",
        "Sports played outdoors",
        "Reasons to stop a match",
        "Exercises",
        "Sports venues",
        "Things in a gym",
        "Sports or games with a net",
        "Things fans shout",
        "Sports played indoors",
        "Sports injuries"
      ],
      "Medium": [
        "England footballers",
        "Tennis players",
        "Winter Olympic events",
        "Famous race circuits",
        "Combat sports",
        "Sports with international rankings",
        "Sports with weight divisions",
        "Football managers",
        "Events in athletics",
        "Sports that use wheels",
        "Rugby teams",
        "European football stadiums",
        "NBA teams",
        "Football competitions",
        "Olympic host cities",
        "Professional golfers",
        "Boxers",
        "Sports with judges",
        "Sports that use a stick or bat",
        "Formula One drivers"
      ],
      "Hard": [
        "Wimbledon singles champions",
        "Premier League goalkeepers",
        "Cities with rival football clubs",
        "Olympic swimming events",
        "Racehorses or jockeys that won the Grand National",
        "Men’s or women’s football World Cup semi-finalists",
        "Women's international footballers",
        "Champions League winning clubs",
        "Cricket grounds",
        "British Olympic gold medallists",
        "Countries that have played in a Cricket World Cup",
        "Footballers who played in three countries",
        "Tour de France winners",
        "NFL teams paired with cities",
        "World heavyweight champions"
      ],
      "Extreme": [
        "Olympic champions paired with their events",
        "Football stadiums paired with home teams",
        "Formula One champions paired with title years",
        "Football clubs paired with nicknames and cities",
        "Grand Slam champions paired with a winning year"
      ]
    }
  },
  {
    "name": "Food Fight",
    "icon": "🍔",
    "colour": "#ffac60",
    "cards": {
      "Easy": [
        "Fruit",
        "Vegetables",
        "Pizza toppings",
        "Ice cream flavours",
        "Sandwich fillings",
        "Breakfast foods",
        "Sweets",
        "Takeaway dishes",
        "Cakes",
        "Soft drinks",
        "Foods eaten with your hands",
        "Things in a fridge",
        "Crisp flavours",
        "Cooking utensils",
        "Things on toast",
        "Biscuits",
        "Foods served hot",
        "Red foods",
        "Things on a barbecue",
        "Foods you peel"
      ],
      "Medium": [
        "Foods beginning with C",
        "Types of cheese",
        "Herbs and spices",
        "Foods that grow underground",
        "Italian dishes",
        "Baked goods",
        "Foods made with eggs",
        "Indian dishes",
        "Salad ingredients",
        "Types of bread",
        "Foods served on a stick",
        "Foods made from potatoes",
        "Japanese dishes",
        "Foods with a filling",
        "Soups",
        "Seafood dishes",
        "Cooking techniques",
        "Types of beans",
        "Things you can pickle",
        "Foods that are naturally purple"
      ],
      "Hard": [
        "Fermented foods",
        "Dishes named after places",
        "French desserts",
        "Varieties of apple",
        "Types of edible mushroom",
        "Regional British dishes",
        "Cuts of meat",
        "Sauces named after places or people",
        "Pasta shapes or varieties named in Italian",
        "Edible seeds",
        "Foods with silent letters",
        "Types of chilli",
        "Middle Eastern dishes",
        "Foods ending in E",
        "Spices paired with a dish"
      ],
      "Extreme": [
        "National dishes paired with countries",
        "Cheeses paired with their country of origin",
        "Pasta shapes described and named",
        "Dishes paired with three vegetables in each",
        "Desserts with their country of origin"
      ]
    }
  },
  {
    "name": "Big Brain",
    "icon": "🧠",
    "colour": "#85baff",
    "cards": {
      "Easy": [
        "Things in space",
        "School subjects",
        "Body parts",
        "Things that float",
        "Famous inventors",
        "Shapes",
        "Things powered by electricity",
        "Things made of metal",
        "Things that produce light",
        "Weather words",
        "Jobs in a hospital",
        "Things in a science lab",
        "Famous historical people",
        "Things that grow in a garden",
        "Things that measure time",
        "Things that melt",
        "Objects with magnets",
        "Things you might find on a spaceship",
        "Things that spin",
        "Materials used to build houses"
      ],
      "Medium": [
        "Chemical elements",
        "Human organs",
        "Ancient civilisations",
        "Bones",
        "Units of measurement",
        "Inventions from before 1900",
        "Famous scientists",
        "Fields of science and what they study",
        "Things studied under a microscope",
        "Historic battles",
        "British monarchs",
        "Dinosaurs",
        "Named rocks and minerals",
        "Greek gods and heroes",
        "Mathematical terms",
        "Renewable resources",
        "Famous explorers",
        "Human muscles",
        "Things that orbit the Sun",
        "Events of the 20th century"
      ],
      "Hard": [
        "Elements that are metals",
        "US presidents",
        "Roman emperors",
        "Constellations",
        "Scientific instruments",
        "Philosophers",
        "Parts of a cell",
        "Egyptian deities",
        "Words from geometry",
        "Nobel Prize winners",
        "Moons in our solar system",
        "Geological periods or epochs",
        "Named planets, moons, asteroids or comets",
        "Ancient wonders and monuments",
        "Names of stars in the night sky"
      ],
      "Extreme": [
        "Elements paired with chemical symbols",
        "Historic events paired with exact years",
        "Scientists paired with discoveries",
        "SI units paired with what they measure",
        "Inventions paired with inventors"
      ]
    }
  },
  {
    "name": "Absolutely Random",
    "icon": "🤪",
    "colour": "#ff8ac6",
    "cards": {
      "Easy": [
        "Things that smell bad",
        "Things that wobble",
        "Things you could wear as a hat",
        "Noisy things",
        "Things that roll",
        "Things that stick together",
        "Things you can squeeze",
        "Things that go pop",
        "Things with holes",
        "Things you can bounce",
        "Things that get tangled",
        "Things that come in pairs",
        "Things that are slimy",
        "Things that tickle",
        "Things in a junk drawer",
        "Things with wheels",
        "Things you can juggle",
        "Things that drip",
        "Things you can wave",
        "Things you can sit on"
      ],
      "Medium": [
        "Things you hope aren't in your bed",
        "Bad places to sneeze",
        "Things a pirate might collect",
        "Things that could ruin a picnic",
        "Objects that look like faces",
        "Things you could race down a hill",
        "Unusual hiding places for a key",
        "Things that might scare a ghost",
        "Things that could block a drain",
        "Useless gifts for a fish",
        "Reasons a robot might cry",
        "Bad names for a pet snake",
        "Things you could use instead of an umbrella",
        "Places to find a lost sock",
        "Things that might frighten a postie",
        "Things you shouldn't put in a toaster",
        "Odd items to take up a mountain",
        "Things a penguin might order",
        "Sounds that would wake a dragon",
        "Things that could ruin a wedding"
      ],
      "Hard": [
        "Jobs a snowman couldn't do",
        "Things that are both round and noisy",
        "Ridiculous reasons to call a plumber",
        "Things a vampire would leave a bad review for",
        "Terrible prizes for a spelling bee",
        "Things that could replace a steering wheel",
        "Things that would confuse a time traveller",
        "Excuses for bringing a goat to work",
        "Things a detective might find in a cake",
        "Things that would make a terrible pillow",
        "Uses for a single shoelace",
        "Products nobody wants inflatable",
        "Things a wizard might need a refund for",
        "Things that could double as a drum and a seat",
        "Terrible slogans for a zoo"
      ],
      "Extreme": [
        "Things to say at both a funeral and a job interview",
        "New sports involving a spoon and a hat",
        "Fish-themed names for hair salons",
        "Things a fridge and a teacher might both say",
        "Apologies that rhyme with the thing you broke"
      ]
    }
  },
  {
    "name": "Everyday Chaos",
    "icon": "🏠",
    "colour": "#ffd86b",
    "cards": {
      "Easy": [
        "Kitchen items",
        "Bathroom items",
        "Things you wear",
        "Things in a supermarket",
        "Garden tools",
        "Things in your bag",
        "Bedroom furniture",
        "Things in a classroom",
        "Chores",
        "Things people lose",
        "Things on a desk",
        "Things in a car",
        "Things you plug in",
        "Things you buy every week",
        "Things in a wardrobe",
        "Things in a park",
        "Things you clean",
        "Things in a toolbox",
        "Things in a street",
        "Reasons to be late"
      ],
      "Medium": [
        "Things people forget to charge",
        "Things with expiry dates",
        "Reasons the doorbell rings",
        "Things under a sofa",
        "Things people put their names on",
        "Excuses for missing homework",
        "Things with instruction manuals",
        "Reasons neighbours complain",
        "Things you might borrow",
        "Things that ruin a morning",
        "Things with replaceable batteries",
        "Things that need ironing",
        "Things you run out of at the worst moment",
        "Jobs around the house nobody wants",
        "Things people leave on trains",
        "Things you keep in the freezer",
        "Things you can recycle",
        "Things on a noticeboard",
        "Things you do while on hold",
        "Things in a shed"
      ],
      "Hard": [
        "Household objects with springs",
        "Things in a kitchen without handles",
        "Jobs to do before moving house",
        "Things with adjustable settings",
        "Things a landlord might inspect",
        "First aid kit items paired with their uses",
        "Things with hidden compartments",
        "Reasons to return a parcel",
        "Accounts you could log into without using a phone",
        "Things you only clean before visitors arrive",
        "Everyday objects named after brands",
        "Things people own but never use",
        "Objects with both glass and metal",
        "Things that are shared in a block of flats",
        "Items you can mend with tape"
      ],
      "Extreme": [
        "Household objects with exactly two syllables",
        "Things in a hallway beginning with S",
        "Describe chores without using any word ending in G",
        "Things with a lid and a printed date",
        "Things with buttons that fit in a pocket"
      ]
    }
  },
  {
    "name": "Chronically Online",
    "icon": "📱",
    "colour": "#6ccffc",
    "cards": {
      "Easy": [
        "Phone apps",
        "Things people post photos of",
        "Emojis",
        "Websites",
        "Things you can buy online",
        "Things people unbox",
        "Things people search for",
        "Video topics",
        "Things on a phone screen",
        "Reasons to send a message",
        "Things you can stream",
        "Things that go viral",
        "Things you can do on a laptop",
        "Things you can order for delivery",
        "Things in a group chat",
        "Types of online adverts",
        "Things people review",
        "Online games",
        "Things to photograph for a profile",
        "Things that ruin a video call"
      ],
      "Medium": [
        "Internet slang",
        "Famous memes",
        "Video creators",
        "Photo filters",
        "Hashtags",
        "Online shopping sites",
        "Reasons to mute a group chat",
        "Social media platforms",
        "Apps for editing photos or videos",
        "Internet challenges",
        "Influencer sponsorships",
        "Podcast titles",
        "Ways to finish an email",
        "Reasons to unfollow someone",
        "Online communities",
        "Things in a morning routine video",
        "Things people argue about online",
        "Types of clickbait",
        "Places with terrible Wi-Fi",
        "Things people put in their bio"
      ],
      "Hard": [
        "Internet abbreviations with meanings",
        "Social platforms from before 2010",
        "Filename extensions",
        "Video game streamers",
        "Things people put behind a paywall",
        "Famous internet animals",
        "Search engines",
        "Trends that started on TikTok",
        "Tools for creators",
        "Terrible ideas for an amateur tutorial",
        "Things people include in a username",
        "Browser names",
        "Things that could get a post removed",
        "Popular online catchphrases",
        "Celebrity podcasts"
      ],
      "Extreme": [
        "Memes the group can identify from your description",
        "Apps paired with their parent companies",
        "Internet trends paired with their breakout year",
        "Podcast titles paired with hosts",
        "Films the group guesses from three emoji names"
      ]
    }
  },
  {
    "name": "Throwback",
    "icon": "📼",
    "colour": "#ffada2",
    "cards": {
      "Easy": [
        "Playground games",
        "Childhood toys",
        "School dinner foods",
        "Old cartoons",
        "Fairy tales",
        "Things in a school bag",
        "Party games",
        "Things at a funfair",
        "Children's books",
        "Things at a sleepover",
        "Things in a school stationery cupboard",
        "Things in a sweet shop",
        "Childhood fears",
        "Birthday party themes",
        "Things at a school disco",
        "Things kids collect",
        "Board games",
        "Things on a school trip",
        "Things grandparents say",
        "Things you built as a child"
      ],
      "Medium": [
        "Things people did before smartphones",
        "2000s pop stars",
        "1990s films",
        "Old game consoles",
        "TV shows watched after school",
        "Toys with batteries",
        "Things on a mixtape",
        "Things in a video rental shop",
        "Things kids traded at school",
        "Old-fashioned names",
        "Things in a 1990s bedroom",
        "Retro fashion trends",
        "Discontinued snacks",
        "Things people kept in photo albums",
        "Songs from school assemblies",
        "Classic arcade games",
        "Things at a seaside arcade",
        "Characters from children’s books",
        "Things you did on a family road trip",
        "Children's TV presenters"
      ],
      "Hard": [
        "1980s bands",
        "1990s dance hits",
        "2000s fashion disasters",
        "Old mobile phone brands",
        "British children's TV shows before 2000",
        "Things replaced by phone apps",
        "Animated films released before 1995",
        "Retro advertising mascots",
        "Things on a 1980s high street",
        "TV shows with puppets",
        "Bands that reunited",
        "Things from an old computer room",
        "Fads from before the internet",
        "Game shows from the 1990s",
        "Celebrities who started as child actors"
      ],
      "Extreme": [
        "Toys paired with the decade they launched",
        "Pre-2000 TV shows paired with their presenters",
        "1990s hit singles paired with artists",
        "Old consoles paired with launch titles",
        "Childhood books paired with authors"
      ]
    }
  },
  {
    "name": "Wild Things",
    "icon": "🦁",
    "colour": "#a4dc76",
    "cards": {
      "Easy": [
        "Animals",
        "Birds",
        "Pets",
        "Insects",
        "Sea creatures",
        "Animals with fur",
        "Flowers",
        "Animals on a farm",
        "Trees",
        "Animals with tails",
        "Animals that swim",
        "Things in a forest",
        "Nocturnal animals",
        "Things in a pond",
        "Animals that fly",
        "Things on a woodland walk",
        "Animal noises",
        "Animals with spots",
        "Animals with claws",
        "Animals with four legs"
      ],
      "Medium": [
        "African animals",
        "Reptiles",
        "Animals that lay eggs",
        "Birds of prey",
        "Animals that live underground",
        "Animals with stripes",
        "Wild animals in Britain",
        "Animals that eat fish",
        "Tropical plants",
        "Animals that live in groups",
        "Animals from Australia",
        "Animals with shells",
        "Poisonous or venomous animals",
        "Creatures with more than six legs",
        "Animals with horns or antlers",
        "Animals that migrate",
        "Types of shark",
        "Dog breeds",
        "Animals living in deserts",
        "Animals that climb trees"
      ],
      "Hard": [
        "Flightless birds",
        "Extinct animals",
        "Primates",
        "Animals beginning with C",
        "Freshwater fish",
        "Australian animals and their habitats",
        "Animals that hibernate",
        "Animals with camouflage",
        "British garden birds",
        "Species of whale or dolphin",
        "Animals with camouflage and what they blend into",
        "Animals found in the Arctic",
        "Insects paired with a food they eat",
        "Animals with place names in their names",
        "National animals"
      ],
      "Extreme": [
        "Animals with exactly five letters",
        "Animals paired with collective nouns",
        "Animals paired with the names of their young",
        "Animals with two different vowels and no A",
        "Trees paired with the fruit or nuts they produce"
      ]
    }
  },
  {
    "name": "Press Start",
    "icon": "🎮",
    "colour": "#a892ff",
    "cards": {
      "Easy": [
        "Video game titles",
        "Video game characters",
        "Game consoles",
        "Things you can drive or dodge in a racing game",
        "Things a player collects",
        "Game villains",
        "Things in a fantasy world",
        "Games to play with friends",
        "Things in a gaming setup",
        "Ways to lose a life in a game",
        "Games on phones",
        "Things a player can ride",
        "Video game sports",
        "Things hidden in treasure chests",
        "Game genres",
        "Things that restore health in games",
        "Things you can customise in a game",
        "Enemies in a platform game",
        "Places in an adventure game",
        "Games with animals"
      ],
      "Medium": [
        "Nintendo games",
        "PlayStation games",
        "PC games",
        "Fighting game characters",
        "Games with crafting",
        "Racing games",
        "Things built in Minecraft",
        "Pokémon species",
        "Games with a survival mode",
        "Games based on films",
        "Games with open worlds",
        "Game studios",
        "Games featuring robots",
        "Games where you play as an animal",
        "Puzzle games",
        "Games featuring dragons",
        "Games with split-screen play",
        "Game series with at least three entries",
        "Games with character creation",
        "Games with boss battles"
      ],
      "Hard": [
        "Games released before 2000",
        "Games set in space",
        "Video game locations",
        "Games with time travel",
        "Games with silent protagonists",
        "Indie game titles",
        "Strategy games",
        "Games with fishing",
        "Fictional currencies in games",
        "Games adapted for TV or film",
        "Games paired with a named companion",
        "Games with multiple endings",
        "Games with a colour in the title",
        "Games with level editors",
        "Console accessories"
      ],
      "Extreme": [
        "Games paired with their developers",
        "Games paired with their first release year",
        "Final bosses paired with game titles",
        "Game characters paired with voice actors",
        "Game franchises paired with three instalments"
      ]
    }
  },
  {
    "name": "Money Talks",
    "icon": "💸",
    "colour": "#73d8aa",
    "cards": {
      "Easy": [
        "High street shops",
        "Clothing brands",
        "Car brands",
        "Things you pay for monthly",
        "Expensive hobbies",
        "Things on a shopping list",
        "Fast food chains",
        "Things people save up for",
        "Jobs",
        "Things on sale at Christmas",
        "Things you rent",
        "Things in a shopping centre",
        "Things you buy second-hand",
        "Phone brands",
        "Things sold at markets",
        "Places to spend pocket money",
        "Things people buy on impulse",
        "Things people insure",
        "Things you could buy with £5",
        "Reasons to ask for a refund"
      ],
      "Medium": [
        "Designer labels",
        "Supermarket chains",
        "Banks",
        "Chocolate brands",
        "Companies with red logos",
        "Coffee chains",
        "Ways to pay for things",
        "Things people collect as investments",
        "Brands named after people",
        "Things sold in vending machines",
        "Things you’d hate to find missing from a wallet",
        "Things you pay for by the hour",
        "Ways to raise money for charity",
        "Subscription services",
        "Brands with animals in their logos",
        "Products advertised by celebrities",
        "Types of business on a high street",
        "Things sold at auction",
        "Ways shops tempt you to spend",
        "Things that cost more at airports"
      ],
      "Hard": [
        "Companies named after places",
        "Brands with initials as names",
        "Businesses started in Britain",
        "Things you pay a deposit for",
        "Famous entrepreneurs",
        "Companies that make both clothes and shoes",
        "Luxury watch brands",
        "Products with famous mascots",
        "Brands with green logos",
        "Things people buy in bulk for work",
        "Currencies no longer used",
        "Companies more than a century old",
        "Famous business rivalries",
        "Businesses with loyalty schemes",
        "Products named after inventors"
      ],
      "Extreme": [
        "Brands paired with founders",
        "Companies paired with headquarters cities",
        "Brands paired with their country of origin",
        "Car manufacturers paired with two models",
        "Retailers paired with their own-label ranges"
      ]
    }
  },
  {
    "name": "Word Play",
    "icon": "💬",
    "colour": "#83d2ff",
    "cards": {
      "Easy": [
        "Words starting with S",
        "Words ending in T",
        "Words with two syllables",
        "Words describing size",
        "Words for colours",
        "Words starting with B",
        "Four-letter words",
        "Words describing feelings",
        "Words beginning with a vowel",
        "Words ending in ING",
        "Words for sounds",
        "Action verbs",
        "Words that rhyme with cat, dog or fish",
        "Words with double letters",
        "Words describing people",
        "Words starting with P",
        "Words with three letters",
        "Words you see on signs",
        "Words ending in Y",
        "Words for movement"
      ],
      "Medium": [
        "Words starting with SH",
        "Words with three syllables",
        "Words containing OO",
        "Words ending in LY",
        "Pairs of opposites",
        "Compound words",
        "Words with a silent letter",
        "Words that rhyme with light",
        "Words starting with TR",
        "Words containing Q",
        "Words beginning and ending with the same letter",
        "Words ending in TION",
        "Words with no E",
        "Words that are both nouns and verbs",
        "Pairs of homophones",
        "Words with two different meanings",
        "Words containing PH",
        "Words beginning with UN",
        "Words describing how food tastes",
        "Words ending in FUL"
      ],
      "Hard": [
        "Words with four syllables",
        "Words with two pairs of double letters",
        "Words with a silent first letter",
        "Words containing X",
        "Words with three consecutive vowels",
        "Words borrowed from French",
        "Words that rhyme with air",
        "Words containing both Z and E",
        "Words ending in OUS",
        "Words with four different vowels",
        "Palindromes",
        "Words containing CH that sound like K or SH",
        "Words ending in MENT",
        "Six-letter words starting with C",
        "Pairs of anagrams"
      ],
      "Extreme": [
        "Words with Y as their only vowel",
        "Five-syllable words beginning with a vowel",
        "Words ending in OLOGY with their meanings",
        "Seven-letter words with no repeated letters",
        "Pairs of words that become new words when reversed"
      ]
    }
  },
  {
    "name": "Anything Goes",
    "icon": "🎲",
    "colour": "#ffbb62",
    "cards": {
      "Easy": [
        "Wishes",
        "Superpowers",
        "Places to hide",
        "Dream jobs",
        "Things to do on a rainy day",
        "Names for a puppy",
        "Things to take to a desert island",
        "Things to do with a million pounds",
        "Reasons to celebrate",
        "Things that make you laugh",
        "Things to put in a time capsule",
        "Things you'd change about school",
        "Things to do if you could fly",
        "Places for a surprise party",
        "Things you'd do as a giant",
        "Things that should be free",
        "People to invite to dinner",
        "Things to do with an empty box",
        "Things to teach an alien",
        "Things you would ban for a day"
      ],
      "Medium": [
        "Rules for a new country",
        "Names for a superhero",
        "Things to ask your future self",
        "Things to do if you were invisible",
        "Things you'd put in a dream house",
        "Things to ask a talking dog",
        "Ways to entertain a bored king",
        "Unusual uses for a towel",
        "New flavours of crisps",
        "Things that should be Olympic sports",
        "Inventions to make mornings easier",
        "Names for a floating city",
        "Things to do if gravity stopped",
        "Things a mermaid might own",
        "Questions for a time traveller",
        "Things you'd put in a museum of yourself",
        "Things to swap with a stranger",
        "Events for a pet talent show",
        "Things to sell on the Moon",
        "Reasons to hire a dragon"
      ],
      "Hard": [
        "Useless superpowers",
        "Things to pack for a trip to the past",
        "Laws for a city run by cats",
        "Things to say to your clone",
        "Jobs for retired superheroes",
        "Names for a restaurant in space",
        "Products for people with three arms",
        "Things a genie might wish for",
        "Ways to spend an extra hour that cost nothing",
        "New holidays and their traditions",
        "Ideas for an underwater theme park",
        "Names for a band of ghosts",
        "Ways to cross a river without getting wet",
        "Games to play in zero gravity",
        "Invent new meanings for familiar abbreviations"
      ],
      "Extreme": [
        "Two-word horror stories",
        "Superpowers paired with inconvenient side effects",
        "Rhyming names for imaginary countries",
        "New inventions combining two kitchen utensils",
        "Six-word excuses for missing your own birthday"
      ]
    }
  }
];

"use strict";
const ADULT = [
  {
    "name": "After Hours",
    "icon": "🍻",
    "colour": "#ffb550",
    "cards": {
      "Easy": [
        "Things in a pub",
        "Cocktails",
        "Nightclub songs",
        "Reasons to leave a party",
        "Things in a taxi",
        "Things on a bar menu",
        "Late-night snacks",
        "Things people spill",
        "Drinks served with ice",
        "Fancy dress ideas",
        "Things in a beer garden",
        "Things lost on a night out",
        "Things a DJ would hate to hear",
        "Things a DJ says",
        "Drinks brands",
        "Places to go after dinner",
        "Things people say in a nightclub queue",
        "Party decorations",
        "Things people do at karaoke",
        "Reasons to stay in"
      ],
      "Medium": [
        "Things people text after midnight",
        "Terrible chat-up lines",
        "Things you regret ordering",
        "Things a bouncer hears",
        "Reasons to abandon a dance floor",
        "Ways a hen do can go wrong",
        "Things people argue about in a kebab shop",
        "Things people pretend to know at a wine tasting",
        "Things in a hotel minibar",
        "Things people borrow in club toilets",
        "Things you'd find in your pocket the next morning",
        "Ways to dodge buying a round",
        "Excuses for leaving before the bill",
        "Signs a house party is over",
        "Reasons your mates lost you",
        "Things you shout over loud music",
        "Ways to ruin a pub quiz",
        "Things you hope aren't on camera",
        "Things a stag party might wear",
        "Reasons to switch pubs"
      ],
      "Hard": [
        "Pub names involving animals",
        "Fake names for expensive cocktails",
        "Songs that clear a dance floor",
        "Things to tell a taxi driver instead of your address",
        "Unlikely things to bring home from a club",
        "Reasons to wake up in fancy dress",
        "Things you might take home by mistake after a party",
        "Things learned from a blurry receipt",
        "Excuses for being in the wrong group photo",
        "Things you regret saying to the DJ",
        "Things that would get a wedding DJ fired",
        "Ways to ruin a toast in five words",
        "Things a bartender could write in a memoir",
        "Signs your date owns the pub",
        "Things you'd hate to find in a punch bowl"
      ],
      "Extreme": [
        "Cocktails paired with three ingredients",
        "Pub names that sound like medical complaints",
        "Things said at both a nightclub and a library",
        "Rhyming excuses for missing last orders",
        "Bad decisions as cocktail names, with two ingredients"
      ]
    }
  },
  {
    "name": "Red Flags",
    "icon": "🚩",
    "colour": "#ff7489",
    "cards": {
      "Easy": [
        "Dating red flags",
        "First date locations",
        "Ways to find a date online or in person",
        "Things exes leave behind",
        "Excuses for cancelling a date",
        "Bad gifts for a partner",
        "Things couples argue about",
        "Things people lie about on dates",
        "Things in a dating profile",
        "Reasons to block someone",
        "Pet names for partners",
        "Things to ask on a first date",
        "Things people hide before a date",
        "Ways to meet someone",
        "Bad places to propose",
        "Things to share as a couple",
        "Things couples do on holiday",
        "Annoying habits in bed",
        "Things people brag about",
        "Reasons for a breakup"
      ],
      "Medium": [
        "Things never to say to the in-laws",
        "Things that ruin a romantic meal",
        "Signs someone isn't over an ex",
        "Questionable dating profile photos",
        "Reasons to sneak out of a date",
        "Things you dread hearing on speakerphone",
        "Things a jealous partner might check",
        "Worst things to forget on an anniversary",
        "Things that make a wedding awkward",
        "Things to avoid on a double date",
        "Signs a date is secretly an interview",
        "Texts that deserve no reply",
        "Things people do to look unavailable",
        "Things you shouldn't compare your partner to",
        "Reasons not to move in together",
        "Things that make you mute a partner's family chat",
        "Things a terrible wingman says",
        "Ways to make a proposal uncomfortable",
        "Reasons to fake a phone call",
        "Signs your date is a cheapskate"
      ],
      "Hard": [
        "Things that sound romantic but feel threatening",
        "Things to avoid saying after a first kiss",
        "Belongings that suggest a secret life",
        "Phrases that mean you're about to be dumped",
        "Petty reasons to get the ick",
        "Ways to ruin a couples massage",
        "Questions that make dinner with an ex worse",
        "Things to delete before lending a date your phone",
        "Clues your date brought a parent along",
        "Unromantic uses for a wedding ring",
        "Compliments that insult your date's family",
        "Reasons to leave before the starters arrive",
        "Things a terrible relationship coach might advise",
        "Uncomfortable honeymoon discoveries",
        "Things to say when you've forgotten their name"
      ],
      "Extreme": [
        "Breakup lines involving a kitchen appliance",
        "Dating bios in exactly four words",
        "Lines for a first date and a house viewing",
        "Marriage vows with a built-in loophole",
        "Chat-up lines that double as tech support"
      ]
    }
  },
  {
    "name": "No Filter",
    "icon": "😈",
    "colour": "#e596ff",
    "cards": {
      "Easy": [
        "Swear words",
        "Things that make adults blush",
        "Things people do naked",
        "Embarrassing body noises",
        "Things you keep private",
        "Things you hide from parents",
        "Things behind a locked door",
        "Things that make people cringe",
        "Things in a bedside drawer",
        "Reasons to clear your search history",
        "Things to avoid saying at work",
        "Things you'd hate to shout in public",
        "Things that vibrate",
        "Things that get sweaty",
        "Things that are awkward to buy",
        "People you wouldn't want to see you naked",
        "Things that make a bad impression",
        "Reasons to close the curtains",
        "Things you shouldn't put in a work email",
        "Things you would hate to leave in a hotel room"
      ],
      "Medium": [
        "Things that sound rude but aren't",
        "Foods that look suggestive",
        "Things that kill the mood",
        "Things you shouldn't say in a lift",
        "Embarrassing autocorrect disasters",
        "Things you wouldn't lend a stranger",
        "Things you wouldn't name a sex toy",
        "Things that should stay in the group chat",
        "Places to avoid a wardrobe malfunction",
        "Things you can't explain to your nan",
        "Things you'd hate to hear through a bedroom wall",
        "Terms for going to the loo",
        "Questions to avoid asking your boss",
        "Things you'd hate to see on a shared screen",
        "Things that sound suspicious when whispered",
        "Lies people tell the doctor",
        "Tattoos that age badly",
        "Things not to say at a nudist beach",
        "Things that ruin a sexy voice note",
        "Embarrassing things to have delivered to work"
      ],
      "Hard": [
        "Things to say in bed and at the gym",
        "Names for an adult shop",
        "Things you shouldn't shout during a massage",
        "Terrible names for intimate products",
        "Things that sound filthy in a cooking show",
        "Excuses for accidentally liking a revealing photo",
        "Things you should never say to a stripper",
        "Awful things to hear at a waxing salon",
        "Things that sound wrong in a hotel corridor",
        "Ways to make a hot tub awkward",
        "Things that sound suggestive at a DIY shop",
        "Things to whisper to ruin a romantic moment",
        "Inappropriate names for a yoga pose",
        "Unsexy safe words with three syllables",
        "Things to leave out of an honest autobiography"
      ],
      "Extreme": [
        "Double entendres involving fruit",
        "Lines for both the bedroom and an MOT test",
        "Innuendos involving garden tools",
        "Three-word phrases that ruin pillow talk",
        "Saucy stage names using a colour and an object"
      ]
    }
  },
  {
    "name": "Guilty Pleasures",
    "icon": "🫣",
    "colour": "#ff98cd",
    "cards": {
      "Easy": [
        "Foods you eat in bed",
        "Reality shows you binge",
        "Things people secretly collect",
        "Songs people belt out alone",
        "Reasons to stay in pyjamas",
        "Things people do when home alone",
        "Unnecessary purchases",
        "Comfort films",
        "Things you eat straight from the packet",
        "Things people do instead of working",
        "Things people watch on repeat",
        "Things people sniff",
        "Things people secretly enjoy about hotels",
        "Things you buy to cheer yourself up",
        "Things people photograph but never post",
        "Things people do in the shower",
        "Things people hide in cupboards",
        "Things you could spend all Sunday doing",
        "Things people exaggerate",
        "Things you buy at a petrol station"
      ],
      "Medium": [
        "Things adults still do like kids",
        "Odd food combinations",
        "Things you do when the boss leaves",
        "Things people read over shoulders",
        "Things you pretend to understand",
        "Things you pretend are homemade",
        "Things you watch while eating dinner",
        "Things you snoop on online",
        "Things people do to get a freebie",
        "Things people secretly check in mirrors",
        "Things you judge strangers for",
        "Things you pretend you've read",
        "Things you do when the camera is off",
        "Things people watch just for the drama",
        "Small lies that save you effort",
        "Reasons to pretend you're asleep",
        "Things you leave until a partner gets home",
        "Things you say you bought for someone else",
        "Things people do to win at board games",
        "Things people pretend they didn't hear"
      ],
      "Hard": [
        "Things you could blame on the dog",
        "Things people practise in a mirror",
        "Signs you've binge-watched too much TV",
        "Things people buy to look sophisticated",
        "Things you do to seem busy at work",
        "Things you'd hate your smart speaker to repeat",
        "Embarrassing things to have on a loyalty card",
        "Things people hide before a cleaner arrives",
        "Things you do for a flattering photo",
        "Things people hide the real price of",
        "Unlikely things to become obsessed with",
        "Things people secretly rank their friends on",
        "Things you'd hate your bank statement to say aloud",
        "Things people pretend are self-care",
        "Things people do to avoid sharing snacks"
      ],
      "Extreme": [
        "Guilty pleasures disguised as job titles",
        "Embarrassing hobbies described in corporate jargon",
        "Fake health benefits of your favourite junk foods",
        "Excuses for buying two of something useless",
        "Rhyming names for a secret fan club"
      ]
    }
  },
  {
    "name": "Straight to Hell",
    "icon": "💀",
    "colour": "#bf96ff",
    "cards": {
      "Easy": [
        "Things in a haunted house",
        "Horror villains",
        "Things to fear after dark",
        "Things in a graveyard",
        "Things ghosts do",
        "Things at a funeral",
        "Things that give you nightmares",
        "Things a witch owns",
        "Reasons to scream",
        "Scary costumes",
        "Things that could haunt you",
        "Bad places to get locked in",
        "Creepy sounds",
        "Things people leave in a will",
        "Things a zombie might wear",
        "Things you don't want to find in a basement",
        "Things that ruin a séance",
        "Things to take to a haunted hotel",
        "Things to do on your last day on Earth",
        "Things in a vampire's castle"
      ],
      "Medium": [
        "Bad songs for a funeral",
        "Things you'd hate on your gravestone",
        "Things to say at the gates of hell",
        "Worst people to haunt you",
        "Things you can't take to the afterlife",
        "Reasons a ghost might get evicted",
        "Things a zombie would complain about",
        "Terrible last words",
        "Reasons to fake your own funeral in a film",
        "Things you wouldn't want read from your diary",
        "Reasons to be turned away from heaven",
        "Things a grim reaper might say on a date",
        "Inappropriate funeral outfits",
        "Things that ruin a villain's entrance",
        "Things to ask a skeleton",
        "Things you hope your ancestors didn't see",
        "Things a demon would take on holiday",
        "Jobs that would be easier as a ghost",
        "Things you'd sell your soul for",
        "Reasons the devil might quit"
      ],
      "Hard": [
        "Expenses a ghost could claim, with a reason",
        "Terrible names for a funeral home",
        "Worst places to scatter ashes",
        "Things to leave your enemy in a will",
        "Things you'd hate to hear at your own wake",
        "Reasons to complain about reincarnation",
        "Awful prizes in an afterlife raffle",
        "Dating red flags in a vampire",
        "Things to include in hell's welcome pack",
        "Things that could make a zombie lose its appetite",
        "Things a psychic should never predict at a wedding",
        "Reasons to demand a refund from a medium",
        "Places a ghost would hate to be trapped",
        "Ways to upset a haunted doll",
        "Awkward questions for your guardian angel"
      ],
      "Extreme": [
        "Epitaphs that sound like restaurant reviews",
        "Job adverts for the underworld in five words",
        "Lines for both a funeral and a roast dinner",
        "Rhyming slogans for haunted businesses",
        "Last words that sound like terrible pickup lines"
      ]
    }
  }
];

"use strict";
const CHALLENGES = [
  {
    "type": "🎭 Act It Out",
    "title": "LOST KEYS",
    "difficulty": "Easy",
    "instruction": "Act out each cue in order. Include every action to pass.",
    "task": "Pat your pockets, search the sofa, then find the keys in your hand."
  },
  {
    "type": "🎭 Act It Out",
    "title": "BUS STOP",
    "difficulty": "Easy",
    "instruction": "Act out each cue in order. Include every action to pass.",
    "task": "Check your watch, flag down a bus, then watch it drive past."
  },
  {
    "type": "🎭 Act It Out",
    "title": "BAD WEATHER",
    "difficulty": "Easy",
    "instruction": "Act out each cue in order. Include every action to pass.",
    "task": "Open an umbrella, fight the wind, then wring out your coat."
  },
  {
    "type": "🎭 Act It Out",
    "title": "PIZZA CHEF",
    "difficulty": "Easy",
    "instruction": "Act out each cue in order. Include every action to pass.",
    "task": "Knead the dough, toss it and catch it on your head."
  },
  {
    "type": "🎭 Act It Out",
    "title": "PUPPY SCHOOL",
    "difficulty": "Easy",
    "instruction": "Act out each cue in order. Include every action to pass.",
    "task": "Call your dog, throw a ball and fetch it yourself."
  },
  {
    "type": "🎭 Act It Out",
    "title": "ROCK STAR",
    "difficulty": "Easy",
    "instruction": "Act out each cue in order. Include every action to pass.",
    "task": "Tune a guitar, play a solo and bow to the crowd."
  },
  {
    "type": "🎭 Act It Out",
    "title": "SLEEPY MORNING",
    "difficulty": "Easy",
    "instruction": "Act out each cue in order. Include every action to pass.",
    "task": "Silence an alarm, put on slippers and pour cereal."
  },
  {
    "type": "🎭 Act It Out",
    "title": "HAIR DISASTER",
    "difficulty": "Easy",
    "instruction": "Act out each cue in order. Include every action to pass.",
    "task": "Ask for a trim, inspect the result and demand a hat."
  },
  {
    "type": "🎭 Act It Out",
    "title": "BEACH DAY",
    "difficulty": "Medium",
    "instruction": "Act out each cue in order. Include every action to pass.",
    "task": "Spread a towel, step on hot sand and flee a wave."
  },
  {
    "type": "🎭 Act It Out",
    "title": "ROYAL VISIT",
    "difficulty": "Medium",
    "instruction": "Act out each cue in order. Include every action to pass.",
    "task": "Wave to a crowd, lose your crown and blame a guard."
  },
  {
    "type": "🎭 Act It Out",
    "title": "BAD SIGNAL",
    "difficulty": "Medium",
    "instruction": "Act out each cue in order. Include every action to pass.",
    "task": "Answer a call, freeze mid-sentence and reconnect in slow motion."
  },
  {
    "type": "🎭 Act It Out",
    "title": "MUSEUM GUARD",
    "difficulty": "Medium",
    "instruction": "Act out each cue in order. Include every action to pass.",
    "task": "Spot a moving statue, investigate and turn into a statue yourself."
  },
  {
    "type": "🎭 Act It Out",
    "title": "WEATHER REPORT",
    "difficulty": "Medium",
    "instruction": "Act out each cue in order. Include every action to pass.",
    "task": "Forecast sunshine, get soaked and blame the map."
  },
  {
    "type": "🎭 Act It Out",
    "title": "DETECTIVE",
    "difficulty": "Medium",
    "instruction": "Act out each cue in order. Include every action to pass.",
    "task": "Find a clue, question a suspect and accidentally confess."
  },
  {
    "type": "🎭 Act It Out",
    "title": "SPACE TOURIST",
    "difficulty": "Medium",
    "instruction": "Act out each cue in order. Include every action to pass.",
    "task": "Launch, float weightlessly and open a floating sandwich."
  },
  {
    "type": "🎭 Act It Out",
    "title": "TIME WARP",
    "difficulty": "Medium",
    "instruction": "Act out each cue in order. Include every action to pass.",
    "task": "Order lunch as a cave dweller, a knight and a robot."
  },
  {
    "type": "🎭 Act It Out",
    "title": "WRONG ROOM",
    "difficulty": "Hard",
    "instruction": "Act out each cue in order. Include every action to pass.",
    "task": "Walk into a meeting, realise your mistake and pretend to be the boss."
  },
  {
    "type": "🎭 Act It Out",
    "title": "LIFT MUSIC",
    "difficulty": "Hard",
    "instruction": "Act out each cue in order. Include every action to pass.",
    "task": "Press a button, get stuck and direct an imaginary orchestra."
  },
  {
    "type": "🎭 Act It Out",
    "title": "WILD WEST",
    "difficulty": "Hard",
    "instruction": "Act out each cue in order. Include every action to pass.",
    "task": "Enter a saloon, challenge a rival and settle it with a dance."
  },
  {
    "type": "🎭 Act It Out",
    "title": "DOUBLE AGENT",
    "difficulty": "Hard",
    "instruction": "Act out each cue in order. Include every action to pass.",
    "task": "Play both sides of a secret exchange. Use two voices and a code phrase."
  },
  {
    "type": "🎭 Act It Out",
    "title": "BAD MAGIC",
    "difficulty": "Hard",
    "instruction": "Act out each cue in order. Include every action to pass.",
    "task": "Introduce a trick, lose your assistant and turn yourself into a rabbit."
  },
  {
    "type": "🎭 Act It Out",
    "title": "SOAP OPERA",
    "difficulty": "Hard",
    "instruction": "Act out each cue in order. Include every action to pass.",
    "task": "Play twins arguing about a will. Give each twin two lines and end with a gasp."
  },
  {
    "type": "🎭 Act It Out",
    "title": "BODY SWAP",
    "difficulty": "Extreme",
    "instruction": "Act out each cue in order. Include every action to pass.",
    "task": "Act out a cat waking as a human and a human waking as a cat. Switch twice."
  },
  {
    "type": "🎭 Act It Out",
    "title": "REMOTE CONTROL",
    "difficulty": "Extreme",
    "instruction": "Act out each cue in order. Include every action to pass.",
    "task": "Act out a goal at normal speed, rewind and slow motion without speaking."
  },
  {
    "type": "🎭 Act It Out",
    "title": "THREE AGES",
    "difficulty": "Extreme",
    "instruction": "Act out each cue in order. Include every action to pass.",
    "task": "React to the same birthday gift at ages five, thirty and ninety. Never name the gift."
  },
  {
    "type": "🎤 Performance",
    "title": "LOCAL NEWS",
    "difficulty": "Easy",
    "instruction": "Perform every part of the prompt before time runs out.",
    "task": "Read three imaginary headlines in a newsreader voice."
  },
  {
    "type": "🎤 Performance",
    "title": "CATWALK",
    "difficulty": "Easy",
    "instruction": "Perform every part of the prompt before time runs out.",
    "task": "Strike four distinct poses and give each a name."
  },
  {
    "type": "🎤 Performance",
    "title": "SALES PITCH",
    "difficulty": "Easy",
    "instruction": "Perform every part of the prompt before time runs out.",
    "task": "Sell a sock with three invented benefits."
  },
  {
    "type": "🎤 Performance",
    "title": "DRUM SOLO",
    "difficulty": "Easy",
    "instruction": "Perform every part of the prompt before time runs out.",
    "task": "Tap four beats. Repeat the same pattern three times without a pause."
  },
  {
    "type": "🎤 Performance",
    "title": "SPORTS DESK",
    "difficulty": "Easy",
    "instruction": "Perform every part of the prompt before time runs out.",
    "task": "Commentate on pouring tea for ten seconds without stopping."
  },
  {
    "type": "🎤 Performance",
    "title": "NATURE SHOW",
    "difficulty": "Easy",
    "instruction": "Perform every part of the prompt before time runs out.",
    "task": "Describe a chair as a wild animal. Mention its diet and habitat."
  },
  {
    "type": "🎤 Performance",
    "title": "AWARDS NIGHT",
    "difficulty": "Easy",
    "instruction": "Perform every part of the prompt before time runs out.",
    "task": "Give an acceptance speech thanking four kitchen objects."
  },
  {
    "type": "🎤 Performance",
    "title": "ROBOT VOICE",
    "difficulty": "Easy",
    "instruction": "Perform every part of the prompt before time runs out.",
    "task": "Introduce yourself in five robotic sentences."
  },
  {
    "type": "🎤 Performance",
    "title": "BEAT BOX",
    "difficulty": "Medium",
    "instruction": "Perform every part of the prompt before time runs out.",
    "task": "Make a bass, snare and cymbal sound. Repeat the sequence four times."
  },
  {
    "type": "🎤 Performance",
    "title": "BIG TRAILER",
    "difficulty": "Medium",
    "instruction": "Perform every part of the prompt before time runs out.",
    "task": "Announce a film about toast. Include a title, villain and release date."
  },
  {
    "type": "🎤 Performance",
    "title": "RADIO HOST",
    "difficulty": "Medium",
    "instruction": "Perform every part of the prompt before time runs out.",
    "task": "Introduce three invented bands and their imaginary singles."
  },
  {
    "type": "🎤 Performance",
    "title": "SHOE ADVERT",
    "difficulty": "Medium",
    "instruction": "Perform every part of the prompt before time runs out.",
    "task": "Pitch a shoe with an invented brand, slogan and celebrity endorsement."
  },
  {
    "type": "🎤 Performance",
    "title": "TINY OPERA",
    "difficulty": "Medium",
    "instruction": "Perform every part of the prompt before time runs out.",
    "task": "Sing an original two-line complaint about the weather. Make the lines rhyme."
  },
  {
    "type": "🎤 Performance",
    "title": "AUCTIONEER",
    "difficulty": "Medium",
    "instruction": "Perform every part of the prompt before time runs out.",
    "task": "Auction a spoon. Call out six rising bids and close the sale."
  },
  {
    "type": "🎤 Performance",
    "title": "STAND-UP",
    "difficulty": "Medium",
    "instruction": "Perform every part of the prompt before time runs out.",
    "task": "Tell two original jokes about breakfast with a punchline each."
  },
  {
    "type": "🎤 Performance",
    "title": "POET",
    "difficulty": "Medium",
    "instruction": "Perform every part of the prompt before time runs out.",
    "task": "Make up four lines about a bus. Lines two and four must rhyme."
  },
  {
    "type": "🎤 Performance",
    "title": "SOUND EFFECTS",
    "difficulty": "Hard",
    "instruction": "Perform every part of the prompt before time runs out.",
    "task": "Tell a story about a storm with five different sound effects."
  },
  {
    "type": "🎤 Performance",
    "title": "FASHION CRITIC",
    "difficulty": "Hard",
    "instruction": "Perform every part of the prompt before time runs out.",
    "task": "Review three imaginary hats using a different accent or voice for each."
  },
  {
    "type": "🎤 Performance",
    "title": "COOKING SHOW",
    "difficulty": "Hard",
    "instruction": "Perform every part of the prompt before time runs out.",
    "task": "Explain a three-step recipe as a sports commentator. Include a foul."
  },
  {
    "type": "🎤 Performance",
    "title": "PUPPET SHOW",
    "difficulty": "Hard",
    "instruction": "Perform every part of the prompt before time runs out.",
    "task": "Make your hands argue for six alternating lines using two voices."
  },
  {
    "type": "🎤 Performance",
    "title": "NEWS FLASH",
    "difficulty": "Hard",
    "instruction": "Perform every part of the prompt before time runs out.",
    "task": "Deliver weather, sport and breaking news in ten seconds each or less."
  },
  {
    "type": "🎤 Performance",
    "title": "BUSY DAY",
    "difficulty": "Hard",
    "instruction": "Perform every part of the prompt before time runs out.",
    "task": "Tell your day in six sentences that all start with the same letter."
  },
  {
    "type": "🎤 Performance",
    "title": "GENRE SWITCH",
    "difficulty": "Extreme",
    "instruction": "Perform every part of the prompt before time runs out.",
    "task": "Tell the same two-line story as horror, romance and comedy."
  },
  {
    "type": "🎤 Performance",
    "title": "ALPHABET HOST",
    "difficulty": "Extreme",
    "instruction": "Perform every part of the prompt before time runs out.",
    "task": "Introduce six imaginary guests with matching first and last initials from A to F."
  },
  {
    "type": "🎤 Performance",
    "title": "FINAL ENCORE",
    "difficulty": "Extreme",
    "instruction": "Perform every part of the prompt before time runs out.",
    "task": "Improvise two rhyming pairs. Include a town, an animal and a number."
  },
  {
    "type": "🤸 Physical",
    "title": "JAZZ HANDS",
    "difficulty": "Easy",
    "instruction": "Finish every repetition. Seated versions count.",
    "task": "Open and close both hands together ten times."
  },
  {
    "type": "🤸 Physical",
    "title": "CLOCK FACE",
    "difficulty": "Easy",
    "instruction": "Finish every repetition. Seated versions count.",
    "task": "Point to twelve, three, six and nine on an imaginary clock twice."
  },
  {
    "type": "🤸 Physical",
    "title": "MIRROR",
    "difficulty": "Easy",
    "instruction": "Finish every repetition. Seated versions count.",
    "task": "Draw five matching circles in the air with both hands."
  },
  {
    "type": "🤸 Physical",
    "title": "MARCH",
    "difficulty": "Easy",
    "instruction": "Finish every repetition. Seated versions count.",
    "task": "Tap alternate knees twenty times."
  },
  {
    "type": "🤸 Physical",
    "title": "TINY WAVE",
    "difficulty": "Easy",
    "instruction": "Finish every repetition. Seated versions count.",
    "task": "Ripple your fingers from thumb to little finger five times."
  },
  {
    "type": "🤸 Physical",
    "title": "CLAP TRAP",
    "difficulty": "Easy",
    "instruction": "Finish every repetition. Seated versions count.",
    "task": "Clap twice then tap each shoulder once. Repeat four times."
  },
  {
    "type": "🤸 Physical",
    "title": "AIR LETTERS",
    "difficulty": "Easy",
    "instruction": "Finish every repetition. Seated versions count.",
    "task": "Trace your first name twice in the air with your non-writing hand."
  },
  {
    "type": "🤸 Physical",
    "title": "THUMB WALK",
    "difficulty": "Easy",
    "instruction": "Finish every repetition. Seated versions count.",
    "task": "Touch your thumb to each fingertip and back three times."
  },
  {
    "type": "🤸 Physical",
    "title": "SLOW MOTION",
    "difficulty": "Medium",
    "instruction": "Finish every repetition. Seated versions count.",
    "task": "Mime lifting a heavy box for ten seconds without stopping."
  },
  {
    "type": "🤸 Physical",
    "title": "SHOULDER SHUFFLE",
    "difficulty": "Medium",
    "instruction": "Finish every repetition. Seated versions count.",
    "task": "Raise alternate shoulders twelve times, keeping hands still."
  },
  {
    "type": "🤸 Physical",
    "title": "FINGER GATES",
    "difficulty": "Medium",
    "instruction": "Finish every repetition. Seated versions count.",
    "task": "Swap one open hand and one fist ten times simultaneously."
  },
  {
    "type": "🤸 Physical",
    "title": "CHAIR DANCE",
    "difficulty": "Medium",
    "instruction": "Finish every repetition. Seated versions count.",
    "task": "Make a four-move seated dance and perform it twice identically."
  },
  {
    "type": "🤸 Physical",
    "title": "AIR SHAPES",
    "difficulty": "Medium",
    "instruction": "Finish every repetition. Seated versions count.",
    "task": "Draw a triangle, square, circle and star in the air with each hand."
  },
  {
    "type": "🤸 Physical",
    "title": "REVERSE MARCH",
    "difficulty": "Medium",
    "instruction": "Finish every repetition. Seated versions count.",
    "task": "Tap left, right, right, left on your knees five times without a slip."
  },
  {
    "type": "🤸 Physical",
    "title": "BALANCE ACT",
    "difficulty": "Medium",
    "instruction": "Finish every repetition. Seated versions count.",
    "task": "Balance paper or another light soft item on your head for ten seconds."
  },
  {
    "type": "🤸 Physical",
    "title": "CROSS OVER",
    "difficulty": "Medium",
    "instruction": "Finish every repetition. Seated versions count.",
    "task": "Touch opposite shoulders, then opposite knees. Repeat five times."
  },
  {
    "type": "🤸 Physical",
    "title": "DRUM LESSON",
    "difficulty": "Hard",
    "instruction": "Finish every repetition. Seated versions count.",
    "task": "Tap left twice and right three times for five clean cycles."
  },
  {
    "type": "🤸 Physical",
    "title": "THUMBS UP",
    "difficulty": "Hard",
    "instruction": "Finish every repetition. Seated versions count.",
    "task": "Point with one hand and give a thumbs up with the other. Swap eight times."
  },
  {
    "type": "🤸 Physical",
    "title": "INVISIBLE PIANO",
    "difficulty": "Hard",
    "instruction": "Finish every repetition. Seated versions count.",
    "task": "Tap fingers in order from little finger to thumb with both hands five times."
  },
  {
    "type": "🤸 Physical",
    "title": "TWO JOBS",
    "difficulty": "Hard",
    "instruction": "Finish every repetition. Seated versions count.",
    "task": "Pat your head and rub your tummy simultaneously for ten seconds."
  },
  {
    "type": "🤸 Physical",
    "title": "SWITCH SIDES",
    "difficulty": "Hard",
    "instruction": "Finish every repetition. Seated versions count.",
    "task": "Draw clockwise circles with one hand and anticlockwise with the other for ten seconds."
  },
  {
    "type": "🤸 Physical",
    "title": "SILENT BEAT",
    "difficulty": "Hard",
    "instruction": "Finish every repetition. Seated versions count.",
    "task": "Tap knees twice, clap, snap or mime a snap, then cross arms. Repeat five times."
  },
  {
    "type": "🤸 Physical",
    "title": "SPLIT SCREEN",
    "difficulty": "Extreme",
    "instruction": "Finish every repetition. Seated versions count.",
    "task": "Draw squares with one hand and circles with the other for ten seconds."
  },
  {
    "type": "🤸 Physical",
    "title": "CO-ORDINATION",
    "difficulty": "Extreme",
    "instruction": "Finish every repetition. Seated versions count.",
    "task": "Tap left three times and right twice at the same time. Repeat for three cycles."
  },
  {
    "type": "🤸 Physical",
    "title": "FINGER MATHS",
    "difficulty": "Extreme",
    "instruction": "Finish every repetition. Seated versions count.",
    "task": "Show one to five on one hand and five to one on the other simultaneously, then reverse twice."
  },
  {
    "type": "🧠 Memory",
    "title": "MARKET BAG",
    "difficulty": "Easy",
    "instruction": "Study for six seconds. Recite the hidden list in order, with no omissions.",
    "task": "Pear, bread, milk, beans",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "PAINT BOX",
    "difficulty": "Easy",
    "instruction": "Study for six seconds. Recite the hidden list in order, with no omissions.",
    "task": "Red, blue, gold, green, pink",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "ON THE ROAD",
    "difficulty": "Easy",
    "instruction": "Study for six seconds. Recite the hidden list in order, with no omissions.",
    "task": "Bus, van, bike, tram, train",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "KITTEN TRAIL",
    "difficulty": "Easy",
    "instruction": "Study for six seconds. Recite the hidden list in order, with no omissions.",
    "task": "Tail, paw, ear, nose, whiskers",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "CAFÉ ORDER",
    "difficulty": "Easy",
    "instruction": "Study for six seconds. Recite the hidden list in order, with no omissions.",
    "task": "Tea, cake, juice, toast, jam",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "LOST PROPERTY",
    "difficulty": "Easy",
    "instruction": "Study for six seconds. Recite the hidden list in order, with no omissions.",
    "task": "Hat, scarf, keys, phone, glove",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "DEEP SEA",
    "difficulty": "Easy",
    "instruction": "Study for six seconds. Recite the hidden list in order, with no omissions.",
    "task": "Crab, seal, squid, whale, shark",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "SECRET CODE",
    "difficulty": "Easy",
    "instruction": "Study for six seconds. Recite the hidden list in order, with no omissions.",
    "task": "Seven, two, nine, four, six, one",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "HOLIDAY",
    "difficulty": "Medium",
    "instruction": "Study for six seconds. Recite the hidden list in order, with no omissions.",
    "task": "Sun, plane, pool, towel, book, sand",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "DRUM KIT",
    "difficulty": "Medium",
    "instruction": "Study for six seconds. Recite the hidden list in order, with no omissions.",
    "task": "Clap, tap, tap, clap, snap, clap",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "PACKING LIST",
    "difficulty": "Medium",
    "instruction": "Study for six seconds. Recite the hidden list in order, with no omissions.",
    "task": "Map, tent, torch, rope, mug, boots",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "WEATHER VANE",
    "difficulty": "Medium",
    "instruction": "Study for six seconds. Recite the hidden list in order, with no omissions.",
    "task": "East, north, west, north, south, east",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "ZOO RUN",
    "difficulty": "Medium",
    "instruction": "Study for six seconds. Recite the hidden list in order, with no omissions.",
    "task": "Panda, snake, tiger, owl, frog, goat",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "TOY BOX",
    "difficulty": "Medium",
    "instruction": "Study for six seconds. Recite the hidden list in order, with no omissions.",
    "task": "Kite, doll, brick, car, ball, bear",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "GARDEN PATH",
    "difficulty": "Medium",
    "instruction": "Study for six seconds. Recite the hidden list in order, with no omissions.",
    "task": "Rose, leaf, bee, pond, seed, gate, tree",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "TIME MACHINE",
    "difficulty": "Medium",
    "instruction": "Study for six seconds. Recite the hidden list in order, with no omissions.",
    "task": "March, June, May, July, April, August, January",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "ACROSS TOWN",
    "difficulty": "Hard",
    "instruction": "Study for six seconds. Recite the hidden list in order, with no omissions.",
    "task": "Shop, park, bank, pub, school, bridge, station",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "MIX UP",
    "difficulty": "Hard",
    "instruction": "Study for six seconds. Recite the hidden list in order, with no omissions.",
    "task": "Star, five, ice, fork, blue, drum, cake",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "ODD NUMBERS",
    "difficulty": "Hard",
    "instruction": "Study for six seconds. Recite the hidden list in order, with no omissions.",
    "task": "Nine, three, five, one, seven, three, nine, five",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "ANIMAL PARADE",
    "difficulty": "Hard",
    "instruction": "Study for six seconds. Recite the hidden list in order, with no omissions.",
    "task": "Dog, bat, hen, fox, cat, ant, pig, rat",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "POSTCODE",
    "difficulty": "Hard",
    "instruction": "Study for six seconds. Recite the hidden list in order, with no omissions.",
    "task": "K, four, P, two, B, eight, J, six",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "WORD CHAIN",
    "difficulty": "Hard",
    "instruction": "Study for six seconds. Recite the hidden list in order, with no omissions.",
    "task": "Moon, nail, lamp, pie, egg, gum, milk, key, yak",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "RAINBOW REMIX",
    "difficulty": "Extreme",
    "instruction": "Study for six seconds. Recite the hidden list in order, with no omissions.",
    "task": "Blue, red, pink, gold, red, green, pink, blue, gold",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "TICKET NUMBER",
    "difficulty": "Extreme",
    "instruction": "Study for six seconds. Recite the hidden list in order, with no omissions.",
    "task": "Six, one, nine, zero, two, seven, five, zero, three, eight",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "TEN TINY THINGS",
    "difficulty": "Extreme",
    "instruction": "Study for six seconds. Recite the hidden list in order, with no omissions.",
    "task": "Pin, pea, coin, seed, bead, nail, ring, crumb, ant, dot",
    "memory": true
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "BLUE BOOTS",
    "difficulty": "Easy",
    "instruction": "Each repetition must be clear. A slip resets the count.",
    "task": "Say “Blue boots bounce” 3 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "BIG BUGS",
    "difficulty": "Easy",
    "instruction": "Each repetition must be clear. A slip resets the count.",
    "task": "Say “Big bugs bring buns” 3 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "GREEN GRAPES",
    "difficulty": "Easy",
    "instruction": "Each repetition must be clear. A slip resets the count.",
    "task": "Say “Greta grabs green grapes” 3 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "TEDDY TIME",
    "difficulty": "Easy",
    "instruction": "Each repetition must be clear. A slip resets the count.",
    "task": "Say “Ten tiny teddies tap” 3 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "MOON MOUSE",
    "difficulty": "Easy",
    "instruction": "Each repetition must be clear. A slip resets the count.",
    "task": "Say “Merry mice make music” 3 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "FISH FINGERS",
    "difficulty": "Easy",
    "instruction": "Each repetition must be clear. A slip resets the count.",
    "task": "Say “Five fish flip fast” 3 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "PINK PEAS",
    "difficulty": "Easy",
    "instruction": "Each repetition must be clear. A slip resets the count.",
    "task": "Say “Penny picks pink peas” 3 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "COLD COCOA",
    "difficulty": "Easy",
    "instruction": "Each repetition must be clear. A slip resets the count.",
    "task": "Say “Cold cocoa cools quickly” 3 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "TOAST TIME",
    "difficulty": "Medium",
    "instruction": "Each repetition must be clear. A slip resets the count.",
    "task": "Say “Twelve tall toasters toast twice” 4 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "SWEET SHOP",
    "difficulty": "Medium",
    "instruction": "Each repetition must be clear. A slip resets the count.",
    "task": "Say “Six sweet shops sell sherbet” 4 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "CHEF'S CHOICE",
    "difficulty": "Medium",
    "instruction": "Each repetition must be clear. A slip resets the count.",
    "task": "Say “Cheerful chefs chop cheap cheese” 4 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "SILVER SPOONS",
    "difficulty": "Medium",
    "instruction": "Each repetition must be clear. A slip resets the count.",
    "task": "Say “Seven silver spoons spin slowly” 4 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "RAIN RACE",
    "difficulty": "Medium",
    "instruction": "Each repetition must be clear. A slip resets the count.",
    "task": "Say “Round red racing robots roll” 4 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "GLOSSY GLASS",
    "difficulty": "Medium",
    "instruction": "Each repetition must be clear. A slip resets the count.",
    "task": "Say “Grace glues glossy green glass” 4 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "POCKET PANDA",
    "difficulty": "Medium",
    "instruction": "Each repetition must be clear. A slip resets the count.",
    "task": "Say “Pocket pandas pack purple parcels” 4 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "SHY SHEEP",
    "difficulty": "Medium",
    "instruction": "Each repetition must be clear. A slip resets the count.",
    "task": "Say “Shy sheep share shiny shoes” 4 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "TRICKY TRAIN",
    "difficulty": "Hard",
    "instruction": "Each repetition must be clear. A slip resets the count.",
    "task": "Say “Three tricky trains trade tracks” 5 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "FRESH FRUIT",
    "difficulty": "Hard",
    "instruction": "Each repetition must be clear. A slip resets the count.",
    "task": "Say “Fred fries fresh fruit fritters” 5 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "SKATE SCHOOL",
    "difficulty": "Hard",
    "instruction": "Each repetition must be clear. A slip resets the count.",
    "task": "Say “Six sleek skaters skip school” 5 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "LORRY LANE",
    "difficulty": "Hard",
    "instruction": "Each repetition must be clear. A slip resets the count.",
    "task": "Say “Little Larry loads long lilac lorries” 5 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "CLAM CLUB",
    "difficulty": "Hard",
    "instruction": "Each repetition must be clear. A slip resets the count.",
    "task": "Say “Clumsy Clive cleans cloudy clam shells” 5 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "SAUCE SWAP",
    "difficulty": "Hard",
    "instruction": "Each repetition must be clear. A slip resets the count.",
    "task": "Say “Six chefs switch sweet chilli sauces” 5 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "CLOCK SHOP",
    "difficulty": "Extreme",
    "instruction": "Each repetition must be clear. A slip resets the count.",
    "task": "Say “Ticking clocks click quickly in crowded kitchens” 6 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "CRISP CRUST",
    "difficulty": "Extreme",
    "instruction": "Each repetition must be clear. A slip resets the count.",
    "task": "Say “Chris crunches crisp crusts whilst crossing crooked streets” 6 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "THISTLE THIEF",
    "difficulty": "Extreme",
    "instruction": "Each repetition must be clear. A slip resets the count.",
    "task": "Say “Three thirsty thrushes threaded thirty thin thistles” 6 times in a row."
  },
  {
    "type": "🤐 No Words",
    "title": "MORNING ROUTINE",
    "difficulty": "Easy",
    "instruction": "Mime all actions in order. Any speech or sound effect ends the attempt.",
    "task": "Brush your teeth, rinse and smile."
  },
  {
    "type": "🤐 No Words",
    "title": "BIG CATCH",
    "difficulty": "Easy",
    "instruction": "Mime all actions in order. Any speech or sound effect ends the attempt.",
    "task": "Cast a fishing line, reel it in and measure the fish."
  },
  {
    "type": "🤐 No Words",
    "title": "SNOW DAY",
    "difficulty": "Easy",
    "instruction": "Mime all actions in order. Any speech or sound effect ends the attempt.",
    "task": "Roll two snowballs, stack them and add a carrot nose."
  },
  {
    "type": "🤐 No Words",
    "title": "BIRTHDAY",
    "difficulty": "Easy",
    "instruction": "Mime all actions in order. Any speech or sound effect ends the attempt.",
    "task": "Light candles, blow them out and cut a slice."
  },
  {
    "type": "🤐 No Words",
    "title": "TAXI",
    "difficulty": "Easy",
    "instruction": "Mime all actions in order. Any speech or sound effect ends the attempt.",
    "task": "Hail a cab, buckle up and pay."
  },
  {
    "type": "🤐 No Words",
    "title": "PANCAKES",
    "difficulty": "Easy",
    "instruction": "Mime all actions in order. Any speech or sound effect ends the attempt.",
    "task": "Whisk batter, pour it out and flip a pancake."
  },
  {
    "type": "🤐 No Words",
    "title": "PHONE CALL",
    "difficulty": "Easy",
    "instruction": "Mime all actions in order. Any speech or sound effect ends the attempt.",
    "task": "Dial a number, listen and hang up in shock."
  },
  {
    "type": "🤐 No Words",
    "title": "PHOTOGRAPHER",
    "difficulty": "Easy",
    "instruction": "Mime all actions in order. Any speech or sound effect ends the attempt.",
    "task": "Adjust a lens, take a photo and admire it."
  },
  {
    "type": "🤐 No Words",
    "title": "BOWLING",
    "difficulty": "Medium",
    "instruction": "Mime all actions in order. Any speech or sound effect ends the attempt.",
    "task": "Pick a ball, roll it and celebrate a strike."
  },
  {
    "type": "🤐 No Words",
    "title": "PRESENT",
    "difficulty": "Medium",
    "instruction": "Mime all actions in order. Any speech or sound effect ends the attempt.",
    "task": "Wrap a box, tie a bow, then open it and look disappointed."
  },
  {
    "type": "🤐 No Words",
    "title": "RAIN DANCE",
    "difficulty": "Medium",
    "instruction": "Mime all actions in order. Any speech or sound effect ends the attempt.",
    "task": "Feel raindrops, pull on boots, jump in puddles with your fingers and dry off."
  },
  {
    "type": "🤐 No Words",
    "title": "WINDOW CLEANER",
    "difficulty": "Medium",
    "instruction": "Mime all actions in order. Any speech or sound effect ends the attempt.",
    "task": "Climb an imaginary ladder with your hands, spray, wipe and spot a missed patch."
  },
  {
    "type": "🤐 No Words",
    "title": "CINEMA TRIP",
    "difficulty": "Medium",
    "instruction": "Mime all actions in order. Any speech or sound effect ends the attempt.",
    "task": "Buy a ticket, find a seat, eat popcorn and jump at a scare."
  },
  {
    "type": "🤐 No Words",
    "title": "CAMPING",
    "difficulty": "Medium",
    "instruction": "Mime all actions in order. Any speech or sound effect ends the attempt.",
    "task": "Pitch a tent, build a fire, toast a marshmallow and swat a fly."
  },
  {
    "type": "🤐 No Words",
    "title": "BIG SHOP",
    "difficulty": "Medium",
    "instruction": "Mime all actions in order. Any speech or sound effect ends the attempt.",
    "task": "Push a trolley, pick fruit, scan it and drop a bag."
  },
  {
    "type": "🤐 No Words",
    "title": "BAKERY",
    "difficulty": "Medium",
    "instruction": "Mime all actions in order. Any speech or sound effect ends the attempt.",
    "task": "Roll dough, cut shapes, bake biscuits and burn your fingers on an imaginary tray."
  },
  {
    "type": "🤐 No Words",
    "title": "ZOO KEEPER",
    "difficulty": "Hard",
    "instruction": "Mime all actions in order. Any speech or sound effect ends the attempt.",
    "task": "Unlock a cage, feed a lion, lose the key and wave for help."
  },
  {
    "type": "🤐 No Words",
    "title": "INVISIBLE WALL",
    "difficulty": "Hard",
    "instruction": "Mime all actions in order. Any speech or sound effect ends the attempt.",
    "task": "Find a wall, trace its edges, spot a door and walk through it with your fingers."
  },
  {
    "type": "🤐 No Words",
    "title": "DOG WALKER",
    "difficulty": "Hard",
    "instruction": "Mime all actions in order. Any speech or sound effect ends the attempt.",
    "task": "Fit a lead, get pulled, chase a squirrel and untangle the lead."
  },
  {
    "type": "🤐 No Words",
    "title": "UNDERWATER",
    "difficulty": "Hard",
    "instruction": "Mime all actions in order. Any speech or sound effect ends the attempt.",
    "task": "Fit goggles, swim with your arms, see a shark and hide in a cave."
  },
  {
    "type": "🤐 No Words",
    "title": "STRING PUPPET",
    "difficulty": "Hard",
    "instruction": "Mime all actions in order. Any speech or sound effect ends the attempt.",
    "task": "Move one wrist, then both elbows, then your head as if pulled by strings. Drop all three."
  },
  {
    "type": "🤐 No Words",
    "title": "ROBOT REPAIR",
    "difficulty": "Hard",
    "instruction": "Mime all actions in order. Any speech or sound effect ends the attempt.",
    "task": "Break down, open your control panel, swap a battery, restart and malfunction again."
  },
  {
    "type": "🤐 No Words",
    "title": "THIEF",
    "difficulty": "Extreme",
    "instruction": "Mime all actions in order. Any speech or sound effect ends the attempt.",
    "task": "Tiptoe with your fingers, crack a safe, grab a diamond, hear an alarm and escape."
  },
  {
    "type": "🤐 No Words",
    "title": "TRAIN JOURNEY",
    "difficulty": "Extreme",
    "instruction": "Mime all actions in order. Any speech or sound effect ends the attempt.",
    "task": "Buy a ticket, miss a train, catch another, fall asleep and wake up at the wrong stop."
  },
  {
    "type": "🤐 No Words",
    "title": "TINY DRAMA",
    "difficulty": "Extreme",
    "instruction": "Mime all actions in order. Any speech or sound effect ends the attempt.",
    "task": "Use two fingers as rivals. Have them race, collide, argue, make up and cross the line together."
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "SILLY FACE",
    "difficulty": "Easy",
    "instruction": "Get at least one other player to laugh before time runs out. No touching.",
    "task": "Pull three silly faces.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "OPERA CAT",
    "difficulty": "Easy",
    "instruction": "Get at least one other player to laugh before time runs out. No touching.",
    "task": "Meow like an opera singer.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "UNHAPPY POTATO",
    "difficulty": "Easy",
    "instruction": "Get at least one other player to laugh before time runs out. No touching.",
    "task": "Complain about being turned into chips as a potato.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "BABY BOSS",
    "difficulty": "Easy",
    "instruction": "Get at least one other player to laugh before time runs out. No touching.",
    "task": "Fire someone in a baby voice.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "PIGEON WALK",
    "difficulty": "Easy",
    "instruction": "Get at least one other player to laugh before time runs out. No touching.",
    "task": "Imitate a pigeon trying to look important.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "SLOW SNEEZE",
    "difficulty": "Easy",
    "instruction": "Get at least one other player to laugh before time runs out. No touching.",
    "task": "Mime the longest sneeze imaginable.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "MAGIC MIRROR",
    "difficulty": "Easy",
    "instruction": "Get at least one other player to laugh before time runs out. No touching.",
    "task": "Give your reflection a ridiculous compliment.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "CHICKEN NEWS",
    "difficulty": "Easy",
    "instruction": "Get at least one other player to laugh before time runs out. No touching.",
    "task": "Report breaking news using only chicken noises.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "BAD BARBER",
    "difficulty": "Medium",
    "instruction": "Get at least one other player to laugh before time runs out. No touching.",
    "task": "Explain why you gave a customer one eyebrow.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "SQUEAKY VILLAIN",
    "difficulty": "Medium",
    "instruction": "Get at least one other player to laugh before time runs out. No touching.",
    "task": "Threaten to steal the world's biscuits in a squeaky voice.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "ANGRY SOCK",
    "difficulty": "Medium",
    "instruction": "Get at least one other player to laugh before time runs out. No touching.",
    "task": "Tell a washing machine why you want your partner back.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "DATING PROFILE",
    "difficulty": "Medium",
    "instruction": "Get at least one other player to laugh before time runs out. No touching.",
    "task": "Read out a dating profile for a confused garden gnome.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "TOILET AWARD",
    "difficulty": "Medium",
    "instruction": "Get at least one other player to laugh before time runs out. No touching.",
    "task": "Thank the academy for naming you best toilet roll.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "BAD TOUR",
    "difficulty": "Medium",
    "instruction": "Get at least one other player to laugh before time runs out. No touching.",
    "task": "Give a dramatic guided tour of your elbow.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "COURT CASE",
    "difficulty": "Medium",
    "instruction": "Get at least one other player to laugh before time runs out. No touching.",
    "task": "Defend a banana accused of making someone slip.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "GHOST INTERVIEW",
    "difficulty": "Medium",
    "instruction": "Get at least one other player to laugh before time runs out. No touching.",
    "task": "Interview a ghost who is terrified of people. Play both parts.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "ROYAL BURP",
    "difficulty": "Hard",
    "instruction": "Get at least one other player to laugh before time runs out. No touching.",
    "task": "Issue a royal apology for a burp without mentioning the burp.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "TRAFFIC JAM",
    "difficulty": "Hard",
    "instruction": "Get at least one other player to laugh before time runs out. No touching.",
    "task": "Act out two snails arguing about speeding.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "WEATHER FAIL",
    "difficulty": "Hard",
    "instruction": "Get at least one other player to laugh before time runs out. No touching.",
    "task": "Give a serious weather forecast about flying trousers.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "SHOE FUNERAL",
    "difficulty": "Hard",
    "instruction": "Get at least one other player to laugh before time runs out. No touching.",
    "task": "Deliver a heartfelt farewell to one smelly trainer.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "ALIEN HANDBOOK",
    "difficulty": "Hard",
    "instruction": "Get at least one other player to laugh before time runs out. No touching.",
    "task": "Explain how to use a fork as an alien who thinks it is a comb.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "CHEESE ROMANCE",
    "difficulty": "Hard",
    "instruction": "Get at least one other player to laugh before time runs out. No touching.",
    "task": "Propose to a block of cheese using two dairy puns.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "BAD TRANSLATOR",
    "difficulty": "Extreme",
    "instruction": "Get at least one other player to laugh before time runs out. No touching.",
    "task": "Translate your own nonsense speech twice with a straight face.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "SILENT STAND-UP",
    "difficulty": "Extreme",
    "instruction": "Get at least one other player to laugh before time runs out. No touching.",
    "task": "Use just your hands and eyebrows to mime a disastrous haircut.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "NO GIGGLES",
    "difficulty": "Extreme",
    "instruction": "Get at least one other player to laugh before time runs out. No touching.",
    "task": "Sell an invisible toilet using a posh voice without laughing yourself.",
    "groupOnly": true
  },
  {
    "type": "🎯 Under Pressure",
    "title": "COUNT DOWN",
    "difficulty": "Easy",
    "instruction": "Finish the task before the clock runs out.",
    "task": "Count backwards from twenty to one without a mistake."
  },
  {
    "type": "🎯 Under Pressure",
    "title": "FRUIT BOWL",
    "difficulty": "Easy",
    "instruction": "Finish the task before the clock runs out.",
    "task": "Name six different fruits."
  },
  {
    "type": "🎯 Under Pressure",
    "title": "FAST COLOURS",
    "difficulty": "Easy",
    "instruction": "Finish the task before the clock runs out.",
    "task": "Name eight colours without repeating one."
  },
  {
    "type": "🎯 Under Pressure",
    "title": "ANIMAL NOISES",
    "difficulty": "Easy",
    "instruction": "Finish the task before the clock runs out.",
    "task": "Name five animals and make each sound."
  },
  {
    "type": "🎯 Under Pressure",
    "title": "SHOPPING TRIP",
    "difficulty": "Easy",
    "instruction": "Finish the task before the clock runs out.",
    "task": "Name eight things you could buy in a bakery."
  },
  {
    "type": "🎯 Under Pressure",
    "title": "TEAM SHEET",
    "difficulty": "Easy",
    "instruction": "Finish the task before the clock runs out.",
    "task": "Name six different sports."
  },
  {
    "type": "🎯 Under Pressure",
    "title": "TINY TALE",
    "difficulty": "Easy",
    "instruction": "Finish the task before the clock runs out.",
    "task": "Tell a story using the words moon, biscuit and shoe."
  },
  {
    "type": "🎯 Under Pressure",
    "title": "NAME GAME",
    "difficulty": "Easy",
    "instruction": "Finish the task before the clock runs out.",
    "task": "Give one first name for each letter from A to F."
  },
  {
    "type": "🎯 Under Pressure",
    "title": "FOOD CHAIN",
    "difficulty": "Medium",
    "instruction": "Finish the task before the clock runs out.",
    "task": "Name six foods starting with six different letters."
  },
  {
    "type": "🎯 Under Pressure",
    "title": "QUICK SUMS",
    "difficulty": "Medium",
    "instruction": "Finish the task before the clock runs out.",
    "task": "Count from three to thirty in threes without a mistake."
  },
  {
    "type": "🎯 Under Pressure",
    "title": "RHYME TIME",
    "difficulty": "Medium",
    "instruction": "Finish the task before the clock runs out.",
    "task": "Give five different words that rhyme with sun. No names."
  },
  {
    "type": "🎯 Under Pressure",
    "title": "LETTER RUSH",
    "difficulty": "Medium",
    "instruction": "Finish the task before the clock runs out.",
    "task": "Name eight things beginning with T."
  },
  {
    "type": "🎯 Under Pressure",
    "title": "OPPOSITES",
    "difficulty": "Medium",
    "instruction": "Finish the task before the clock runs out.",
    "task": "Give six pairs of opposite adjectives."
  },
  {
    "type": "🎯 Under Pressure",
    "title": "CALENDAR",
    "difficulty": "Medium",
    "instruction": "Finish the task before the clock runs out.",
    "task": "Say the months backwards from December to January."
  },
  {
    "type": "🎯 Under Pressure",
    "title": "MAP TEST",
    "difficulty": "Medium",
    "instruction": "Finish the task before the clock runs out.",
    "task": "Name five countries and their capitals."
  },
  {
    "type": "🎯 Under Pressure",
    "title": "NO REPEATS",
    "difficulty": "Medium",
    "instruction": "Finish the task before the clock runs out.",
    "task": "Count to twenty, replacing every multiple of three with a clap."
  },
  {
    "type": "🎯 Under Pressure",
    "title": "TWIN LETTERS",
    "difficulty": "Hard",
    "instruction": "Finish the task before the clock runs out.",
    "task": "Name six words with double letters. Say which letter repeats in each."
  },
  {
    "type": "🎯 Under Pressure",
    "title": "WORD LADDER",
    "difficulty": "Hard",
    "instruction": "Finish the task before the clock runs out.",
    "task": "Chain seven distinct words. Start each with the last letter of the previous word."
  },
  {
    "type": "🎯 Under Pressure",
    "title": "FILM BUFF",
    "difficulty": "Hard",
    "instruction": "Finish the task before the clock runs out.",
    "task": "Name five films and one actor from each."
  },
  {
    "type": "🎯 Under Pressure",
    "title": "ALPHABET ANIMALS",
    "difficulty": "Hard",
    "instruction": "Finish the task before the clock runs out.",
    "task": "Name seven animals from A to G in order. Use one per letter."
  },
  {
    "type": "🎯 Under Pressure",
    "title": "REVERSE SPELLING",
    "difficulty": "Hard",
    "instruction": "Finish the task before the clock runs out.",
    "task": "Spell table, train and garden backwards aloud."
  },
  {
    "type": "🎯 Under Pressure",
    "title": "LUCKY SEVEN",
    "difficulty": "Hard",
    "instruction": "Finish the task before the clock runs out.",
    "task": "Subtract seven from seventy repeatedly until you reach zero."
  },
  {
    "type": "🎯 Under Pressure",
    "title": "NO E",
    "difficulty": "Extreme",
    "instruction": "Finish the task before the clock runs out.",
    "task": "Name ten foods whose names contain no letter E."
  },
  {
    "type": "🎯 Under Pressure",
    "title": "SPLIT FOCUS",
    "difficulty": "Extreme",
    "instruction": "Finish the task before the clock runs out.",
    "task": "Count from one to ten, saying the matching letter A to J after each number."
  },
  {
    "type": "🎯 Under Pressure",
    "title": "RAPID RECALL",
    "difficulty": "Extreme",
    "instruction": "Finish the task before the clock runs out.",
    "task": "Name four countries, their capitals and one language spoken in each."
  }
];

"use strict";
// Phase 1 • home and local preferences. No external assets required.
const partyPrefsKey="betonit.party.v2";
let rememberGroup=true;
let restoredAudio=null;
function savePartyPrefs(){
  try {
    localStorage.setItem(partyPrefsKey,JSON.stringify({
      musicEnabled,sfxEnabled,musicVolume,rememberGroup,hapticOn,motionOn,
      names:rememberGroup?(quickClassicSnapshot?.players||beatSavedPlayers?.players||players).map(p=>p.name.trim().slice(0,20)):[]
    }));
  } catch { /* Private browsing can disable device storage. */ }
}
function restorePartyPrefs(){
  try {
    const saved=JSON.parse(localStorage.getItem(partyPrefsKey));
    if(!saved) return;
    if(Number.isFinite(saved.musicVolume))musicVolume=Math.max(0,Math.min(100,saved.musicVolume));
    musicEnabled=saved.musicEnabled!==false;
    sfxEnabled=saved.sfxEnabled!==false;
    hapticOn=saved.hapticOn===true;
    motionOn=saved.motionOn!==false;
    rememberGroup=saved.rememberGroup!==false;
    if(rememberGroup && Array.isArray(saved.names) && saved.names.length && saved.names.length<=12 &&
       saved.names.every(n=>typeof n==="string")){
      players=saved.names.map((n,i)=>({...createPlayer(n.slice(0,20)||"Player "+(i+1)),avatar:AVATARS[i%AVATARS.length]}));
      setGameMode(players.length>1?"group":"solo");
    }
  } catch {}
}
function applyPartyAudio(){
  try {
    window.Sound?.setMusic?.(false);
    window.Sound?.setSfx?.(sfxEnabled);
  } catch {}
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
  const stops={classic:["#fff6ac","#ffca32","#ed8a12"],challenge:["#e5ffff","#6de8ff","#2bafff"],swipe:["#fff3ff","#e3baff","#bc71ff"]}[mode];
  return `<svg class="party-art" aria-hidden="true" viewBox="0 0 120 120"><defs><linearGradient id="p${mode}" x2="1" y2=".65">${stops.map((c,i)=>'<stop offset="'+i/2+'" stop-color="'+c+'"/>').join("")}</linearGradient></defs>
    <path fill="currentColor" d="m20 4 2 6 6 2-6 2-2 6-2-6-6-2 6-2zm82 74 3 8 8 3-8 3-3 8-3-8-8-3 8-3zM15 81l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>
    <g transform="rotate(9 60 60)">${art[mode]}</g></svg>`;
}
const partyModes=[
  ["classic","Classic","2–12 players","Outbid your friends. Prove it."],
  ["challenge","Beat the Bet","1–12 players","Take the target or double down."],
  ["swipe","Quickfire","No setup","Endless cards. Your rules."]
];
function partyMarkup(){
  return `<div id="partyHome">
  <div class="party-top"><span>ONE PHONE · THREE WAYS TO PLAY</span>
    <button id="partySound" type="button" aria-label="Audio"></button>
    <button type="button" data-party-panel="settings" aria-label="Settings">${partyIcon("settings")}</button>
  </div>
  <header class="party-brand">
    <div aria-hidden="true"><i>★</i><i>★</i><i>★</i></div>
    <h1>BET <em>ON IT!</em></h1><p>Big talk. Bigger pressure.</p>
  </header>
  <nav aria-label="Choose a game">${partyModes.map(([key,name,count,description])=>`
    <button type="button" data-game-mode="${key}" class="party-mode">
      ${partyArt(key)}
      <span class="party-copy"><small>${count}</small><strong>${name}</strong><span>${description}</span>
      <b>Play ${key==="classic"?"Classic":""} ${partyIcon("next")}</b></span>
    </button>`).join("")}
  </nav>
  <footer>${[["guide","How to play"],["library","Card library"],["settings","Settings"]].map(([id,title])=>'<button type="button" data-party-panel="'+id+'">'+partyIcon(id)+title+'</button>').join("")}</footer>
  <div class="party-version">BET ON IT! · v3.0.0</div>
  <dialog id="partyPanel" aria-labelledby="partyHeading">
    <div class="party-bar"><h2 id="partyHeading"></h2><button type="button" id="partyClose" aria-label="Close">${partyIcon("close")}</button></div>
    <div id="partyContent"></div>
  </dialog></div>`;
}
function partyLibrary(){
  const content=getElement("partyContent");
  content.innerHTML=`<p>Browse all 1,400 cards. Preview settings stay separate from your game.</p>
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
      row.append(title,c.task?c.title+" — "+c.instruction+" "+c.task:c.category);
      row.appendChild(ratingPicker(c));
      list.appendChild(row);
      shown++;
    }
    more.hidden=shown>=rows.length;
  }
  function filter(){
    const q=search.value.trim().toLowerCase();
    rows=[...(adult.checked?THEMES:CATEGORIES).flatMap(p=>ALL_CATEGORIES[p.name]),...CHALLENGE_CARDS]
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
    for(const type of new Set(CHALLENGE_CARDS.map(c=>c.type)))pack.add(new Option(type,type));
    filter();
  }
  adult.onchange=populate;
  pack.onchange=level.onchange=search.oninput=filter;
  more.onclick=page;
  populate();
}
function partyPanelOpen(which){
  const panel=getElement("partyPanel"),content=getElement("partyContent");
  setText("partyHeading",{guide:"How to play",settings:"Settings",library:"Card library"}[which]);
  if(which==="library")partyLibrary();
  if(which==="guide"){
    content.innerHTML=`<h3>Classic</h3><p>Pick a difficulty. Bid aloud on how many different answers you can name. Select the highest bidder, enter the bid and tap Bet On It. A judge counts valid answers.</p>
      <p>Easy +2, Medium +3, Hard +4, Extreme +5. A miss costs 1 on Easy or Medium and 2 on Hard or Extreme. Five extra answers earn +1. Specials can change the stakes. The winning score scales with group size. Tied leaders play sudden death.</p>
      <h3>Beat the Bet</h3><p>Pass the phone. Accept for +2 or −1, or take a tougher bet for +4 or −2. The countdown reveals the category. Count distinct answers aloud. Swipe right for success or left for failure. Highest score after equal turns wins. Tied players share the win.</p>
      <h3>Quickfire</h3><p>Play freely. Start the timer only if you want it. Swipe either way to move on. Undo brings back the last card.</p>
      <h3>Wild challenges</h3><p>In Classic, take the task for +3 or −1, or pass for a normal round. In Beat the Bet, doubling down halves the time. Memory lists disappear after six seconds. Wild challenges never stack with special cards.</p>`;
  }
  if(which==="settings"){
    content.innerHTML=`<label>Music <input type="checkbox" id="partyMusic"></label>
      <label>Music volume <output id="volumeText"></output><input id="musicVolume" type="range" min="0" max="100" style="width:40%;accent-color:#ffdc56"></label>
      <label>Sound effects <input type="checkbox" id="partyEffects"></label>
      <label>Motion effects <input type="checkbox" id="partyMotion"></label>
      <label>Vibration <input type="checkbox" id="partyHaptics"></label>
      <p id="deviceNote"></p>
      <button id="testCue" type="button">Test feedback</button>
      <label>Remember players on this device <input type="checkbox" id="partyNames"></label>
      <p>Names are saved locally when you continue from player setup. Switch this off to erase the saved names and keep the current group for this session.</p>
      <p>Choose adult themes and Extreme difficulty inside each game.</p>`;
    syncPartyAudio();
    getElement("partyMusic").onchange=e=>{musicEnabled=e.target.checked;restoredAudio=null;applyPartyAudio();savePartyPrefs();};
    getElement("partyEffects").onchange=e=>{sfxEnabled=e.target.checked;restoredAudio=null;applyPartyAudio();savePartyPrefs();playSound("select");};
    const volume=getElement("musicVolume");
    volume.value=String(musicVolume);
    setText("volumeText",musicVolume+"%");
    volume.oninput=()=>{musicVolume=Number(volume.value);setText("volumeText",musicVolume+"%");refreshMusic();savePartyPrefs();};
    const motion=getElement("partyMotion"),vibration=getElement("partyHaptics");
    motion.disabled=!!motionPreference?.matches;
    vibration.disabled=!canPulse();
    setText("deviceNote",[motion.disabled?"Reduced motion is enabled on your device.":"",vibration.disabled?"This browser does not offer vibration.":"Vibration depends on device settings."].join(" "));
    motion.onchange=()=>{motionOn=motion.checked;applyMotion();savePartyPrefs();};
    vibration.onchange=()=>{hapticOn=vibration.checked;if(hapticOn)pulseDevice(35);savePartyPrefs();};
    getElement("testCue").onclick=()=>{primeCues();feedback("special","testCue");};
    getElement("partyNames").onchange=e=>{rememberGroup=e.target.checked;savePartyPrefs();};
  }
  panel.showModal();
  panel.scrollTop=0;
}
function installPartyHome(){
  const screen=getElement("screenWelcome");
  if(!screen || !screen.replaceChildren)return;
  const style=document.createElement("style");
  style.textContent=partyCSS;
  document.head.appendChild(style);
  screen.innerHTML=partyMarkup();
  screen.querySelectorAll("[data-party-panel]").forEach(b=>b.onclick=()=>partyPanelOpen(b.dataset.partyPanel));
  getElement("partyClose").onclick=()=>getElement("partyPanel").close();
  getElement("partyPanel").onclose=()=>getElement("partyContent").replaceChildren();
  getElement("partySound").onclick=()=>{
    if(musicEnabled||sfxEnabled){
      restoredAudio=[musicEnabled,sfxEnabled];
      musicEnabled=sfxEnabled=false;
    }else [musicEnabled,sfxEnabled]=restoredAudio||[true,true];
    applyPartyAudio();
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
#partyHome .party-brand {text-align:center;position:relative;padding:calc(var(--u)*2.6) 0 var(--u);isolation:isolate}
#partyHome .party-brand div {position:absolute;top:4px;left:50%;transform:translateX(-50%);display:flex;justify-content:center;z-index:-1}
#partyHome .party-brand i {font:900 18px/1.6 Arial;background:#523eb8;color:white;border:2px solid #d7baff;border-radius:8px;text-align:center;width:41px;height:54px;transform-origin:50% 92%;rotate:-25deg}
#partyHome .party-brand i:nth-child(2) {background:#ffd54d;color:#462506;rotate:0deg;margin:-4px -8px 0;z-index:1;border-color:#fff6b8}
#partyHome .party-brand i:last-child {background:#197de0;border-color:#96edff;rotate:25deg}
#partyHome .party-brand h1 {font:italic 1000 clamp(36px,13vw,65px)/1 Arial,sans-serif;letter-spacing:-.07em;margin:0;text-shadow:0 .085em #030a22,0 .125em #3a4987;-webkit-text-stroke:.035em #0e1736;white-space:nowrap}
#partyHome .party-brand em {color:#ffda40}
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
 #partyHome .party-brand {padding-top:32px}
 #partyHome .party-copy {gap:3px}
 #partyHome .party-mode:not(:first-child) b {position:absolute;right:4%;bottom:3px;font-size:10px}
 #partyHome .party-mode:not(:first-child) .party-art {max-height:68%;top:40%}
 #partyHome .party-top span {letter-spacing:.6px}
}
@media(prefers-reduced-motion:no-preference){
 #partyHome .party-brand i {animation:partyFloat 4s ease-in-out infinite alternate}
 #partyHome .party-brand i:nth-child(2) {animation-delay:-2s}
 #partyHome .party-mode {animation:partyArrive .32s ease-out backwards}
 #partyHome .party-mode:nth-child(2) {animation-delay:.06s}
 #partyHome .party-mode:nth-child(3) {animation-delay:.12s}
 @keyframes partyFloat {to{transform:translateY(-4px) rotate(4deg)}}
 @keyframes partyArrive {from{opacity:0;transform:translateY(10px)}}
}
@media(prefers-reduced-motion:reduce){.screen.active,#partyHome * {animation:none!important;transition:none!important}html{scroll-behavior:auto}}
`;

"use strict";

// Phase 2. Quick games own a temporary roster and settings until exit.
let quickClassicSnapshot=null;
let quickClassicCount=4;
function startQuickClassic(){
  if(quickClassicSnapshot) return;
  quickClassicSnapshot={players,gameMode,duration,selectedThemes,selectedIndividualCategories,
    classicChance,settings:deckSettings.classic};
  gameMode="group";
  players=Array.from({length:quickClassicCount},(_,i)=>({
    ...createPlayer("Player "+(i+1)),avatar:AVATARS[i%AVATARS.length]
  }));
  selectedThemes=["ALL"];
  selectedIndividualCategories=[];
  deckSettings.classic={adult:false,extreme:false};
  classicChance=25;
  duration=30;
  beginGame();
}

function restoreCustomClassic(){
  if(!quickClassicSnapshot) return;
  const saved=quickClassicSnapshot;
  quickClassicSnapshot=null;
  players=saved.players;
  gameMode=saved.gameMode;
  duration=saved.duration;
  selectedThemes=saved.selectedThemes;
  selectedIndividualCategories=saved.selectedIndividualCategories;
  classicChance=saved.classicChance;
  deckSettings.classic=saved.settings;
  timeLeft=duration;
}

function paintQuickCount(n){
  if(!Number.isInteger(n)||n<2||n>12)return;
  quickClassicCount=n;
  connectGoal("quick");
  for(let i=2;i<=12;i++)getElement("quickCount"+i).setAttribute("aria-pressed",String(i===n));
  setText("quickLaunch","START WITH "+n+" PLAYERS →");
}

function classicStartMarkup(){
  return `<div class="start-nav">
    <button type="button" id="classicMenu">← Home</button>
    <button type="button" id="classicGuide">How to play ${partyIcon("guide")}</button>
  </div>
  <header><small>BET ON IT!</small><h1>CLASSIC</h1></header>
  <section class="quick-setup" aria-labelledby="quickTitle">
    <h2 id="quickTitle"><span aria-hidden="true">ϟ</span> Quick Start</h2>
    <p>Choose how many are playing. We'll handle names and avatars.</p>
    <div class="quick-counts" role="group" aria-label="Number of players">
      ${Array.from({length:11},(_,j)=>'<button type="button" id="quickCount'+(j+2)+'" aria-label="'+((j+2)+' players')+'">'+(j+2)+'</button>').join("")}
    </div>
    ${lengthChoice("quick")}
    <details class="party-options"><summary>Party extras</summary>${wildOptions("quick")}</details>
    <p class="quick-defaults">30 seconds · 15 themes · 25% specials · Auto scoring</p>
    <button type="button" id="quickLaunch"></button>
  </section>
  <button type="button" id="customLaunch"><span><strong>Custom Game</strong>
    <span>Choose players or teams, themes, scoring, timer, Extreme, 18+ and special cards.</span></span>
    ${partyIcon("next")}</button>`;
}

function installClassicStart(){
  let screen=getElement("screenClassicStart");
  if(!screen){
    screen=document.createElement("section");
    screen.id="screenClassicStart";
    (document.querySelector(".app-shell")||document.body).appendChild(screen);
  }
  screen.classList.add("screen");
  screen.innerHTML=classicStartMarkup();
  const style=document.createElement("style");
  style.textContent=classicStartCSS;
  document.head.appendChild(style);
  for(let i=2;i<=12;i++)bindClick("quickCount"+i,()=>{paintQuickCount(i);playSound("select");});
  connectWild("quick");
  paintQuickCount(quickClassicCount);
  bindClick("classicMenu",()=>showScreen("screenWelcome"));
  bindClick("classicGuide",()=>showScreen("screenRules"));
  setText("rulesContinueBtn","CHOOSE GAME →");
  bindClick("quickLaunch",startQuickClassic);
  bindClick("customLaunch",()=>{
    activePlayMode="classic";
    playSound("select");
    setGameMode("group");
    showScreen("screenPlayers");
  });
}

function bindCustomTimer(){
  const timer=getElement("customSeconds");
  timer.value=String(duration);
  timer.addEventListener("change",()=>selectDuration(timer.value));
}

const classicStartCSS=`
#screenClassicStart {width:100%;max-width:470px;margin:0 auto;padding:0 0 24px;--sun:#ffda50;color:white;font:500 15px/1.4 Arial,sans-serif}
#screenClassicStart button {display:flex;align-items:center;justify-content:center;gap:8px;min-height:44px;font:bold 14px Arial;border:0;border-radius:12px;background:transparent;color:#d4e2ff;transition:transform .15s}
#screenClassicStart button:active {transform:scale(.97)}
#screenClassicStart button:focus-visible {outline:3px solid #71deff;outline-offset:3px}
#screenClassicStart .start-nav {display:flex;justify-content:space-between}
#screenClassicStart header {text-align:center;margin:clamp(5px,2svh,22px) auto}
#screenClassicStart small {color:var(--sun);font:900 11px Arial;letter-spacing:3px}
#screenClassicStart h1 {margin:3px auto 0;font:italic 1000 clamp(34px,10vw,48px)/1 Arial;letter-spacing:-2px;text-shadow:0 4px 0 #354374}
#screenClassicStart .quick-setup {border-radius:24px;padding:clamp(14px,4.8vw,24px);background:radial-gradient(ellipse at 100% 0%,#654a27,transparent 60%),linear-gradient(135deg,#263764,#131a34);border:1px solid #e4b63f;box-shadow:0 5px #896124,0 16px 32px #05072077}
#screenClassicStart h2,#screenClassicStart strong {margin:0;font:italic 1000 clamp(23px,7vw,32px)/1.1 Arial;letter-spacing:-1px;text-transform:uppercase}
#screenClassicStart h2 {color:var(--sun)}
#screenClassicStart p,#customLaunch span span {display:block;color:#d3dffa;font:500 14px/1.4 Arial;margin:8px 0 15px}
#screenClassicStart .quick-counts {display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:7px}
#screenClassicStart .quick-counts button {background:#101a36;border:1px solid #556997;font:900 18px Arial;color:white;min-width:0;padding:0;min-height:46px}
#screenClassicStart .quick-counts button[aria-pressed=true] {background:var(--sun);color:#111934;border-color:#ffe998;box-shadow:0 3px 0 #ae761b}
#screenClassicStart .quick-defaults {text-align:center;font-size:13px;margin:16px 0 12px;text-wrap:balance}
#screenClassicStart #quickLaunch {width:100%;background:linear-gradient(#ffe777,#ffca32);color:#14172f;font:1000 16px Arial;min-height:54px;box-shadow:0 4px #b47612;margin-bottom:4px}
#screenClassicStart #customLaunch {margin-top:22px;text-align:left;border:1px solid #667eb6;background:linear-gradient(120deg,#253661,#151e3d);padding:18px;gap:14px;justify-content:space-between;width:100%;border-radius:19px;box-shadow:0 4px #253054}
#customLaunch svg {flex:none;color:#ffdc56}
#screenClassicStart strong {font-size:21px;color:white}
#customLaunch span span {margin:5px 0 0}
#screenPlayers .cycle-avatar {background:none;position:relative;border:0;padding:0;flex:none}
#screenPlayers .cycle-avatar:after {content:"↻";position:absolute;right:-4px;bottom:-4px;border-radius:50%;background:#ffda50;color:#141c37;width:20px;font:bold 16px/20px Arial}
#screenOptions #customSeconds {width:100%;padding:12px;background:#142143;color:white;border:1px solid #566fa8;border-radius:12px;margin-bottom:18px;font:bold 16px Arial}
@media(max-width:370px){#screenClassicStart .quick-counts {grid-template-columns:repeat(4,minmax(0,1fr))}}
@media(prefers-reduced-motion:reduce){#screenClassicStart button{transition:none}}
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
  if(!players[index]||!currentCard||challengeActive||classicCallout)return;
  const panel=getElement("playerTurnPanel");
  const fixed=specialTarget>0;
  const s=classicSpecial?.id;
  const editable=!fixed && (players.length>1 || s==="ban" || s==="team");
  specialBidPending=fixed;
  updateClassicDiscardButton();
  panel.innerHTML=`${specialBanner(classicSpecial)}
    <div class="bid-review">
      <div class="bid-label">${fixed?"BID LOCKED":players.length===1?"SOLO TARGET":"CHALLENGER"} · ${roundSeconds(duration,classicSpecial)} SEC</div>
      <h2 id="bidName"></h2><p id="bidMatch" role="status"></p><p id="bidRule"></p>
      ${automaticClassic()?'<p class="bid-label">'+stakesLine(s)+'</p>':""}
      <label for="bidTarget">How many answers?</label>
      <div class="bid-step">
        <button type="button" id="bidDown" aria-label="Decrease target">−</button>
        <input id="bidTarget" type="text" inputmode="numeric" autocomplete="off" placeholder="0" aria-describedby="bidProblem">
        <button type="button" id="bidUp" aria-label="Increase target">+</button>
      </div>
      <p id="bidProblem" role="alert"></p>
      <button id="callBid" type="button">BET ON IT!</button>
      <small>Starts a 3-second countdown</small>
      ${editable?'<button type="button" id="editBidPlayer">← Change player</button>':""}
    </div>`;
  setText("bidName",players[index].name);
  const hint=bidMatchHint(index);
  setText("bidMatch",hint);
  if(hint.startsWith("MATCH POINT"))feedback("match","bidMatch");
  setText("bidRule",s==="stakes"&&!automaticClassic()?"Miss the target and lose one point.":specialNote);
  const field=getElement("bidTarget");
  field.readOnly=fixed;
  field.value=fixed?String(specialTarget):"";
  const minus=getElement("bidDown"),plus=getElement("bidUp");
  const button=getElement("callBid");
  function value(){
    const str=String(field.value).trim();
    return /^\d+$/.test(str)&&Number.isSafeInteger(Number(str))?Number(str):0;
  }
  function refresh(){
    minus.disabled=fixed||value()<=1;
    plus.disabled=fixed||value()>=Number.MAX_SAFE_INTEGER;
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
  panel.scrollIntoView?.({block:"nearest"});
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
  setText("stageName",players[index].name);
  setText("stageCategory",currentCard.category);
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
      if(classicSpecial?.id==="stakes")specialTarget=target;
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
    if(n<3)playSound("tick");
    run.timeout=setTimeout(()=>beat(n-1),1000);
  }
  beat(3);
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
let liveRound=null;
function automaticClassic(){return Boolean(quickClassicSnapshot)||!manualClassic;}

function difficultyPoints(level){
  return ({Easy:2,Medium:3,Hard:4,Extreme:5})[level]??2;
}
function roundAward(target,count,id,forbidden=false,level=currentCard?.difficulty){
  if(id==="ban" && forbidden)return {points:0,reason:"FORBIDDEN WORD",hit:false};
  if(count<target){
    const points=["reverse","lock"].includes(id)?0:id==="stakes"||["Hard","Extreme"].includes(level)?-2:-1;
    return {points,reason:(target-count===1?"ONE":target-count)+" SHORT!",hit:false};
  }
  const bonus=count>=target+5;
  return {points:difficultyPoints(level)*(id==="double"?2:1)+(bonus?1:0),reason:bonus?"BONUS EARNED!":"TARGET HIT!",hit:true};
}
function signedScore(n){return (n>0?"+":"")+n;}
function stakesLine(id){
  const hit=roundAward(1,1,id).points;
  const miss=roundAward(1,0,id).points;
  return "Hit +"+hit+" · Miss "+signedScore(miss)+" · Five extra +1";
}
function installScoring(){
  const style=document.createElement("style");
  style.textContent=scoringCSS;
  document.head.appendChild(style);
}
function scoringOptions(){
  return `<label class="section-label" for="classicScoring">SCORING</label>
    <select id="classicScoring"><option value="auto">Automatic · Live counter</option><option value="manual">Manual · Enter points after play</option></select>
    <p class="option-description" id="scoringHint"></p>`;
}
function bindScoring(){
  const field=getElement("classicScoring");
  field.value=manualClassic?"manual":"auto";
  function refresh(){
    setText("scoringHint",manualClassic?"Enter your own points. Special cards still apply their original rules.":"Tap each valid answer. Easy +2, Medium +3, Hard +4, Extreme +5. Miss −1 on Easy/Medium or −2 on Hard/Extreme, five extra +1. Special rules appear before play.");
  }
  field.onchange=()=>{manualClassic=field.value==="manual";refresh();};
  refresh();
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
    ${round.id==="ban"?'<button type="button" id="wordFlag" aria-pressed="false">Forbidden word</button>':""}</div>`;
  getElement("addAnswer").onclick=()=>changeAnswer(round,1);
  getElement("undoAnswer").onclick=()=>changeAnswer(round,-1);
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
  if(delta>0 && !round.forbidden && (round.count===round.target||round.count===round.target+5)){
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
  setText("answerCaption",timerRunning?"+1 VALID ANSWER":"PAUSED");
  getElement("answerFill").style.transform="scaleX("+Math.min(1,r.count/r.target)+")";
  let message=ahead<0?(-ahead)+" to go":ahead<5?"Target hit! "+(5-ahead)+" more for +1":"Bonus earned! +1";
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
      ${r.id==="ban"?'<button type="button" id="correctWord"></button>':""}
    </details></div>`;
  offerRating("turnRating",currentCard);
  setText("resultName",r.player.name);
  function apply(delta=0,toggle=false){
    if(liveRound!==r||!r.closed)return;
    r.count=Math.max(0,r.count+delta);
    if(toggle)r.forbidden=!r.forbidden;
    const result=roundAward(r.target,r.count,r.id,r.forbidden,r.level);
    r.player.score=r.base+result.points;
    setText("resultOutcome",result.reason);
    setText("resultAnswers",r.count+" valid · Target "+r.target);
    setText("resultPoints",signedScore(result.points)+(Math.abs(result.points)===1?" POINT":" POINTS"));
    setText("resultTotal","Total · "+r.player.score);
    getElement("resultPoints").style.color=result.hit?"#6aefbd":"#ff9aab";
    setButtonDisabled("correctDown",!r.count);
    if(r.id==="ban")setText("correctWord",r.forbidden?"Undo forbidden word":"Mark forbidden word");
    renderScoreboard();
    recordClassic(result.points,r.count,result.hit,r.forbidden);
    checkMatch();
    return result;
  }
  getElement("correctDown").onclick=()=>apply(-1);
  getElement("correctUp").onclick=()=>apply(1);
  if(r.id==="ban")getElement("correctWord").onclick=()=>apply(0,true);
  getElement("continueNextRoundBtn").onclick=()=>{
    if(r!==liveRound)return;
    if(!goalReached())selectedPlayerIndex=-1;
    nextRound();
  };
  const result=apply();
  resultSound(result.hit);
  if(matchEnded||tieRun)return;
  glowCue("resultPoints",result.hit?"#67efbd":"#ff718c");
  pulseDevice(result.hit?12:45);
  panel.scrollIntoView?.({block:"nearest"});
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
let quickGoal=20,customGoal=20,matchGoal=0;
let matchEnded=false,endingEarly=false,reviewingWin=false;
let tieRun=null;
const lengthIndex={quick:1,custom:1};
const lengthLabels=["Quick","Party","Championship","Endless"];
function goalsFor(n){
  return [...(n<=2?[15,25,40]:n<=4?[12,20,35]:n<=6?[10,15,25]:n<=8?[8,12,20]:[7,10,15]),0];
}
function goalLabel(n){return n?"First to "+n:"Endless";}
function lengthChoice(mode){
  return '<div class="goal-choice"><label for="'+mode+'Goal">GAME LENGTH</label><select id="'+mode+'Goal"></select></div>';
}
function connectGoal(mode){
  const field=getElement(mode+"Goal");
  const goals=goalsFor(mode==="quick"?quickClassicCount:players.length);
  field.innerHTML=goals.map((v,i)=>'<option value="'+v+'">'+lengthLabels[i]+' · '+goalLabel(v)+'</option>').join("");
  field.value=String(goals[lengthIndex[mode]]);
  field.onchange=()=>{
    const n=Number(field.value);
    if(!goals.includes(n))return;
    lengthIndex[mode]=goals.indexOf(n);
    if(mode==="quick")quickGoal=n;
    else customGoal=n;
  };
  field.onchange();
}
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
      <small id="tieSeries"></small><h1>SUDDEN DEATH</h1>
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
  matchGoal=quickClassicSnapshot?quickGoal:customGoal;
  showElement("finishGameBtn");
  hideElement("reviewWin");
}
function paintMatch(){
  if(!players.length)return;
  const best=Math.max(...players.map(p=>p.score));
  const leaders=players.filter(p=>p.score===best);
  const name=leaders.length===1?leaders[0].name:leaders.length+" tied";
  const left=matchGoal-best;
  const near=matchGoal>0 && left>0 && left<=(automaticClassic()?2:1);
  const prefix=near?"MATCH POINT · ":"";
  const suffix=matchGoal?Math.max(0,left)+" to win":best+" pts";
  setText("matchProgress",best===0 && players.every(p=>p.score===0)?goalLabel(matchGoal):prefix+goalLabel(matchGoal)+" · "+name+" · "+suffix);
  getElement("matchProgress")?.classList.toggle("match-near",!!near);
}
function bidMatchHint(index){
  if(!matchGoal)return "";
  const needed=matchGoal-players[index].score;
  if(needed<=0)return "";
  if(!automaticClassic())return needed+" points to win";
  const hit=difficultyPoints(currentCard?.difficulty)*(classicSpecial?.id==="double"?2:1);
  if(needed<=hit)return "MATCH POINT · Hit the target to win";
  if(needed===hit+1)return "MATCH POINT · Beat the bid by five to win";
  return needed+" points to win";
}
function goalReached(){
  return matchGoal>0 && players.some(p=>p.score>=matchGoal);
}
function checkMatch(){
  paintMatch();
  if(endingEarly||matchEnded||tieRun)return;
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
  celebrateMatch(tied,won?goalLabel(matchGoal):"Final score",won&&liveRound?.closed);
}
function celebrateMatch(winners,reason,review=false){
  if(matchEnded)return;
  clearTie();
  matchEnded=true;
  setText("winnerName",winners.map(p=>p.name).join(" & "));
  setText("winnerScore",winners[0].score+" POINTS");
  const recap=review && liveRound
    ? " · "+liveRound.count+" answers on a bid of "+liveRound.target+" · "+signedScore(winners[0].score-liveRound.base)+" pts"
    : "";
  setText("matchReason",reason+recap);
  if(review)showElement("reviewWin");else hideElement("reviewWin");
  const list=getElement("finalStandingsList");
  if(list){
    list.innerHTML="";
    const sorted=[...players].sort((a,b)=>b.score-a.score||Number(winners.includes(b))-Number(winners.includes(a)));
    let rank=1;
    sorted.forEach((p,i)=>{
      if(i && (p.score!==sorted[i-1].score||winners.includes(p)!==winners.includes(sorted[i-1])))rank=i+1;
      const row=document.createElement("div");
      row.textContent=rank+". "+p.name+" — "+p.score+" POINTS"+(winners.includes(p)?" ★":"");
      list.appendChild(row);
    });
  }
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
  setText("tieWho",t.finalists[t.index].name);
  setText("tieTask","Pass the phone to the judge");
  setText("tieClock","15");
  setText("tieGo","REVEAL & START");
  setText("tieScores",t.finalists.map((p,i)=>p.name+" · "+(t.results[i]??"—")).join("   /   "));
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
  celebrateMatch(tied,"Sudden death · "+best+" valid answers");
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
let hapticOn=false, motionOn=true, cueContext=null, cueBus=null;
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
      cueBus.gain.value=.65;
      cueBus.connect(cueContext.destination);
    }
    if(cueContext.state==="suspended")cueContext.resume().catch(()=>{});
  }catch{}
}
function syncCueBus(){
  if(cueBus)cueBus.gain.value=sfxEnabled ? .65 : 0;
}
function installEffects(){
  const style=document.createElement("style");
  style.textContent=`
    body.party-still .screen,body.party-still .screen *,body.party-still .screen *::before,body.party-still .screen *::after,
    body.party-still #bidStage * {animation:none!important;transition:none!important;scroll-behavior:auto!important}
    body.party-still #screenPlay .classic-choice-card,body.party-still #screenPlay .score-player,body.party-still #finalStandingsList>*{opacity:1!important;transform:none!important}
    .party-sparks{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:7000;contain:strict}
    .party-sparks i{position:absolute;top:0;left:0;width:7px;height:13px;border-radius:2px}
    #partyContent #deviceNote{font-size:13px;line-height:1.35}
    #partyContent #testCue{color:#ffda52;border-color:#a38b4b}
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
const cueShapes={
  answer:[560,890,.065,.11],undo:[420,240,.07,.09],special:[260,1190,.24,.12],
  reveal:[190,480,.11,.11],target:[445,1060,.21,.14],bonus:[610,1590,.29,.13],
  match:[210,755,.26,.14],clock:[840,510,.055,.11],last:[1080,710,.085,.13],
  win:[300,1250,.38,.15],miss:[225,85,.24,.14],call:[220,65,.29,.22],
  go:[370,920,.16,.15],tap:[550,305,.045,.08],end:[360,110,.31,.15]
};
function cueSound(id){
  if(!sfxEnabled||document.hidden||!cueContext||!cueBus||cueContext.state!=="running")return;
  try{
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
  const w=window.innerWidth,h=window.innerHeight,ms=big?1500:720;
  for(let i=0;i<(big?44:18);i++){
    const dot=document.createElement("i");
    dot.style.background=colors[i%colors.length];
    layer.appendChild(dot);
    const side=i%2?1:-1,x=big?(side===1?0:w):w*.5,y=h*(big ? .73:.52);
    const dx=side*w*(.08+Math.random()*(big ? .8:.4)),lift=h*(big ? .48:.1)*(1+Math.random());
    const frames=Array.from({length:19},(_,k)=>{
      const t=k/18;
      return {transform:"translate("+(x+dx*t)+"px,"+(y-4*lift*t*(1-t)+h*.35*t*t)+"px) rotate("+(i*41+560*t)+"deg)",opacity:Math.min(1,4*(1-t))};
    });
    try{dot.animate(frames,{duration:ms,fill:"forwards"});}catch{layer.remove();return;}
  }
  setTimeout(()=>layer.remove(),ms+40);
}
function feedback(id,element){
  const patterns={answer:10,undo:7,target:[30,45,35],bonus:[30,40,30,40,50],special:[20,35,25],call:45,go:20,match:[20,40,40],win:[35,55,45,55,75],miss:45,end:55,reveal:12};
  if(patterns[id])pulseDevice(patterns[id]);
  cueSound(id);
  if((id==="reveal"||id==="special")&&["categoryDisplay","swipeCardContent","ccTitle"].includes(element)){
    animateCue(getElement(element),[
      {clipPath:"inset(0 98% 0 0)",opacity:.4},
      {clipPath:"inset(0 0 0 0)",opacity:1}
    ],260);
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
// The game clocks own the timeline. A decoded clip can never start a stale round.
let musicScreen="screenWelcome",musicVolume=35,trackVoice=null,resultVoice=null;
let lastBed="",bedPosition=0,musicActive=false;
const audioBank=new Map();
function loadClip(key){
  if(audioBank.has(key)||!cueContext?.decodeAudioData)return;
  audioBank.set(key,null);
  try{
    const bytes=Uint8Array.from(atob(gameAudio[key]),ch=>ch.charCodeAt(0));
    cueContext.decodeAudioData(bytes.buffer,buffer=>{
      audioBank.set(key,buffer);
      refreshMusic();
    },()=>audioBank.delete(key));
  }catch{audioBank.delete(key);}
}
function installMusic(){
  try{window.Sound?.setMusic?.(false);}catch{}
  function unlock(){
    if(!musicEnabled&&!sfxEnabled)return;
    primeCues();
    if(!cueContext?.decodeAudioData)return;
    if(cueContext.state==="suspended")cueContext.resume().catch(()=>{});
    if(!musicActive){
      musicActive=true;
      for(const key of ["menu","success","fail","round","rush","classic","swipe","challenge"])loadClip(key);
    }
    refreshMusic();
  }
  for(const action of ["pointerdown","keydown","click"])document.addEventListener(action,unlock,{capture:true,passive:true});
  document.addEventListener("visibilitychange",()=>{refreshMusic();syncWake();});
  window.addEventListener?.("pagehide",()=>{fadeMusic();stopResult();});
  window.addEventListener?.("pageshow",refreshMusic);
}
function musicPlan(){
  if(pauseState||!musicEnabled||document.hidden)return null;
  let deadline=0,base=0,bed="menu";
  switch(musicScreen){
    case "screenPlay":
      bed="classic";
      if(classicCallout)return null;
      if(timerRunning){deadline=timerDeadline;base=roundSeconds(duration,classicSpecial);}
      else if(challengeActive)return null;
      break;
    case "screenSwipe":
      bed="swipe";
      if(swipeTimerRunning){deadline=swipeTimerDeadline;base=roundSeconds(swipeDuration,swipeSpecial);}
      break;
    case "screenChallengeCards":
      if(challengeFinished)return null;
      bed="challenge";
      if(challengeModeRunning){deadline=challengeModeDeadline;base=challengeModeDuration;}
      else if(!challengeCardJudged&&challengeModeTimeLeft<challengeModeDuration)return null;
      break;
    case "screenTiebreak":
      bed="classic";
      if(tieRun?.phase==="playing"){deadline=tieRun.deadline;base=15;}
      break;
    case "screenCelebration":return null;
  }
  if(!deadline)return {key:bed,bed:true};
  const left=(deadline-Date.now())/1000;
  if(left<=0)return null;
  if(left<=10)return {key:"rush",deadline,left,offset:10-left};
  return {key:"round",deadline,left,offset:Math.max(0,base-left)};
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
  if(!plan){fadeMusic();return;}
  if(trackVoice?.key===plan.key&&trackVoice.deadline===plan.deadline){
    trackVoice.volume.gain.setTargetAtTime(musicVolume/100*(resultVoice ? .18 : 1),ctx.currentTime,.04);
    return;
  }
  const buffer=audioBank.get(plan.key);
  if(!buffer){fadeMusic();return;}
  fadeMusic();
  try{
    const node=ctx.createBufferSource(),volume=ctx.createGain(),at=ctx.currentTime;
    node.buffer=buffer;
    node.loop=plan.key!=="rush";
    const offset=plan.bed?(lastBed===plan.key?bedPosition:0):plan.key==="rush"?Math.min(plan.offset,buffer.duration-.01):plan.offset%buffer.duration;
    node.connect(volume);volume.connect(ctx.destination);
    volume.gain.setValueAtTime(0,at);
    volume.gain.setTargetAtTime(musicVolume/100*(resultVoice?.node ? .18 : 1),at,.045);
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

const gameAudio={
  "menu": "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EReRErZfWBgArtt6L/t7P93cwu0nMPzxxz4FUdRnciEKeCBj14wkxTeRmcnIxiouPG5BJicEYEwwlCWh7pIOj2b+faWK0WHm0e233pX//nKOpbEPnHoqBJTqdttVsttttlssdabORPidLUc3kqJxe9HJ5dn/81TEHR8kIvZfjDgCVUmYwlipixjlUG6DYAh1Y68setjTpzaPU9GdlJGFnHm0M3u8x2MmGHMb59p/m6PqjXrPb/pOof1mnGHZ7HqZrq3//9f2MPVGY93MZ2cw1fPpO+v9v/f/vY9zD1MvnED6ACMbD+2tiIF4wbD/81TECxf5AsZfzFgA4j9IQa6ZWdE+tXXc22W/Mft2wUjdp1zpazlGrh01VzB23THDmmy7ixwGxUiXYIhKdedvnjVeHgU3wkYki7IRcx2z6pr9D8s3x9kO9Vvombq0FSZzIwM5W/vbIgBPLJDLoMpYNcTh/BTTg4//81TEFhbA9rm+wwZUmv0ht+ZsMeZ1xUTngQ6iteeHxBMcIzzqOoUaNLCM8pBBgqE0G0E0tIl9rHAClMxiiCdLCX7b///t2Pr1kdzOGupanhKUANmuu//+2klQ2GIB7GbFQB6cumsxf4uaiWWYH9+fNOgK5epkXkj/81TEJhdZbvJeKsZWaFMqVPoqGZCu/hXpkVyMEwH0pbmUh10TBCWFhzmZKg6deBS7FFii2u/9Pzz9PUes2lqWOfKiXQoDtW7W2yNJcaYvkgSWUm1+yZyOh3vI9Lf3TtSMJaTItAk3mxMwFcBiul4FNuh2w8cE5jH/81TEMxc5bsm+ekaS607LTLp01TpsGYIocxlCTgPHGOqQuEnEJBgtfn1tVV//9X3fYWivd6fbAzW0/91sZdMOXawVBD02fpAUuRLokANM+F0v4ijtMROFJMUEvzlILMRtQQqtVGazoykMtqNVW1KJsUDJ1D988or/81TEQRdxSqm+wspUyIasHppxR7vka1KnKVcknXGplb9X//seKiqiNCEBRXfb/77ayyPJFQh20BvVe5OJLs6DaJVTAK4tmt2CcAy4vtHJ0KKlDFKQF1ZiFgyG2b/R3dXqjUOVBT3CFwqNBXsIrOtGDwa+bBSCsRb/81TEThe5csZeYYSW0i3+Iq1ot///z1SirVWAqlRCnJLGQFbhQ400xmRnFgrDRuxAqgAEjMytVv9WMYcKJEowOhoQ1nQahoRPGgq6DR0sDSw2t0SnhLUDIiBorJLCQdyREkJewRSWVGHssV/0r5XW4OpqeG/5b8T/81TEWhcoklxewkREXsEtTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=",
  "classic": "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",
  "swipe": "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",
  "challenge": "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",
  "round": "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",
  "rush": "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",
  "success": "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",
  "fail": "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"
};

"use strict";
// A scored turn is keyed by its round number, so a corrected count replaces it.
let recapTurns=new Map();
const ratingKey="betonit.cardRatings.1";
const ratingLabels=["Rate card","Too easy","Just right","Too hard","Unclear","Not fun"];
const ratings=new Map();
function cardKey(c){return c.type?c.type+"|"+c.title:c.theme+"|"+c.category;}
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
  recapTurns.set(roundNum,{card:currentCard,player:players[selectedPlayerIndex],target:promisedAnswers,count,hit,points,forbidden});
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
    const names=[...new Set(rows.filter(t=>metric(t)===value).map(t=>t.player))].map(p=>p.name);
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
    add(row,"strong",s.player.name);
    add(row,"span",s.played+" turns · "+s.player.score+" pts"+(s.known?" · "+s.hits+"/"+s.known+" successful":""));
  }
  if(turns.some(t=>t.hit===null))add(stats,"p","Manual points alone do not establish a successful bid. Only judged turns count towards accuracy.");
  const log=add(root,"details","");
  add(log,"summary","Review turns & rate cards");
  for(const [i,t] of turns.entries()){
    const row=add(log,"article","");
    add(row,"small",(i+1)+" · "+t.player.name+" · "+t.card.difficulty);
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
  getElement("finalStandingsList")?.after?.(recap);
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
  return !pauseState && !document.hidden && (["screenPlay","screenSwipe","screenTiebreak"].includes(musicScreen) ||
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

function openPause(){
  if(pauseState)return;
  pauseState={at:Date.now()};
  syncWake();
  refreshMusic();
  pausePage();
  getElement("boPause").showModal();
}
function leavePause(action){
  const state=pauseState;
  if(!state)return;
  const elapsed=Date.now()-state.at;
  pauseState=null;
  getElement("boPause").close();
  if(action==="quit")return backToHome();
  if(action==="end")return activePlayMode==="challenge"?finishChallengeCardsMode():finishGame();
  // Keep the exact fraction of a second remaining, including sudden death.
  if(timerRunning)timerDeadline+=elapsed;
  if(swipeTimerRunning)swipeTimerDeadline+=elapsed;
  if(challengeModeRunning)challengeModeDeadline+=elapsed;
  if(tieRun?.phase==="playing")tieRun.deadline+=elapsed;
  state.advance?.();
  syncWake();
  refreshMusic();
}
function pausePage(action){
  const panel=getElement("boPause");
  const challenge=activePlayMode==="challenge",swipe=activePlayMode==="swipe";
  const quit=action==="quit";
  const finishText=challenge&&!wildClassic?"Show the scores for completed turns. Unjudged attempts won’t count.":
    (liveRound && challengeActive?"Score the current attempt and finish. ":"Finish with the current scores. ")+"Tied leaders play sudden death.";
  panel.innerHTML=action?
    `<h2 id="pauseTitle">${quit?"Quit to home?":"End game?"}</h2>
     <p>${quit?(swipe?"Leave this deck and return home?":"Leave without results? This game’s scores will be lost."):finishText}</p>
     <button data-choice="back">Go back</button><button class="${quit?"danger":"finish"}" data-choice="${action}">${quit?"Quit to home":"End game"}</button>`:
    `<small>${challenge?(wildClassic?"Wild challenge":"Beat the Bet"):swipe?"Quickfire":"Classic"}</small><h2 id="pauseTitle">Game paused</h2>
     <button class="resume" data-choice="resume">Resume game</button>
     ${swipe||tieRun?"":'<button class="finish" data-choice="end">End game</button>'}
     <button data-choice="settings">Settings</button><button class="danger" data-choice="quit">Quit to home</button>`;
  panel.onclick=e=>{
    const choice=e.target.dataset.choice;
    if(!choice)return;
    if(choice==="settings")return partyPanelOpen("settings");
    if(choice==="back")return pausePage();
    if(choice==="resume"||choice===action)return leavePause(choice);
    pausePage(choice);
  };
  if(panel.open)panel.querySelector("button").focus();
}

const rulesData=[
  ["classic","Classic","Choose your card","Pick a difficulty and read the category.",
   "Bid aloud","Say how many different answers you can name. Select the highest bidder and enter their bid.",
   "Beat the clock","Earn 2, 3, 4 or 5 points from Easy to Extreme. Miss for −1 or −2 on Hard and Extreme. Five extra answers earn +1.","Choose players"],
  ["swipe","Quickfire","Read the card","The category appears straight away. Play together or take turns.",
   "Time it if you like","Pick 30, 45 or 60 seconds. Press Start Timer when you’re ready.",
   "Swipe either way","Each new card resets the timer. Undo brings back the last card.","Start playing"],
  ["challenge","Beat the Bet","Pass the phone","The player sees a target. The category stays hidden until they commit.",
   "Take the risk","Accept for +2 or −1. Double down for +4 or −2. After 3, 2, 1, name as many different answers as you can.",
   "Swipe the result","Right for success, left for a miss. Everyone gets equal turns. Highest score wins.","Custom players & teams"]
];
function installPolish(){
  document.querySelectorAll(".audio-bar").forEach(bar=>bar.remove());
  const style=document.createElement("style");
  style.textContent=polishCSS;
  document.head.append(style);
  for(const [mode,title,...steps] of rulesData){
    const classic=mode==="classic";
    const prefix=classic?"":mode==="swipe"?"Swipe":"Challenge";
    const page=getElement("screen"+prefix+"Rules");
    if(!page)continue;
    page.classList.add("bo-rules");
    const id=classic?"rules":mode+"Rules";
    page.innerHTML=`<small>How to play</small><h1>${title}</h1>
      ${[0,2,4].map(n=>`<div class="bo-step"><b>0${n/2+1}</b><div><strong>${steps[n]}</strong>${steps[n+1]}</div></div>`).join("")}
      ${classic?"<p>Wild challenges are optional. Play for +3 or −1, or pass to keep bidding.</p>":mode==="swipe"?deckOptions(mode):
      '<label for="beatCount">Quick Start · Players</label><select id="beatCount">'+Array.from({length:12},(_,i)=>'<option value="'+(i+1)+'" '+(i===3?'selected':'')+'>'+(i?i+1+" players":"Solo")+'</option>').join("")+'</select>'+beatOptions()+'<button type="button" class="primary-btn" id="beatQuick">Start playing</button>'}
      <button type="button" class="${mode==="challenge"?"secondary-btn":"primary-btn"}" id="${id}ContinueBtn">${steps[6]}</button>
      <button type="button" class="text-btn" id="${id}BackBtn">Back</button>`;
    if(!classic)bindDeckOptions(mode);
    if(mode==="challenge"){
      connectWild(mode);
      bindClick("beatQuick",()=>{
        const n=Number(getElement("beatCount").value)||4;
        beatSavedPlayers={players,gameMode};
        players=Array.from({length:n},(_,i)=>({...createPlayer("Player "+(i+1)),avatar:AVATARS[i%AVATARS.length]}));
        gameMode=n===1?"solo":"group";
        startChallengeCardsMode();
      });
    }
  }
  // Reuse existing score controls and the shared settings dialog.
  const play=getElement("screenPlay");
  if(play){
    const nav=document.createElement("header");
    nav.className="bo-nav";
    nav.innerHTML='<button type="button" id="classicHome">Home</button><div><strong id="roundDisplay"></strong></div><button type="button" id="showScoreboardBtn">Scores</button>';
    const old=play.querySelector(".game-header")||getElement("roundDisplay")?.parentElement?.closest("header");
    getElement("roundDisplay")?.remove();
    getElement("showScoreboardBtn")?.remove();
    old?.remove();
    nav.querySelector("div").append(getElement("matchProgress"));
    play.prepend(nav);
    bindClick("classicHome",openPause);
  }
  for(const id of ["finishGameBtn","quitGameBtn"])getElement(id)?.remove();
  getElement("screenTiebreak").insertAdjacentHTML("afterbegin",'<button id="tieHome" type="button">Home</button>');
  bindClick("tieHome",openPause);
  setText("backToHomeBtn","Home");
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
body .screen:is(.bo-rules,#screenSwipe,#screenChallengeCards){width:100%;max-width:500px;margin-inline:auto;box-sizing:border-box;padding-bottom:max(18px,env(safe-area-inset-bottom))}
body .screen.bo-rules,#boPause,#handover{text-align:center;color:#f5f8ff;font:500 15px/1.4 Arial,sans-serif}
.screen.bo-rules>small,#boPause small,#passLabel,#passNext,#swipeHint{font:900 12px/1.4 Arial;letter-spacing:1.6px;text-transform:uppercase;color:var(--accent)}
.screen.bo-rules>h1,#boPause h2,#handover h2{font:italic 1000 clamp(28px,8vw,40px)/1.04 Arial;letter-spacing:-1px;color:white;text-transform:uppercase;margin:6px auto 20px;overflow-wrap:anywhere}
.bo-step{display:grid;grid-template-columns:36px 1fr;gap:10px;text-align:left;padding:14px;margin:10px auto;border-radius:17px;background:var(--bo-panel);border:1px solid #435881;color:#d2def9;font:500 15px/1.4 Arial}
.bo-step b{font:italic 900 22px Arial;color:var(--accent)}
.bo-step strong{display:block;color:white;font:900 16px Arial;margin-bottom:4px}
.screen.bo-rules .deck-options{margin:12px auto}
.screen.bo-rules button,#boPause button,:is(#screenChallengeCards,#screenSwipe) #passReady{width:100%;border-radius:14px;padding:12px;min-height:48px;font:900 15px Arial;text-transform:uppercase;cursor:pointer}
body .screen.bo-rules .primary-btn,#boPause .resume,:is(#screenChallengeCards,#screenSwipe) #passReady{background:#ffda56;color:#111933;border:0;box-shadow:0 4px 0 #b78325}
.screen.bo-rules .text-btn{margin-top:8px;color:#cbdafe;background:none;border:none}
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
#screenChallengeRules .bo-step,#screenSwipeRules .bo-step{padding:11px 12px}
#screenChallengeRules #beatCount{margin-bottom:12px}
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
#boPause button:focus-visible,.bo-nav button:focus-visible,.bo-rules button:focus-visible{outline:3px solid #8de3ff;outline-offset:3px}
@media(prefers-reduced-motion:no-preference){#swipeHint{animation:boNudge 1.35s ease-in-out 3}}
@keyframes boNudge{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
@media(max-height:700px){#screenSwipe #swipeActiveCard{min-height:245px;margin:12px 0 19px}.bo-step{padding:10px;margin:7px auto;font-size:14px}}
`;

"use strict";
// A target is a playability estimate, not a count of all possible answers.
// These caps apply even on the longest clock.
const promptLimits = new Map([
  ["US states",10],["World capitals",9],["Countries",12],["European cities",10],
  ["Famous inventors",5],["TV detectives",5],["Actions a referee or umpire takes",5],
  ["Things in a superhero costume",5],["Things that measure time",5],
  ["Sports or games with a net",5],["Instruments you blow into",6],
  ["Named planets, moons, asteroids or comets",6],["Pairs of anagrams",3],
  ["Words with two pairs of double letters",2],["Best Picture winners",4],
  ["Five-syllable words beginning with a vowel",2],["Pairs of homophones",5],
  ["Fruit",12],["Vegetables",12],["Sports",12],["Phone apps",12]
]);
function numberRange(card,seconds){
  const [low,high]={Easy:[4,9],Medium:[3,7],Hard:[2,5],Extreme:[1,3]}[card.difficulty];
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
      playSound("tick");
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
  beat(3);
}
function updateMemoryTask(){
  if(!challengeCurrentCard?.memory)return;
  const study=challengeModeTimeLeft>challengeModeDuration-6;
  if(getElement("ccCheck").hidden!==study){
    getElement("ccCheck").hidden=study;
    setText("ccTask",study?challengeCurrentCard.task:"Recite the list from memory. Checking ends the timer.");
  }
}

"use strict";
let beatSavedPlayers=null;
function restoreBeatPlayers(){
  if(!beatSavedPlayers)return;
  ({players,gameMode}=beatSavedPlayers);
  beatSavedPlayers=null;
}
// Classic and Beat the Bet share the timed task panel. The game that owns
// the turn also owns its score, end condition and next player.
let wildClassic=false, wildSeat=0, wildPool=[], beatPool=[], beatTurn=null;
let beatRounds=5, beatSeconds=30;
const frequency={classic:10,quick:10,challenge:10};
function wildOptions(mode){
  return `<label for="${mode}Wild">Wild challenges</label>
  <select id="${mode}Wild"><option value="0">Off</option><option value="10" selected>Occasional · 10%</option><option value="20">Frequent · 20%</option></select>`;
}
function connectWild(mode){
  const field=getElement(mode+"Wild");
  field.value=String(frequency[mode]);
  field.onchange=()=>{frequency[mode]=Number(field.value);};
}
function beatOptions(){
  return `<div class="party-options"><label for="beatRounds">Turns per player</label>
    <select id="beatRounds"><option value="3">Quick · 3 each</option><option selected value="5">Party · 5 each</option><option value="8">Championship · 8 each</option><option value="0">Endless</option></select>
    <details><summary>Customise game</summary>
    <label for="beatSeconds">Round timer</label><select id="beatSeconds"><option value="30">30 seconds</option><option value="45">45 seconds</option><option value="60">60 seconds</option></select>
    ${deckOptions("challenge")}${wildOptions("challenge")}
    <label for="beatSpecials">Special cards</label><select id="beatSpecials"><option value="0">Off</option><option selected value="15">Occasional · 15%</option><option value="30">Frequent · 30%</option></select>
    </details></div>`;
}
function drawWild(mode){
  if(!wildPool.length){
    // Laugh prompts depend on another player's reaction. Keep those in
    // the library and use tasks with observable completion criteria here.
    wildPool=shuffleArray(CHALLENGE_CARDS.filter(c=>!c.type.includes("Make Me Laugh") &&
      (!c.groupOnly||players.length>1) && (deckSettings[mode].extreme||c.difficulty!=="Extreme")));
  }
  return wildPool.pop();
}
function prepareBeatTurn(){
  const i=challengeCardIndex%players.length;
  const wild=Math.random()*100<frequency.challenge;
  let card,modifier="",base=0,raised=0;
  if(wild){
    card=drawWild("challenge");
  }else{
    if(!beatPool.length)beatPool=shuffleArray(cardsFor("challenge"));
    card=beatPool.pop();
    if(Math.random()*100<Number(getElement("beatSpecials").value)){
      const options=players.length>1?["Lightning","Tag Team","Sabotage"]:["Lightning"];
      modifier=options[Math.floor(Math.random()*options.length)];
    }
    const seconds=modifier==="Lightning"?Math.ceil(beatSeconds/2):beatSeconds;
    let [lo,hi]=numberRange(card,seconds);
    if(modifier==="Lightning"){hi=Math.max(2,Math.floor(hi*.7));lo=Math.min(lo,hi-1);}
    base=lo+Math.floor(Math.random()*(hi-lo));
    raised=Math.min(hi,base+Math.max(1,Math.ceil(base/3)));
  }
  beatTurn={i,card,wild,base,raised,modifier,double:false,target:base};
  offerTurn();
}
function offerTurn(){
  const t=beatTurn;
  challengeCurrentCard=null;
  challengeCardJudged=true;
  challengeModeDuration=wildClassic?duration:t.modifier==="Lightning"?Math.ceil(beatSeconds/2):beatSeconds;
  for(const id of ["ccGame","ccResults"])getElement(id).hidden=true;
  const round=1+Math.floor(challengeCardIndex/players.length);
  setText("ccMode",wildClassic?"Wild card":"Beat the Bet");
  setText("ccRound",wildClassic?"Round "+roundNum:"Round "+round+(beatRounds?" / "+beatRounds:""));
  setText("passLabel",players.length===1?"Your turn":"Pass the phone to…");
  const p=players[t.i];
  setText("passName",p.name);
  getElement("passAvatar").src=p.avatar;
  const next=players[(t.i+1)%players.length];
  setText("passNext",wildClassic?"Pass to play a normal round":p.score+" pts"+(players.length>1&&(!beatRounds||challengeCardIndex+1<beatRounds*players.length)?" · Next up · "+next.name:""));
  const rules={Lightning:"Lightning · Short clock","Tag Team":"Tag Team · Alternate with a helper",Sabotage:"Sabotage · Group bans one word before accepting"};
  setText("offerRule",wildClassic?t.card.type+" · "+t.card.title:t.wild?t.card.type:rules[t.modifier]||"");
  setText("passTarget",t.wild?"Wild challenge · "+challengeModeDuration+"s":"Name "+t.base+" in "+challengeModeDuration+"s");
  setText("passReady",wildClassic?"Take it · +3 / −1":"Accept · +2 / −1");
  setText("raiseBet",wildClassic?"Pass":(t.wild?"Double down · Half time":"Double down · Name "+t.raised)+" · +4 / −2");
  setText("passBeat","");
  getElement("handover").hidden=false;
  if(!pauseState)playSound("select");
  window.scrollTo(0,0);
  getElement("passReady").focus({preventScroll:true});
}
function commitBet(double){
  if(!beatTurn||readyRun||pauseState||challengeFinished||getElement("handover").hidden)return;
  if(double && wildClassic)return returnToClassic(false);
  const t=beatTurn;
  t.double=double;
  t.target=double?t.raised:t.base;
  if(double && t.wild)challengeModeDuration=Math.ceil(beatSeconds/2);
  setText("passTarget",t.wild?"Wild challenge · "+challengeModeDuration+"s":"Name "+t.target+" in "+challengeModeDuration+"s");
  startReady();
}
function showChallengeCard(){
  const t=beatTurn, c=t.card, player=players[t.i];
  challengeCurrentCard=c;
  challengeCardJudged=false;
  setText("ccPlayer",player.name);
  getElement("ccAvatar").src=player.avatar;
  setText("ccScore",player.score+" PTS");
  setText("ccCounter",t.wild?"WILD CHALLENGE":c.icon+" "+c.theme);
  setText("ccLevel",c.difficulty.toUpperCase());
  getElement("ccLevel").style.color=LEVEL_COLOURS[c.difficulty];
  setText("ccType",t.wild?c.type:"NAME "+t.target);
  setText("ccTitle",c.title||c.category);
  setText("ccRule",t.wild?c.instruction:t.modifier==="Sabotage"?"Avoid the banned word or lose the bet.":t.modifier==="Tag Team"?"Alternate answers with your helper.":t.modifier||"Different answers only");
  setText("ccTask",c.task||"");
  setText("ccFeedback",(wildClassic?"+3 / −1":t.double?"+4 / −2":"+2 / −1")+" · Swipe left to fail or right to pass");
  const card=getElement("ccCard");
  card.style.transition="none";
  card.style.transform="";
  card.style.opacity="";
  card.classList.remove("cc-enter");
  void card.offsetWidth;
  card.classList.add("cc-enter");
  resetChallengeModeTimer();
}
function startChallengeCardsMode(){
  if(!players.length)return;
  stopAllTimers();
  activePlayMode="challenge";
  challengeFinished=wildClassic=false;
  beatRounds=Number(getElement("beatRounds").value);
  beatSeconds=Number(getElement("beatSeconds").value)||30;
  challengeCardIndex=challengeModeScore=0;
  recapTurns.clear();
  wildPool=[];beatPool=[];
  players.forEach((p,i)=>{p.score=0;p.name=p.name.trim()||"Player "+(i+1);});
  showScreen("screenChallengeCards");
  prepareBeatTurn();
}
function tryClassicWild(){
  if(Math.random()*100>=frequency[quickClassicSnapshot?"quick":"classic"])return false;
  wildClassic=true;
  challengeFinished=false;
  activePlayMode="challenge";
  beatTurn={i:wildSeat++%players.length,card:drawWild("classic"),wild:true,base:0,raised:0,modifier:"",double:false,target:0};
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
  if(played && goalReached())return finishGame();
  if(played){roundNum++;setText("roundDisplay","ROUND "+roundNum);}
  dealCard();
}
function judgeChallengeCard(success){
  if(pauseState||activePlayMode!=="challenge"||challengeFinished||!challengeCurrentCard||challengeCardJudged)return;
  challengeCardJudged=true;
  stopChallengeModeTimer();
  const t=beatTurn,player=players[t.i];
  const points=wildClassic?(success?3:-1):(success?2:-1)*(t.double?2:1);
  player.score+=points;
  recapTurns.set(wildClassic?roundNum:challengeCardIndex,{card:t.card,player,target:t.target,count:null,hit:success,points});
  if(!wildClassic){challengeCardIndex++;if(success)challengeModeScore++;}
  setText("ccScore",player.score+" PTS");
  setText("ccFeedback",player.name+" · "+signedScore(points)+" pts");
  paintChallengeClock(success?"SUCCESS":"MISSED");
  getElement("ccCheck").hidden=true;
  syncChallengeControls();
  resultSound(success);
  pulseDevice(success?[30,45,35]:45);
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
    if(wildClassic)return returnToClassic(true);
    if(beatRounds && challengeCardIndex>=beatRounds*players.length)return finishChallengeCardsMode();
    prepareBeatTurn();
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
    const x=e.clientX-drag.x;
    face.style.transform="translateX("+x+"px) rotate("+Math.max(-15,Math.min(15,x/14))+"deg)";
  });
  face.addEventListener("pointerup",e=>{
    if(e.pointerId!==drag?.id)return;
    if(challengeCardJudged||pauseState)return cancel();
    const x=e.clientX-drag.x;
    if(Math.abs(x)<85||Math.abs(x)<=Math.abs(e.clientY-drag.y))return cancel();
    drag=null;
    judgeChallengeCard(x>0);
  });
  for(const name of ["lostpointercapture","pointercancel"])face.addEventListener(name,e=>{if(e.pointerId===drag?.id)cancel();});
}

"use strict";
// BET ON IT! — deck filters and game engine
const DIFFICULTIES = ["Easy","Medium","Hard","Extreme"];
const LEVEL_COLOURS = {Easy:"#63edbd", Medium:"#ffba67", Hard:"#ff8799", Extreme:"#cd94ff"};
const ALL_CATEGORIES = {};
const THEMES = [...CATEGORIES,...ADULT];
for (const pack of THEMES) {
  ALL_CATEGORIES[pack.name] = DIFFICULTIES.flatMap(difficulty =>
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
  return packsFor(mode).filter(p=>theme==="ALL" || p.name===theme)
    .flatMap(p=>ALL_CATEGORIES[p.name]).filter(c=>deckSettings[mode].extreme || c.difficulty!=="Extreme");
}
function deckOptions(mode) {
  const flags=deckSettings[mode];
  const toggle=(key,label)=>`<label><input type="checkbox" id="${mode}Deck${key}" ${flags[key]?"checked":""}> ${label}</label>`;
  return `<div class="deck-options">
    ${toggle("extreme","Include Extreme")}
    ${toggle("adult","18+ only · Include five adult themes")}
    <small id="${mode}DeckCount" role="status"></small>
    ${mode==="challenge"?"":'<small>Count each different answer once. For creative prompts, agree what counts before starting.</small>'}
    </div>`;
}
function updateDeckCount(mode) {
  const count=mode==="classic"?getFilteredCategories().length:cardsFor(mode).length;
  setText(mode+"DeckCount", count+" cards · "+levelsFor(mode).join(" / "));
}
function bindDeckOptions(mode) {
  const flags=deckSettings[mode];
  for(const key of Object.keys(flags)) {
    const box=getElement(mode+"Deck"+key);
    if(!box) continue;
    box.checked=flags[key];
    box.addEventListener("change",()=>{
      flags[key]=box.checked;
      if(mode==="classic") {
        if(!packsFor(mode).some(p=>p.name===selectedThemes[0])) selectedThemes=["ALL"];
        renderAdvancedOptions();
      }
      updateDeckCount(mode);
    });
  }
  updateDeckCount(mode);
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
let selectedIndividualCategories = [];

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

let musicEnabled = true;
let sfxEnabled = true;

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
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  if(screenId==="screenWelcome"){restoreBeatPlayers();restoreCustomClassic();}
  const target = getElement(screenId);

  if (target) {
    target.classList.add("active");
    if(screenId==="screenPlayers"){
      target.classList.toggle("classic-setup",activePlayMode==="classic");
      setText("playersContinueBtn",activePlayMode==="classic"?"Game options →":"Start Beat the Bet →");
    }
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

function renderPlayerSetup() {
  const list = getElement("playerSetupList");
  if (!list) return;

  list.innerHTML = "";

  players.forEach((player, index) => {
    const row = document.createElement("div");
    row.className = "player-setup-item";
     player.avatar = player.avatar || AVATARS[index % AVATARS.length];

const avatar = document.createElement("img");
avatar.className = "player-setup-avatar";
avatar.src = player.avatar;
avatar.alt = "";
const cycle=document.createElement("button");
cycle.type="button";
cycle.className="cycle-avatar";
cycle.setAttribute("aria-label","Change avatar for player "+(index+1));
cycle.appendChild(avatar);
cycle.addEventListener("click",()=>{
  player.avatar=AVATARS[(AVATARS.indexOf(player.avatar)+1)%AVATARS.length];
  avatar.src=player.avatar;
  playSound("select");
});
row.appendChild(cycle);

    const label = document.createElement("label");
    label.className = "player-setup-name";
    label.textContent = gameMode === "group"
      ? "PLAYER / TEAM " + (index + 1)
      : "YOUR NAME";

    const input = document.createElement("input");
    input.type = "text";
    input.className = "player-name-field";
    input.maxLength = 20;
    input.value = player.name;
    input.placeholder = "Enter a name...";
    input.setAttribute("aria-label", label.textContent);

    input.addEventListener("input", () => {
      player.name = input.value;
    });

    label.appendChild(input);
    row.appendChild(label);
    list.appendChild(row);
  });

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
  {id:"fast", name:"⚡ QUICKFIRE", rule:"Half the usual time. Go for speed!"},
  {id:"double", name:"×2 DOUBLE DOWN", rule:"Every point you earn counts twice.",
    swipe:"Count each valid answer twice. Can you reach 20 points?"},
  {id:"reverse", name:"↶ REVERSE", group:true, rule:"One bid each. Lowest bidder plays. First tied bid wins.",
    swipe:"Pass the turn in the opposite direction. The previous player takes this card."},
  {id:"team", name:"★ TAG TEAM", group:true, rule:"Pick a helper. Alternate answers. Only the lead player scores.",
    swipe:"Pick a partner and take turns giving answers. No repeats."},
  {id:"stakes", name:"−1 HIGH STAKES", rule:"Call your target first. Miss it and lose one point.",
    swipe:"Call a target. Miss it and lose one point from your running tally. Keep score aloud."},
  {id:"lock", name:"◆ LOCKED IN", rule:"One bid each. Highest bidder plays. First tied bid wins.",
    swipe:"Say your target before starting. No changes once you commit!"},
  {id:"ban", name:"⊘ SABOTAGE", group:true, rule:"Opponents ban one word. Say it and score zero.",
    swipe:"Someone picks a forbidden word. Say it and your turn is over."},
  {id:"king", name:"♛ KINGMAKER", group:true, rule:"Choose another player to take this card.",
    swipe:"Choose anyone else to take this card. Hand them the phone."}
];
let classicChance = 25;
let classicSpecial = null;
let swipeSpecial = null;
let specialBidPending=false;
let specialTarget = 0;
let specialNote = "";

function rollSpecial(swipe) {
  if (Math.random()*100 >= (swipe ? 25 : classicChance)) return null;
  const pool=specialCards.filter(s=>swipe||players.length>1||!s.group);
  return pool[Math.floor(Math.random()*pool.length)];
}

function roundSeconds(base, special) {
  return special?.id === "fast" ? Math.ceil(base/2) : base;
}

function specialBanner(s, swipe=false) {
  if (!s) return "";
  const rule = !swipe && automaticClassic() && s.id==="stakes" ? "Miss your bid and lose two points." : swipe ? (s.swipe || s.rule) : s.id==="lock" && players.length===1
    ? "Set one target. Once locked in, you cannot change it." : s.rule;
  return `<div class="special-banner" role="status"><strong>${s.name}</strong>${rule}</div>`;
}

function specialSetup(panel) {
  const s = classicSpecial;
  const chooser = (roundNum-1)%players.length;
  function pick(prompt, exclude, done) {
    panel.innerHTML = specialBanner(s)+'<h2 id="specialQuestion"></h2><div class="player-turn-choices" id="specialChoices"></div>';
    setText("specialQuestion",prompt);
    players.forEach((p,i)=>{
      if (i===exclude) return;
      const b=document.createElement("button");
      b.type="button";
      b.className="primary-btn player-turn-btn";
      b.textContent=p.name;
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
  if (s.id==="king") {
    pick(players[chooser].name+", who takes the card?",chooser,prepareCallout);
  } else if (s.id==="reverse" || s.id==="lock") {
    let winner=-1, best=0;
    function bid(i) {
      ask(players[i].name+" — enter your only bid",false,n=>{
        if(winner<0 || (s.id==="reverse"?n<best:n>best)){winner=i;best=n;}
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
    pick("Bid aloud. Who bid highest?",-1,i=>{
      if(s.id==="team") {
        pick(players[i].name+", choose your helper",i,j=>{
          specialNote="Helper · "+players[j].name+" · Alternate answers";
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
  if (raw<specialTarget) return classicSpecial?.id==="stakes"?-1:0;
  return classicSpecial?.id==="double"?raw*2:raw;
}

function createAdvancedOptions() {
  const optionsPanel = getElement("screenOptions")
    ?.querySelector(".options-panel");

  if (!optionsPanel) return;

  let panel = getElement("advancedOptionsPanel");

  if (!panel) {
    panel = document.createElement("div");
    panel.id = "advancedOptionsPanel";
    panel.className = "setup-section advanced-options-panel";
    optionsPanel.insertBefore(panel, optionsPanel.firstChild);
  }

  optionsPanel.querySelectorAll(
    ":scope > .setup-section, :scope > .selection-summary"
  ).forEach(section => {
    section.style.display = section === panel ? "" : "none";
  });

  panel.innerHTML = `
    <div class="advanced-option-block">
      ${lengthChoice("custom")}
      <details><summary>Timer & scoring</summary>
      ${scoringOptions()}
      <label class="section-label" for="customSeconds">ROUND TIMER</label>
      <select id="customSeconds">
        ${[15,30,45,60,90].map(n=>'<option value="'+n+'">'+n+' seconds</option>').join("")}
      </select>
      </details><details><summary>Categories & difficulty</summary><label class="section-label">
        CHOOSE YOUR CATEGORY THEME
      </label>

      <p class="option-description">
        Choose a theme or shuffle them all.
      </p>

      ${deckOptions("classic")}
      <div id="classicThemeButtons" class="classic-theme-grid"></div></details>
    </div>
    <div class="advanced-option-block">
      <details class="party-options"><summary>Party extras</summary>${wildOptions("classic")}<label for="specialChance" class="section-label">SPECIAL CARDS</label>
      <p class="option-description">Chance of a surprise rule on each reveal.</p>
      <select id="specialChance">
        ${[0,10,25,50,100].map(n=>'<option value="'+n+'" '+(n===classicChance?'selected':'')+'>'+(n?n+'%':'Off')+'</option>').join("")}
      </select>
      <details id="specialGuide"><summary>See special cards</summary>
        ${specialCards.filter(s=>players.length>1 || !s.group).map(s=>specialBanner(s)).join("")}
      </details></details>
    </div>
  `;

  connectWild("classic");
  connectGoal("custom");
  bindScoring();
  bindCustomTimer();
  bindDeckOptions("classic");
  getElement("specialChance").addEventListener("change",e=>{classicChance=Number(e.target.value);});
  renderAdvancedOptions();
}

function renderAdvancedOptions() {
  const grid = getElement("classicThemeButtons");
  if (!grid) return;

  grid.innerHTML = "";

  updateDeckCount("classic");
  [{name:"ALL",icon:"🎲",colour:"#ffd84d"},...packsFor("classic")].forEach(pack=>{
    const theme=pack.name;
    const button = document.createElement("button");

    button.type = "button";
    button.className = "classic-theme-btn";
    button.textContent = pack.icon+" "+(theme==="ALL"?"All themes":theme);
    button.style.setProperty("--pack",pack.colour);
    button.setAttribute("aria-pressed",String(selectedThemes[0]===theme));
    button.dataset.theme = theme;

    button.classList.toggle(
      "selected",
      selectedThemes[0] === theme
    );

    button.addEventListener("click", () => {
      selectedThemes = [theme];
      selectedIndividualCategories = [];

      renderAdvancedOptions();
      playSound("select");
    });

    grid.appendChild(button);
  });
}

function getFilteredCategories() {
  return cardsFor("classic",selectedThemes[0]);
}

/* =========================================================
   LEGACY OPTIONS SUPPORT
   ========================================================= */

function selectTheme(theme) {
  selectedThemes=[packsFor("classic").some(p=>p.name===theme)?theme:"ALL"];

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

  const themeText = (selectedThemes[0]==="ALL"?"ALL "+packsFor("classic").length+" THEMES":selectedThemes[0])+
    (deckSettings.classic.adult?" · 18+ ON":"");
   
  setText("confirmCategory", themeText.toUpperCase());

  setText("confirmDifficulty", levelsFor("classic").join(" / ").toUpperCase()+" · SPECIALS "+(classicChance?classicChance+"%":"OFF"));

  setText(
    "confirmDuration",
    duration + " SECONDS · " + (automaticClassic()?"AUTO":"MANUAL")+" · "+goalLabel(customGoal)
  );

    const list = getElement("confirmPlayerList");

  if (list) {
    list.innerHTML = "";

    players.forEach(player => {
      const item = document.createElement("div");
      item.className = "confirm-player";

      const avatar = document.createElement("img");
      avatar.src = player.avatar;
      avatar.alt = "";
      avatar.className = "confirm-player-avatar";

      const name = document.createElement("span");
      name.textContent = player.name;

      item.append(avatar, name);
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

  wildClassic=false;wildPool=[];wildSeat=0;
  resetMatch();
  roundNum = 1;
  timeLeft = duration;
  currentCard = null;
  cardRevealed = false;

  resetRoundState();
buildDeck();

hideElement("classicCardPicker");
showElement("cardStackContainer");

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

  resetRoundState();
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
  setText("cardHint", "Choose a card");

  choices.forEach(card => {
    const button = document.createElement("button");
    button.type = "button";
    button.className =
      "classic-choice-card choice-" + card.difficulty.toLowerCase();

    const brand = document.createElement("span");
    brand.textContent = automaticClassic() ? "+"+difficultyPoints(card.difficulty)+" PTS" : "BET ON IT!";

    const star = document.createElement("strong");
    star.textContent = "★";

    const level = document.createElement("span");
    level.textContent = card.difficulty.toUpperCase();

    button.append(brand, star, level);

    button.addEventListener("click", () => {
      if (currentCard || challengeActive || !deck.includes(card)) return;

      // Only the chosen difficulty spends a card.
      deck.splice(deck.indexOf(card),1);
      currentCard = card;
      classicSpecial=rollSpecial(false);
      cardRevealed = true;

      picker.innerHTML = "";
      picker.style.display = "none";
      showElement("cardStackContainer");

      setText(
        "categoryBadge",
        card.icon+" "+card.theme.toUpperCase() + " · " +
        card.difficulty.toUpperCase()
      );
      setText("categoryDisplay", card.category);
      setText("cardInstruction", "HOW MANY CAN YOU NAME?");
      setText("cardHint", "");

      const activeCard = getElement("activeCard");
      if (activeCard) {
        activeCard.classList.remove("card-deal-animation");
        void activeCard.offsetWidth;
        activeCard.classList.add("card-deal-animation");
      }

      hideElement("biddingPanel");
startPlayerSelection();
      updateClassicDiscardButton();
      feedback(classicSpecial?"special":"reveal","categoryDisplay");
    });

    picker.appendChild(button);
  });

  playSound("card");
}

function skipCategory() {
  if (activePlayMode !== "classic" || matchEnded || tieRun || reviewingWin) return;

  if (challengeActive) {
    showToast("FINISH THE CURRENT CHALLENGE FIRST");
    return;
  }

  if (specialBidPending) {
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
  if (classicSpecial && !["fast","double","stakes"].includes(classicSpecial.id)) {
    specialSetup(panel);
    return;
  }
  panel.innerHTML = `
    ${specialBanner(classicSpecial)}
    <div class="panel-heading">
      <span class="eyebrow">BID ALOUD · ${roundSeconds(duration,classicSpecial)} SEC</span>
      <h2>WHO BID HIGHEST?</h2>
    </div>
    <div id="playerTurnChoices" class="player-turn-choices"></div>
  `;

  if(players.length===1) return prepareCallout(0);
  const choices = getElement("playerTurnChoices");

  players.forEach((player, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "primary-btn player-turn-btn";
    button.textContent = player.name;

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

  setText("challengePlayerName", challenger.name.toUpperCase());
  setText("challengeInstruction",promisedAnswers?"TARGET · "+bidTerms(promisedAnswers):"TAKE ON THE CATEGORY!");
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
    challenger.name.toUpperCase() + " IS PLAYING!"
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

  setText("roundScorePlayer", player.name.toUpperCase());

  panel.style.display = "";

  setText("scoreNote",[promisedAnswers?"Target · "+promisedAnswers:"",specialNote].filter(Boolean).join(" · "));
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

    offerRating("manualRating",currentCard);
    setText("earnedPoints",player.name+" · "+(score>0?"+":"")+score+" points this round");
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
  if(goalReached())return finishGame();
  if(reviewingWin){reviewingWin=false;startMusic();}
  if (challengeActive) {
    showToast("FINISH THE CURRENT ROUND FIRST");
    return;
  }

  roundNum++;
  currentCard = null;
  cardRevealed = false;

  resetRoundState();
  setText("roundDisplay", "ROUND " + roundNum);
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
    name.textContent = player.name;

    const score = document.createElement("strong");
    score.className = "score-value";
    score.textContent = player.score;

    item.append(rank, name, score);
    grid.appendChild(item);
  });
}

function toggleScoreboard() {
  const panel = getElement("scoreboardPanel");
  if (!panel) return;

  const isOpen = panel.style.display !== "none";
  panel.style.display = isOpen ? "none" : "block";

  if (!isOpen) renderScoreboard();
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

  resetRoundState();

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
        #specialNote:empty,#scoreNote:empty,#swipeSpecial:empty {display:none}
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
        #screenPlay .choice-extreme {--choice-accent:#cd94ff;animation-delay:.4s}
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
      <header class="bo-nav"><button id="swipeHomeBtn">Home</button><strong id="swipeTitle">Quickfire</strong><button id="undoCard" disabled>Undo</button></header>
      <div id="swipeActionButtons">

        <div class="q-times" aria-label="Timer duration" role="group">
          <button type="button" class="swipe-duration-btn" data-swipe-duration="30">30 SEC</button>
          <button type="button" class="swipe-duration-btn" data-swipe-duration="45">45 SEC</button>
          <button type="button" class="swipe-duration-btn" data-swipe-duration="60">60 SEC</button>
        </div>
        <div id="swipeActiveCard" class="swipe-card is-revealed" role="group" tabindex="0">
          <div class="q-row"><span id="swipeCardTheme"></span><span id="qLevel"></span></div>
          <div id="swipeCardContent" aria-live="polite"></div>
          <div id="swipeSpecial"></div>
          <div id="qClock">
            <div class="q-row"><small>TIME REMAINING</small><span id="swipeTimerDisplay" role="timer"></span></div>
            <div id="qTrack"><div id="qBar"></div></div>
          </div>
        </div>
        <div class="q-controls">
          <button id="swipeStartTimerBtn" class="primary-btn" type="button">START TIMER</button>
          <button id="swipeEndTurnBtn" class="secondary-btn" type="button" disabled>END TIMER</button>
        </div>
        <div id="swipeHint">← Swipe either way →</div>
        <div id="swipeTimerMessage" role="status"></div><div id="swipeRating"></div>
      </div>

    </div>
  `;

  bindSwipeEvents();
}

let swipeExit=null;
let previousSwipe=null;
let hintSeen=false;
const hintKey="betonit.swiped.v1";
function startSwipeMode(){
  stopAllTimers();
  activePlayMode="swipe";
  clearTimeout(swipeExit);
  const face=getElement("swipeActiveCard");
  delete face.dataset.swiping;
  face.style.transition="none";
  face.style.transform=face.style.opacity="";
  previousSwipe=swipeCurrentCard=null;
  swipeDeck=[];
  try {hintSeen ||= localStorage.getItem(hintKey)==="1";} catch {}
  showScreen("screenSwipe");
  swipeDealNextCard();
}

function swipeDealNextCard(undo=false) {
  if(activePlayMode!=="swipe"||pauseState)return;
  const face=getElement("swipeActiveCard");
  if(face.dataset.swiping || face.classList.contains("is-dragging"))return;
  const state=()=>({card:swipeCurrentCard,special:swipeSpecial});
  if(undo){
    if(!previousSwipe)return;

    swipeDeck.push(state());
    ({card:swipeCurrentCard,special:swipeSpecial}=previousSwipe);
    previousSwipe=null;
  }else{
    if(!swipeDeck.length){
      swipeDeck=shuffleArray(cardsFor("swipe")).map(card=>({card}));
      if(swipeDeck.length>1 && swipeDeck.at(-1).card.category===swipeCurrentCard?.category)
        swipeDeck.unshift(swipeDeck.pop());
    }
    previousSwipe=swipeCurrentCard?state():null;

    const next=swipeDeck.pop();
    swipeCurrentCard=next.card;
    swipeSpecial="special" in next?next.special:rollSpecial(true);
  }
  setButtonDisabled("undoCard",!previousSwipe);
  window.scrollTo(0,0);
  getElement("swipeHint").hidden=hintSeen;
  swipeTurnComplete=false;
  document.querySelectorAll("#screenSwipe .swipe-duration-btn").forEach(b=>{
    b.disabled=false;
    b.classList.toggle("selected",Number(b.dataset.swipeDuration)===swipeDuration);
  });

  offerRating("swipeRating",swipeCurrentCard);
  setHTML("swipeSpecial",specialBanner(swipeSpecial,true));
  setText("swipeCardTheme",swipeCurrentCard.icon+" "+swipeCurrentCard.theme.toUpperCase());
  getElement("swipeCardTheme").style.color=swipeCurrentCard.colour;
  setText("qLevel", swipeCurrentCard.difficulty.toUpperCase());
  getElement("qLevel").dataset.level = swipeCurrentCard.difficulty;
  setText("swipeCardContent", swipeCurrentCard.category);

  const card = getElement("swipeActiveCard");

  card.setAttribute("aria-label", swipeCurrentCard.category + ", " + swipeCurrentCard.difficulty + ". Swipe or use arrow keys for next card.");

  resetSwipeTimer();
  feedback(swipeSpecial?"special":"reveal","swipeCardContent");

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
  setText("swipeTimerMessage", "Turn complete");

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
  card.style.transition = slide?"transform 350ms ease-in, opacity 350ms ease-in":"none";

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
  }, slide?350:0);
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
  bar.style.transform = "scaleX(" + Math.max(0, Math.min(1, remaining / roundSeconds(swipeDuration,swipeSpecial))) + ")";
}

function selectSwipeDuration(seconds) {
  const next=Number(seconds);
  if (swipeTimerRunning || pauseState || getElement("swipeActiveCard")?.dataset.swiping ||
      ![30,45,60].includes(next) || next===swipeDuration) return;
  swipeDuration=next;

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

  swipeTimeLeft = roundSeconds(swipeDuration,swipeSpecial);
  updateSwipeTimerDisplay();

  getElement("swipeTimerDisplay")?.classList.remove(
    "timer-warning",
    "timer-finished"
  );
  swipeTurnComplete=false;
  setButtonDisabled("swipeStartTimerBtn",false);
  setButtonDisabled("swipeEndTurnBtn",true);
  setText("swipeTimerMessage","");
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
  document.querySelectorAll("#screenSwipe .swipe-duration-btn").forEach(b=>b.disabled=false);
  swipeTimerDeadline = 0;
    refreshMusic();
}

function bindSwipeEvents() {
  bindClick("undoCard",()=>swipeDealNextCard(true));
  bindClick("swipeHomeBtn",openPause);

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

    card.style.transform = `translateX(${deltaX}px) rotate(${rotation}deg)`;
  });

  card.addEventListener("pointerup", event => {
    if (event.pointerId !== pointer) return;
    pointer = null;

    card.classList.remove("is-dragging");

    const deltaX = event.clientX - swipePointerStartX;
    const deltaY = event.clientY - swipePointerStartY;

    if (
      Math.abs(deltaX) < 100 ||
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
    <header class="bo-nav"><button type="button" id="challengeHomeBtn">Home</button><strong id="ccMode">Beat the Bet</strong><small id="ccRound"></small></header>
    <section id="handover" hidden>
      <p id="passLabel">Pass the phone to</p><img id="passAvatar" alt="">
      <h2 id="passName" aria-live="polite"></h2>
      <p id="offerRule"></p>
      <div id="passTarget"></div><div id="passBeat" role="status"></div>
      <button aria-describedby="passName passTarget" type="button" id="passReady" class="primary-btn">Accept</button><button type="button" class="secondary-btn" id="raiseBet">Double down</button>
      <p id="passNext"></p>
    </section>

    <div id="ccGame">
      <div class="cc-player cc-row" aria-live="polite">
        <img id="ccAvatar" alt="">
        <strong><small>YOUR TURN</small><span id="ccPlayer"></span></strong>
        <b id="ccScore"></b>
      </div>
      <article class="cc-card" id="ccCard">
        <div class="cc-row"><span class="cc-label" id="ccCounter"></span><span id="ccLevel"></span></div>
        <div id="ccPrompt" aria-live="polite"><span class="cc-label" id="ccType"></span><h2 id="ccTitle"></h2><small id="ccRule"></small><p id="ccTask"></p>
          <button hidden id="ccCheck" type="button" class="secondary-btn">CHECK LIST</button></div>
        <div id="ccClock">
          <div class="cc-row"><small id="ccStatus"></small><strong id="ccTime" role="timer"></strong></div>
          <div id="ccTrack"><div id="ccFill"></div></div>
        </div>
      </article>
      <div class="cc-grid cc-judge">
        <button type="button" id="ccNo" class="failed-btn">← FAILED</button>
        <button type="button" id="ccYes" class="success-btn">SUCCESS →</button>
      </div>
      <div id="ccFeedback" role="status"></div>

    </div>
    <div id="ccResults" hidden>
      <div class="cc-card"><span class="cc-label" id="ccResultLabel"></span><h2 id="ccWinner" tabindex="-1"></h2><p id="ccSummary"></p></div>
      <h3 class="cc-label">FINAL STANDINGS</h3>
      <div id="ccRanks"></div><div class="match-highlights" id="challengeHighlights"></div>
      <button type="button" class="primary-btn" id="ccAgain">PLAY AGAIN</button>
      <button type="button" class="text-btn" id="ccChange">CHANGE PLAYERS</button>
    </div>`;
  bindClick("ccCheck",()=>{
    if(!challengeCurrentCard?.memory || challengeCardJudged || getElement("ccCheck").hidden) return;
    stopChallengeModeTimer();
    challengeModeTimeLeft=0;
    paintChallengeClock("CHECK YOUR ANSWER");
    syncChallengeControls();
    getElement("ccCheck").hidden=true;
    setText("ccTask",challengeCurrentCard.task);
  });
  bindResultSwipe();
  bindClick("ccYes",()=>judgeChallengeCard(true));
  bindClick("ccNo",()=>judgeChallengeCard(false));
  bindClick("ccAgain",startChallengeCardsMode);
  bindClick("ccChange",()=>{restoreBeatPlayers();setGameMode(players.length>1?"group":"solo");showScreen("screenPlayers");});
  bindClick("challengeHomeBtn",()=>challengeFinished?backToHome():openPause());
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
  setText("ccTask",challengeCurrentCard.task);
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
  challengeFinished=true;
  setText("ccRound","Results");
  clearTimeout(challengeAdvance);
  stopChallengeModeTimer();
  stopMusic();
  getElement("handover").hidden=true;
  getElement("ccGame").hidden=true;
  syncWake();
  getElement("ccResults").hidden=false;
  const sorted=[...players].sort((a,b)=>b.score-a.score);
  const leaders=sorted.filter(p=>p.score===sorted[0].score);
  const solo=players.length===1;
  const ranked=challengeCardIndex>0 && !solo;
  setText("ccResultLabel",ranked?(leaders.length>1?"JOINT WINNERS":"WINNER"):solo?"SOLO RESULT":"GAME ENDED");
  setText("ccWinner",ranked?leaders.map(p=>p.name).join(" & "):solo?players[0].name:"No cards judged");
  setText("ccSummary",challengeModeScore+" of "+challengeCardIndex+" bets won");
  const list=getElement("ccRanks");
  list.replaceChildren();
  sorted.forEach(player=>{
    const row=document.createElement("div");
    row.className="cc-player cc-row";
    const avatar=document.createElement("img");
    avatar.src=player.avatar;
    avatar.alt="";
    const name=document.createElement("strong");
    name.textContent=player.name;
    const points=document.createElement("b");
    points.textContent=player.score+" PTS";
    const rank=document.createElement("span");
    rank.textContent="#"+(1+sorted.findIndex(p=>p.score===player.score));
    row.append(rank,avatar,name,points);
    list.appendChild(row);
  });
  renderRecap("challengeHighlights",true);
  getElement("ccWinner").focus();
  if (challengeCardIndex) feedback("win","ccWinner");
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

      if (mode === "classic") {
        showScreen("screenClassicStart");
      } else if (mode === "swipe") {
        showScreen("screenSwipeRules");
      } else if (
        mode === "challenge" ||
        mode === "challenge-cards" ||
        mode === "challengeCards"
      ) {
        showScreen("screenChallengeRules");
      }
    });

    button.dataset.gameBound = "true";
  });
}

/* =========================================================
   GLOBAL TIMER CLEANUP
   ========================================================= */

function stopAllTimers() {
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

  bindClick("rulesContinueBtn", () => showScreen("screenClassicStart"));
  bindClick("rulesBackBtn", () => showScreen("screenClassicStart"));

  bindClick("swipeRulesContinueBtn",()=>startSwipeMode());
bindClick("swipeRulesBackBtn", () => {
  showScreen("screenWelcome");
});

bindClick("challengeRulesContinueBtn", () => {
  activePlayMode = "challenge";
  setGameMode("group");
  showScreen("screenPlayers");
  renderPlayerSetup();
});

bindClick("challengeRulesBackBtn", () => {
  activePlayMode = "classic";
  showScreen("screenWelcome");
});

bindClick("modeSoloBtn", () => {if(activePlayMode==="challenge")setGameMode("solo");});
bindClick("modeGroupBtn", () => setGameMode("group"));

  document.querySelectorAll(".player-count-btn").forEach(button => {
    if (button.dataset.countBound === "true") return;

    button.addEventListener("click", () => {
      if (gameMode !== "group") return;

      setPlayerCount(button.dataset.playerCount);
      playSound("select");
    });

    button.dataset.countBound = "true";
  });
   

  bindClick("playersContinueBtn", () => {
    if (players.length === 0) {
      showToast("ADD AT LEAST ONE PLAYER");
      return;
    }

    players.forEach((player,i)=>{player.name=player.name.trim() || "Player "+(i+1);});
    savePartyPrefs();
    if (activePlayMode === "challenge") return startChallengeCardsMode();
    if(players.length<2)return setGameMode("group");
    showScreen("screenOptions");
    createAdvancedOptions();
  });

  bindClick("playersBackBtn", () => {

    showScreen(activePlayMode === "challenge" ? "screenChallengeRules" : "screenClassicStart");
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

  bindClick("playAgainBtn", playAgain);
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
  installClassicStart();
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
  for(const id of ["rulesBackBtn","swipeRulesBackBtn","challengeRulesBackBtn","playersBackBtn","optionsBackBtn","confirmBackBtn"]){
    setText(id,"← BACK");
  }

  bindEvents();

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

  if (TOTAL_CATEGORY_CARDS !== 1200) {
    console.warn(
      "Category library check: expected 1200 cards, found " +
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