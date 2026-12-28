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
