// The Last Lantern — shore.js
// One job: the third location, the rocky shore. The ship rides at anchor,
// Mira the sailor is stranded on a rock in the surf, and the lighthouse
// tower stands on the cliff with its beam sweeping the sea. No images —
// the tower, the ship, the sailor and the beach are all drawn on canvas
// with the same warm-amber-against-cold-blue voice as the other scenes.

import { PALETTE, SCENE_H, CANVAS_W } from './config.js';
import { mulberry32, hashSeed } from './random.js';
import { drawNara } from './art.js';

// Scatter soft brush dabs over a rectangle, from a seeded source, so the
// texture is identical every time the scene is painted.
function brushDabs(ctx, rng, x, y, w, h, count, colors, alpha) {
  for (let i = 0; i < count; i++) {
    const dx = x + rng() * w;
    const dy = y + rng() * h;
    const r = 4 + rng() * 14;
    ctx.fillStyle = colors[Math.floor(rng() * colors.length)];
    ctx.globalAlpha = alpha * (0.4 + rng() * 0.6);
    ctx.beginPath();
    ctx.ellipse(dx, dy, r, r * 0.55, rng() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function vignette(ctx) {
  const g = ctx.createRadialGradient(
    CANVAS_W / 2, SCENE_H / 2, SCENE_H * 0.35,
    CANVAS_W / 2, SCENE_H / 2, CANVAS_W * 0.62,
  );
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(10,6,2,0.55)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, CANVAS_W, SCENE_H);
}

function warmGlow(ctx, x, y, radius, strength) {
  const g = ctx.createRadialGradient(x, y, 4, x, y, radius);
  g.addColorStop(0, `rgba(255, 201, 90, ${strength})`);
  g.addColorStop(0.55, `rgba(255, 170, 60, ${strength * 0.45})`);
  g.addColorStop(1, 'rgba(255, 160, 40, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
}

// Rain streaks over a rectangle, frozen by the shot clock.
function rainStreaks(ctx, x, y, w, h, t, count) {
  const rng = mulberry32(hashSeed('shorerain'));
  ctx.strokeStyle = 'rgba(190, 210, 240, 0.45)';
  ctx.lineWidth = 1.4;
  for (let i = 0; i < count; i++) {
    const rx = x + rng() * w;
    const ry = y + rng() * h;
    const fall = (t * 60 + i * 37) % h;
    const sy = y + ((ry - y + fall) % h);
    ctx.beginPath();
    ctx.moveTo(rx, sy);
    ctx.lineTo(rx - 3, sy + 11);
    ctx.stroke();
  }
}

// The Meridian at anchor: a dark hull with a cabin and a mast, and —
// once the lamp answers — warm lit portholes, a mast lamp, and a glow.
export function drawShip(ctx, x, y, scale, lit) {
  const s = scale;
  if (lit) warmGlow(ctx, x, y, 90 * s, 0.45);
  // Hull.
  ctx.strokeStyle = lit ? 'rgba(255, 240, 200, 0.85)' : 'rgba(220, 235, 250, 0.55)';
  ctx.lineWidth = 1.5 * s;
  ctx.fillStyle = '#0d1526';
  ctx.beginPath();
  ctx.moveTo(x - 46 * s, y);
  ctx.lineTo(x + 46 * s, y);
  ctx.lineTo(x + 34 * s, y + 14 * s);
  ctx.lineTo(x - 34 * s, y + 14 * s);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Cabin block and mast.
  ctx.fillStyle = '#0d1526';
  ctx.fillRect(x - 14 * s, y - 18 * s, 28 * s, 18 * s);
  ctx.fillRect(x - 3 * s, y - 34 * s, 6 * s, 34 * s);
  ctx.strokeStyle = lit ? 'rgba(255, 240, 200, 0.85)' : 'rgba(220, 235, 250, 0.55)';
  ctx.strokeRect(x - 14 * s, y - 18 * s, 28 * s, 18 * s);
  // White wake curling under the hull.
  ctx.strokeStyle = 'rgba(220, 235, 250, 0.5)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(x - 40 * s, y + 20 * s);
  ctx.quadraticCurveTo(x, y + 26 * s, x + 40 * s, y + 20 * s);
  ctx.stroke();
  if (lit) {
    // Portholes and the mast lamp, warm in the dark. Each dot gets its
    // own path: several arcs in one filled path would fill the triangle
    // between the porthole row and the mast lamp.
    ctx.fillStyle = '#ffe9a8';
    for (const [px, py, pr] of [
      [x - 24 * s, y + 6 * s, 3 * s],
      [x - 8 * s, y + 6 * s, 3 * s],
      [x + 8 * s, y + 6 * s, 3 * s],
      [x + 24 * s, y + 6 * s, 3 * s],
      [x, y - 36 * s, 4 * s],
    ]) {
      ctx.beginPath();
      ctx.arc(px, py, pr, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

// Mira, the Meridian's mate: teal oilskin coat, yellow sou'wester hat,
// dark hair. Drawn at feet position (x, y), facing left or right.
// Stranded, she waves one arm for help; rescued, she stands at ease.
export function drawMira(ctx, x, y, rescued, facing = 1, t = 0) {
  const bob = Math.sin(t * 1.4) * 1.5;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(facing, 1);
  // Coat: a long bell shape, teal oilskin.
  ctx.fillStyle = PALETTE.miraCoat;
  ctx.beginPath();
  ctx.moveTo(-16, 0);
  ctx.quadraticCurveTo(-20, -58, -8, -72);
  ctx.lineTo(10, -72);
  ctx.quadraticCurveTo(20, -58, 16, 0);
  ctx.closePath();
  ctx.fill();
  // Coat hem trim, brass buttons.
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(-16, -6, 32, 4);
  ctx.beginPath();
  ctx.arc(0, -52, 2.5, 0, Math.PI * 2);
  ctx.arc(0, -38, 2.5, 0, Math.PI * 2);
  ctx.fill();
  // Head.
  ctx.fillStyle = PALETTE.miraSkin;
  ctx.beginPath();
  ctx.arc(2, -86, 13, 0, Math.PI * 2);
  ctx.fill();
  // Dark hair under the hat.
  ctx.fillStyle = PALETTE.miraHair;
  ctx.beginPath();
  ctx.arc(0, -92, 13, Math.PI, Math.PI * 2);
  ctx.fill();
  // Yellow sou'wester: a wide brim and a dome.
  ctx.fillStyle = PALETTE.miraHat;
  ctx.beginPath();
  ctx.ellipse(2, -96, 20, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(2, -98, 11, Math.PI, Math.PI * 2);
  ctx.fill();
  // One arm: raised and waving while stranded, resting once rescued.
  ctx.strokeStyle = PALETTE.miraCoat;
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  if (rescued) {
    ctx.moveTo(6, -62);
    ctx.lineTo(20, -44);
  } else {
    const wave = Math.sin(t * 3) * 4;
    ctx.moveTo(8, -64);
    ctx.lineTo(26, -92 + wave);
  }
  ctx.stroke();
  // Boots.
  ctx.fillStyle = PALETTE.ink;
  ctx.fillRect(-13, -4, 11, 5);
  ctx.fillRect(3, -4, 11, 5);
  ctx.restore();
}

// The beached rowboat, tilted on the wet sand.
function drawRowboat(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.1);
  ctx.fillStyle = PALETTE.woodMid;
  ctx.beginPath();
  ctx.moveTo(-58, 0);
  ctx.quadraticCurveTo(-52, -16, 0, -16);
  ctx.quadraticCurveTo(52, -16, 58, 0);
  ctx.lineTo(44, 8);
  ctx.quadraticCurveTo(0, 14, -44, 8);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 3;
  ctx.stroke();
  // Benches across the hull.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(-38, -14, 76, 5);
  ctx.fillRect(-20, -14, 40, 5);
  // An oar leaning on the gunwale.
  ctx.strokeStyle = PALETTE.woodLight;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(40, -16);
  ctx.lineTo(66, -42);
  ctx.stroke();
  ctx.restore();
}

// A washed-ashore chest, stencilled MERIDIAN, locked tight.
function drawChest(ctx, x, y) {
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(x - 32, y - 22, 64, 42);
  ctx.fillStyle = PALETTE.woodMid;
  ctx.fillRect(x - 32, y - 22, 64, 10);
  ctx.fillStyle = PALETTE.brassDark;
  ctx.fillRect(x - 32, y - 22, 8, 42);
  ctx.fillRect(x + 24, y - 22, 8, 42);
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.arc(x, y - 2, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#0d1526';
  ctx.fillRect(x - 3, y + 2, 6, 8);
}

// The lighthouse tower on the cliff, its lamp housing glowing once lit,
// and the beam sweeping out to the ship.
function drawTower(ctx, state, t) {
  // The cliff the tower stands on: dark rock mass at the left.
  ctx.fillStyle = PALETTE.rockDark;
  ctx.beginPath();
  ctx.moveTo(0, 400);
  ctx.lineTo(0, SCENE_H);
  ctx.lineTo(300, SCENE_H);
  ctx.lineTo(250, 430);
  ctx.lineTo(190, 405);
  ctx.closePath();
  ctx.fill();
  const rng = mulberry32(hashSeed('cliff'));
  brushDabs(ctx, rng, 0, 400, 300, 160, 50, ['#4a4e5a', '#2c2f38'], 0.4);
  // The tower: a tapered stone column rising from the cliff.
  ctx.fillStyle = PALETTE.towerStone;
  ctx.beginPath();
  ctx.moveTo(78, 470);
  ctx.lineTo(202, 470);
  ctx.lineTo(178, 112);
  ctx.lineTo(102, 112);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = PALETTE.towerDark;
  ctx.lineWidth = 3;
  ctx.stroke();
  brushDabs(ctx, rng, 78, 112, 124, 358, 60, ['#565660', '#3a3a46'], 0.35);
  // Stone courses and a small arched door at the base, so the tower
  // reads as built stone, not a flat slab.
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.lineWidth = 2;
  for (const cy of [170, 230, 290, 350, 410]) {
    ctx.beginPath();
    ctx.moveTo(96, cy);
    ctx.lineTo(184, cy);
    ctx.stroke();
  }
  ctx.fillStyle = PALETTE.towerDark;
  ctx.beginPath();
  ctx.moveTo(128, 470);
  ctx.lineTo(128, 436);
  ctx.quadraticCurveTo(140, 424, 152, 436);
  ctx.lineTo(152, 470);
  ctx.closePath();
  ctx.fill();
  // Gallery ring under the lamp housing.
  ctx.fillStyle = PALETTE.towerDark;
  ctx.fillRect(92, 100, 96, 14);
  // The lamp housing: dark glass until the lamp burns, then a warm glow.
  if (state.lampLit) {
    warmGlow(ctx, 140, 92, 90, 0.8);
    ctx.fillStyle = PALETTE.lampCore;
    ctx.beginPath();
    ctx.arc(140, 92, 14, 0, Math.PI * 2);
    ctx.fill();
    // The beam: a wide shaft of light sweeping out to the ship.
    const beam = ctx.createLinearGradient(140, 92, 840, 250);
    beam.addColorStop(0, 'rgba(255, 230, 150, 0.55)');
    beam.addColorStop(1, 'rgba(255, 230, 150, 0.04)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(150, 82);
    ctx.lineTo(840, 218);
    ctx.lineTo(840, 282);
    ctx.lineTo(150, 102);
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.fillStyle = 'rgba(190, 210, 235, 0.25)';
    ctx.beginPath();
    ctx.arc(140, 92, 12, 0, Math.PI * 2);
    ctx.fill();
  }
  // Stone steps from the beach up to the tower door: the climb back.
  ctx.fillStyle = PALETTE.rockGrey;
  ctx.fillRect(104, 484, 72, 12);
  ctx.fillRect(112, 504, 72, 12);
  ctx.fillRect(120, 524, 72, 12);
  ctx.fillStyle = PALETTE.towerDark;
  ctx.fillRect(118, 452, 44, 34);
}

export function paintShore(ctx, state, t) {
  const rng = mulberry32(hashSeed('shore'));
  // Storm sky at dusk, clouds heavy over the sea.
  const sky = ctx.createLinearGradient(0, 0, 0, 190);
  sky.addColorStop(0, '#1a2340');
  sky.addColorStop(1, PALETTE.skyDusk);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, CANVAS_W, 190);
  brushDabs(ctx, rng, 0, 0, CANVAS_W, 190, 120, ['#1c2a4a', '#232f52', '#31406a'], 0.4);
  rainStreaks(ctx, 0, 0, CANVAS_W, 190, t, 22);

  // The sea: dark water, white-capped waves, foam at the waterline.
  const sea = ctx.createLinearGradient(0, 190, 0, 400);
  sea.addColorStop(0, PALETTE.seaLight);
  sea.addColorStop(1, PALETTE.seaDark);
  ctx.fillStyle = sea;
  ctx.fillRect(0, 190, CANVAS_W, 210);
  ctx.strokeStyle = 'rgba(220, 235, 250, 0.22)';
  ctx.lineWidth = 1.6;
  const wRng = mulberry32(hashSeed('shorewaves'));
  for (let i = 0; i < 6; i++) {
    const wy = 210 + wRng() * 160;
    const sway = Math.sin(t * 0.7 + i * 1.7) * 4;
    ctx.beginPath();
    ctx.moveTo(6, wy + sway);
    ctx.bezierCurveTo(CANVAS_W * 0.3, wy - 5 + sway, CANVAS_W * 0.6, wy + 5 + sway, CANVAS_W - 6, wy + sway);
    ctx.stroke();
  }
  // Foam where the surf meets the sand.
  ctx.strokeStyle = 'rgba(223, 233, 242, 0.5)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 392);
  ctx.bezierCurveTo(300, 384, 700, 398, CANVAS_W, 390);
  ctx.stroke();

  // The Meridian at anchor, her lamps lit once the beam finds her.
  drawShip(ctx, 840, 265, 1.6, state.lampLit);

  // The tower on the cliff, with its beam when the lamp burns.
  drawTower(ctx, state, t);

  // Wet sand: dark, reflective, scattered with rocks.
  const sand = ctx.createLinearGradient(0, 390, 0, SCENE_H);
  sand.addColorStop(0, PALETTE.shoreSand);
  sand.addColorStop(1, PALETTE.shoreSandDark);
  ctx.fillStyle = sand;
  ctx.fillRect(0, 390, CANVAS_W, SCENE_H - 390);
  brushDabs(ctx, rng, 0, 390, CANVAS_W, 170, 90, ['#6b5844', '#2e241a', '#7a6547'], 0.3);
  // Wet sheen near the waterline.
  ctx.fillStyle = 'rgba(220, 235, 250, 0.07)';
  ctx.fillRect(0, 392, CANVAS_W, 26);
  // Scattered rocks.
  ctx.fillStyle = PALETTE.rockGrey;
  for (const [rx, ry, rr] of [[250, 522, 20], [770, 536, 26], [985, 528, 16], [430, 545, 14]]) {
    ctx.beginPath();
    ctx.ellipse(rx, ry, rr, rr * 0.55, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Mira's rock in the surf, foam at its base.
  ctx.fillStyle = PALETTE.rockDark;
  ctx.beginPath();
  ctx.ellipse(900, 348, 58, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.rockGrey;
  ctx.beginPath();
  ctx.ellipse(938, 352, 26, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(223, 233, 242, 0.55)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(900, 356, 62, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

  drawRowboat(ctx, 340, 470);
  drawChest(ctx, 1100, 500);

  // Mira: on her rock until the rope saves her, then on the sand.
  if (state.rescued) {
    drawMira(ctx, 700, 500, true, -1, t);
  } else {
    drawMira(ctx, 900, 340, false, -1, t);
  }
  drawNara(ctx, 560, 500, 1, t);
  vignette(ctx);
}
