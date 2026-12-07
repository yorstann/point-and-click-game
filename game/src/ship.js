// The Last Lantern — ship.js
// One job: the fourth location, the Meridian's deck at dawn. The storm has
// broken, the sun is rising, and the ship waits to sail home — but her
// binnacle compass is shattered and her stern lantern is dark. Kapten
// Bayu waits by the wheel; Nara and Mira stand on the deck. No images —
// the deck, the mast, the wheel, the captain and the dawn are all drawn
// on canvas, in the same warm-amber-against-cold-blue voice as the other
// scenes, with the dawn's rose and gold breaking it open.

import { PALETTE, SCENE_H, CANVAS_W } from './config.js';
import { mulberry32, hashSeed } from './random.js';
import { drawNara } from './art.js';
import { drawMira } from './shore.js';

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

// Kapten Bayu, the Meridian's captain: broad navy coat, white beard, a
// captain's cap with a gold band. Drawn at feet position (x, y). He reads
// by silhouette: the widest figure on the deck, beard and cap unmistakable.
export function drawCaptain(ctx, x, y, t = 0) {
  const sway = Math.sin(t * 0.9) * 1.2;
  ctx.save();
  ctx.translate(x + sway, y);
  // Broad coat, navy, wider than any other figure aboard.
  ctx.fillStyle = PALETTE.captainCoat;
  ctx.beginPath();
  ctx.moveTo(-26, 0);
  ctx.quadraticCurveTo(-30, -72, -12, -92);
  ctx.lineTo(14, -92);
  ctx.quadraticCurveTo(28, -68, 26, 0);
  ctx.closePath();
  ctx.fill();
  // Gold-braided coat hem and brass buttons down the front.
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(-26, -6, 52, 4);
  ctx.beginPath();
  ctx.arc(0, -70, 3, 0, Math.PI * 2);
  ctx.arc(0, -54, 3, 0, Math.PI * 2);
  ctx.arc(0, -38, 3, 0, Math.PI * 2);
  ctx.fill();
  // Head and white beard: a wide triangle under the face.
  ctx.fillStyle = PALETTE.captainSkin;
  ctx.beginPath();
  ctx.arc(2, -104, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.captainBeard;
  ctx.beginPath();
  ctx.moveTo(-10, -96);
  ctx.lineTo(14, -96);
  ctx.lineTo(4, -72);
  ctx.closePath();
  ctx.fill();
  // Captain's cap: dark navy with a gold band and a small peak.
  ctx.fillStyle = PALETTE.captainHat;
  ctx.beginPath();
  ctx.ellipse(2, -114, 19, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(2, -116, 12, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(-14, -116, 32, 3);
  ctx.fillStyle = PALETTE.captainHat;
  ctx.beginPath();
  ctx.ellipse(16, -108, 10, 3, 0.2, 0, Math.PI * 2);
  ctx.fill();
  // One arm resting at his side, the other on the wheel's spoke.
  ctx.strokeStyle = PALETTE.captainCoat;
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-14, -78);
  ctx.lineTo(-26, -52);
  ctx.stroke();
  // Boots.
  ctx.fillStyle = PALETTE.ink;
  ctx.fillRect(-20, -4, 14, 5);
  ctx.fillRect(6, -4, 14, 5);
  ctx.restore();
}

// The great wheel: a brass-rimmed helm with eight spokes, the ship's
// steering heart, standing on a pedestal at the stern.
function drawWheel(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  // Pedestal.
  ctx.fillStyle = PALETTE.deckDark;
  ctx.fillRect(-8, 34, 16, 26);
  // Rim.
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(0, 0, 42, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, 34, 0, Math.PI * 2);
  ctx.stroke();
  // Eight spokes, with handles sticking past the rim.
  ctx.strokeStyle = PALETTE.deckLight;
  ctx.lineWidth = 5;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * 48, Math.sin(a) * 48);
    ctx.stroke();
  }
  // Hub.
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.arc(0, 0, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.ink;
  ctx.beginPath();
  ctx.arc(0, 0, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// The binnacle: a brass pedestal holding the ship's compass. Shattered
// until the captain's compass is fitted — then its cream dial and red
// needle show, pointing true north.
function drawBinnacle(ctx, x, y, fitted) {
  ctx.save();
  ctx.translate(x, y);
  // Pedestal.
  ctx.fillStyle = PALETTE.brassDark;
  ctx.fillRect(-14, 0, 28, 42);
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(-18, -6, 36, 8);
  // The compass bowl.
  ctx.fillStyle = fitted ? PALETTE.brass : '#3a3e48';
  ctx.beginPath();
  ctx.arc(0, -18, 22, 0, Math.PI * 2);
  ctx.fill();
  if (fitted) {
    ctx.fillStyle = PALETTE.paper;
    ctx.beginPath();
    ctx.arc(0, -18, 16, 0, Math.PI * 2);
    ctx.fill();
    // Tick marks and the red needle, pointing north.
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 11, -18 + Math.sin(a) * 11);
      ctx.lineTo(Math.cos(a) * 15, -18 + Math.sin(a) * 15);
      ctx.stroke();
    }
    ctx.fillStyle = PALETTE.danger;
    ctx.beginPath();
    ctx.moveTo(0, -32);
    ctx.lineTo(4, -16);
    ctx.lineTo(-4, -16);
    ctx.closePath();
    ctx.fill();
  } else {
    // Shattered glass: a crack across the dark bowl.
    ctx.strokeStyle = 'rgba(220, 235, 250, 0.7)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-14, -28);
    ctx.lineTo(-4, -18);
    ctx.lineTo(-12, -8);
    ctx.moveTo(2, -30);
    ctx.lineTo(8, -16);
    ctx.stroke();
  }
  ctx.restore();
}

// The stern lantern on its pole: dark glass until the flint wakes it,
// then a warm answer to the lighthouse beam.
function drawSternLantern(ctx, x, y, lit) {
  ctx.save();
  ctx.translate(x, y);
  // Pole from the deck.
  ctx.strokeStyle = PALETTE.deckDark;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(0, 130);
  ctx.lineTo(0, -30);
  ctx.stroke();
  // The lantern housing: brass frame, glass panes.
  if (lit) warmGlow(ctx, 0, -14, 70, 0.85);
  ctx.fillStyle = PALETTE.brassDark;
  ctx.fillRect(-18, -34, 36, 40);
  ctx.fillStyle = lit ? PALETTE.lampCore : 'rgba(120, 130, 150, 0.35)';
  ctx.fillRect(-13, -29, 26, 30);
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, -29);
  ctx.lineTo(0, 1);
  ctx.moveTo(-13, -14);
  ctx.lineTo(13, -14);
  ctx.stroke();
  // Cap and ring on top.
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.moveTo(-20, -34);
  ctx.lineTo(20, -34);
  ctx.lineTo(10, -44);
  ctx.lineTo(-10, -44);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// The rope ladder over the side, down to the rowboat waiting below.
function drawRopeLadder(ctx, x, y) {
  ctx.save();
  ctx.strokeStyle = '#8a6f4d';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x - 18, y - 40);
  ctx.lineTo(x - 18, y + 45);
  ctx.moveTo(x + 18, y - 40);
  ctx.lineTo(x + 18, y + 45);
  ctx.stroke();
  ctx.strokeStyle = '#a8823f';
  ctx.lineWidth = 4;
  for (const ry of [-20, 0, 20, 40]) {
    ctx.beginPath();
    ctx.moveTo(x - 18, y + ry);
    ctx.lineTo(x + 18, y + ry);
    ctx.stroke();
  }
  ctx.restore();
}

// The lighthouse on the cliff, small in the distance across the dawn sea,
// its lamp still burning and its beam reaching for the ship. (x, y) is the
// headland's top centre; the tower rises above it.
function drawDistantTower(ctx, x, y) {
  ctx.save();
  // The headland it stands on.
  ctx.fillStyle = '#232a38';
  ctx.beginPath();
  ctx.moveTo(x - 80, y + 80);
  ctx.lineTo(x - 60, y);
  ctx.lineTo(x + 60, y);
  ctx.lineTo(x + 80, y + 80);
  ctx.closePath();
  ctx.fill();
  // The tower: a tapered stone column.
  ctx.fillStyle = '#4a4a55';
  ctx.beginPath();
  ctx.moveTo(x - 18, y);
  ctx.lineTo(x + 18, y);
  ctx.lineTo(x + 12, y - 82);
  ctx.lineTo(x - 12, y - 82);
  ctx.closePath();
  ctx.fill();
  // The lamp housing, glowing warm.
  warmGlow(ctx, x, y - 92, 40, 0.8);
  ctx.fillStyle = PALETTE.lampCore;
  ctx.beginPath();
  ctx.arc(x, y - 92, 7, 0, Math.PI * 2);
  ctx.fill();
  // The beam, thin and long, reaching across the water toward the ship.
  const beam = ctx.createLinearGradient(x, y - 92, 900, 300);
  beam.addColorStop(0, 'rgba(255, 230, 150, 0.4)');
  beam.addColorStop(1, 'rgba(255, 230, 150, 0.02)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(x + 6, y - 98);
  ctx.lineTo(900, 268);
  ctx.lineTo(900, 296);
  ctx.lineTo(x + 6, y - 86);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// The mast with its furled sail and rigging, rising over the deck.
function drawMast(ctx, x) {
  ctx.save();
  ctx.strokeStyle = PALETTE.deckDark;
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(x, 445);
  ctx.lineTo(x, 55);
  ctx.stroke();
  // The furled sail: cream canvas lashed to the yard in folds — a bundle
  // with seams and rope lashings, shaded top and bottom, never a flat
  // oval. Warm cream throughout, so it reads as canvas even at thumbnail
  // size, and darker where the lens vignette falls on it.
  ctx.fillStyle = '#eecf92';
  ctx.beginPath();
  ctx.ellipse(x, 120, 86, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  // Fold seams: vertical strokes across the bundle.
  ctx.strokeStyle = 'rgba(110, 78, 32, 0.9)';
  ctx.lineWidth = 2.5;
  for (const fx of [-56, -28, 0, 28, 56]) {
    ctx.beginPath();
    ctx.moveTo(x + fx, 104);
    ctx.lineTo(x + fx, 136);
    ctx.stroke();
  }
  // Rope lashings: three dark bands cinching the bundle.
  ctx.fillStyle = '#4a3220';
  for (const lx of [-52, 0, 52]) ctx.fillRect(x + lx - 4, 100, 8, 40);
  // Top highlight and bottom shade, so the bundle has a round belly.
  ctx.fillStyle = 'rgba(255, 240, 200, 0.55)';
  ctx.beginPath();
  ctx.ellipse(x, 112, 78, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(140, 100, 40, 0.45)';
  ctx.beginPath();
  ctx.ellipse(x, 132, 76, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.deckDark;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x - 86, 120);
  ctx.lineTo(x + 86, 120);
  ctx.stroke();
  // Rigging: thin lines from the masthead to the deck.
  ctx.strokeStyle = 'rgba(40, 26, 14, 0.7)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x, 58);
  ctx.lineTo(240, 445);
  ctx.moveTo(x, 58);
  ctx.lineTo(1240, 445);
  ctx.stroke();
  ctx.restore();
}

export function paintShipDeck(ctx, state, t) {
  const rng = mulberry32(hashSeed('shipdeck'));
  // Dawn sky: violet at the top, rose and gold breaking at the horizon.
  const sky = ctx.createLinearGradient(0, 0, 0, 300);
  sky.addColorStop(0, PALETTE.dawnSky);
  sky.addColorStop(0.55, PALETTE.dawnRose);
  sky.addColorStop(1, PALETTE.dawnGold);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, CANVAS_W, 300);
  brushDabs(ctx, rng, 0, 0, CANVAS_W, 300, 90, ['#8a6a9a', '#d98a6a', '#f2c14e'], 0.35);
  // The rising sun, low over the sea.
  warmGlow(ctx, 1080, 215, 130, 0.7);
  ctx.fillStyle = '#ffe9a8';
  ctx.beginPath();
  ctx.arc(1080, 215, 26, 0, Math.PI * 2);
  ctx.fill();
  // Gulls crossing the dawn.
  ctx.strokeStyle = 'rgba(30, 20, 16, 0.75)';
  ctx.lineWidth = 2;
  for (const [gx, gy, gs] of [[320, 120, 12], [380, 96, 9], [700, 80, 10]]) {
    ctx.beginPath();
    ctx.moveTo(gx - gs, gy);
    ctx.quadraticCurveTo(gx, gy - gs * 0.7, gx, gy);
    ctx.quadraticCurveTo(gx, gy - gs * 0.7, gx + gs, gy);
    ctx.stroke();
  }

  // The sea: gold near the sun, deep blue toward the shore.
  const sea = ctx.createLinearGradient(0, 300, 0, 455);
  sea.addColorStop(0, PALETTE.dawnSea);
  sea.addColorStop(1, '#1d2f4a');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 300, CANVAS_W, 155);
  // The sun's gold road on the water.
  ctx.strokeStyle = 'rgba(242, 193, 78, 0.5)';
  ctx.lineWidth = 3;
  const sRng = mulberry32(hashSeed('sunroad'));
  for (let i = 0; i < 8; i++) {
    const ry = 320 + sRng() * 110;
    const rw = 60 + sRng() * 120;
    ctx.beginPath();
    ctx.moveTo(1080 - rw / 2, ry);
    ctx.lineTo(1080 + rw / 2, ry);
    ctx.stroke();
  }
  // Wave lines, swaying with the frozen clock.
  ctx.strokeStyle = 'rgba(220, 235, 250, 0.25)';
  ctx.lineWidth = 1.6;
  const wRng = mulberry32(hashSeed('shipwaves'));
  for (let i = 0; i < 6; i++) {
    const wy = 315 + wRng() * 120;
    const sway = Math.sin(t * 0.7 + i * 1.7) * 4;
    ctx.beginPath();
    ctx.moveTo(6, wy + sway);
    ctx.bezierCurveTo(CANVAS_W * 0.3, wy - 5 + sway, CANVAS_W * 0.6, wy + 5 + sway, CANVAS_W - 6, wy + sway);
    ctx.stroke();
  }

  // The lighthouse on the cliff, across the water.
  drawDistantTower(ctx, 130, 250);

  // The deck: worn planks from rail to foreground.
  const deck = ctx.createLinearGradient(0, 440, 0, SCENE_H);
  deck.addColorStop(0, PALETTE.deckWood);
  deck.addColorStop(1, PALETTE.deckDark);
  ctx.fillStyle = deck;
  ctx.fillRect(0, 440, CANVAS_W, SCENE_H - 440);
  // Plank seams and grain.
  ctx.strokeStyle = 'rgba(20, 12, 6, 0.5)';
  ctx.lineWidth = 2;
  for (const py of [466, 492, 518, 544]) {
    ctx.beginPath();
    ctx.moveTo(0, py);
    ctx.lineTo(CANVAS_W, py);
    ctx.stroke();
  }
  brushDabs(ctx, rng, 0, 440, CANVAS_W, 120, 60, ['#6b4a2f', '#2e2012'], 0.3);
  // The rail along the back edge, with posts.
  ctx.fillStyle = PALETTE.deckDark;
  ctx.fillRect(0, 428, CANVAS_W, 10);
  ctx.fillRect(0, 428, 8, 40);
  for (const px of [200, 420, 640, 860, 1080, 1272]) {
    ctx.fillRect(px, 420, 8, 44);
  }

  drawMast(ctx, 940);
  drawSternLantern(ctx, 260, 340, state.lanternLit);
  drawBinnacle(ctx, 640, 430, state.compassFitted);
  drawWheel(ctx, 1050, 380);
  drawRopeLadder(ctx, 140, 480);

  // The crew: Nara, Mira, and Kapten Bayu by the wheel.
  drawNara(ctx, 560, 520, 1, t);
  drawMira(ctx, 700, 520, true, -1, t);
  drawCaptain(ctx, 880, 500, t);
  vignette(ctx);
}
