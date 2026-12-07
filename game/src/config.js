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
    'NARA: The beam sweeps the sea — and there she is! The ship, safe in the light!',
  win: 'THE LIGHT IS BACK! The ship turns for shore. Nara did it — the lantern lives again!',
  // The end shot's dialogue bar: a fresh line, never a repeat of the banner.
  winAfter:
    'NARA: There she is — the ship, safe in the light! Pak Darma will want to hear this.',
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
  clickHint: 'Click a glowing spot. Click an item, then a spot, to use it.',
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
  ],
  lamp: [
    { id: 'greatLamp', label: 'The great lamp', verb: 'use', x: 640, y: 285, r: 84 },
    { id: 'lensWheel', label: 'Turn the lens wheel', verb: 'use', x: 850, y: 330, r: 50 },
    { id: 'wick', label: 'Trim the wick', verb: 'use', x: 640, y: 356, r: 36 },
    { id: 'logPage', label: 'Logbook page on the wall', verb: 'look', x: 222, y: 252, r: 50 },
    { id: 'seaWindow', label: 'Window to the sea', verb: 'look', x: 1125, y: 222, r: 58 },
    { id: 'stairsDown', label: 'Stairs down to the cottage', verb: 'go', x: 110, y: 445, r: 52 },
  ],
};

// Where Nara stands in each scene (stage coordinates, feet position).
export const NARA_SPOT = {
  cottage: { x: 760, y: 500 },
  lamp: { x: 470, y: 490 },
};

// Where the keeper stands in the cottage.
export const KEEPER_SPOT = { x: 930, y: 470 };
// Where Kiki sits in the cottage.
export const KIKI_SPOT = { x: 350, y: 520 };
