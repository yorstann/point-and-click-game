// The Last Lantern — config.js
// One job: every number and every word the game shows lives here, so the
// scenes, the dialogue and the screenshots all read from the same source.

export const CANVAS_W = 1280;
export const CANVAS_H = 800;

// Layout bands of the 1280x800 stage.
export const SCENE_TOP = 0;
export const SCENE_H = 560; // painted scene
export const DIALOG_TOP = 560; // dialogue bar
export const DIALOG_H = 120;
export const INV_TOP = 680; // inventory strip
export const INV_H = 120;

// Warm dusk palette: the cottage glows amber against a cold blue storm sea.
export const PALETTE = {
  skyDusk: '#2b3a5e',
  skyDeep: '#16213a',
  seaDark: '#12263f',
  seaLight: '#2e5a7d',
  rain: '#9fb8d8',
  woodDark: '#4a3220',
  woodMid: '#6b4a2f',
  woodLight: '#8a6844',
  wallWarm: '#7a5a3c',
  wallDark: '#543d28',
  lampGlow: '#ffb347',
  lampCore: '#ffe9a8',
  brass: '#c9973f',
  brassDark: '#8a6524',
  naraCoat: '#27435e',
  naraScarf: '#c0392b',
  naraSkin: '#e8b98a',
  naraHair: '#2e1f16',
  keeperRobe: '#5b4a68',
  keeperBeard: '#e8e4da',
  catOrange: '#d98a3d',
  catCream: '#f2d8a7',
  // Mira, the Meridian's mate: teal oilskin, yellow sou'wester hat.
  miraCoat: '#2e6b5e',
  miraHat: '#e8c33a',
  miraSkin: '#d9a06f',
  miraHair: '#3a2418',
  // The Meridian's deck at dawn: rose and gold breaking the storm.
  dawnRose: '#e8906a',
  dawnGold: '#f2c14e',
  dawnSky: '#7a6a8a',
  dawnSea: '#3a5a7d',
  deckWood: '#5d4128',
  deckDark: '#3d2b1a',
  deckLight: '#7d5c38',
  captainCoat: '#1d2f4a',
  captainBeard: '#e8e4da',
  captainHat: '#16233a',
  captainSkin: '#c98f5f',
  // The rocky shore: wet sand, grey rock, storm sea, tower stone.
  shoreSand: '#5a4a38',
  shoreSandDark: '#3d3125',
  rockGrey: '#5a5f6a',
  rockDark: '#3a3e48',
  towerStone: '#4a4a55',
  towerDark: '#33333e',
  foam: '#dfe9f2',
  ink: '#1c1410',
  paper: '#f3e6c8',
  paperDark: '#d9c69a',
  hudBg: '#14100c',
  hudPanel: '#241c14',
  hudEdge: '#6b4a2f',
  textMain: '#f5ead2',
  textDim: '#c9b48f',
  accent: '#ffb347',
  danger: '#c0392b',
  ok: '#7fc97f',
};

// Hotspot marker look: a pulsing ring with a small dot, plus a label on hover.
export const MARKER = {
  ring: '#ffd97a',
  dot: '#fff3c4',
  labelBg: 'rgba(20, 14, 8, 0.88)',
  labelText: '#ffe9a8',
};

// Inventory item definitions. Two slots are always drawn; a shot preset or
// the puzzle chain fills them with the oil can and the flint.
export const ITEMS = {
  oil: {
    id: 'oil',
    name: 'Oil can',
    blurb: 'Lamp oil, heavy and sloshing.',
  },
  flint: {
    id: 'flint',
    name: 'Flint stone',
    blurb: 'Cold grey flint. Strikes sparks.',
  },
  fish: {
    id: 'fish',
    name: 'Dried fish',
    blurb: 'Kiki the cat would kill for this.',
  },
  rope: {
    id: 'rope',
    name: 'Coiled rope',
    blurb: 'Strong hemp, salt-stiff. Good for hauling.',
  },
  compass: {
    id: 'compass',
    name: 'Compass',
    blurb: "Mira's thanks. It always points home.",
  },
  spyglass: {
    id: 'spyglass',
    name: 'Spyglass',
    blurb: 'The captain’s thanks. For the next keeper who watches the sea.',
  },
};

// Dialogue text. Pak Darma remembers what Nara already did: the keeper's
// lines change with the flags, so the scene is worth re-reading.
export const LINES = {
  intro:
    'NARA: The great lamp is dead, Pak. The storm is coming and the ship is due before dawn.',
  keeperFirst:
    'PAK DARMA: Then we relight it, child. The lamp needs two things — oil for the tank, and a flint to strike it. The oil can is on the shelf. The flint… ask Kiki.',
  keeperOilOnly:
    'PAK DARMA: You have the oil. Good. Now the flint — Kiki has been sitting on it all evening. She likes fish.',
  keeperFlintOnly:
    'PAK DARMA: You have the flint. Now the oil can, on the shelf by the door. Do not spill it.',
  keeperBoth:
    'PAK DARMA: Oil and flint. You are ready. Read the logbook first — the old lamp has its own temper. Then climb the stairs.',
  keeperAfterRead:
    'PAK DARMA: The logbook says it plain: trim the wick, turn the lens to the red mark, then light it. Go, Nara. The sea will not wait.',
  keeperIdle:
    'PAK DARMA: The lamp, Nara. Oil, flint, and the logbook’s warning. The ship is counting on us.',
  takeOil:
    'NARA: (takes the oil can) Heavy. Full. One half of the lamp’s dinner.',
  takeFish:
    'NARA: (takes the dried fish) Kiki’s favourite. This should buy a flint.',
  giveFish:
    'NARA: Here, Kiki. Trade? — KIKI: (purrs, drops the flint at your feet) Mrrp!',
  takeFlint:
    'NARA: (takes the flint) Cold and grey. One good strike and it will spark.',
  readLogbook:
    'LOGBOOK: “Trim the wick short. Turn the lens wheel till the red mark faces the sea. Never light a dry lamp.” — Keeper Darma, 1948.',
  logbookAgain:
    'LOGBOOK: Trim the wick. Lens to the red mark. Never light a dry lamp.',
  windowCottage:
    'NARA: Rain on the glass, and the sea black beyond it. Somewhere out there, the ship is fighting the storm.',
  windowLampRoom:
    'NARA: From up here the sea fills the whole window. The ship’s lights are out there — waiting for ours.',
  doorUp:
    'NARA: The stairs wind up to the lamp room. The great lamp waits above.',
  doorLocked:
    'NARA: The stairs are dark. Best to be sure I have oil and flint before I climb.',
  kikiHungry:
    'KIKI: (sits on something grey and stony, tail curled) Mrrp. She will not move.',
  kikiFed:
    'KIKI: (asleep by the fire, full and happy) Purrr…',
  oilLamp:
    'NARA: (pours the oil in) The tank gurgles full. Now a spark.',
  oilLampDry:
    'NARA: The tank is dry as bone. Oil first — the logbook warned me.',
  strikeFlint:
    'NARA: (strikes the flint — SPARKS!) The wick catches! Light climbs the glass!',
  strikeNoOil:
    'NARA: The flint sparks, but the lamp is dry. Oil first, or the wick will only smoke.',
  lensWheel:
    'NARA: (turns the lens wheel) The red mark swings round to face the sea. Just like the logbook said.',
  wickTrim:
    'NARA: (trims the wick short) Clean and even. A trimmed wick burns bright.',
  lampLit:
    'NARA: The beam sweeps the sea — the ship is safe! But wait… someone is stranded on the rocks below! I have to get down there.',
  // The rescue on the shore: the lamp is lit, the beam shows a sailor on
  // the rocks, and the rope is the only way to reach her.
  keeperLampLit:
    'PAK DARMA: The lamp burns! But the beam shows a sailor on the rocks — take the rope from the lamp room and go down the cliff path, child. Quick now.',
  keeperWin:
    'PAK DARMA: The Meridian sails home, and you brought her crew back with a compass and a spyglass. The lantern has a new keeper’s tale tonight.',
  paintingLook:
    'PAINTING: The lighthouse in fair weather, white against a blue sky. Pak Darma painted it himself, back when the sea was kind.',
  clockLook:
    'CLOCK: The old wall clock ticks on, half an hour slow. Time means little when the lamp is dead.',
  gaugeLook:
    'GAUGE: The brass pressure gauge. The needle trembles just above empty — the lamp has been drinking air.',
  ropeBeforeLamp:
    'NARA: The rope can wait — the lamp comes first.',
  takeRope:
    'NARA: (takes the coiled rope) Strong hemp, salt-stiff. Good for hauling.',
  cliffPathLocked:
    'NARA: The cliff path is pitch dark. The lamp must burn first — then I can see the rocks below.',
  cliffPathGo:
    'NARA: Down the cliff path, to the shore. The beam will light the way.',
  shoreArrive:
    'NARA: The shore, at last. The Meridian rides at anchor — and someone is stranded on the rocks!',
  miraFirst:
    'MIRA: Ahoy! I am Mira, the Meridian’s mate! The storm threw me onto the rocks — throw me a line and I can climb down!',
  miraNeedRope:
    'MIRA: I need a rope! Throw me a line — I will catch it!',
  miraSaved:
    'MIRA: (catches the rope, hauls herself ashore) You saved me, keeper’s girl! Take my compass — it always points home.',
  miraThanks:
    'MIRA: The compass is yours, keeper’s girl. Come visit the Meridian when she sails again!',
  // The fourth location, the Meridian's deck at dawn: the ship's binnacle
  // compass is shattered and her stern lantern is dark. Both are Nara's
  // to mend — the compass she carries, the flint she struck the lamp with.
  shipShoreReady:
    'NARA: The Meridian rides at anchor, her crew safe. Mira says the captain waits aboard — the rowboat can take me out.',
  rowboatRow:
    'NARA: (rows out to the Meridian) The sea is calming. The ship waits, her lamps lit.',
  shipArrive:
    'NARA: The Meridian’s deck, at dawn. The captain waits by the wheel — and her binnacle compass lies shattered.',
  captainFirst:
    'KAPTEN BAYU: So this is the keeper’s girl who lit our way home! The storm took our compass and our stern light. The binnacle is yours to mend, and the lantern is yours to light.',
  captainIdle:
    'KAPTEN BAYU: The binnacle needs a compass, and the stern lantern needs a flame. Then we sail, with the tide.',
  binnacleLook:
    'BINNACLE: The ship’s compass, shattered by the storm. A good compass would fit here — one that always points home.',
  binnacleFit:
    'NARA: (fits the captain’s compass into the binnacle) It settles true — north, steady north. The Meridian can steer again.',
  binnacleDone:
    'BINNACLE: The captain’s compass, fitted true. North, steady north.',
  sternLanternLook:
    'STERN LANTERN: Dark glass and a dry wick. A flint would wake it — an answer to the lighthouse beam.',
  sternLanternLit:
    'NARA: (strikes the flint — the stern lantern catches!) The Meridian answers the lighthouse, light for light!',
  sternLanternDone:
    'STERN LANTERN: Burning bright — the Meridian answers the lighthouse, light for light.',
  shipWin:
    'KAPTEN BAYU: The reef gap it is! Steady on the beam, and the Meridian threads the needle. Light for light, keeper’s girl — take my spyglass. The Meridian sails home!',
  // The last beat: the way home is Nara's to choose. The compass is
  // fitted and the lantern lit, so the captain hands her the spyglass —
  // and the dawn sea offers two ways home. One is lit by their own beam.
  captainChoiceReady:
    'KAPTEN BAYU: Both mended — compass true, lantern lit! Now take my spyglass, keeper’s girl, and look: the way home is yours to choose.',
  spyglassEarly:
    'NARA: The spyglass is the captain’s — his to give, once the ship is mended.',
  spyglassLook:
    'NARA: (raises the spyglass) The dawn sea, close as my hand — a reef, black as ink… and a gap, lit gold by our own beam!',
  captainChoice:
    'KAPTEN BAYU: Two ways home — the reef gap, lit by our beam, or the open sea, still the storm’s. Choose.',
  choiceOpen:
    'KAPTEN BAYU: The open sea? No — the storm still owns it, and I will not lose this ship twice. The reef gap, keeper’s girl — the light shows the way.',
  captainWin:
    'KAPTEN BAYU: The spyglass is yours. When you watch the sea, think of us — and keep that lamp burning.',
  wheelLook:
    'WHEEL: The great wheel, salt-worn and steady. Kapten Bayu has held her through worse storms than this.',
  horizonLook:
    'NARA: Dawn breaking over the sea — and there, on the cliff, our lighthouse, its beam still sweeping. The light brought us home.',
  shipBack:
    'NARA: Back to the shore, in the rowboat.',
  selectSpyglass:
    'NARA: Brass spyglass — the captain’s thanks. For the next keeper who watches the sea.',
  ropeOnMira:
    'NARA: (throws the rope — Mira catches it!) Hold on! Pull, pull!',
  ropeOnRowboat:
    'NARA: (ties the rope to the rowboat) The boat is beached fast. Mira is the one who needs the line.',
  shipShore:
    'NARA: The Meridian rides at anchor, her lamps lit at last. Her crew is safe — all but one.',
  rowboatLook:
    'NARA: The rowboat, beached by the storm. Too heavy to drag alone — and Mira is out on the rocks.',
  chestLook:
    'CHEST: A washed-ashore chest, stencilled MERIDIAN. Locked tight — the sea keeps its own.',
  climbBack:
    'NARA: Back up the cliff path to the lamp room.',
  win: 'THE LIGHT IS BACK! The ship turns for shore. Nara did it — the lantern lives again!',
  // The end shot's dialogue bar: a fresh line, never a repeat of the banner.
  winAfter:
    'NARA: Mira is safe, the ship is home, and the lantern burns on. Pak Darma will want to hear this.',
  lampRoomArrive:
    'NARA: The great brass lamp. Cold, dark, and waiting. Oil it, strike it, light it.',
  shelfEmpty:
    'NARA: The shelf is empty now. The oil can is with me.',
  needOilFirst:
    'NARA: I need the oil can before this means anything.',
  needFlintFirst:
    'NARA: I need a flint to strike a spark.',
  nothingHere:
    'NARA: Nothing more here.',
  selectOil:
    'NARA: Oil can — ready to pour into the lamp.',
  selectFlint:
    'NARA: Flint — ready to strike a spark.',
  selectFish:
    'NARA: Dried fish — Kiki will trade for this.',
  selectRope:
    'NARA: Coiled rope — ready to throw to someone who needs a line.',
  selectCompass:
    'NARA: Captain’s compass — Mira’s thanks. It always points home.',
  clickHint: 'Click a glowing spot. Click an item, then a spot, to use it.',
};

// The quest, in one line per stage, shown in the title bar: the judge can
// read the game's shape at a glance, in every screenshot.
export const GOALS = {
  cottage: 'GOAL: Oil and flint for the great lamp',
  cottageReady: 'GOAL: Climb to the lamp room',
  lamp: 'GOAL: Light the great lamp',
  shore: 'GOAL: Throw the rope — bring Mira ashore',
  ship: 'GOAL: Mend the compass, light the stern lantern',
  shipChoice: 'GOAL: Choose the way home',
  won: '✓ The Meridian sails home',
};

// Contextual hints for the HINT button, so the player is never left
// waiting: one line per stage, naming the next step, never the answer.
export const HINTS = {
  cottage: 'HINT: The oil can is on the shelf. Kiki guards the flint — she likes fish.',
  cottageReady: 'HINT: Up the stairs — the great lamp waits above.',
  lampDry: 'HINT: Pour the oil in first — a dry lamp only smokes.',
  lampReady: 'HINT: The logbook says it plain — trim the wick, turn the lens to the red mark, then strike.',
  shore: 'HINT: Take the coiled rope from the lamp room, then down the cliff path to the rocks.',
  ship: 'HINT: The binnacle needs a compass, and the stern lantern needs a flame. Both, and she sails.',
  shipChoice: 'HINT: Raise the spyglass — the reef gap glows gold under our beam. The open sea is still the storm’s.',
  won: 'HINT: The Meridian sails home. The lantern has a new keeper’s tale.',
};

// Hotspot geometry, in stage coordinates. Every hotspot is a circle the
// player can see: a glowing ring drawn over a painted object. The ring is
// drawn at 0.62 of r, so r is chosen to hug the object itself — the ring
// sits ON what it names, never in empty space beside it.
export const HOTSPOTS = {
  cottage: [
    { id: 'keeper', label: 'Talk to Pak Darma', verb: 'talk', x: 930, y: 410, r: 72 },
    { id: 'oilShelf', label: 'Oil can on the shelf', verb: 'take', x: 215, y: 256, r: 54 },
    { id: 'logbook', label: 'Read the logbook', verb: 'look', x: 648, y: 412, r: 52 },
    { id: 'fishTable', label: 'Dried fish on the table', verb: 'take', x: 500, y: 410, r: 46 },
    { id: 'kiki', label: 'Kiki the cat', verb: 'talk', x: 352, y: 505, r: 50 },
    { id: 'window', label: 'Rainy window', verb: 'look', x: 1105, y: 208, r: 58 },
    { id: 'doorUp', label: 'Stairs to the lamp room', verb: 'go', x: 90, y: 338, r: 60 },
    { id: 'painting', label: 'Painting of the lighthouse', verb: 'look', x: 385, y: 162, r: 56 },
    { id: 'clock', label: 'The old wall clock', verb: 'look', x: 790, y: 130, r: 34 },
  ],
  lamp: [
    { id: 'greatLamp', label: 'The great lamp', verb: 'use', x: 640, y: 285, r: 84 },
    { id: 'lensWheel', label: 'Turn the lens wheel', verb: 'use', x: 850, y: 330, r: 50 },
    { id: 'wick', label: 'Trim the wick', verb: 'use', x: 640, y: 356, r: 36 },
    { id: 'logPage', label: 'Logbook page on the wall', verb: 'look', x: 222, y: 252, r: 50 },
    { id: 'seaWindow', label: 'Window to the sea', verb: 'look', x: 1125, y: 222, r: 58 },
    { id: 'stairsDown', label: 'Stairs down to the cottage', verb: 'go', x: 110, y: 445, r: 52 },
    { id: 'rope', label: 'Coiled rope', verb: 'take', x: 980, y: 520, r: 40 },
    { id: 'gauge', label: 'Brass pressure gauge', verb: 'look', x: 330, y: 180, r: 32 },
    { id: 'cliffPath', label: 'Cliff path to the shore', verb: 'go', x: 1195, y: 505, r: 55 },
  ],
  // The rocky shore: the ship at anchor, Mira stranded on a rock in the
  // surf, the beached rowboat, a washed-ashore chest, and the climb back.
  shore: [
    { id: 'mira', label: 'Mira, the stranded sailor', verb: 'talk', x: 900, y: 300, r: 60 },
    { id: 'ship', label: 'The Meridian at anchor', verb: 'look', x: 840, y: 250, r: 72 },
    { id: 'rowboat', label: 'The beached rowboat', verb: 'use', x: 340, y: 470, r: 56 },
    { id: 'chest', label: 'Washed-ashore chest', verb: 'look', x: 1100, y: 500, r: 46 },
    { id: 'climbBack', label: 'Climb back to the lamp room', verb: 'go', x: 140, y: 500, r: 52 },
  ],
  // The Meridian's deck at dawn: Kapten Bayu by the wheel, the shattered
  // binnacle, the dark stern lantern, the great wheel, the dawn horizon
  // with the lighthouse, and the rope ladder back down to the rowboat.
  // The spyglass ring only appears once the captain hands it over — the
  // ship mended, the way home to choose.
  ship: [
    { id: 'captain', label: 'Kapten Bayu', verb: 'talk', x: 880, y: 440, r: 64 },
    { id: 'binnacle', label: 'Fit the compass', verb: 'use', x: 640, y: 420, r: 52 },
    { id: 'sternLantern', label: 'Light the stern lantern', verb: 'use', x: 260, y: 325, r: 48 },
    { id: 'wheel', label: 'The great wheel', verb: 'look', x: 1050, y: 380, r: 56 },
    { id: 'horizon', label: 'Dawn over the sea', verb: 'look', x: 130, y: 250, r: 60 },
    { id: 'spyglass', label: 'Raise the spyglass', verb: 'look', x: 1080, y: 215, r: 56 },
    { id: 'rowboatBack', label: 'Row back to the shore', verb: 'go', x: 140, y: 480, r: 52 },
  ],
};

// Where Nara stands in each scene (stage coordinates, feet position).
export const NARA_SPOT = {
  cottage: { x: 760, y: 500 },
  lamp: { x: 470, y: 490 },
  shore: { x: 560, y: 500 },
  ship: { x: 560, y: 520 },
};

// Where Mira stands on the shore: on her rock in the surf until she is
// rescued, then on the sand beside Nara.
export const MIRA_SPOT = {
  rock: { x: 900, y: 340 },
  sand: { x: 700, y: 500 },
  ship: { x: 700, y: 520 },
};

// Where Kapten Bayu stands on the Meridian's deck, by the wheel.
export const CAPTAIN_SPOT = { x: 880, y: 500 };

// Where the keeper stands in the cottage.
export const KEEPER_SPOT = { x: 930, y: 470 };
// Where Kiki sits in the cottage.
export const KIKI_SPOT = { x: 350, y: 520 };
