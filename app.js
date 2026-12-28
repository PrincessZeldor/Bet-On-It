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
        "Seas",
        "Cities in Spain",
        "Landmarks in London",
        "Countries where Spanish is spoken",
        "Mountain ranges",
        "Places to visit in Italy",
        "World rivers",
        "French cities",
        "National parks",
        "Countries containing the letter U",
        "Major ports",
        "Cities in Germany",
        "Island nations",
        "Countries in the Americas"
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
        "Countries crossed by a tropic or the equator"
      ],
      "Extreme": [
        "Capitals paired with their rivers",
        "Countries with their currency and capital",
        "Countries ending in A paired with a neighbour",
        "National flags described from memory",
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
        "Films featuring a wedding",
        "Animated films outside Disney",
        "Film remakes",
        "TV spin-offs",
        "Actors turned directors",
        "Films with one-word titles",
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
        "Debut albums",
        "Eurovision acts",
        "Songs named after cities",
        "Bands named after people",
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
        "Things a referee does",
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
        "Countries that play international cricket",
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
        "Grand National winners",
        "Countries that have reached a football World Cup semi-final",
        "Women's international footballers",
        "Champions League winning clubs",
        "Cricket grounds",
        "British Olympic gold medallists",
        "Sports with a world ranking system",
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
        "Pasta shapes",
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
        "Foods beginning with C",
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
        "Dishes using three different vegetables named aloud",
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
        "Parts of a plant",
        "Things that measure time",
        "Things that melt",
        "Objects with magnets",
        "Ways to travel through time in fiction",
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
        "Branches of science",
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
        "Named asteroids or comets",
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
        "Things you could use as a drum",
        "Unusual hiding places for a key",
        "Things a ghost might fear",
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
        "Things you could race down a hill",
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
        "Items in a first aid kit",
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
        "Things people label with their names",
        "Things with hidden compartments",
        "Reasons to return a parcel",
        "Things that need a password",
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
        "Chores described without using a verb ending in G",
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
        "Social media platforms",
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
        "Things people unbox",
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
        "Things people make tutorials about without being qualified",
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
        "Three-emoji descriptions of films the group guesses"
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
        "Things in a pencil case",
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
        "Famous childhood book characters",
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
        "Classic TV shows paired with their presenters",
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
        "Animals with pouches",
        "Animals that hibernate",
        "Animals with camouflage",
        "British garden birds",
        "Species of whale or dolphin",
        "Animals that change colour",
        "Animals found in the Arctic",
        "Insect species that live in colonies",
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
        "Things in a racing game",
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
        "Games with named companions",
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
        "Things in a wallet",
        "Ways to pay for things",
        "Things you can buy for a pound",
        "Reasons to ask for a refund"
      ],
      "Medium": [
        "Designer labels",
        "Supermarket chains",
        "Banks",
        "Chocolate brands",
        "Companies with red logos",
        "Coffee chains",
        "Things people insure",
        "Things people collect as investments",
        "Brands named after people",
        "Things sold in vending machines",
        "Things people buy on impulse",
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
        "Words that rhyme with cat",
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
        "Words containing CH pronounced like K",
        "Words ending in MENT",
        "Six-letter words starting with C",
        "Pairs of anagrams"
      ],
      "Extreme": [
        "Words with no A E I O or U",
        "Five-syllable words beginning with A",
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
        "New meanings for everyday abbreviations"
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
        "Things you hear in a club queue",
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
        "Things you could mistake for your coat",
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
        "New cocktails named after bad decisions and their ingredients"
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
        "Dating apps or websites",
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
        "Things you wouldn't want to overhear on speakerphone",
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
        "Sentences that work for both dating and estate agents",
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
        "Unsexy safe words",
        "Things to leave out of an honest autobiography"
      ],
      "Extreme": [
        "Double entendres involving fruit",
        "Things to say in bed and at an MOT test",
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
        "Things you do for free samples",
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
        "Things people pretend are a bargain",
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
        "Things a ghost could claim on expenses",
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
        "Things you could say at both a funeral and a roast dinner",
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
    "instruction": "Act out every cue in order.",
    "task": "Pat your pockets, search the sofa, then find the keys in your hand."
  },
  {
    "type": "🎭 Act It Out",
    "title": "BUS STOP",
    "difficulty": "Easy",
    "instruction": "Act out every cue in order.",
    "task": "Check your watch, flag down a bus, then watch it drive past."
  },
  {
    "type": "🎭 Act It Out",
    "title": "BAD WEATHER",
    "difficulty": "Easy",
    "instruction": "Act out every cue in order.",
    "task": "Open an umbrella, fight the wind, then wring out your coat."
  },
  {
    "type": "🎭 Act It Out",
    "title": "PIZZA CHEF",
    "difficulty": "Easy",
    "instruction": "Act out every cue in order.",
    "task": "Knead the dough, toss it and catch it on your head."
  },
  {
    "type": "🎭 Act It Out",
    "title": "PUPPY SCHOOL",
    "difficulty": "Easy",
    "instruction": "Act out every cue in order.",
    "task": "Call your dog, throw a ball and fetch it yourself."
  },
  {
    "type": "🎭 Act It Out",
    "title": "ROCK STAR",
    "difficulty": "Easy",
    "instruction": "Act out every cue in order.",
    "task": "Tune a guitar, play a solo and bow to the crowd."
  },
  {
    "type": "🎭 Act It Out",
    "title": "SLEEPY MORNING",
    "difficulty": "Easy",
    "instruction": "Act out every cue in order.",
    "task": "Silence an alarm, put on slippers and pour cereal."
  },
  {
    "type": "🎭 Act It Out",
    "title": "HAIR DISASTER",
    "difficulty": "Easy",
    "instruction": "Act out every cue in order.",
    "task": "Ask for a trim, inspect the result and demand a hat."
  },
  {
    "type": "🎭 Act It Out",
    "title": "BEACH DAY",
    "difficulty": "Medium",
    "instruction": "Act out every cue in order.",
    "task": "Spread a towel, step on hot sand and flee a wave."
  },
  {
    "type": "🎭 Act It Out",
    "title": "ROYAL VISIT",
    "difficulty": "Medium",
    "instruction": "Act out every cue in order.",
    "task": "Wave to a crowd, lose your crown and blame a guard."
  },
  {
    "type": "🎭 Act It Out",
    "title": "BAD SIGNAL",
    "difficulty": "Medium",
    "instruction": "Act out every cue in order.",
    "task": "Answer a call, freeze mid-sentence and reconnect in slow motion."
  },
  {
    "type": "🎭 Act It Out",
    "title": "MUSEUM GUARD",
    "difficulty": "Medium",
    "instruction": "Act out every cue in order.",
    "task": "Spot a moving statue, investigate and turn into a statue yourself."
  },
  {
    "type": "🎭 Act It Out",
    "title": "WEATHER REPORT",
    "difficulty": "Medium",
    "instruction": "Act out every cue in order.",
    "task": "Forecast sunshine, get soaked and blame the map."
  },
  {
    "type": "🎭 Act It Out",
    "title": "DETECTIVE",
    "difficulty": "Medium",
    "instruction": "Act out every cue in order.",
    "task": "Find a clue, question a suspect and accidentally confess."
  },
  {
    "type": "🎭 Act It Out",
    "title": "SPACE TOURIST",
    "difficulty": "Medium",
    "instruction": "Act out every cue in order.",
    "task": "Launch, float weightlessly and open a floating sandwich."
  },
  {
    "type": "🎭 Act It Out",
    "title": "TIME WARP",
    "difficulty": "Medium",
    "instruction": "Act out every cue in order.",
    "task": "Order lunch as a cave dweller, a knight and a robot."
  },
  {
    "type": "🎭 Act It Out",
    "title": "WRONG ROOM",
    "difficulty": "Hard",
    "instruction": "Act out every cue in order.",
    "task": "Walk into a meeting, realise your mistake and pretend to be the boss."
  },
  {
    "type": "🎭 Act It Out",
    "title": "LIFT MUSIC",
    "difficulty": "Hard",
    "instruction": "Act out every cue in order.",
    "task": "Press a button, get stuck and direct an imaginary orchestra."
  },
  {
    "type": "🎭 Act It Out",
    "title": "WILD WEST",
    "difficulty": "Hard",
    "instruction": "Act out every cue in order.",
    "task": "Enter a saloon, challenge a rival and settle it with a dance."
  },
  {
    "type": "🎭 Act It Out",
    "title": "DOUBLE AGENT",
    "difficulty": "Hard",
    "instruction": "Act out every cue in order.",
    "task": "Play both sides of a secret exchange. Use two voices and a code phrase."
  },
  {
    "type": "🎭 Act It Out",
    "title": "BAD MAGIC",
    "difficulty": "Hard",
    "instruction": "Act out every cue in order.",
    "task": "Introduce a trick, lose your assistant and turn yourself into a rabbit."
  },
  {
    "type": "🎭 Act It Out",
    "title": "SOAP OPERA",
    "difficulty": "Hard",
    "instruction": "Act out every cue in order.",
    "task": "Play twins arguing about a will. Give each twin two lines and end with a gasp."
  },
  {
    "type": "🎭 Act It Out",
    "title": "BODY SWAP",
    "difficulty": "Extreme",
    "instruction": "Act out every cue in order.",
    "task": "Act out a cat waking as a human and a human waking as a cat. Switch twice."
  },
  {
    "type": "🎭 Act It Out",
    "title": "REMOTE CONTROL",
    "difficulty": "Extreme",
    "instruction": "Act out every cue in order.",
    "task": "Act out a goal at normal speed, rewind and slow motion without speaking."
  },
  {
    "type": "🎭 Act It Out",
    "title": "THREE AGES",
    "difficulty": "Extreme",
    "instruction": "Act out every cue in order.",
    "task": "React to the same birthday gift at ages five, thirty and ninety. Never name the gift."
  },
  {
    "type": "🎤 Performance",
    "title": "LOCAL NEWS",
    "difficulty": "Easy",
    "instruction": "Put on a show. Include every requested detail.",
    "task": "Read three imaginary headlines in a newsreader voice."
  },
  {
    "type": "🎤 Performance",
    "title": "CATWALK",
    "difficulty": "Easy",
    "instruction": "Put on a show. Include every requested detail.",
    "task": "Strike four distinct poses and give each a name."
  },
  {
    "type": "🎤 Performance",
    "title": "SALES PITCH",
    "difficulty": "Easy",
    "instruction": "Put on a show. Include every requested detail.",
    "task": "Sell a sock with three invented benefits."
  },
  {
    "type": "🎤 Performance",
    "title": "DRUM SOLO",
    "difficulty": "Easy",
    "instruction": "Put on a show. Include every requested detail.",
    "task": "Tap a four-beat rhythm and repeat it three times in time."
  },
  {
    "type": "🎤 Performance",
    "title": "SPORTS DESK",
    "difficulty": "Easy",
    "instruction": "Put on a show. Include every requested detail.",
    "task": "Commentate on pouring tea for ten seconds without stopping."
  },
  {
    "type": "🎤 Performance",
    "title": "NATURE SHOW",
    "difficulty": "Easy",
    "instruction": "Put on a show. Include every requested detail.",
    "task": "Describe a chair as a wild animal. Mention its diet and habitat."
  },
  {
    "type": "🎤 Performance",
    "title": "AWARDS NIGHT",
    "difficulty": "Easy",
    "instruction": "Put on a show. Include every requested detail.",
    "task": "Give an acceptance speech thanking four kitchen objects."
  },
  {
    "type": "🎤 Performance",
    "title": "ROBOT VOICE",
    "difficulty": "Easy",
    "instruction": "Put on a show. Include every requested detail.",
    "task": "Introduce yourself in five robotic sentences."
  },
  {
    "type": "🎤 Performance",
    "title": "BEAT BOX",
    "difficulty": "Medium",
    "instruction": "Put on a show. Include every requested detail.",
    "task": "Make a bass, snare and cymbal sound. Repeat the sequence four times."
  },
  {
    "type": "🎤 Performance",
    "title": "BIG TRAILER",
    "difficulty": "Medium",
    "instruction": "Put on a show. Include every requested detail.",
    "task": "Announce a film about toast. Include a title, villain and release date."
  },
  {
    "type": "🎤 Performance",
    "title": "RADIO HOST",
    "difficulty": "Medium",
    "instruction": "Put on a show. Include every requested detail.",
    "task": "Introduce three invented bands and their imaginary singles."
  },
  {
    "type": "🎤 Performance",
    "title": "SHOE ADVERT",
    "difficulty": "Medium",
    "instruction": "Put on a show. Include every requested detail.",
    "task": "Give a shoe a brand, a slogan and a celebrity endorsement."
  },
  {
    "type": "🎤 Performance",
    "title": "TINY OPERA",
    "difficulty": "Medium",
    "instruction": "Put on a show. Include every requested detail.",
    "task": "Sing an original two-line complaint about the weather. Make the lines rhyme."
  },
  {
    "type": "🎤 Performance",
    "title": "AUCTIONEER",
    "difficulty": "Medium",
    "instruction": "Put on a show. Include every requested detail.",
    "task": "Auction a spoon. Call out six rising bids and close the sale."
  },
  {
    "type": "🎤 Performance",
    "title": "STAND-UP",
    "difficulty": "Medium",
    "instruction": "Put on a show. Include every requested detail.",
    "task": "Tell two original jokes about breakfast with a punchline each."
  },
  {
    "type": "🎤 Performance",
    "title": "POET",
    "difficulty": "Medium",
    "instruction": "Put on a show. Include every requested detail.",
    "task": "Recite four original lines about a bus. Rhyme lines two and four."
  },
  {
    "type": "🎤 Performance",
    "title": "SOUND EFFECTS",
    "difficulty": "Hard",
    "instruction": "Put on a show. Include every requested detail.",
    "task": "Tell a story about a storm with five different sound effects."
  },
  {
    "type": "🎤 Performance",
    "title": "FASHION CRITIC",
    "difficulty": "Hard",
    "instruction": "Put on a show. Include every requested detail.",
    "task": "Review three imaginary hats using a different accent or voice for each."
  },
  {
    "type": "🎤 Performance",
    "title": "COOKING SHOW",
    "difficulty": "Hard",
    "instruction": "Put on a show. Include every requested detail.",
    "task": "Explain a three-step recipe as a sports commentator. Include a foul."
  },
  {
    "type": "🎤 Performance",
    "title": "PUPPET SHOW",
    "difficulty": "Hard",
    "instruction": "Put on a show. Include every requested detail.",
    "task": "Make your hands argue for six alternating lines using two voices."
  },
  {
    "type": "🎤 Performance",
    "title": "NEWS FLASH",
    "difficulty": "Hard",
    "instruction": "Put on a show. Include every requested detail.",
    "task": "Deliver weather, sport and breaking news in ten seconds each or less."
  },
  {
    "type": "🎤 Performance",
    "title": "BUSY DAY",
    "difficulty": "Hard",
    "instruction": "Put on a show. Include every requested detail.",
    "task": "Describe a day in eight sentences that all start with the same letter."
  },
  {
    "type": "🎤 Performance",
    "title": "GENRE SWITCH",
    "difficulty": "Extreme",
    "instruction": "Put on a show. Include every requested detail.",
    "task": "Tell the same two-line story as horror, romance and comedy."
  },
  {
    "type": "🎤 Performance",
    "title": "ALPHABET HOST",
    "difficulty": "Extreme",
    "instruction": "Put on a show. Include every requested detail.",
    "task": "Introduce six imaginary guests with matching first and last initials from A to F."
  },
  {
    "type": "🎤 Performance",
    "title": "FINAL ENCORE",
    "difficulty": "Extreme",
    "instruction": "Put on a show. Include every requested detail.",
    "task": "Improvise four rhyming lines including a town, an animal and a number."
  },
  {
    "type": "🤸 Physical",
    "title": "JAZZ HANDS",
    "difficulty": "Easy",
    "instruction": "Complete the movement. Stay seated if you prefer.",
    "task": "Open and close both hands together ten times."
  },
  {
    "type": "🤸 Physical",
    "title": "CLOCK FACE",
    "difficulty": "Easy",
    "instruction": "Complete the movement. Stay seated if you prefer.",
    "task": "Point to twelve, three, six and nine on an imaginary clock twice."
  },
  {
    "type": "🤸 Physical",
    "title": "MIRROR",
    "difficulty": "Easy",
    "instruction": "Complete the movement. Stay seated if you prefer.",
    "task": "Draw five matching circles in the air with both hands."
  },
  {
    "type": "🤸 Physical",
    "title": "MARCH",
    "difficulty": "Easy",
    "instruction": "Complete the movement. Stay seated if you prefer.",
    "task": "Tap alternate knees twenty times."
  },
  {
    "type": "🤸 Physical",
    "title": "TINY WAVE",
    "difficulty": "Easy",
    "instruction": "Complete the movement. Stay seated if you prefer.",
    "task": "Ripple your fingers from thumb to little finger five times."
  },
  {
    "type": "🤸 Physical",
    "title": "CLAP TRAP",
    "difficulty": "Easy",
    "instruction": "Complete the movement. Stay seated if you prefer.",
    "task": "Clap twice then tap each shoulder once. Repeat four times."
  },
  {
    "type": "🤸 Physical",
    "title": "AIR LETTERS",
    "difficulty": "Easy",
    "instruction": "Complete the movement. Stay seated if you prefer.",
    "task": "Trace your first name twice in the air with your non-writing hand."
  },
  {
    "type": "🤸 Physical",
    "title": "THUMB WALK",
    "difficulty": "Easy",
    "instruction": "Complete the movement. Stay seated if you prefer.",
    "task": "Touch your thumb to each fingertip and back three times."
  },
  {
    "type": "🤸 Physical",
    "title": "SLOW MOTION",
    "difficulty": "Medium",
    "instruction": "Complete the movement. Stay seated if you prefer.",
    "task": "Mime lifting a heavy box for ten seconds without stopping."
  },
  {
    "type": "🤸 Physical",
    "title": "SHOULDER SHUFFLE",
    "difficulty": "Medium",
    "instruction": "Complete the movement. Stay seated if you prefer.",
    "task": "Raise alternate shoulders twelve times, keeping hands still."
  },
  {
    "type": "🤸 Physical",
    "title": "FINGER GATES",
    "difficulty": "Medium",
    "instruction": "Complete the movement. Stay seated if you prefer.",
    "task": "Swap one open hand and one fist ten times simultaneously."
  },
  {
    "type": "🤸 Physical",
    "title": "CHAIR DANCE",
    "difficulty": "Medium",
    "instruction": "Complete the movement. Stay seated if you prefer.",
    "task": "Make a four-move seated dance and perform it twice identically."
  },
  {
    "type": "🤸 Physical",
    "title": "AIR SHAPES",
    "difficulty": "Medium",
    "instruction": "Complete the movement. Stay seated if you prefer.",
    "task": "Draw a triangle, square, circle and star in the air with each hand."
  },
  {
    "type": "🤸 Physical",
    "title": "REVERSE MARCH",
    "difficulty": "Medium",
    "instruction": "Complete the movement. Stay seated if you prefer.",
    "task": "Tap left, right, right, left on your knees five times without a slip."
  },
  {
    "type": "🤸 Physical",
    "title": "BALANCE ACT",
    "difficulty": "Medium",
    "instruction": "Complete the movement. Stay seated if you prefer.",
    "task": "Balance a folded tissue or scrap of paper on your head for ten seconds."
  },
  {
    "type": "🤸 Physical",
    "title": "CROSS OVER",
    "difficulty": "Medium",
    "instruction": "Complete the movement. Stay seated if you prefer.",
    "task": "Touch opposite shoulders, then opposite knees. Repeat five times."
  },
  {
    "type": "🤸 Physical",
    "title": "DRUM LESSON",
    "difficulty": "Hard",
    "instruction": "Complete the movement. Stay seated if you prefer.",
    "task": "Tap left twice and right three times for five clean cycles."
  },
  {
    "type": "🤸 Physical",
    "title": "THUMBS UP",
    "difficulty": "Hard",
    "instruction": "Complete the movement. Stay seated if you prefer.",
    "task": "Point with one hand and give a thumbs up with the other. Swap eight times."
  },
  {
    "type": "🤸 Physical",
    "title": "INVISIBLE PIANO",
    "difficulty": "Hard",
    "instruction": "Complete the movement. Stay seated if you prefer.",
    "task": "Tap fingers in order from little finger to thumb with both hands five times."
  },
  {
    "type": "🤸 Physical",
    "title": "TWO JOBS",
    "difficulty": "Hard",
    "instruction": "Complete the movement. Stay seated if you prefer.",
    "task": "Pat your head and rub your tummy simultaneously for ten seconds."
  },
  {
    "type": "🤸 Physical",
    "title": "SWITCH SIDES",
    "difficulty": "Hard",
    "instruction": "Complete the movement. Stay seated if you prefer.",
    "task": "Draw clockwise circles with one hand and anticlockwise with the other for ten seconds."
  },
  {
    "type": "🤸 Physical",
    "title": "SILENT BEAT",
    "difficulty": "Hard",
    "instruction": "Complete the movement. Stay seated if you prefer.",
    "task": "Tap knees twice, clap, snap or mime a snap, then cross arms. Repeat five times."
  },
  {
    "type": "🤸 Physical",
    "title": "SPLIT SCREEN",
    "difficulty": "Extreme",
    "instruction": "Complete the movement. Stay seated if you prefer.",
    "task": "Draw squares with one hand and circles with the other for ten seconds."
  },
  {
    "type": "🤸 Physical",
    "title": "CO-ORDINATION",
    "difficulty": "Extreme",
    "instruction": "Complete the movement. Stay seated if you prefer.",
    "task": "Tap three times with your left hand for every two right-hand taps. Do four even cycles."
  },
  {
    "type": "🤸 Physical",
    "title": "FINGER MATHS",
    "difficulty": "Extreme",
    "instruction": "Complete the movement. Stay seated if you prefer.",
    "task": "Show one to five on one hand and five to one on the other simultaneously, then reverse twice."
  },
  {
    "type": "🧠 Memory",
    "title": "MARKET BAG",
    "difficulty": "Easy",
    "instruction": "Study the list before pressing Start. Recall it aloud in order while it is hidden.",
    "task": "Pear, bread, milk, beans",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "PAINT BOX",
    "difficulty": "Easy",
    "instruction": "Study the list before pressing Start. Recall it aloud in order while it is hidden.",
    "task": "Red, blue, gold, green, pink",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "ON THE ROAD",
    "difficulty": "Easy",
    "instruction": "Study the list before pressing Start. Recall it aloud in order while it is hidden.",
    "task": "Bus, van, bike, tram, train",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "KITTEN TRAIL",
    "difficulty": "Easy",
    "instruction": "Study the list before pressing Start. Recall it aloud in order while it is hidden.",
    "task": "Tail, paw, ear, nose, whiskers",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "CAFÉ ORDER",
    "difficulty": "Easy",
    "instruction": "Study the list before pressing Start. Recall it aloud in order while it is hidden.",
    "task": "Tea, cake, juice, toast, jam",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "LOST PROPERTY",
    "difficulty": "Easy",
    "instruction": "Study the list before pressing Start. Recall it aloud in order while it is hidden.",
    "task": "Hat, scarf, keys, phone, glove",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "DEEP SEA",
    "difficulty": "Easy",
    "instruction": "Study the list before pressing Start. Recall it aloud in order while it is hidden.",
    "task": "Crab, seal, squid, whale, shark",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "SECRET CODE",
    "difficulty": "Easy",
    "instruction": "Study the list before pressing Start. Recall it aloud in order while it is hidden.",
    "task": "Seven, two, nine, four, six, one",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "HOLIDAY",
    "difficulty": "Medium",
    "instruction": "Study the list before pressing Start. Recall it aloud in order while it is hidden.",
    "task": "Sun, plane, pool, towel, book, sand",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "DRUM KIT",
    "difficulty": "Medium",
    "instruction": "Study the list before pressing Start. Recall it aloud in order while it is hidden.",
    "task": "Clap, tap, tap, clap, snap, clap",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "PACKING LIST",
    "difficulty": "Medium",
    "instruction": "Study the list before pressing Start. Recall it aloud in order while it is hidden.",
    "task": "Map, tent, torch, rope, mug, boots",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "WEATHER VANE",
    "difficulty": "Medium",
    "instruction": "Study the list before pressing Start. Recall it aloud in order while it is hidden.",
    "task": "East, north, west, north, south, east",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "ZOO RUN",
    "difficulty": "Medium",
    "instruction": "Study the list before pressing Start. Recall it aloud in order while it is hidden.",
    "task": "Panda, snake, tiger, owl, frog, goat",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "TOY BOX",
    "difficulty": "Medium",
    "instruction": "Study the list before pressing Start. Recall it aloud in order while it is hidden.",
    "task": "Kite, doll, brick, car, ball, bear",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "GARDEN PATH",
    "difficulty": "Medium",
    "instruction": "Study the list before pressing Start. Recall it aloud in order while it is hidden.",
    "task": "Rose, leaf, bee, pond, seed, gate, tree",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "TIME MACHINE",
    "difficulty": "Medium",
    "instruction": "Study the list before pressing Start. Recall it aloud in order while it is hidden.",
    "task": "March, June, May, July, April, August, January",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "ACROSS TOWN",
    "difficulty": "Hard",
    "instruction": "Study the list before pressing Start. Recall it aloud in order while it is hidden.",
    "task": "Shop, park, bank, pub, school, bridge, station",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "MIX UP",
    "difficulty": "Hard",
    "instruction": "Study the list before pressing Start. Recall it aloud in order while it is hidden.",
    "task": "Star, five, ice, fork, blue, drum, cake",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "ODD NUMBERS",
    "difficulty": "Hard",
    "instruction": "Study the list before pressing Start. Recall it aloud in order while it is hidden.",
    "task": "Nine, three, five, one, seven, three, nine, five",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "ANIMAL PARADE",
    "difficulty": "Hard",
    "instruction": "Study the list before pressing Start. Recall it aloud in order while it is hidden.",
    "task": "Dog, bat, hen, fox, cat, ant, pig, rat",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "POSTCODE",
    "difficulty": "Hard",
    "instruction": "Study the list before pressing Start. Recall it aloud in order while it is hidden.",
    "task": "K, four, P, two, B, eight, J, six",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "WORD CHAIN",
    "difficulty": "Hard",
    "instruction": "Study the list before pressing Start. Recall it aloud in order while it is hidden.",
    "task": "Moon, nail, lamp, pie, egg, gum, milk, key, yak",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "RAINBOW REMIX",
    "difficulty": "Extreme",
    "instruction": "Study the list before pressing Start. Recall it aloud in order while it is hidden.",
    "task": "Blue, red, pink, gold, red, green, pink, blue, gold",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "TICKET NUMBER",
    "difficulty": "Extreme",
    "instruction": "Study the list before pressing Start. Recall it aloud in order while it is hidden.",
    "task": "Six, one, nine, zero, two, seven, five, zero, three, eight",
    "memory": true
  },
  {
    "type": "🧠 Memory",
    "title": "TEN TINY THINGS",
    "difficulty": "Extreme",
    "instruction": "Study the list before pressing Start. Recall it aloud in order while it is hidden.",
    "task": "Pin, pea, coin, seed, bead, nail, ring, crumb, ant, dot",
    "memory": true
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "BLUE BOOTS",
    "difficulty": "Easy",
    "instruction": "Say the phrase clearly without a slip. Restart the count after any mistake.",
    "task": "Say “Blue boots bounce” 3 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "BIG BUGS",
    "difficulty": "Easy",
    "instruction": "Say the phrase clearly without a slip. Restart the count after any mistake.",
    "task": "Say “Big bugs bring buns” 3 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "GREEN GRAPES",
    "difficulty": "Easy",
    "instruction": "Say the phrase clearly without a slip. Restart the count after any mistake.",
    "task": "Say “Greta grabs green grapes” 3 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "TEDDY TIME",
    "difficulty": "Easy",
    "instruction": "Say the phrase clearly without a slip. Restart the count after any mistake.",
    "task": "Say “Ten tiny teddies tap” 3 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "MOON MOUSE",
    "difficulty": "Easy",
    "instruction": "Say the phrase clearly without a slip. Restart the count after any mistake.",
    "task": "Say “Merry mice make music” 3 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "FISH FINGERS",
    "difficulty": "Easy",
    "instruction": "Say the phrase clearly without a slip. Restart the count after any mistake.",
    "task": "Say “Five fish flip fast” 3 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "PINK PEAS",
    "difficulty": "Easy",
    "instruction": "Say the phrase clearly without a slip. Restart the count after any mistake.",
    "task": "Say “Penny picks pink peas” 3 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "COLD COCOA",
    "difficulty": "Easy",
    "instruction": "Say the phrase clearly without a slip. Restart the count after any mistake.",
    "task": "Say “Cold cocoa cools quickly” 3 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "TOAST TIME",
    "difficulty": "Medium",
    "instruction": "Say the phrase clearly without a slip. Restart the count after any mistake.",
    "task": "Say “Twelve tall toasters toast twice” 4 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "SWEET SHOP",
    "difficulty": "Medium",
    "instruction": "Say the phrase clearly without a slip. Restart the count after any mistake.",
    "task": "Say “Six sweet shops sell sherbet” 4 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "CHEF'S CHOICE",
    "difficulty": "Medium",
    "instruction": "Say the phrase clearly without a slip. Restart the count after any mistake.",
    "task": "Say “Cheerful chefs chop cheap cheese” 4 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "SILVER SPOONS",
    "difficulty": "Medium",
    "instruction": "Say the phrase clearly without a slip. Restart the count after any mistake.",
    "task": "Say “Seven silver spoons spin slowly” 4 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "RAIN RACE",
    "difficulty": "Medium",
    "instruction": "Say the phrase clearly without a slip. Restart the count after any mistake.",
    "task": "Say “Round red racing robots roll” 4 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "GLOSSY GLASS",
    "difficulty": "Medium",
    "instruction": "Say the phrase clearly without a slip. Restart the count after any mistake.",
    "task": "Say “Grace glues glossy green glass” 4 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "POCKET PANDA",
    "difficulty": "Medium",
    "instruction": "Say the phrase clearly without a slip. Restart the count after any mistake.",
    "task": "Say “Pocket pandas pack purple parcels” 4 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "SHY SHEEP",
    "difficulty": "Medium",
    "instruction": "Say the phrase clearly without a slip. Restart the count after any mistake.",
    "task": "Say “Shy sheep share shiny shoes” 4 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "TRICKY TRAIN",
    "difficulty": "Hard",
    "instruction": "Say the phrase clearly without a slip. Restart the count after any mistake.",
    "task": "Say “Three tricky trains trade tracks” 5 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "FRESH FRUIT",
    "difficulty": "Hard",
    "instruction": "Say the phrase clearly without a slip. Restart the count after any mistake.",
    "task": "Say “Fred fries fresh fruit fritters” 5 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "SKATE SCHOOL",
    "difficulty": "Hard",
    "instruction": "Say the phrase clearly without a slip. Restart the count after any mistake.",
    "task": "Say “Six sleek skaters skip school” 5 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "LORRY LANE",
    "difficulty": "Hard",
    "instruction": "Say the phrase clearly without a slip. Restart the count after any mistake.",
    "task": "Say “Little Larry loads long lilac lorries” 5 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "CLAM CLUB",
    "difficulty": "Hard",
    "instruction": "Say the phrase clearly without a slip. Restart the count after any mistake.",
    "task": "Say “Clumsy Clive cleans cloudy clam shells” 5 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "SAUCE SWAP",
    "difficulty": "Hard",
    "instruction": "Say the phrase clearly without a slip. Restart the count after any mistake.",
    "task": "Say “Six chefs switch sweet chilli sauces” 5 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "CLOCK SHOP",
    "difficulty": "Extreme",
    "instruction": "Say the phrase clearly without a slip. Restart the count after any mistake.",
    "task": "Say “Ticking clocks click quickly in crowded kitchens” 6 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "CRISP CRUST",
    "difficulty": "Extreme",
    "instruction": "Say the phrase clearly without a slip. Restart the count after any mistake.",
    "task": "Say “Chris crunches crisp crusts whilst crossing crooked streets” 6 times in a row."
  },
  {
    "type": "🗣️ Tongue Twisters",
    "title": "THISTLE THIEF",
    "difficulty": "Extreme",
    "instruction": "Say the phrase clearly without a slip. Restart the count after any mistake.",
    "task": "Say “Three thirsty thrushes threaded thirty thin thistles” 6 times in a row."
  },
  {
    "type": "🤐 No Words",
    "title": "MORNING ROUTINE",
    "difficulty": "Easy",
    "instruction": "Mime every action in order without speaking or making sound effects.",
    "task": "Brush your teeth, rinse and smile."
  },
  {
    "type": "🤐 No Words",
    "title": "BIG CATCH",
    "difficulty": "Easy",
    "instruction": "Mime every action in order without speaking or making sound effects.",
    "task": "Cast a fishing line, reel it in and measure the fish."
  },
  {
    "type": "🤐 No Words",
    "title": "SNOW DAY",
    "difficulty": "Easy",
    "instruction": "Mime every action in order without speaking or making sound effects.",
    "task": "Roll two snowballs, stack them and add a carrot nose."
  },
  {
    "type": "🤐 No Words",
    "title": "BIRTHDAY",
    "difficulty": "Easy",
    "instruction": "Mime every action in order without speaking or making sound effects.",
    "task": "Light candles, blow them out and cut a slice."
  },
  {
    "type": "🤐 No Words",
    "title": "TAXI",
    "difficulty": "Easy",
    "instruction": "Mime every action in order without speaking or making sound effects.",
    "task": "Hail a cab, buckle up and pay."
  },
  {
    "type": "🤐 No Words",
    "title": "PANCAKES",
    "difficulty": "Easy",
    "instruction": "Mime every action in order without speaking or making sound effects.",
    "task": "Whisk batter, pour it out and flip a pancake."
  },
  {
    "type": "🤐 No Words",
    "title": "PHONE CALL",
    "difficulty": "Easy",
    "instruction": "Mime every action in order without speaking or making sound effects.",
    "task": "Dial a number, listen and hang up in shock."
  },
  {
    "type": "🤐 No Words",
    "title": "PHOTOGRAPHER",
    "difficulty": "Easy",
    "instruction": "Mime every action in order without speaking or making sound effects.",
    "task": "Adjust a lens, take a photo and admire it."
  },
  {
    "type": "🤐 No Words",
    "title": "BOWLING",
    "difficulty": "Medium",
    "instruction": "Mime every action in order without speaking or making sound effects.",
    "task": "Pick a ball, roll it and celebrate a strike."
  },
  {
    "type": "🤐 No Words",
    "title": "PRESENT",
    "difficulty": "Medium",
    "instruction": "Mime every action in order without speaking or making sound effects.",
    "task": "Wrap a box, tie a bow, then open it and look disappointed."
  },
  {
    "type": "🤐 No Words",
    "title": "RAIN DANCE",
    "difficulty": "Medium",
    "instruction": "Mime every action in order without speaking or making sound effects.",
    "task": "Feel raindrops, pull on boots, jump in puddles with your fingers and dry off."
  },
  {
    "type": "🤐 No Words",
    "title": "WINDOW CLEANER",
    "difficulty": "Medium",
    "instruction": "Mime every action in order without speaking or making sound effects.",
    "task": "Climb an imaginary ladder with your hands, spray, wipe and spot a missed patch."
  },
  {
    "type": "🤐 No Words",
    "title": "CINEMA TRIP",
    "difficulty": "Medium",
    "instruction": "Mime every action in order without speaking or making sound effects.",
    "task": "Buy a ticket, find a seat, eat popcorn and jump at a scare."
  },
  {
    "type": "🤐 No Words",
    "title": "CAMPING",
    "difficulty": "Medium",
    "instruction": "Mime every action in order without speaking or making sound effects.",
    "task": "Pitch a tent, build a fire, toast a marshmallow and swat a fly."
  },
  {
    "type": "🤐 No Words",
    "title": "BIG SHOP",
    "difficulty": "Medium",
    "instruction": "Mime every action in order without speaking or making sound effects.",
    "task": "Push a trolley, pick fruit, scan it and drop a bag."
  },
  {
    "type": "🤐 No Words",
    "title": "BAKERY",
    "difficulty": "Medium",
    "instruction": "Mime every action in order without speaking or making sound effects.",
    "task": "Roll dough, cut shapes, bake biscuits and burn your fingers on an imaginary tray."
  },
  {
    "type": "🤐 No Words",
    "title": "ZOO KEEPER",
    "difficulty": "Hard",
    "instruction": "Mime every action in order without speaking or making sound effects.",
    "task": "Unlock a cage, feed a lion, lose the key and wave for help."
  },
  {
    "type": "🤐 No Words",
    "title": "INVISIBLE WALL",
    "difficulty": "Hard",
    "instruction": "Mime every action in order without speaking or making sound effects.",
    "task": "Find a wall, trace its edges, spot a door and walk through it with your fingers."
  },
  {
    "type": "🤐 No Words",
    "title": "DOG WALKER",
    "difficulty": "Hard",
    "instruction": "Mime every action in order without speaking or making sound effects.",
    "task": "Fit a lead, get pulled, chase a squirrel and untangle the lead."
  },
  {
    "type": "🤐 No Words",
    "title": "UNDERWATER",
    "difficulty": "Hard",
    "instruction": "Mime every action in order without speaking or making sound effects.",
    "task": "Fit goggles, swim with your arms, see a shark and hide in a cave."
  },
  {
    "type": "🤐 No Words",
    "title": "STRING PUPPET",
    "difficulty": "Hard",
    "instruction": "Mime every action in order without speaking or making sound effects.",
    "task": "Move one wrist, then both elbows, then your head as if pulled by strings. Drop all three."
  },
  {
    "type": "🤐 No Words",
    "title": "ROBOT REPAIR",
    "difficulty": "Hard",
    "instruction": "Mime every action in order without speaking or making sound effects.",
    "task": "Break down, open your control panel, swap a battery, restart and malfunction again."
  },
  {
    "type": "🤐 No Words",
    "title": "THIEF",
    "difficulty": "Extreme",
    "instruction": "Mime every action in order without speaking or making sound effects.",
    "task": "Tiptoe with your fingers, crack a safe, grab a diamond, hear an alarm and escape."
  },
  {
    "type": "🤐 No Words",
    "title": "TRAIN JOURNEY",
    "difficulty": "Extreme",
    "instruction": "Mime every action in order without speaking or making sound effects.",
    "task": "Buy a ticket, miss a train, catch another, fall asleep and wake up at the wrong stop."
  },
  {
    "type": "🤐 No Words",
    "title": "TINY DRAMA",
    "difficulty": "Extreme",
    "instruction": "Mime every action in order without speaking or making sound effects.",
    "task": "Use two fingers as rivals. Have them race, collide, argue, make up and cross the line together."
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "SILLY FACE",
    "difficulty": "Easy",
    "instruction": "Get another player to laugh using the prompt. No touching.",
    "task": "Pull three silly faces.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "OPERA CAT",
    "difficulty": "Easy",
    "instruction": "Get another player to laugh using the prompt. No touching.",
    "task": "Meow like an opera singer.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "UNHAPPY POTATO",
    "difficulty": "Easy",
    "instruction": "Get another player to laugh using the prompt. No touching.",
    "task": "Complain about being turned into chips as a potato.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "BABY BOSS",
    "difficulty": "Easy",
    "instruction": "Get another player to laugh using the prompt. No touching.",
    "task": "Fire someone in a baby voice.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "PIGEON WALK",
    "difficulty": "Easy",
    "instruction": "Get another player to laugh using the prompt. No touching.",
    "task": "Imitate a pigeon trying to look important.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "SLOW SNEEZE",
    "difficulty": "Easy",
    "instruction": "Get another player to laugh using the prompt. No touching.",
    "task": "Mime the longest sneeze imaginable.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "MAGIC MIRROR",
    "difficulty": "Easy",
    "instruction": "Get another player to laugh using the prompt. No touching.",
    "task": "Give your reflection a ridiculous compliment.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "CHICKEN NEWS",
    "difficulty": "Easy",
    "instruction": "Get another player to laugh using the prompt. No touching.",
    "task": "Report breaking news using only chicken noises.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "BAD BARBER",
    "difficulty": "Medium",
    "instruction": "Get another player to laugh using the prompt. No touching.",
    "task": "Explain why you gave a customer one eyebrow.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "SQUEAKY VILLAIN",
    "difficulty": "Medium",
    "instruction": "Get another player to laugh using the prompt. No touching.",
    "task": "Threaten to steal the world's biscuits in a squeaky voice.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "ANGRY SOCK",
    "difficulty": "Medium",
    "instruction": "Get another player to laugh using the prompt. No touching.",
    "task": "Tell a washing machine why you want your partner back.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "DATING PROFILE",
    "difficulty": "Medium",
    "instruction": "Get another player to laugh using the prompt. No touching.",
    "task": "Read out a dating profile for a confused garden gnome.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "TOILET AWARD",
    "difficulty": "Medium",
    "instruction": "Get another player to laugh using the prompt. No touching.",
    "task": "Thank the academy for naming you best toilet roll.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "BAD TOUR",
    "difficulty": "Medium",
    "instruction": "Get another player to laugh using the prompt. No touching.",
    "task": "Give a dramatic guided tour of your elbow.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "COURT CASE",
    "difficulty": "Medium",
    "instruction": "Get another player to laugh using the prompt. No touching.",
    "task": "Defend a banana accused of making someone slip.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "GHOST INTERVIEW",
    "difficulty": "Medium",
    "instruction": "Get another player to laugh using the prompt. No touching.",
    "task": "Interview a ghost who is terrified of people. Play both parts.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "ROYAL BURP",
    "difficulty": "Hard",
    "instruction": "Get another player to laugh using the prompt. No touching.",
    "task": "Issue a royal apology for a burp without mentioning the burp.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "TRAFFIC JAM",
    "difficulty": "Hard",
    "instruction": "Get another player to laugh using the prompt. No touching.",
    "task": "Act out two snails arguing about speeding.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "WEATHER FAIL",
    "difficulty": "Hard",
    "instruction": "Get another player to laugh using the prompt. No touching.",
    "task": "Give a serious weather forecast about flying trousers.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "SHOE FUNERAL",
    "difficulty": "Hard",
    "instruction": "Get another player to laugh using the prompt. No touching.",
    "task": "Deliver a heartfelt farewell to one smelly trainer.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "ALIEN HANDBOOK",
    "difficulty": "Hard",
    "instruction": "Get another player to laugh using the prompt. No touching.",
    "task": "Explain a fork like an alien who has only seen a comb.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "CHEESE ROMANCE",
    "difficulty": "Hard",
    "instruction": "Get another player to laugh using the prompt. No touching.",
    "task": "Propose to a block of cheese using two dairy puns.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "BAD TRANSLATOR",
    "difficulty": "Extreme",
    "instruction": "Get another player to laugh using the prompt. No touching.",
    "task": "Translate your own nonsense speech twice with a straight face.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "SILENT STAND-UP",
    "difficulty": "Extreme",
    "instruction": "Get another player to laugh using the prompt. No touching.",
    "task": "Tell a joke using only your eyebrows and hands.",
    "groupOnly": true
  },
  {
    "type": "😂 Make Me Laugh",
    "title": "NO GIGGLES",
    "difficulty": "Extreme",
    "instruction": "Get another player to laugh using the prompt. No touching.",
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
    "task": "Give five different words that rhyme with sun."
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
    "task": "Give six words containing a double letter and spell each pair."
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
    "task": "Give an animal for each letter from A to G in order."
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
    "task": "Name six countries, their capitals and a language spoken in each."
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
      musicEnabled,sfxEnabled,rememberGroup,hapticOn,motionOn,
      names:rememberGroup?(quickClassicSnapshot?.players||players).map(p=>p.name.trim().slice(0,20)):[]
    }));
  } catch { /* Private browsing can disable device storage. */ }
}
function restorePartyPrefs(){
  try {
    const saved=JSON.parse(localStorage.getItem(partyPrefsKey));
    if(!saved) return;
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
    window.Sound?.setMusic?.(musicEnabled);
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
    challenge:`<g transform="rotate(-16 43 57)"><path d="M8 19q32 12 66 0v27q0 36-33 46Q8 82 8 46z" fill="#a67bff"/>
      <path d="M18 39l16 6q-13 10-16-6m28 6 16-6q-4 16-16 6M24 69q16-22 33 0-16-7-33 0" fill="#331958"/></g>
      <g transform="rotate(12 77 69)"><path d="M42 35q33 13 67 0v27q0 36-33 46-34-10-34-46z" fill="url(#pchallenge)"/>
      <path d="M51 65q8-18 19-3l-19 3m30-3q10-15 19 3l-19-3M57 74q19 9 38 0-19 35-38 0" fill="#351652"/></g>`
  };
  const stops={classic:["#fff6ac","#ffca32","#ed8a12"],swipe:["#e5ffff","#6de8ff","#2bafff"],challenge:["#fff3ff","#e3baff","#bc71ff"]}[mode];
  return `<svg class="party-art" aria-hidden="true" viewBox="0 0 120 120"><defs><linearGradient id="p${mode}" x2="1" y2=".65">${stops.map((c,i)=>'<stop offset="'+i/2+'" stop-color="'+c+'"/>').join("")}</linearGradient></defs>
    <path fill="currentColor" d="m20 4 2 6 6 2-6 2-2 6-2-6-6-2 6-2zm82 74 3 8 8 3-8 3-3 8-3-8-8-3 8-3zM15 81l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>
    <g transform="rotate(9 60 60)">${art[mode]}</g></svg>`;
}
const partyModes=[
  ["classic","Classic","1–12 players","Outbid your friends. Prove you can deliver."],
  ["swipe","Quickfire","No setup","Reveal a card. Race the clock. Swipe."],
  ["challenge","Challenges","1–12 players","Act, perform and take turns under pressure."]
];
function partyMarkup(){
  return `<div id="partyHome">
  <div class="party-top"><span>ONE PHONE · 1–12 PLAYERS</span>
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
  <div class="party-version">BET ON IT! · v2.0.6</div>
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
    <p id="partyCount" role="status"></p><div id="partyList"></div><button id="partyMore" type="button">Show more</button>`;
  const pack=getElement("partyPack"),level=getElement("partyLevel"),search=getElement("partySearch"),
    adult=getElement("partyAdult"),list=getElement("partyList"),more=getElement("partyMore");
  let rows=[],shown=0;
  function page(){
    for(const c of rows.slice(shown,shown+20)){
      const row=document.createElement("article"),title=document.createElement("small");
      title.textContent=(c.type||c.theme)+" · "+c.difficulty;
      title.style.color=LEVEL_COLOURS[c.difficulty];
      row.append(title,c.task?c.title+" — "+c.instruction+" "+c.task:c.category);
      list.appendChild(row);
      shown++;
    }
    more.hidden=shown>=rows.length;
  }
  function filter(){
    const q=search.value.trim().toLowerCase();
    rows=[...(adult.checked?THEMES:CATEGORIES).flatMap(p=>ALL_CATEGORIES[p.name]),...CHALLENGE_CARDS]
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
    content.innerHTML=`<h3>Classic</h3><p>Quick Start defaults to first to 5. Choose 5, 10, 20 or Endless in either setup. Tied leaders play a 15-second tiebreak each. Custom Game lets you set names, avatars, themes and timing.</p><p>Pick a difficulty. Bid aloud on how many answers you can give. The highest bidder takes the phone or hands it to a judge. Select their name, enter the winning bid and press BET ON IT! The timer starts after 3, 2, 1. Tap each distinct answer. A hit earns 2 points and a miss costs 1. Beat the bid by five for one extra point. Specials can change the stakes. Custom Game also offers manual scoring.</p>
      <p>Try it with animals. If you bid eight, can you name eight different animals before time runs out?</p>
      <h3>Quickfire</h3><p>Tap to reveal. Start the timer when ready. End it early or swipe either way to move on at any time. No player setup or automatic scoring.</p>
      <h3>Challenges</h3><p>Take turns in order. Read the task and start the timer. Completed earns one point. Either result passes play to the next person.</p>
      <h3>Special cards</h3><p>In Classic and Quickfire a surprise rule can appear. Follow the banner for that turn. In solo play set your own target.</p>`;
  }
  if(which==="settings"){
    content.innerHTML=`<label>Music <input type="checkbox" id="partyMusic"></label>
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
body:has(#screenWelcome.active) .audio-bar {display:none}
#screenWelcome #partyHome {--u:clamp(11px,1.72svh,18px);font:500 15px/1.32 Arial,sans-serif;color:#f8fbff;max-width:480px;margin:auto;text-align:left}
#partyHome button {display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:44px;background:none;border:none;padding:0;color:inherit;transition:filter .16s,transform .16s}
#partyHome button:hover {filter:brightness(1.16)}
#partyHome button:active {transform:scale(.98)}
#partyHome .party-top,#partyHome .party-bar {display:flex;align-items:center;gap:8px}
#partyHome .party-top span {margin-right:auto;letter-spacing:1.5px;color:#c2cff4;font:bold 10px Arial}
#partyHome .party-top button,#partyHome .party-bar button {width:44px;color:#dce6ff;background:#192444;border:1px solid #3c4a70;border-radius:50%}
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
#partyHome .party-mode[data-game-mode=swipe] {--tint:#70e8ff;--a:#0f3a72;--b:#126cb7;--rim:#196a9e}
#partyHome .party-mode[data-game-mode=challenge] {--tint:#e6b1ff;--a:#391f67;--b:#7437ba;--rim:#744399}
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
  gameMode=quickClassicCount===1?"solo":"group";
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
  if(!Number.isInteger(n)||n<1||n>12)return;
  quickClassicCount=n;
  for(let i=1;i<=12;i++)getElement("quickCount"+i).setAttribute("aria-pressed",String(i===n));
  setText("quickLaunch",n===1?"START SOLO →":"START WITH "+n+" PLAYERS →");
}

function classicStartMarkup(){
  return `<div class="start-nav">
    <button type="button" id="classicMenu">← Menu</button>
    <button type="button" id="classicGuide">How to play ${partyIcon("guide")}</button>
  </div>
  <header><small>BET ON IT!</small><h1>CLASSIC</h1></header>
  <section class="quick-setup" aria-labelledby="quickTitle">
    <h2 id="quickTitle"><span aria-hidden="true">ϟ</span> Quick Start</h2>
    <p>Choose how many are playing. We'll handle names and avatars.</p>
    <div class="quick-counts" role="group" aria-label="Number of players">
      ${Array.from({length:12},(_,i)=>'<button type="button" id="quickCount'+(i+1)+'" aria-label="'+(i===0?'Solo':(i+1)+' players')+'">'+(i+1)+'</button>').join("")}
    </div>
    ${lengthChoice("quick")}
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
  for(let i=1;i<=12;i++)bindClick("quickCount"+i,()=>{paintQuickCount(i);playSound("select");});
  connectGoal("quick");
  paintQuickCount(quickClassicCount);
  bindClick("classicMenu",()=>showScreen("screenWelcome"));
  bindClick("classicGuide",()=>showScreen("screenRules"));
  setText("rulesContinueBtn","CHOOSE GAME →");
  bindClick("quickLaunch",startQuickClassic);
  bindClick("customLaunch",()=>{
    activePlayMode="classic";
    playSound("select");
    setGameMode(gameMode);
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
  const rules=getElement("screenRules");
  if(rules)rules.innerHTML=`
    <div class="screen-heading"><span class="eyebrow">HOW TO PLAY</span><h1>CLASSIC</h1></div>
    <div class="bid-guide">
    <h3>01 · Bid aloud</h3><p>Choose a difficulty. How many different answers can you give before time runs out? Take turns raising the bid until nobody goes higher. Solo players set their own target.</p>
    <h3>02 · Call their bluff</h3><p>Pick the winning player and enter their bid. A special card may change the rules. Follow its banner first.</p>
    <h3>03 · BET ON IT!</h3><p>Give the phone to the judge. Press the gold button for a three-second countdown. Count each valid answer once.</p>
    <h3>04 · Score the round</h3><p>Tap each valid answer. Undo mistakes or correct the result before moving on. Hit +2, miss −1. Keep going for five extra answers to earn +1. Double Down hits earn 4. High Stakes misses cost 2. The banner explains exceptions. Custom Game also offers manual entry.</p><h3>05 · Win the game</h3><p>Reach or pass 5, 10 or 20 points, or choose Endless and finish whenever you like. Tied leaders get 15 seconds each. Most answers wins. Only players still tied for first go again.</p></div>
    <div class="screen-actions"><button type="button" id="rulesContinueBtn" class="primary-btn">CHOOSE GAME →</button>
    <button type="button" id="rulesBackBtn" class="text-btn">← BACK</button></div>`;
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
  const stage=getElement("bidStage");
  if(stage.open)stage.close();
}

function launchCallout(index,target){
  const stage=getElement("bidStage");
  const run={card:currentCard,timeout:null};
  classicCallout=run;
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

function roundAward(target,count,id,forbidden=false){
  if(id==="ban" && forbidden)return {points:0,reason:"FORBIDDEN WORD",hit:false};
  if(count<target){
    const points=id==="stakes"?-2:["reverse","lock"].includes(id)?0:-1;
    return {points,reason:(target-count===1?"ONE":target-count)+" SHORT!",hit:false};
  }
  const bonus=count>=target+5;
  return {points:(id==="double"?4:2)+(bonus?1:0),reason:bonus?"BONUS EARNED!":"TARGET HIT!",hit:true};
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
    setText("scoringHint",manualClassic?"Enter your own points. Special cards still apply their original rules.":"Tap each valid answer. Hit +2, miss −1, five extra +1. Special rules appear before play.");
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
  const round=liveRound={target:promisedAnswers,count:0,id:classicSpecial?.id,forbidden:false,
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
    <details><summary>Correct the count</summary><div class="judge-actions">
      <button type="button" id="correctDown">−1 answer</button>
      <button type="button" id="correctUp">+1 answer</button></div>
      ${r.id==="ban"?'<button type="button" id="correctWord"></button>':""}
    </details></div>`;
  setText("resultName",r.player.name);
  function apply(delta=0,toggle=false){
    if(liveRound!==r||!r.closed)return;
    r.count=Math.max(0,r.count+delta);
    if(toggle)r.forbidden=!r.forbidden;
    const result=roundAward(r.target,r.count,r.id,r.forbidden);
    r.player.score=r.base+result.points;
    setText("resultOutcome",result.reason);
    setText("resultAnswers",r.count+" valid · Target "+r.target);
    setText("resultPoints",signedScore(result.points)+(Math.abs(result.points)===1?" POINT":" POINTS"));
    setText("resultTotal","Total · "+r.player.score);
    getElement("resultPoints").style.color=result.hit?"#6aefbd":"#ff9aab";
    setButtonDisabled("correctDown",!r.count);
    if(r.id==="ban")setText("correctWord",r.forbidden?"Undo forbidden word":"Mark forbidden word");
    renderScoreboard();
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
  if(matchEnded||tieRun)return;
  feedback(result.hit?"reveal":"miss","resultPoints");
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
let quickGoal=5, customGoal=10, matchGoal=0;
let matchEnded=false, endingEarly=false, reviewingWin=false;
let tieRun=null;
const matchLengths=[[5,"Quick"],[10,"Party"],[20,"Championship"],[0,"Endless"]];
function goalLabel(n){return n?"First to "+n:"Endless";}
function lengthChoice(mode){
  const n=mode==="quick"?quickGoal:customGoal;
  return `<div class="goal-choice"><label for="${mode}Goal">GAME LENGTH</label>
    <select id="${mode}Goal">${matchLengths.map(([v,name])=>'<option value="'+v+'" '+(v===n?'selected':'')+'>'+name+' · '+(v?'First to '+v:'Finish any time')+'</option>').join("")}</select></div>`;
}
function connectGoal(mode){
  const field=getElement(mode+"Goal");
  field.value=String(mode==="quick"?quickGoal:customGoal);
  field.onchange=()=>{
    const n=Number(field.value);
    if(!matchLengths.some(([v])=>v===n))return;
    if(mode==="quick")quickGoal=n;
    else customGoal=n;
  };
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
  setText("matchProgress",prefix+goalLabel(matchGoal)+" · "+name+" · "+suffix);
  getElement("matchProgress")?.classList.toggle("match-near",!!near);
}
function bidMatchHint(index){
  if(!matchGoal)return "";
  const needed=matchGoal-players[index].score;
  if(needed<=0)return "";
  if(!automaticClassic())return needed+" points to win";
  const hit=classicSpecial?.id==="double"?4:2;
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
  showScreen("screenCelebration");
  feedback("win","winnerName");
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
  if(!t||t.phase!=="playing")return;
  const seconds=Math.max(0,Math.ceil((t.deadline-Date.now())/1000));
  if(seconds>0 && seconds<=5 && t.previous!==seconds)finalTick(seconds,"tieClock");
  t.previous=seconds;
  setText("tieClock",String(seconds));
  if(seconds>0)return;
  clearInterval(t.timer);
  t.phase="review";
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
  if(!sfxEnabled)return;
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
  challenge:{extreme:false,full:false}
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
    ${mode==="challenge"?toggle("full","Full deck instead of up to 20 cards"):toggle("adult","18+ only · Include five adult themes")}
    <small id="${mode}DeckCount" role="status"></small>
    ${mode==="challenge"?"":'<small>Count each different answer once. For creative prompts, agree what counts before starting.</small>'}
    </div>`;
}
function updateDeckCount(mode) {
  if(mode==="challenge") {
    setText("challengeDeckCount","Equal turns · Solo excludes Make Me Laugh");
    return;
  }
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
function installSwipeOptions() {
  const rules=getElement("screenSwipeRules");
  if(!rules || !rules.insertAdjacentHTML) return;
  const last=rules.lastElementChild;
  const html=deckOptions("swipe");
  if(last && last.contains(getElement("swipeRulesContinueBtn"))) last.insertAdjacentHTML("beforebegin",html);
  else rules.insertAdjacentHTML("afterbegin",html);
  bindDeckOptions("swipe");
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

let wager = 1;
let timeLeft = 30;
let timerInterval = null;
let timerRunning = false;
let timerDeadline = 0;

let selectedAvatarIdx = 0;

let currentBidderIndex = 0;
let highestBidderIndex = -1;
let selectedPlayerIndex = -1;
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
let swipeTurnComplete = false;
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

  if(screenId==="screenWelcome") restoreCustomClassic();
  const target = getElement(screenId);

  if (target) {
    target.classList.add("active");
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
  syncCueBus();
  syncPartyAudio();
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

// Compatibility with old event bindings until they are cleaned up.
function addPlayer() {}
function removePlayer() {}
function updateAvatarPreview() {}
function changeAvatar() {}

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
  const pool = specialCards.filter(s => swipe || players.length > 1 || !s.group);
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
      ${scoringOptions()}
      <label class="section-label" for="customSeconds">ROUND TIMER</label>
      <select id="customSeconds">
        ${[15,30,45,60,90].map(n=>'<option value="'+n+'">'+n+' seconds</option>').join("")}
      </select>
      <label class="section-label">
        CHOOSE YOUR CATEGORY THEME
      </label>

      <p class="option-description">
        Choose a theme or shuffle them all.
      </p>

      ${deckOptions("classic")}
      <div id="classicThemeButtons" class="classic-theme-grid"></div>
    </div>
    <div class="advanced-option-block">
      <label for="specialChance" class="section-label">SPECIAL CARDS</label>
      <p class="option-description">Chance of a surprise rule on each reveal. Solo uses individual challenges only.</p>
      <select id="specialChance">
        ${[0,10,25,50,100].map(n=>'<option value="'+n+'" '+(n===classicChance?'selected':'')+'>'+(n?n+'%':'Off')+'</option>').join("")}
      </select>
      <details id="specialGuide"><summary>See special cards</summary>
        ${specialCards.filter(s=>players.length>1 || !s.group).map(s=>specialBanner(s)).join("")}
      </details>
    </div>
  `;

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

  button.style.display = gameStarted ? "" : "none";

  const locked = reviewingWin || specialBidPending || challengeActive || (biddingActive && highestBid > 0);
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

  resetMatch();
  roundNum = 1;
  wager = 1;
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
  if(quickClassicSnapshot) dealCard();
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
  if (activePlayMode !== "classic" || matchEnded || tieRun) return;

  if (biddingActive || challengeActive) {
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

  setText("cardHint", "CHOOSE ONE CARD");

  choices.forEach(card => {
    const button = document.createElement("button");
    button.type = "button";
    button.className =
      "classic-choice-card choice-" + card.difficulty.toLowerCase();

    const brand = document.createElement("span");
    brand.textContent = "BET ON IT!";

    const star = document.createElement("strong");
    star.textContent = "★";

    const level = document.createElement("span");
    level.textContent = card.difficulty.toUpperCase();

    button.append(brand, star, level);

    button.addEventListener("click", () => {
      if (currentCard || biddingActive || challengeActive || !deck.includes(card)) return;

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
      setText("cardHint", "PLACE YOUR BET!");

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

  if (specialBidPending || (biddingActive && highestBid > 0)) {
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

function startPlayerSelection() {
  biddingActive = false;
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
    player.score = (Number(player.score) || 0) + score;

    if (typeof renderScoreboard === "function") {
      renderScoreboard();
    }

    checkMatch();
    if(matchEnded||tieRun)return;
    const updatedTotal = Number(player.score) || 0;

panel.innerHTML = `
  <h2>SCORE SAVED!</h2>
  <p id="earnedPoints"></p>
  <div class="score-total-display">
    <span>UPDATED TOTAL</span>
    <strong>${updatedTotal}</strong>
    <span>POINTS</span>
  </div>
  <button id="continueNextRoundBtn" class="primary-btn">
    NEXT ROUND
  </button>
`;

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
  paintJudge();

  setText("timerMessage", "GO! GO! GO!");
  setButtonDisabled("startTimerBtn", true);
  setButtonDisabled("pauseTimerBtn", false);

  feedback("go","timerDisplay");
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
  if(liveRound)return;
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
  if(matchEnded||tieRun)return;
  if(goalReached())return finishGame();
  if(reviewingWin){reviewingWin=false;startMusic();}
  if (biddingActive || challengeActive) {
    showToast("FINISH THE CURRENT ROUND FIRST");
    return;
  }

  roundNum++;
  currentCard = null;
  cardRevealed = false;

  resetRoundState();
  setText("roundDisplay", "ROUND " + roundNum);

  dealCard();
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
  clearTie();
  matchEnded=reviewingWin=false;
  stopAllTimers();
  stopMusic();
  closeModal();
  closeScoreboard();

  biddingActive = false;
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

  // Always rebuild the screen so old HTML cannot leave
  // the JavaScript looking for missing button and card IDs.
  screen.innerHTML = `
    <div class="swipe-mode-shell">
      <button id="swipeHomeBtn" class="secondary-btn" type="button">← MAIN MENU</button>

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
        #screenPlay .four-levels .classic-choice-card {min-height:118px;padding:10px;height:auto;gap:6px}
        #screenPlay .choice-extreme {--choice-accent:#cd94ff;animation-delay:.4s}
        #qLevel[data-level="Extreme"] {color:#cd94ff}
        #screenSwipe {overflow-x:clip;padding:0 4px 22px}
        #screenSwipe .q-head, #screenSwipe .q-row {display:flex;align-items:center;justify-content:space-between;gap:10px}
        #screenSwipe .q-head {margin:20px 0 14px}
        #screenSwipe .q-head h1 {font:italic 1000 clamp(19px,5vw,26px)/1 Arial;margin:0;letter-spacing:-.7px}
        #screenSwipe .q-head h1::before {content:"// ";color:#ffd84d}
        #swipeCardCounter {font:bold 11px Arial;color:#c8d4fa;text-align:right}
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
        #swipeActiveCard:not(.is-revealed) #swipeCardContent::before {content:"?";margin:0 auto 15px;display:block;width:54px;line-height:68px;border-radius:10px;background:#ffd84d;color:#141b37;transform:rotate(9deg);box-shadow:-7px 5px #869cf7}
        #swipeActiveCard.is-revealed #swipeCardContent {animation:qReveal .24s ease-out}
        @keyframes qReveal {from{opacity:0;transform:scale(.92)}}
        #qClock {color:#ffd84d;border-top:1px solid #ffffff24;padding-top:12px}
        #qClock small {font:800 10px Arial;color:#bcc8e9;letter-spacing:1px}
        #qClock #swipeTimerDisplay {font:900 28px Arial;font-variant-numeric:tabular-nums;color:inherit}
        #qTrack {background:#394260;height:9px;border-radius:10px;overflow:hidden;margin-top:9px}
        #qBar {height:100%;background:currentColor;transform-origin:left}
        #screenSwipe #swipeTimerMessage {text-align:center;margin:16px auto;color:#cad5f4;font:bold 11px Arial;letter-spacing:1px}
        #swipeActiveCard::after {content:attr(data-stamp);position:absolute;top:21%;left:50%;transform:translateX(-50%) rotate(-7deg);font:900 19px Arial;border:3px solid;border-radius:7px;padding:5px 10px;color:#66efb4;background:#101632;opacity:var(--stamp,0);pointer-events:none}
        #swipeActiveCard[data-stamp="DISCARD"]::after {color:#ff8295;transform:translateX(-50%) rotate(7deg)}
        @media(prefers-reduced-motion:reduce){#screenSwipe #swipeCardContent{animation:none}}
      </style>
      <header class="q-head"><h1>QUICKFIRE ROUND</h1><span id="swipeCardCounter"></span></header>
      <div id="swipeActionButtons">
        <div class="q-times" aria-label="Timer duration" role="group">
          <button type="button" class="swipe-duration-btn" data-swipe-duration="30">30 SEC</button>
          <button type="button" class="swipe-duration-btn" data-swipe-duration="45">45 SEC</button>
          <button type="button" class="swipe-duration-btn" data-swipe-duration="60">60 SEC</button>
        </div>
        <div id="swipeActiveCard" class="swipe-card" role="button" tabindex="0">
          <div class="q-row"><span id="swipeCardTheme"></span><span id="qLevel"></span></div>
          <div id="swipeCardContent" aria-live="polite"></div>
          <div id="swipeSpecial"></div>
          <div id="qClock">
            <div class="q-row"><small>TIME REMAINING</small><span id="swipeTimerDisplay" role="timer"></span></div>
            <div id="qTrack"><div id="qBar"></div></div>
          </div>
        </div>
        <div class="q-controls">
          <button id="swipeStartTimerBtn" class="primary-btn" type="button" disabled>START TIMER</button>
          <button id="swipeEndTurnBtn" class="secondary-btn" type="button" disabled>END TIMER</button>
        </div>
        <div id="swipeTimerMessage" role="status"></div>
      </div>
      <div id="swipeDeckFinished" class="swipe-deck-finished">
        <h2>YOU'VE SEEN THEM ALL!</h2>
        <p>Want to shuffle the deck and start again?</p>
        <button id="swipeRestartBtn" class="primary-btn swipe-next-btn" type="button">SHUFFLE AND RESTART</button>
      </div>
    </div>
  `;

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

  packsFor("swipe").map(p=>p.name).forEach(theme => {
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
  swipeSelectedTheme = "ALL";

  swipeDeck = shuffleArray(cardsFor("swipe"));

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
  hideElement("swipeDeckFinished");

  resetSwipeTimer();
  startMusic();

  showScreen("screenSwipe");
  swipeDealNextCard();

  playSound("start");
}

function swipeDealNextCard() {
  if (activePlayMode !== "swipe") return;
  swipeSpecial=null;
  setHTML("swipeSpecial","");

  stopSwipeTimer();
  resetSwipeTimer();

  if (swipeDeck.length === 0) {
    swipeCurrentCard = null;
    showSwipeDeckFinished();
    return;
  }

swipeCurrentCard = swipeDeck.pop();
swipeCardRevealed = false;
swipeTurnComplete = false;
swipeCardCount++;

  setButtonDisabled("swipeEndTurnBtn", true);
  setButtonDisabled("swipeStartTimerBtn", true);
  document.querySelectorAll("#screenSwipe .swipe-duration-btn").forEach(b => {
    b.disabled = false;
    b.classList.toggle("selected", Number(b.dataset.swipeDuration) === swipeDuration);
  });

  setText("swipeCardTheme", "BET ON IT!");
  getElement("swipeCardTheme").style.color="";
  setText("swipeCardContent", "Tap to reveal");
  setText("qLevel", "?");
  getElement("qLevel").dataset.level = "";
  setText("swipeTimerMessage", "TAP THE CARD TO BEGIN");
  const card = getElement("swipeActiveCard");

  card.style.removeProperty("--stamp");
  card.setAttribute("role", "button");
  card?.classList.remove(
    "is-revealed",
    "is-discarding",
    "is-keeping"
  );

  card?.setAttribute(
    "aria-label",
    "Tap to reveal category"
  );

  setText(
    "swipeCardCounter",
    swipeDeck.length +
    (swipeDeck.length === 1 ? " CARD REMAINING" : " CARDS REMAINING")
  );

  showElement("swipeActiveCard");
  showElement("swipeActionButtons");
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
  swipeSpecial=rollSpecial(true);
  setHTML("swipeSpecial",specialBanner(swipeSpecial,true));
  resetSwipeTimer();

  setText("swipeCardTheme",swipeCurrentCard.icon+" "+swipeCurrentCard.theme.toUpperCase());
  getElement("swipeCardTheme").style.color=swipeCurrentCard.colour;
  setText("qLevel", swipeCurrentCard.difficulty.toUpperCase());
  getElement("qLevel").dataset.level = swipeCurrentCard.difficulty;
  setText("swipeCardContent", swipeCurrentCard.category);
  setText("swipeTimerMessage", "←  SWIPE EITHER WAY TO MOVE ON  →");
  const card = getElement("swipeActiveCard");

  card?.classList.add("is-revealed");
  card.setAttribute("role", "group");
  card.setAttribute("aria-label", swipeCurrentCard.category + ", " + swipeCurrentCard.difficulty + ". Swipe or use arrow keys for next card.");

  feedback(swipeSpecial?"special":"reveal","swipeCardContent");
  setButtonDisabled("swipeStartTimerBtn", false);
  card?.focus({ preventScroll: true });
}
function endSwipeTurn() {
  if (
    activePlayMode !== "swipe" ||
    !swipeCardRevealed ||
    swipeTurnComplete
  ) return;

  swipeTurnComplete = true;
  stopSwipeTimer();

  setButtonDisabled("swipeEndTurnBtn", true);
  setText("swipeTimerMessage", "TURN COMPLETE — SWIPE TO CONTINUE");

  playSound("select");
}

  function animateSwipeCard(direction) {
  if (
    activePlayMode !== "swipe" ||
    !swipeCurrentCard ||
    !swipeCardRevealed
  ) return;

  const card = getElement("swipeActiveCard");

  if (card?.dataset.swiping === "true") return;

  stopSwipeTimer();
  swipeTurnComplete = true;
  setButtonDisabled("swipeEndTurnBtn", true);
  setButtonDisabled("swipeStartTimerBtn", true);

  if (!card) {
    swipeDealNextCard();
    return;
  }

  card.dataset.swiping = "true";
  card.classList.remove("card-deal-animation", "is-discarding", "is-keeping");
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
  playSound(direction === "left" ? "discard" : "keep");

  setTimeout(() => {
    delete card.dataset.swiping;

    card.style.transition = "none";
    card.style.transform = "";
    card.style.opacity = "";
    void card.offsetWidth;
    card.style.transition = "";

    if (activePlayMode === "swipe" && card === getElement("swipeActiveCard")) {
      swipeDealNextCard();
    }
  }, slide?350:0);
}
function swipeDiscard() {
  animateSwipeCard("left");
}

function swipeNext() {
  animateSwipeCard("right");
}

function showSwipeDeckFinished() {
  stopSwipeTimer();
  swipeCardRevealed = false;
  setButtonDisabled("swipeStartTimerBtn", true);
  setButtonDisabled("swipeEndTurnBtn", true);

  hideElement("swipeActiveCard");
  hideElement("swipeActionButtons");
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
  hideElement("swipeDeckFinished");

  resetSwipeTimer();
  swipeDealNextCard();

  playSound("select");
}

/* =========================================================
   SWIPE TIMER
   ========================================================= */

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
  if (swipeTimerRunning || getElement("swipeActiveCard")?.dataset.swiping) return;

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

  swipeTimeLeft = roundSeconds(swipeDuration,swipeSpecial);
  updateSwipeTimerDisplay();

  setText("swipeTimerMessage", swipeCardRevealed ? "READY WHEN YOU ARE" : "TAP THE CARD TO BEGIN");

  setButtonDisabled("swipeStartTimerBtn", !swipeCardRevealed || swipeTurnComplete || !swipeCurrentCard);
  setButtonDisabled("swipeEndTurnBtn", true);

  getElement("swipeTimerDisplay")?.classList.remove(
    "timer-warning",
    "timer-finished"
  );
}

function startSwipeTimer() {
  if (
    activePlayMode !== "swipe" ||
    swipeTimerRunning || !swipeCardRevealed || swipeTurnComplete ||
    !swipeCurrentCard ||
    swipeTimeLeft <= 0
  ) return;

  swipeTimerRunning = true;
   setButtonDisabled("swipeEndTurnBtn", false);
  swipeTimerDeadline = Date.now() + swipeTimeLeft * 1000;

  setText("swipeTimerMessage", "GO! GO! GO!");

  setButtonDisabled("swipeStartTimerBtn", true);
  document.querySelectorAll("#screenSwipe .swipe-duration-btn").forEach(b => b.disabled = true);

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

    const changed = remaining !== swipeTimeLeft;
    swipeTimeLeft = remaining;
    updateSwipeTimerDisplay();
    if (changed) {

      if (swipeTimeLeft <= 10 && swipeTimeLeft > 0) {
        finalTick(swipeTimeLeft,"swipeTimerDisplay");
      }
    }

    if (swipeTimeLeft <= 0) {
  stopSwipeTimer();
  swipeTurnComplete = true;
  updateSwipeTimerDisplay();

  setText("swipeTimerMessage", "TIME'S UP — SWIPE TO CONTINUE");

  setButtonDisabled("swipeEndTurnBtn", true);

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
  bindClick("swipeStartTimerBtn", startSwipeTimer);
  bindClick("swipeRestartBtn", restartSwipeDeck);

  bindClick("swipeHomeBtn", () => {
    stopSwipeTimer();
    stopMusic();
    activePlayMode = "classic";
    showScreen("screenWelcome");
  });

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
   
  card.addEventListener("animationend", event => {
    if (
      event.target === card &&
      event.animationName === "swipeDealIn"
    ) {
      card.classList.remove("card-deal-animation");
    }
  });


  card.addEventListener("click", () => {
    if (!card.dataset.swiping && !swipeCardRevealed) swipeRevealCard();
  });
  let pointer = null;
  card.style.userSelect = "none";
  card.style.webkitUserSelect = "none";
  card.addEventListener("pointerdown", event => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (!swipeCardRevealed || !swipeCurrentCard || pointer !== null || card.dataset.swiping) return;
    pointer = event.pointerId;
    card.classList.remove("card-deal-animation");
    card.style.transition = "none";
    swipePointerStartX = event.clientX;
    swipePointerStartY = event.clientY;
    swipePointerActive = true;

    card.setPointerCapture(event.pointerId);
    card.classList.add("is-dragging");
  });

  card.addEventListener("pointermove", event => {
    if (event.pointerId !== pointer || !swipeCardRevealed) return;

    const deltaX = event.clientX - swipePointerStartX;
    const rotation = Math.max(-18, Math.min(18, deltaX / 12));
    card.dataset.stamp = deltaX < 0 ? "DISCARD" : "KEEP";
    card.style.setProperty("--stamp", Math.min(1, Math.abs(deltaX) / 100));
    card.style.transform = `translateX(${deltaX}px) rotate(${rotation}deg)`;
  });

  card.addEventListener("pointerup", event => {
    if (event.pointerId !== pointer) return;
    pointer = null;
    swipePointerActive = false;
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
    card.style.removeProperty("--stamp");
    card.style.transition = motionOK()?"transform 220ms ease":"none";
    card.style.transform = "";
  }

  function cancelDrag(event) {
    if (event.pointerId !== pointer) return;
    pointer = null;
    swipePointerActive = false;
    card.classList.remove("is-dragging");
    snapBack();
  }

  card.addEventListener("pointercancel", cancelDrag);
  card.addEventListener("lostpointercapture", cancelDrag);
  card.addEventListener("keydown", event => {
    if (pointer !== null || event.repeat) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      swipeRevealCard();
      return;
    }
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
    :is(#screenChallengeRules,#screenChallengeCards) {
      --face:radial-gradient(ellipse at 50% 0%,#364984,transparent 72%),linear-gradient(140deg,#1b274b,#10152c);
      --depth:0 8px 0 -2px #28355c,0 15px 0 -5px #17203e,0 16px 25px #07092466;
      max-width:470px;margin:0 auto;padding:4px 0 22px;color:white;overflow-wrap:anywhere;
    }
    :is(#screenChallengeRules,#screenChallengeCards) .cc-card {
      border:1px solid #657bb3;border-radius:24px;background:var(--face);box-shadow:var(--depth);
      padding:clamp(15px,5vw,24px);margin:15px 0 24px;text-align:center;
    }
    :is(#screenChallengeRules,#screenChallengeCards) button {min-height:46px;border-radius:13px;font-weight:900;font-size:12px;padding:9px}
    :is(#screenChallengeRules,#screenChallengeCards) .cc-title {font:italic 1000 clamp(19px,5.6vw,28px)/1.1 Arial;margin:0;letter-spacing:-.7px}
    :is(#screenChallengeRules,#screenChallengeCards) .cc-title::before {content:"// ";color:#ffd84d}
    :is(#screenChallengeRules,#screenChallengeCards) .cc-label {font:bold 11px Arial;letter-spacing:1px;color:#ffd84d}
    #screenChallengeRules .cc-step,#screenChallengeCards .cc-row {display:flex;align-items:center;gap:11px;text-align:left}
    #screenChallengeRules .cc-step,#screenChallengeCards .cc-player {
      padding:12px;margin:9px 0;background:#151f3d;border:1px solid #425684;border-radius:16px;color:#cbd6f3;font-size:14px;
    }
    #screenChallengeRules .cc-step b {color:#ffd84d;font:italic 1000 21px Arial}
    #screenChallengeRules .cc-step strong {display:block;color:white;margin-bottom:3px}
    #screenChallengeRules .primary-btn,#screenChallengeCards #ccAgain {width:100%;margin-top:12px;min-height:52px}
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
    <header class="cc-row">
      <h1 class="cc-title">CHALLENGE CARDS</h1>
      <button type="button" class="secondary-btn" id="challengeHomeBtn">← MENU</button>
    </header>
    <div id="ccGame">
      <div class="cc-player cc-row" aria-live="polite">
        <img id="ccAvatar" alt="">
        <strong><small>YOUR TURN</small><span id="ccPlayer"></span></strong>
        <b id="ccScore"></b>
      </div>
      <div class="cc-grid" role="group" aria-label="Challenge duration">
        ${[30,45,60].map(n => '<button class="secondary-btn" type="button" id="ccSec'+n+'">'+n+' SEC</button>').join("")}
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
      <div class="cc-grid">
        <button type="button" id="ccStart" class="primary-btn">START</button>
        <button type="button" id="ccPause" class="secondary-btn">PAUSE</button>
        <button type="button" id="ccReset" class="secondary-btn">RESET</button>
      </div>
      <div class="cc-grid cc-judge">
        <button type="button" id="ccYes" class="success-btn">✓ COMPLETED</button>
        <button type="button" id="ccNo" class="failed-btn">✕ NOT COMPLETED</button>
      </div>
      <div id="ccFeedback" role="status"></div>
      <button type="button" id="ccFinish" class="text-btn">FINISH GAME</button>
    </div>
    <div id="ccResults" hidden>
      <div class="cc-card"><span class="cc-label" id="ccResultLabel"></span><h2 id="ccWinner" tabindex="-1"></h2><p id="ccSummary"></p></div>
      <h3 class="cc-label">FINAL STANDINGS</h3>
      <div id="ccRanks"></div>
      <button type="button" class="primary-btn" id="ccAgain">PLAY AGAIN</button>
      <button type="button" class="text-btn" id="ccChange">CHANGE PLAYERS</button>
    </div>`;
  bindClick("ccCheck",()=>{
    if(!challengeCurrentCard?.memory || challengeCardJudged) return;
    stopChallengeModeTimer();
    challengeModeTimeLeft=0;
    paintChallengeClock("CHECK YOUR ANSWER");
    syncChallengeControls();
    getElement("ccCheck").hidden=true;
    setText("ccTask",challengeCurrentCard.task);
  });
  bindClick("ccStart",startChallengeModeTimer);
  bindClick("ccPause",pauseChallengeModeTimer);
  bindClick("ccReset",resetChallengeModeTimer);
  bindClick("ccYes",()=>judgeChallengeCard(true));
  bindClick("ccNo",()=>judgeChallengeCard(false));
  bindClick("ccAgain",startChallengeCardsMode);
  bindClick("ccChange",()=>{showScreen("screenPlayers");renderPlayerSetup();});
  for (const n of [30,45,60]) bindClick("ccSec"+n,()=>{
    if (challengeCardJudged || challengeModeRunning) return;
    challengeModeDuration=n;
    resetChallengeModeTimer();
  });
  bindClick("ccFinish",()=>{
    if (!challengeCardJudged) openModal("FINISH GAME?", "Show the scores so far? This attempt won't count.", "FINISH", finishChallengeCardsMode);
  });
  bindClick("challengeHomeBtn",()=>{
    const leave=()=>{
      clearTimeout(challengeAdvance);
      stopChallengeModeTimer();
      stopMusic();
      activePlayMode="classic";
      showScreen("screenWelcome");
    };
    if (challengeFinished) leave();
    else if (!challengeCardJudged) openModal("LEAVE GAME?", "This will end the game without showing results.", "LEAVE",leave);
  });
}

function setupChallengeRules() {
  const rules=getElement("screenChallengeRules");
  if (!rules) return;
  rules.innerHTML=`
    <header class="cc-card"><p class="cc-label">HOW TO PLAY</p><h1 class="cc-title">CHALLENGE CARDS</h1></header>
    <div class="cc-step"><b>01</b><div><strong>Choose your players</strong>Play solo or take turns in the order you enter your names.</div></div>
    <div class="cc-step"><b>02</b><div><strong>Read the task</strong>Agree what counts as a success. Pick 30, 45 or 60 seconds and press Start.</div></div>
    <div class="cc-step"><b>03</b><div><strong>Judge the attempt</strong>Completed earns one point. Not Completed earns zero. You can judge early or when time runs out.</div></div>
    <div class="cc-step"><b>04</b><div><strong>Pass it on</strong>The next player gets a new card automatically. Everyone gets equal turns in a full game. Highest score wins.</div></div>
    ${deckOptions("challenge")}
    <button type="button" id="challengeRulesContinueBtn" class="primary-btn">SET UP PLAYERS →</button>
    <button type="button" id="challengeRulesBackBtn" class="text-btn">← BACK</button>`;
  bindDeckOptions("challenge");
}

function startChallengeCardsMode() {
  if (!players.length) return;
  clearTimeout(challengeAdvance);
  stopAllTimers();
  stopMusic();
  activePlayMode="challenge";
  challengeFinished=false;
  players.forEach((player,i)=>{
    player.name=player.name.trim() || "Player "+(i+1);
    player.score=0;
  });
  const eligible=CHALLENGE_CARDS.filter(c=>
    (players.length>1 || !c.groupOnly) && (deckSettings.challenge.extreme || c.difficulty!=="Extreme"));
  const count=deckSettings.challenge.full?eligible.length:Math.min(20,eligible.length);
  challengeDeck=shuffleArray(eligible).slice(0,count-count%players.length);
  challengeCardIndex=challengeModePlayerIndex=challengeModeScore=0;
  getElement("ccResults").hidden=true;
  getElement("ccGame").hidden=false;
  showScreen("screenChallengeCards");
  showChallengeCard();
  startMusic();
  playSound("start");
}

function showChallengeCard() {
  challengeCurrentCard=challengeDeck[challengeCardIndex];
  challengeCardJudged=false;
  challengeModePlayerIndex=challengeCardIndex%players.length;
  const player=players[challengeModePlayerIndex];
  getElement("ccAvatar").src=player.avatar;
  setText("ccPlayer",player.name);
  setText("ccScore",player.score+" PTS");
  setText("ccCounter","CARD "+(challengeCardIndex+1)+" / "+challengeDeck.length);
  setText("ccLevel",challengeCurrentCard.difficulty.toUpperCase());
  getElement("ccLevel").style.color=LEVEL_COLOURS[challengeCurrentCard.difficulty];
  setText("ccType",challengeCurrentCard.type);
  setText("ccRule",challengeCurrentCard.instruction);
  setText("ccTitle",challengeCurrentCard.title);
  setText("ccTask",challengeCurrentCard.task);
  setText("ccFeedback","TURN "+(1+Math.floor(challengeCardIndex/players.length))+" OF "+challengeDeck.length/players.length+" EACH");
  const card=getElement("ccCard");
  card.classList.remove("cc-enter");
  void card.offsetWidth;
  card.classList.add("cc-enter");
  resetChallengeModeTimer();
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
  setButtonDisabled("ccStart",locked || challengeModeRunning || challengeModeTimeLeft<=0);
  setButtonDisabled("ccPause",locked || !challengeModeRunning);
  setText("ccStart",challengeModeTimeLeft>0 && challengeModeTimeLeft<challengeModeDuration && !challengeModeRunning?"RESUME":"START");
  for (const id of ["ccReset","ccYes","ccNo","ccFinish"]) setButtonDisabled(id,locked);
  for (const n of [30,45,60]) {
    const b=getElement("ccSec"+n);
    b.disabled=locked || challengeModeRunning;
    b.classList.toggle("selected",challengeModeDuration===n);
    b.setAttribute("aria-pressed",String(challengeModeDuration===n));
  }
}

function resetChallengeModeTimer() {
  if (challengeCardJudged || challengeFinished) return;
  stopChallengeModeTimer();
  getElement("ccCheck").hidden=true;
  setText("ccTask",challengeCurrentCard.task);
  challengeModeTimeLeft=challengeModeDuration;
  paintChallengeClock("READY WHEN YOU ARE");
  syncChallengeControls();
}

function stopChallengeModeTimer() {
  clearInterval(challengeModeTimer);
  challengeModeTimer=null;
  challengeModeRunning=false;
  challengeModeDeadline=0;
}

function startChallengeModeTimer() {
  if (activePlayMode!=="challenge" || challengeFinished || challengeModeRunning || challengeCardJudged || challengeModeTimeLeft<=0) return;
  if(challengeCurrentCard.memory) {
    setText("ccTask","Recite the list from memory. Checking ends the timer.");
    getElement("ccCheck").hidden=false;
  }
  challengeModeRunning=true;
  challengeModeDeadline=Date.now()+challengeModeTimeLeft*1000;
  syncChallengeControls();
  paintChallengeClock("TIME REMAINING");
  playSound("timerStart");
  challengeModeTimer=setInterval(()=>{
    if (activePlayMode!=="challenge") return stopChallengeModeTimer();
    const before=Math.ceil(challengeModeTimeLeft);
    challengeModeTimeLeft=Math.max(0,(challengeModeDeadline-Date.now())/1000);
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

function judgeChallengeCard(success) {
  if (activePlayMode!=="challenge" || challengeFinished || !challengeCurrentCard || challengeCardJudged) return;
  challengeCardJudged=true;
  getElement("ccCheck").hidden=true;
  stopChallengeModeTimer();
  const player=players[challengeModePlayerIndex];
  if (success) {
    player.score++;
    challengeModeScore++;
  }
  setText("ccScore",player.score+" PTS");
  setText("ccFeedback",player.name+(success?"  +1 POINT":"  +0 POINTS"));
  paintChallengeClock(success?"COMPLETED":"NOT COMPLETED");
  feedback(success?"target":"miss","ccFeedback");
  syncChallengeControls();
  challengeAdvance=setTimeout(()=>{
    if (activePlayMode!=="challenge" || challengeFinished) return;
    challengeCardIndex++;
    if (challengeCardIndex===challengeDeck.length) return finishChallengeCardsMode();
    showChallengeCard();
    feedback("reveal","ccTitle");
  },950);
}

function finishChallengeCardsMode() {
  if (challengeFinished || activePlayMode!=="challenge") return;
  challengeFinished=true;
  clearTimeout(challengeAdvance);
  stopChallengeModeTimer();
  stopMusic();
  getElement("ccGame").hidden=true;
  getElement("ccResults").hidden=false;
  const sorted=[...players].sort((a,b)=>b.score-a.score);
  const leaders=sorted.filter(p=>p.score===sorted[0].score);
  const solo=players.length===1;
  const ranked=challengeCardIndex>0 && !solo;
  setText("ccResultLabel",ranked?(leaders.length>1?"JOINT WINNERS":"WINNER"):solo?"SOLO RESULT":"GAME ENDED");
  setText("ccWinner",ranked?leaders.map(p=>p.name).join(" & "):solo?players[0].name:"No cards judged");
  setText("ccSummary",challengeModeScore+" of "+challengeCardIndex+" challenges completed");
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
  cancelCallout();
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

  bindClick("rulesContinueBtn", () => showScreen("screenClassicStart"));
  bindClick("rulesBackBtn", () => showScreen("screenClassicStart"));

  bindClick("swipeRulesContinueBtn", () => {
  startSwipeMode();
});

bindClick("swipeRulesBackBtn", () => {
  showScreen("screenWelcome");
});

bindClick("challengeRulesContinueBtn", () => {
  activePlayMode = "challenge";
  showScreen("screenPlayers");
  renderPlayerSetup();
});

bindClick("challengeRulesBackBtn", () => {
  activePlayMode = "classic";
  showScreen("screenWelcome");
});


bindClick("modeSoloBtn", () => setGameMode("solo"));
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

    players.forEach((player,i)=>{player.name=player.name.trim() || "Player "+(i+1);});
    savePartyPrefs();
    if (activePlayMode === "challenge") return startChallengeCardsMode();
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
      liveRound && challengeActive?"Score this attempt and finish? Tied leaders play sudden death.":"Finish with the current scores? Tied leaders play sudden death.",
      "END GAME",
      finishGame,
      "🏆"
    );
  });

  bindClick("quitGameBtn", quitGame);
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

  bindClick("toggleMusicBtn", () => {
    musicEnabled = !musicEnabled;

    if (musicEnabled) {
      startMusic();
    } else {
      stopMusic();
    }

    window.Sound?.setMusic?.(musicEnabled);
    restoredAudio=null;
    updateAudioButtons();
    savePartyPrefs();
  });

  bindClick("toggleSfxBtn", () => {
    sfxEnabled = !sfxEnabled;

    window.Sound?.setSfx?.(sfxEnabled);
    restoredAudio=null;
    updateAudioButtons();
    savePartyPrefs();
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

  installPartyHome();
  installEffects();
  installCallout();
  installScoring();
  installMatch();
  installClassicStart();
  // Ensure no confirmation popup is visible when the game opens.
  closeModal();

  renderPlayerSetup();
  updateAvatarPreview();
  updateAudioButtons();

  hideElement("biddingPanel");
  hideElement("challengePanel");
  hideElement("roundResultPanel");
  hideElement("scoreboardPanel");

  bindModeSelection();
  setupChallengeRules();
  for(const id of ["rulesBackBtn","swipeRulesBackBtn","challengeRulesBackBtn","playersBackBtn","optionsBackBtn","confirmBackBtn"]){
    setText(id,"← BACK");
  }
  installSwipeOptions();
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
#screenRules :is(.classic-rule-tile,.rule-card) {border-radius:16px;background:var(--surface);border:1px solid var(--line);padding:13px}
#screenRules :is(.classic-rule-number,.rule-number) {border-radius:10px;background:var(--gold);color:var(--ink)}
#screenRules :is(.classic-rule-tile,.rule-content) h3 {color:white;font-size:14px}
#screenRules :is(.classic-golden-rule,.rules-note) {background:linear-gradient(115deg,#403726,#1b203b);border:1px solid #977834;border-radius:16px}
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
#screenPlay .game-header {background:#131c36;border:1px solid var(--line);border-radius:16px;padding:10px;gap:8px}
#screenPlay #roundDisplay {font:bold italic 15px Arial;color:var(--gold)}
#screenPlay :is(#showScoreboardBtn,#skipCardBtn,#pauseTimerBtn,#passBidBtn,.player-turn-btn) {
  color:#e4ebff;background:#202e54;border:1px solid #576fa6;min-height:44px;box-shadow:none;
}
#screenPlay .classic-choice-card {background:var(--face);border:1px solid var(--choice-accent);border-radius:17px;
  box-shadow:0 6px 0 -2px #27365f;min-height:clamp(148px,23svh,208px);padding:15px 4px}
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
#screenPlay #wagerDisplay {color:var(--gold);font-variant-numeric:tabular-nums}
#screenPlay .wager-adjust button {min-height:44px;min-width:44px;background:#15213e;border:1px solid #637cb3;color:var(--gold)}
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
#screenPlay :is(#challengeSuccessBtn,#challengeFailedBtn) {min-height:48px}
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
  #screenRules .classic-rules-grid {grid-template-columns:1fr}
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
