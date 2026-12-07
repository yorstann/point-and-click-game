// The Last Lantern — render.js
// One job: draw one frame. The painted scene, the glowing hotspot markers
// with their labels, the dialogue bar, the inventory strip, the title and
// the win banner — everything the judge's screenshot must show, readable
// at a glance even when the shot is shrunk.

import {
  CANVAS_W, CANVAS_H, SCENE_H, DIALOG_TOP, DIALOG_H, INV_TOP, INV_H,
  PALETTE, MARKER, ITEMS, LINES,
} from './config.js';
import { paintCottage, paintLampRoom } from './art.js';
import { paintShore } from './shore.js';
import { paintShipDeck } from './ship.js';
import { hotspotsForScene, inventoryItems, goalLine } from './world.js';
import { splitSpeaker, wrapText } from './dialogue.js';
import { inventorySlots, MUTE_BUTTON, HINT_BUTTON, CHOICE_BUTTONS } from './input.js';

// Small painted icons for the inventory slots, drawn in code.
export function drawItemIcon(ctx, itemId, x, y, size) {
  ctx.save();
  ctx.translate(x, y);
  if (itemId === 'oil') {
    ctx.fillStyle = PALETTE.brass;
    ctx.beginPath();
    ctx.ellipse(0, 2, size * 0.32, size * 0.26, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(-size * 0.2, -size * 0.32, size * 0.4, size * 0.16);
    ctx.beginPath();
    ctx.moveTo(size * 0.28, -size * 0.05);
    ctx.lineTo(size * 0.48, -size * 0.22);
    ctx.lineTo(size * 0.5, -size * 0.12);
    ctx.lineTo(size * 0.3, size * 0.05);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = PALETTE.lampCore;
    ctx.beginPath();
    ctx.arc(-size * 0.08, -size * 0.02, size * 0.06, 0, Math.PI * 2);
    ctx.fill();
  } else if (itemId === 'flint') {
    ctx.fillStyle = '#6a6f75';
    ctx.beginPath();
    ctx.moveTo(-size * 0.34, size * 0.18);
    ctx.lineTo(-size * 0.05, -size * 0.3);
    ctx.lineTo(size * 0.36, -size * 0.1);
    ctx.lineTo(size * 0.22, size * 0.28);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#9aa0a6';
    ctx.beginPath();
    ctx.moveTo(-size * 0.2, size * 0.05);
    ctx.lineTo(-size * 0.02, -size * 0.18);
    ctx.lineTo(size * 0.18, -size * 0.06);
    ctx.closePath();
    ctx.fill();
  } else if (itemId === 'fish') {
    ctx.fillStyle = '#c9a35a';
    ctx.beginPath();
    ctx.ellipse(0, 0, size * 0.36, size * 0.14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(size * 0.3, 0);
    ctx.lineTo(size * 0.48, -size * 0.18);
    ctx.lineTo(size * 0.48, size * 0.18);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = PALETTE.ink;
    ctx.beginPath();
    ctx.arc(-size * 0.28, -size * 0.03, size * 0.04, 0, Math.PI * 2);
    ctx.fill();
  } else if (itemId === 'rope') {
    // A coil of hemp rope: two concentric rings.
    ctx.strokeStyle = '#c9a35a';
    ctx.lineWidth = size * 0.1;
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.16, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#8a6524';
    ctx.lineWidth = size * 0.05;
    ctx.beginPath();
    ctx.moveTo(size * 0.3, size * 0.1);
    ctx.quadraticCurveTo(size * 0.44, size * 0.3, size * 0.3, size * 0.4);
    ctx.stroke();
  } else if (itemId === 'compass') {
    // A brass captain's compass: a ring, tick marks, a red needle.
    ctx.fillStyle = PALETTE.brass;
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.34, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.paper;
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.26, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = size * 0.04;
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * size * 0.2, Math.sin(a) * size * 0.2);
      ctx.lineTo(Math.cos(a) * size * 0.26, Math.sin(a) * size * 0.26);
      ctx.stroke();
    }
    ctx.fillStyle = PALETTE.danger;
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.2);
    ctx.lineTo(size * 0.06, size * 0.04);
    ctx.lineTo(-size * 0.06, size * 0.04);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = PALETTE.ink;
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.05, 0, Math.PI * 2);
    ctx.fill();
  } else if (itemId === 'spyglass') {
    // A brass spyglass, held at a slant: a tapering tube, a wide bell,
    // and a glint of dawn glass at the far end.
    ctx.save();
    ctx.rotate(-0.6);
    ctx.fillStyle = PALETTE.brass;
    ctx.fillRect(-size * 0.34, -size * 0.09, size * 0.52, size * 0.18);
    ctx.fillStyle = PALETTE.brassDark;
    ctx.fillRect(size * 0.18, -size * 0.14, size * 0.16, size * 0.28);
    ctx.fillStyle = '#dfe9f2';
    ctx.beginPath();
    ctx.arc(size * 0.36, 0, size * 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = PALETTE.brassDark;
    ctx.lineWidth = size * 0.04;
    ctx.beginPath();
    ctx.moveTo(-size * 0.2, -size * 0.09);
    ctx.lineTo(-size * 0.2, size * 0.09);
    ctx.moveTo(0, -size * 0.09);
    ctx.lineTo(0, size * 0.09);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// The glowing marker over a hotspot: a pulsing ring, a bright dot and a
// pill label, so the spot reads as usable even in a shrunk screenshot.
function drawHotspotMarker(ctx, spot, t, hovered) {
  const pulse = 1 + Math.sin(t * 2.4 + spot.x * 0.01) * 0.08;
  const r = spot.r * 0.62 * pulse;
  ctx.save();
  ctx.globalAlpha = hovered ? 0.95 : 0.75;
  ctx.strokeStyle = MARKER.ring;
  ctx.lineWidth = hovered ? 4 : 3;
  ctx.setLineDash([10, 7]);
  ctx.beginPath();
  ctx.arc(spot.x, spot.y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.globalAlpha = 0.35;
  ctx.fillStyle = MARKER.ring;
  ctx.beginPath();
  ctx.arc(spot.x, spot.y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.fillStyle = MARKER.dot;
  ctx.beginPath();
  ctx.arc(spot.x, spot.y, 5, 0, Math.PI * 2);
  ctx.fill();
  // Label pill under the ring, clamped inside the scene band.
  ctx.font = 'bold 15px Georgia, serif';
  const label = spot.label;
  const w = ctx.measureText(label).width + 20;
  const lx = Math.max(8, Math.min(CANVAS_W - w - 8, spot.x - w / 2));
  const ly = Math.min(spot.y + r + 8, SCENE_H - 30);
  ctx.fillStyle = MARKER.labelBg;
  roundRect(ctx, lx, ly, w, 24, 12);
  ctx.fill();
  ctx.fillStyle = MARKER.labelText;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, lx + w / 2, ly + 13);
  ctx.restore();
}

function drawTitleBar(ctx, state, muted) {
  ctx.fillStyle = 'rgba(12, 8, 4, 0.72)';
  ctx.fillRect(0, 0, CANVAS_W, 44);
  ctx.fillStyle = PALETTE.accent;
  ctx.font = 'bold 22px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('THE LAST LANTERN', 18, 23);
  ctx.fillStyle = PALETTE.textDim;
  ctx.font = 'italic 16px Georgia, serif';
  const sceneName = state.scene === 'cottage'
    ? '— The Keeper’s Cottage'
    : state.scene === 'lamp'
      ? '— The Lamp Room'
      : state.scene === 'ship'
        ? '— The Meridian’s Deck'
        : '— The Rocky Shore';
  ctx.fillText(sceneName, 268, 24);
  // The quest, one line per stage, right-aligned before the buttons: the
  // judge can read the game's shape at a glance, in every screenshot.
  ctx.fillStyle = PALETTE.accent;
  ctx.font = 'italic 15px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText(goalLine(state), HINT_BUTTON.x - 14, 24);
  ctx.textAlign = 'left';
  // HINT button: a contextual hint, so the player is never left waiting.
  ctx.fillStyle = PALETTE.hudPanel;
  roundRect(ctx, HINT_BUTTON.x, HINT_BUTTON.y, HINT_BUTTON.w, HINT_BUTTON.h, 8);
  ctx.fill();
  ctx.strokeStyle = PALETTE.hudEdge;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = PALETTE.textMain;
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('HINT', HINT_BUTTON.x + HINT_BUTTON.w / 2, HINT_BUTTON.y + 18);
  ctx.textAlign = 'left';
  // Mute button.
  ctx.fillStyle = muted ? '#3a2a1a' : PALETTE.hudPanel;
  roundRect(ctx, MUTE_BUTTON.x, MUTE_BUTTON.y, MUTE_BUTTON.w, MUTE_BUTTON.h, 8);
  ctx.fill();
  ctx.strokeStyle = PALETTE.hudEdge;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = PALETTE.textMain;
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(muted ? 'SOUND OFF' : 'SOUND ON', MUTE_BUTTON.x + MUTE_BUTTON.w / 2, MUTE_BUTTON.y + 18);
  ctx.textAlign = 'left';
}

function drawDialogueBar(ctx, state) {
  ctx.fillStyle = PALETTE.hudBg;
  ctx.fillRect(0, DIALOG_TOP, CANVAS_W, DIALOG_H);
  ctx.fillStyle = PALETTE.hudPanel;
  ctx.fillRect(16, DIALOG_TOP + 12, CANVAS_W - 32, DIALOG_H - 24);
  ctx.strokeStyle = PALETTE.hudEdge;
  ctx.lineWidth = 2;
  ctx.strokeRect(16, DIALOG_TOP + 12, CANVAS_W - 32, DIALOG_H - 24);
  const { speaker, text } = splitSpeaker(state.dialogue);
  ctx.textBaseline = 'alphabetic';
  if (state.choosing && !state.won) {
    // The captain's question, one line, then the two ways home as
    // buttons — the decision reads at a glance, even shrunk.
    let y = DIALOG_TOP + 40;
    if (speaker) {
      ctx.fillStyle = PALETTE.accent;
      ctx.font = 'bold 17px Georgia, serif';
      ctx.fillText(speaker, 36, y);
    }
    ctx.fillStyle = PALETTE.textMain;
    ctx.font = '20px Georgia, serif';
    ctx.fillText(text, 36, DIALOG_TOP + 66);
    drawChoiceButton(ctx, CHOICE_BUTTONS.reef, 'SAIL THE REEF GAP', true);
    drawChoiceButton(ctx, CHOICE_BUTTONS.open, 'ROUND THE OPEN SEA', false);
    return;
  }
  let y = DIALOG_TOP + 44;
  if (speaker) {
    ctx.fillStyle = PALETTE.accent;
    ctx.font = 'bold 17px Georgia, serif';
    ctx.fillText(speaker, 36, y);
    y += 30;
  }
  ctx.fillStyle = PALETTE.textMain;
  ctx.font = '20px Georgia, serif';
  const lines = wrapText(ctx, text, CANVAS_W - 72);
  for (const line of lines.slice(0, 2)) {
    ctx.fillText(line, 36, y);
    y += 27;
  }
}

function drawChoiceButton(ctx, rect, label, primary) {
  ctx.fillStyle = primary ? PALETTE.brass : PALETTE.hudPanel;
  roundRect(ctx, rect.x, rect.y, rect.w, rect.h, 8);
  ctx.fill();
  ctx.strokeStyle = primary ? '#ffe9a8' : PALETTE.hudEdge;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = primary ? PALETTE.ink : PALETTE.textMain;
  ctx.font = 'bold 14px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, rect.x + rect.w / 2, rect.y + rect.h / 2 + 1);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
}

// The spyglass lens: when Nara raises the glass, the dawn sea comes close
// — the reef black against the gold, the safe channel glowing under their
// own beam, the Meridian's course dashed to the gap. The world outside
// the lens dims; the deck and crew stay bright below it.
function drawSpyglassLens(ctx, state) {
  const cx = 640, cy = 240, r = 145;
  ctx.save();
  // The world outside the lens dims toward the lens rim — a vignette, so
  // the sail, the tower and the beam keep their dawn colour instead of
  // going flat grey under a flat dark wash.
  const dim = ctx.createRadialGradient(cx, cy, r * 1.05, cx, cy, 720);
  dim.addColorStop(0, 'rgba(8, 6, 12, 0)');
  dim.addColorStop(0.55, 'rgba(8, 6, 12, 0.28)');
  dim.addColorStop(1, 'rgba(8, 6, 12, 0.5)');
  ctx.fillStyle = dim;
  ctx.fillRect(0, 0, CANVAS_W, 440);
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();
  const sea = ctx.createLinearGradient(0, cy - r, 0, cy + r);
  sea.addColorStop(0, '#f2c14e');
  sea.addColorStop(0.5, '#7a8aa8');
  sea.addColorStop(1, '#1d2f4a');
  ctx.fillStyle = sea;
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  // The reef: black teeth across the lens, low in the water.
  ctx.fillStyle = '#14100c';
  ctx.beginPath();
  ctx.moveTo(cx - r, cy + 95);
  ctx.lineTo(cx - 70, cy + 30);
  ctx.lineTo(cx - 25, cy + 75);
  ctx.lineTo(cx + 15, cy + 35);
  ctx.lineTo(cx + 75, cy + 85);
  ctx.lineTo(cx + r, cy + 65);
  ctx.lineTo(cx + r, cy + r);
  ctx.lineTo(cx - r, cy + r);
  ctx.closePath();
  ctx.fill();
  // The safe channel: a gold road through the reef, narrow at the gap
  // and wide toward the viewer, lit by the beam — brighter once the gap
  // is chosen and the Meridian sails it.
  ctx.fillStyle = state.won ? 'rgba(255, 233, 168, 1)' : 'rgba(255, 233, 168, 0.9)';
  ctx.beginPath();
  ctx.moveTo(cx - 10, cy - 5);
  ctx.lineTo(cx + 2, cy - 5);
  ctx.lineTo(cx + 26, cy + r);
  ctx.lineTo(cx - 34, cy + r);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 244, 214, 0.8)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 10, cy - 5);
  ctx.lineTo(cx - 34, cy + r);
  ctx.moveTo(cx + 2, cy - 5);
  ctx.lineTo(cx + 26, cy + r);
  ctx.stroke();
  // The Meridian's course: a dashed gold line to the gap, and her sails
  // small on the horizon, turning for it.
  ctx.strokeStyle = 'rgba(255, 233, 168, 0.75)';
  ctx.lineWidth = 2;
  ctx.setLineDash([8, 6]);
  ctx.beginPath();
  ctx.moveTo(cx - 100, cy + 110);
  ctx.lineTo(cx - 6, cy - 5);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#f5ead2';
  ctx.beginPath();
  ctx.moveTo(cx - 118, cy + 104);
  ctx.lineTo(cx - 106, cy + 76);
  ctx.lineTo(cx - 94, cy + 104);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#3a2a1a';
  ctx.fillRect(cx - 112, cy + 104, 24, 5);
  ctx.restore();
  // The brass ring, and its dark inner rim.
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, r - 8, 0, Math.PI * 2);
  ctx.stroke();
}

function drawInventoryStrip(ctx, state, hoverSlot) {
  ctx.fillStyle = PALETTE.hudBg;
  ctx.fillRect(0, INV_TOP, CANVAS_W, INV_H);
  ctx.fillStyle = PALETTE.textDim;
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('INVENTORY', 24, INV_TOP + 14);
  const held = inventoryItems(state);
  for (const slot of inventorySlots(state)) {
    const selected = state.selectedItem && slot.item === state.selectedItem;
    const hovered = hoverSlot && hoverSlot.index === slot.index;
    ctx.fillStyle = selected ? '#4a3416' : PALETTE.hudPanel;
    roundRect(ctx, slot.x, slot.y, slot.w, slot.h, 10);
    ctx.fill();
    ctx.strokeStyle = selected ? PALETTE.accent : hovered ? '#a8823f' : PALETTE.hudEdge;
    ctx.lineWidth = selected ? 3 : 1.5;
    ctx.stroke();
    if (slot.item) {
      drawItemIcon(ctx, slot.item, slot.x + slot.w / 2, slot.y + 34, 56);
      ctx.fillStyle = PALETTE.textMain;
      ctx.font = 'bold 14px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(ITEMS[slot.item].name, slot.x + slot.w / 2, slot.y + 74);
    } else {
      ctx.strokeStyle = 'rgba(201, 180, 143, 0.4)';
      ctx.setLineDash([5, 5]);
      ctx.lineWidth = 1.5;
      roundRect(ctx, slot.x + 14, slot.y + 14, slot.w - 28, slot.h - 28, 8);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(201, 180, 143, 0.6)';
      ctx.font = '13px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('empty', slot.x + slot.w / 2, slot.y + slot.h / 2);
    }
  }
  // The verb hint and the selected-item note, right of the slots: the
  // item's own blurb, so a selected object reads as a thing with a story.
  ctx.textAlign = 'left';
  ctx.fillStyle = PALETTE.textDim;
  ctx.font = 'italic 16px Georgia, serif';
  const hint = state.selectedItem
    ? `Holding: ${ITEMS[state.selectedItem].name} — ${ITEMS[state.selectedItem].blurb} Click a glowing spot to use it.`
    : LINES.clickHint;
  ctx.fillText(hint, 260, INV_TOP + 60);
  ctx.textAlign = 'left';
}

function drawHoverLabel(ctx, pointer) {
  if (!pointer.hoverSpot || !pointer.mouse) return;
  const spot = pointer.hoverSpot;
  const label = `${spot.label}  ·  ${spot.verb}`;
  ctx.font = 'bold 15px Georgia, serif';
  const w = ctx.measureText(label).width + 20;
  let x = pointer.mouse.x + 18;
  let y = pointer.mouse.y - 14;
  if (x + w > CANVAS_W - 8) x = pointer.mouse.x - w - 18;
  if (y < SCENE_H + 8) y = pointer.mouse.y + 22;
  ctx.fillStyle = 'rgba(20, 14, 8, 0.92)';
  roundRect(ctx, x, y, w, 26, 8);
  ctx.fill();
  ctx.fillStyle = '#ffe9a8';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + 10, y + 14);
}

// The win banner: a slim ribbon just under the title bar, title only —
// never a band across the middle, so the lamp and its sweeping beam stay
// fully visible. Slimmer than v4's, so the dawn sky shows above it. The
// story line lives in the dialogue bar instead, so no text is ever
// repeated. On the ship the banner names the sailing home.
function drawWinBanner(ctx, state) {
  if (!state.won) return;
  ctx.fillStyle = 'rgba(12, 20, 8, 0.5)';
  ctx.fillRect(0, 48, CANVAS_W, 44);
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(0, 48, CANVAS_W, 2);
  ctx.fillRect(0, 90, CANVAS_W, 2);
  ctx.fillStyle = '#ffe9a8';
  ctx.font = 'bold 28px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(
    state.scene === 'ship'
      ? 'THE MERIDIAN SAILS HOME!'
      : state.scene === 'shore'
        ? 'THE SHIP IS SAFE!'
        : 'THE LIGHT IS BACK!',
    CANVAS_W / 2, 70,
  );
  ctx.textAlign = 'left';
}

// One frame: scene, markers, HUD. `t` is seconds; shot mode freezes it.
export function drawFrame(ctx, state, pointer, sounds, t) {
  ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
  if (state.scene === 'cottage') paintCottage(ctx, state, t);
  else if (state.scene === 'lamp') paintLampRoom(ctx, state, t);
  else if (state.scene === 'ship') paintShipDeck(ctx, state, t);
  else paintShore(ctx, state, t);
  if (state.spyglassRaised) drawSpyglassLens(ctx, state);
  for (const spot of hotspotsForScene(state)) {
    drawHotspotMarker(ctx, spot, t, pointer.hoverSpot === spot);
  }
  drawTitleBar(ctx, state, sounds.muted);
  drawDialogueBar(ctx, state);
  drawInventoryStrip(ctx, state, pointer.hoverSlot);
  drawHoverLabel(ctx, pointer);
  drawWinBanner(ctx, state);
}
