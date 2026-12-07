// The Last Lantern — input.js
// One job: the mouse. It turns a browser pointer into stage coordinates,
// finds what the pointer is over (hotspot, inventory slot, mute button),
// picks the cursor that says what answers back, and hands clicks to the
// world. Keyboard: M mutes, Esc deselects.

import { CANVAS_W, CANVAS_H, INV_TOP, INV_H, ITEMS } from './config.js';
import { hotspotsForScene, inventoryItems } from './world.js';

export const MUTE_BUTTON = { x: CANVAS_W - 116, y: 14, w: 102, h: 34 };
export const HINT_BUTTON = { x: CANVAS_W - 226, y: 14, w: 96, h: 34 };

// The two ways home, drawn in the dialogue bar while the captain's
// question waits. Geometry must match drawChoiceButton in render.js.
export const CHOICE_BUTTONS = {
  reef: { x: 280, y: 640, w: 280, h: 26 },
  open: { x: 720, y: 640, w: 280, h: 26 },
};

export function choiceAt(state, px, py) {
  if (!state.choosing || state.won) return null;
  if (pointInRect(px, py, CHOICE_BUTTONS.reef)) return 'reef';
  if (pointInRect(px, py, CHOICE_BUTTONS.open)) return 'open';
  return null;
}

export function inventorySlots(state) {
  const held = inventoryItems(state);
  const slots = [];
  for (let i = 0; i < 2; i++) {
    slots.push({
      index: i,
      item: held[i] || null,
      x: 24 + i * 108,
      y: INV_TOP + 16,
      w: 96,
      h: 88,
    });
  }
  return slots;
}

export function pointInRect(px, py, r) {
  return px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h;
}

export function hotspotAt(state, px, py) {
  for (const spot of hotspotsForScene(state)) {
    const dx = px - spot.x;
    const dy = py - spot.y;
    if (dx * dx + dy * dy <= spot.r * spot.r) return spot;
  }
  return null;
}

export function slotAt(state, px, py) {
  for (const slot of inventorySlots(state)) {
    if (pointInRect(px, py, slot)) return slot;
  }
  return null;
}

// The cursor that says what answers back: a hand for talk, a grab for take,
// an eye for look, a gear for use, a boot for go.
export function cursorFor(spot) {
  if (!spot) return 'default';
  if (spot.verb === 'talk') return 'pointer';
  if (spot.verb === 'take') return 'grab';
  if (spot.verb === 'look') return 'help';
  if (spot.verb === 'use') return 'crosshair';
  if (spot.verb === 'go') return 'pointer';
  return 'pointer';
}

export class Pointer {
  constructor(canvas, state, sounds, onAction) {
    this.canvas = canvas;
    this.state = state;
    this.sounds = sounds;
    this.onAction = onAction; // (kind, payload) => void
    this.mouse = { x: -1, y: -1 };
    this.hoverSpot = null;
    this.hoverSlot = null;

    canvas.addEventListener('mousemove', (e) => this.update(e));
    canvas.addEventListener('click', (e) => this.click(e));
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' || e.key === 'm' || e.key === 'M') {
        this.onAction(e.key === 'Escape' ? 'deselect' : 'mute', null);
      }
    });
  }

  toStage(event) {
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * CANVAS_W,
      y: ((event.clientY - rect.top) / rect.height) * CANVAS_H,
    };
  }

  update(event) {
    const p = this.toStage(event);
    this.mouse = p;
    const spot = hotspotAt(this.state, p.x, p.y);
    const slot = pointInRect(p.x, p.y, MUTE_BUTTON) || pointInRect(p.x, p.y, HINT_BUTTON)
      ? null
      : slotAt(this.state, p.x, p.y);
    if (spot && spot !== this.hoverSpot) this.sounds.hover();
    this.hoverSpot = spot;
    this.hoverSlot = slot;
    this.canvas.style.cursor = pointInRect(p.x, p.y, MUTE_BUTTON) || pointInRect(p.x, p.y, HINT_BUTTON)
      ? 'pointer'
      : choiceAt(this.state, p.x, p.y)
        ? 'pointer'
        : slot
          ? 'pointer'
          : cursorFor(spot);
  }

  click(event) {
    const p = this.toStage(event);
    if (pointInRect(p.x, p.y, HINT_BUTTON)) {
      this.onAction('hint', null);
      return;
    }
    if (pointInRect(p.x, p.y, MUTE_BUTTON)) {
      this.onAction('mute', null);
      return;
    }
    const choice = choiceAt(this.state, p.x, p.y);
    if (choice) {
      this.onAction('choice', choice);
      return;
    }
    const slot = slotAt(this.state, p.x, p.y);
    if (slot && slot.item) {
      this.onAction('select', slot.item);
      return;
    }
    const spot = hotspotAt(this.state, p.x, p.y);
    if (spot) {
      this.onAction('hotspot', spot.id);
      return;
    }
    // Clicking empty space clears the selection and the hover.
    this.onAction('deselect', null);
  }
}
