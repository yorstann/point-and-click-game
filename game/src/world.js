// The Last Lantern — world.js
// One job: the game's state and its puzzle logic. Every hotspot does one
// thing, every step of the story chain is a flag, and the keeper remembers
// what Nara already did.

import { LINES, HOTSPOTS } from './config.js';

export function freshState() {
  return {
    scene: 'cottage',
    talkedKeeper: false,
    hasOil: false,
    hasFlint: false,
    hasFish: false,
    fedCat: false,
    readLogbook: false,
    lampOiled: false,
    wickTrimmed: false,
    lensTurned: false,
    lampLit: false,
    sparkBurst: 0,
    // Visual only, set by the puzzle screenshot: the lamp mid-catch.
    igniting: false,
    won: false,
    selectedItem: null,
    dialogue: LINES.intro,
  };
}

// The inventory holds at most two objects at once: the fish is traded away
// for the flint, so oil + fish becomes oil + flint.
export function inventoryItems(state) {
  const held = [];
  if (state.hasOil) held.push('oil');
  if (state.hasFish) held.push('fish');
  if (state.hasFlint) held.push('flint');
  return held.slice(0, 2);
}

export function hotspotsForScene(state) {
  return HOTSPOTS[state.scene];
}

// The keeper's memory: his greeting changes with what Nara carries and
// what she has already read.
export function keeperLine(state) {
  if (!state.talkedKeeper) return LINES.keeperFirst;
  if (state.readLogbook) return LINES.keeperAfterRead;
  if (state.hasOil && state.hasFlint) return LINES.keeperBoth;
  if (state.hasOil) return LINES.keeperOilOnly;
  if (state.hasFlint) return LINES.keeperFlintOnly;
  return LINES.keeperIdle;
}

function takeItem(state, item) {
  if (item === 'oil') state.hasOil = true;
  if (item === 'fish') state.hasFish = true;
  if (item === 'flint') state.hasFlint = true;
}

function dropItem(state, item) {
  if (item === 'oil') state.hasOil = false;
  if (item === 'fish') state.hasFish = false;
  if (item === 'flint') state.hasFlint = false;
  if (state.selectedItem === item) state.selectedItem = null;
}

// One hotspot click. Returns the sound the action should play:
// 'click', 'chime', 'spark', 'thunder', 'arpeggio', 'purr' or null.
export function doHotspot(state, id) {
  const used = state.selectedItem;
  let sound = 'click';

  if (state.scene === 'cottage') {
    if (id === 'keeper') {
      state.talkedKeeper = true;
      state.dialogue = keeperLine(state);
      sound = 'chime';
    } else if (id === 'oilShelf') {
      if (!state.hasOil) {
        takeItem(state, 'oil');
        state.dialogue = LINES.takeOil;
        sound = 'chime';
      } else {
        state.dialogue = LINES.shelfEmpty;
      }
    } else if (id === 'logbook') {
      state.readLogbook = true;
      state.dialogue = LINES.readLogbook;
      sound = 'chime';
    } else if (id === 'fishTable') {
      if (!state.hasFish && !state.fedCat) {
        takeItem(state, 'fish');
        state.dialogue = LINES.takeFish;
        sound = 'chime';
      } else {
        state.dialogue = LINES.nothingHere;
      }
    } else if (id === 'kiki') {
      if (used === 'fish') {
        dropItem(state, 'fish');
        state.fedCat = true;
        takeItem(state, 'flint');
        state.dialogue = LINES.giveFish;
        sound = 'purr';
      } else if (!state.fedCat) {
        state.dialogue = LINES.kikiHungry;
      } else {
        state.dialogue = LINES.kikiFed;
        sound = 'purr';
      }
    } else if (id === 'window') {
      state.dialogue = LINES.windowCottage;
      sound = 'thunder';
    } else if (id === 'doorUp') {
      if (state.hasOil && state.hasFlint) {
        state.scene = 'lamp';
        state.selectedItem = null;
        state.dialogue = LINES.lampRoomArrive;
        sound = 'chime';
      } else {
        state.dialogue = LINES.doorLocked;
      }
    }
    return sound;
  }

  // Lamp room.
  if (id === 'greatLamp') {
    if (state.lampLit) {
      state.dialogue = LINES.lampLit;
      sound = 'arpeggio';
    } else if (used === 'oil' && !state.lampOiled) {
      dropItem(state, 'oil');
      state.lampOiled = true;
      state.dialogue = LINES.oilLamp;
      sound = 'chime';
    } else if (used === 'flint' && state.lampOiled) {
      state.sparkBurst = 1;
      if (!state.wickTrimmed) {
        state.dialogue = 'NARA: The wick is too long — it only smokes. Trim it short first.';
        sound = 'spark';
      } else if (!state.lensTurned) {
        state.dialogue = 'NARA: It catches, but the light scatters everywhere. Turn the lens wheel to the red mark first.';
        sound = 'spark';
      } else {
        state.lampLit = true;
        state.won = true;
        state.dialogue = LINES.win;
        sound = 'arpeggio';
      }
    } else if (used === 'flint' && !state.lampOiled) {
      state.dialogue = LINES.strikeNoOil;
      sound = 'spark';
    } else if (!state.lampOiled) {
      state.dialogue = LINES.needOilFirst;
    } else {
      state.dialogue = LINES.needFlintFirst;
    }
  } else if (id === 'lensWheel') {
    state.lensTurned = true;
    state.dialogue = LINES.lensWheel;
    sound = 'chime';
  } else if (id === 'wick') {
    state.wickTrimmed = true;
    state.dialogue = LINES.wickTrim;
    sound = 'click';
  } else if (id === 'logPage') {
    state.readLogbook = true;
    state.dialogue = LINES.readLogbook;
    sound = 'chime';
  } else if (id === 'seaWindow') {
    state.dialogue = LINES.windowLampRoom;
    sound = 'thunder';
  } else if (id === 'stairsDown') {
    state.scene = 'cottage';
    state.selectedItem = null;
    state.dialogue = LINES.keeperIdle;
    sound = 'click';
  }
  return sound;
}

// Clicking an inventory slot selects the item (or deselects it).
export function toggleSelectItem(state, itemId) {
  if (!itemId) return;
  state.selectedItem = state.selectedItem === itemId ? null : itemId;
  if (state.selectedItem === 'oil') state.dialogue = LINES.selectOil;
  if (state.selectedItem === 'flint') state.dialogue = LINES.selectFlint;
  if (state.selectedItem === 'fish') state.dialogue = LINES.selectFish;
}
