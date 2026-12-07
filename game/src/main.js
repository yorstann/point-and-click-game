// The Last Lantern — main.js
// One job: boot the game. It reads ?shot= and ?seed= from the URL, builds
// the state, wires the pointer and the sounds, and runs the draw loop.
// Shot mode freezes time; live play runs on the animation clock.

import { CANVAS_W, CANVAS_H } from './config.js';
import { freshState, doHotspot, toggleSelectItem, hintFor, chooseWay } from './world.js';
import { SoundBank } from './audio.js';
import { Pointer } from './input.js';
import { drawFrame } from './render.js';
import { applyShot, shotTime } from './shots.js';

const canvas = document.getElementById('stage');
const ctx = canvas.getContext('2d');
canvas.width = CANVAS_W;
canvas.height = CANVAS_H;

const params = new URLSearchParams(window.location.search);
const shotName = params.get('shot') || '';
const seed = Number(params.get('seed') || '1') || 1;

const state = freshState();
const sounds = new SoundBank();
const shotMode = applyShot(state, shotName);

const pointer = new Pointer(canvas, state, sounds, (kind, payload) => {
  if (kind === 'mute') {
    sounds.ensureContext();
    sounds.setMuted(!sounds.muted);
    return;
  }
  if (kind === 'hint') {
    state.dialogue = hintFor(state);
    return;
  }
  if (kind === 'deselect') {
    state.selectedItem = null;
    return;
  }
  if (kind === 'select') {
    sounds.ensureContext();
    sounds.click();
    toggleSelectItem(state, payload);
    return;
  }
  if (kind === 'choice') {
    sounds.ensureContext();
    const sound = chooseWay(state, payload);
    if (sound === 'arpeggio') sounds.lampArpeggio();
    else if (sound === 'thunder') sounds.thunder();
    else sounds.click();
    return;
  }
  if (kind === 'hotspot') {
    sounds.ensureContext();
    const sound = doHotspot(state, payload);
    if (sound === 'chime') sounds.chime();
    else if (sound === 'spark') sounds.spark();
    else if (sound === 'thunder') sounds.thunder();
    else if (sound === 'arpeggio') sounds.lampArpeggio();
    else if (sound === 'purr') sounds.purr();
    else sounds.click();
  }
});

// The loop: shot mode draws one frozen frame; live play animates.
let startStamp = null;
function frame(stamp) {
  const t = shotMode ? shotTime(shotName, seed) : (stamp - (startStamp ?? stamp)) / 1000;
  if (startStamp === null) startStamp = stamp;
  drawFrame(ctx, state, pointer, sounds, t);
  if (!shotMode) requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// A click anywhere first wakes the audio, so the first sound is never lost.
canvas.addEventListener('pointerdown', () => sounds.ensureContext(), { once: true });
