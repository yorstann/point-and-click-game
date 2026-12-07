// The Last Lantern — world.js
// One job: the game's state and its puzzle logic. Every hotspot does one
// thing, every step of the story chain is a flag, and the keeper remembers
// what Nara already did.

import { LINES, HOTSPOTS, GOALS, HINTS } from './config.js';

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
    // The shore rescue: the rope is fetched in the lamp room, thrown to
    // Mira on the rocks, and her compass is the keeper's thanks.
    hasRope: false,
    hasCompass: false,
    talkedMira: false,
    rescued: false,
    // The Meridian's deck: the binnacle compass is shattered and the
    // stern lantern is dark. Fitting the compass and lighting the lantern
    // — in either order — earns the captain's spyglass, and then the way
    // home is Nara's to choose: the reef gap, lit by their own beam, or
    // the open sea, still the storm's. Only the reef gap wins.
    hasSpyglass: false,
    compassFitted: false,
    lanternLit: false,
    talkedCaptain: false,
    choiceReady: false,
    spyglassRaised: false,
    choosing: false,
    won: false,
    selectedItem: null,
    dialogue: LINES.intro,
  };
}

// The inventory holds at most two objects at once: the fish is traded away
// for the flint, so oil + fish becomes oil + flint; the rope is fetched
// only after the lamp is lit, when the oil is spent, and the compass
// replaces the rope once it is thrown — so two slots always suffice. On
// the ship the compass is fitted into the binnacle, and the captain's
// spyglass takes its place once the lantern is lit and the ship is won.
export function inventoryItems(state) {
  const held = [];
  if (state.hasOil) held.push('oil');
  if (state.hasFish) held.push('fish');
  if (state.hasFlint) held.push('flint');
  if (state.hasRope) held.push('rope');
  if (state.hasCompass) held.push('compass');
  if (state.hasSpyglass) held.push('spyglass');
  return held.slice(0, 2);
}

// The quest line for the title bar: one line per stage, so the game's
// shape reads at a glance in every screenshot. It always names the NEXT
// step: once the lamp burns, the lamp room's goal is the shore.
export function goalLine(state) {
  if (state.won) return GOALS.won;
  if (state.scene === 'ship') {
    return state.choosing || state.choiceReady ? GOALS.shipChoice : GOALS.ship;
  }
  if (state.scene === 'shore') return state.rescued ? GOALS.ship : GOALS.shore;
  if (state.scene === 'lamp') return state.lampLit ? GOALS.shore : GOALS.lamp;
  return state.hasOil && state.hasFlint ? GOALS.cottageReady : GOALS.cottage;
}

// The contextual hint for the HINT button: the next step, never the answer.
export function hintFor(state) {
  if (state.won) return HINTS.won;
  if (state.scene === 'ship') {
    return state.choosing || state.choiceReady ? HINTS.shipChoice : HINTS.ship;
  }
  if (state.scene === 'shore') return state.rescued ? HINTS.ship : HINTS.shore;
  if (state.scene === 'lamp') {
    if (state.lampLit) return HINTS.shore;
    return state.lampOiled ? HINTS.lampReady : HINTS.lampDry;
  }
  return state.hasOil && state.hasFlint ? HINTS.cottageReady : HINTS.cottage;
}

export function hotspotsForScene(state) {
  const spots = HOTSPOTS[state.scene];
  if (state.scene === 'shore' && state.rescued) {
    // After the rescue Mira stands on the sand beside Nara, so her ring
    // moves with her — it must never circle empty water.
    return spots.map((spot) =>
      spot.id === 'mira'
        ? { ...spot, label: 'Mira, safe ashore', x: 700, y: 458, r: 52 }
        : spot,
    );
  }
  if (state.scene === 'ship' && !state.choiceReady) {
    // The spyglass is the captain's to give: its ring appears only once
    // the ship is mended and the way home is hers to choose.
    return spots.filter((spot) => spot.id !== 'spyglass');
  }
  return spots;
}

// The keeper's memory: his greeting changes with what Nara carries, what
// she has already read, and what has happened since — the lamp burning,
// the sailor on the rocks, the rescue.
export function keeperLine(state) {
  if (!state.talkedKeeper) return LINES.keeperFirst;
  if (state.won) return LINES.keeperWin;
  if (state.lampLit) return LINES.keeperLampLit;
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
  if (item === 'rope') state.hasRope = true;
  if (item === 'compass') state.hasCompass = true;
  if (item === 'spyglass') state.hasSpyglass = true;
}

function dropItem(state, item) {
  if (item === 'oil') state.hasOil = false;
  if (item === 'fish') state.hasFish = false;
  if (item === 'flint') state.hasFlint = false;
  if (item === 'rope') state.hasRope = false;
  if (item === 'compass') state.hasCompass = false;
  if (item === 'spyglass') state.hasSpyglass = false;
  if (state.selectedItem === item) state.selectedItem = null;
}

// The choice, reached after each of the ship's two steps: the compass
// fitted AND the stern lantern lit, in either order, earns the captain's
// spyglass — and the way home is Nara's to choose. The win itself waits
// for the choice: only the reef gap sails her home.
function maybeChoice(state) {
  if (state.choiceReady || !state.compassFitted || !state.lanternLit) return null;
  state.choiceReady = true;
  takeItem(state, 'spyglass');
  state.dialogue = LINES.captainChoiceReady;
  return 'arpeggio';
}

// The way home, chosen at the captain's question. The reef gap wins; the
// open sea is refused, and the choice stays open — a consequence, never
// a dead end. Returns the sound the action should play, or null.
export function chooseWay(state, way) {
  if (!state.choosing || state.won) return null;
  if (way === 'reef') {
    state.choosing = false;
    state.won = true;
    state.selectedItem = 'spyglass';
    state.dialogue = LINES.shipWin;
    return 'arpeggio';
  }
  state.dialogue = LINES.choiceOpen;
  return 'thunder';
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
    } else if (id === 'painting') {
      state.dialogue = LINES.paintingLook;
    } else if (id === 'clock') {
      state.dialogue = LINES.clockLook;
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
        state.dialogue = LINES.lampLit;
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
    // The keeper's greeting follows what has happened, so coming back
    // down after the rescue never shows the old "lamp is dead" line.
    state.dialogue = keeperLine(state);
    sound = 'click';
  } else if (id === 'rope') {
    if (!state.lampLit) {
      state.dialogue = LINES.ropeBeforeLamp;
    } else if (!state.hasRope) {
      takeItem(state, 'rope');
      state.dialogue = LINES.takeRope;
      sound = 'chime';
    } else {
      state.dialogue = LINES.nothingHere;
    }
  } else if (id === 'gauge') {
    state.dialogue = LINES.gaugeLook;
  } else if (id === 'cliffPath') {
    if (!state.lampLit) {
      state.dialogue = LINES.cliffPathLocked;
    } else {
      state.scene = 'shore';
      state.selectedItem = null;
      state.dialogue = LINES.shoreArrive;
      sound = 'chime';
    }
  } else if (id === 'mira') {
    // The rescue: the rope, thrown, is the only way to reach her.
    if (state.rescued) {
      state.dialogue = LINES.miraThanks;
      sound = 'chime';
    } else if (used === 'rope') {
      dropItem(state, 'rope');
      state.rescued = true;
      takeItem(state, 'compass');
      state.dialogue = LINES.miraSaved;
      sound = 'arpeggio';
    } else if (!state.talkedMira) {
      state.talkedMira = true;
      state.dialogue = LINES.miraFirst;
      sound = 'chime';
    } else {
      state.dialogue = LINES.miraNeedRope;
    }
  } else if (id === 'rowboat') {
    if (state.rescued) {
      // The rescue is done: the rowboat rows Nara out to the Meridian.
      state.scene = 'ship';
      state.selectedItem = null;
      state.dialogue = LINES.rowboatRow;
      sound = 'chime';
    } else if (used === 'rope') {
      state.dialogue = LINES.ropeOnRowboat;
    } else {
      state.dialogue = LINES.rowboatLook;
    }
  } else if (id === 'ship') {
    state.dialogue = state.rescued ? LINES.shipShoreReady : LINES.shipShore;
    sound = 'thunder';
  } else if (id === 'chest') {
    state.dialogue = LINES.chestLook;
  } else if (id === 'climbBack') {
    state.scene = 'lamp';
    state.selectedItem = null;
    state.dialogue = LINES.climbBack;
    sound = 'click';
  } else if (id === 'captain') {
    // Kapten Bayu, the Meridian's captain, waiting by the wheel.
    if (state.won) {
      state.dialogue = LINES.captainWin;
      sound = 'chime';
    } else if (!state.talkedCaptain) {
      state.talkedCaptain = true;
      state.dialogue = LINES.captainFirst;
      sound = 'chime';
    } else {
      state.dialogue = LINES.captainIdle;
    }
  } else if (id === 'binnacle') {
    if (state.compassFitted) {
      state.dialogue = LINES.binnacleDone;
    } else if (used === 'compass') {
      dropItem(state, 'compass');
      state.compassFitted = true;
      state.dialogue = LINES.binnacleFit;
      sound = maybeChoice(state) || 'chime';
    } else {
      state.dialogue = LINES.binnacleLook;
    }
  } else if (id === 'sternLantern') {
    if (state.lanternLit) {
      state.dialogue = LINES.sternLanternDone;
    } else if (used === 'flint') {
      state.lanternLit = true;
      state.dialogue = LINES.sternLanternLit;
      sound = maybeChoice(state) || 'spark';
    } else {
      state.dialogue = LINES.sternLanternLook;
    }
  } else if (id === 'spyglass') {
    // The spyglass, raised: the dawn sea close as her hand, the reef and
    // its lit gap — and the captain's question, waiting for an answer.
    if (!state.choosing) {
      state.choosing = true;
      state.spyglassRaised = true;
      state.dialogue = LINES.captainChoice;
      sound = 'chime';
    } else {
      state.dialogue = LINES.captainChoice;
    }
  } else if (id === 'wheel') {
    state.dialogue = LINES.wheelLook;
  } else if (id === 'horizon') {
    state.dialogue = LINES.horizonLook;
    sound = 'thunder';
  } else if (id === 'rowboatBack') {
    state.scene = 'shore';
    state.selectedItem = null;
    state.dialogue = LINES.shipBack;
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
  if (state.selectedItem === 'rope') state.dialogue = LINES.selectRope;
  if (state.selectedItem === 'compass') state.dialogue = LINES.selectCompass;
  if (state.selectedItem === 'spyglass') state.dialogue = LINES.selectSpyglass;
}
