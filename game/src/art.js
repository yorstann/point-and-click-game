// The Last Lantern — art.js
// One job: paint everything the player sees. No images, no assets — every
// wall, window, lamp and character is drawn on canvas with layered
// gradients, seeded brush dabs and a vignette, so the art has one voice:
// warm amber light against a cold blue storm.

import { PALETTE, SCENE_H, CANVAS_W } from './config.js';
import { mulberry32, hashSeed } from './random.js';

// Scatter soft brush dabs over a rectangle, from a seeded source, so the
// texture is identical every time the same scene is painted.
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

// Warm glow around a focal point: the lamp, the fire, the lit lens.
function warmGlow(ctx, x, y, radius, strength) {
  const g = ctx.createRadialGradient(x, y, 4, x, y, radius);
  g.addColorStop(0, `rgba(255, 201, 90, ${strength})`);
  g.addColorStop(0.55, `rgba(255, 170, 60, ${strength * 0.45})`);
  g.addColorStop(1, 'rgba(255, 160, 40, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
}

// Rain streaks inside a window rectangle, frozen by the shot clock.
function paintRain(ctx, x, y, w, h, t) {
  const rng = mulberry32(hashSeed('rain'));
  ctx.strokeStyle = 'rgba(190, 210, 240, 0.55)';
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 26; i++) {
    const rx = x + rng() * w;
    const ry = y + rng() * h;
    const fall = (t * 60 + i * 37) % h;
    const sy = y + ((ry - y + fall) % h);
    ctx.beginPath();
    ctx.moveTo(rx, sy);
    ctx.lineTo(rx - 3, sy + 11);
    ctx.stroke();
  }
  // Fat drops crawling down the glass.
  ctx.fillStyle = 'rgba(210, 225, 250, 0.5)';
  for (let i = 0; i < 8; i++) {
    const dx = x + 12 + rng() * (w - 24);
    const dy = y + ((rng() * h + t * 14 + i * 53) % h);
    ctx.beginPath();
    ctx.arc(dx, dy, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
}

// The storm sea seen through a window: dark water, white-capped waves,
// a small ship with its lights out, waiting.
function paintSea(ctx, x, y, w, h, t, lit) {
  const sky = ctx.createLinearGradient(0, y, 0, y + h * 0.5);
  sky.addColorStop(0, PALETTE.skyDeep);
  sky.addColorStop(1, PALETTE.skyDusk);
  ctx.fillStyle = sky;
  ctx.fillRect(x, y, w, h * 0.5);
  // Moon, half-hidden by cloud.
  ctx.fillStyle = '#e8e2c8';
  ctx.beginPath();
  ctx.arc(x + w * 0.68, y + h * 0.16, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(43, 58, 94, 0.85)';
  ctx.beginPath();
  ctx.ellipse(x + w * 0.68, y + h * 0.14, 26, 9, -0.2, 0, Math.PI * 2);
  ctx.fill();
  // Sea.
  const sea = ctx.createLinearGradient(0, y + h * 0.5, 0, y + h);
  sea.addColorStop(0, PALETTE.seaLight);
  sea.addColorStop(1, PALETTE.seaDark);
  ctx.fillStyle = sea;
  ctx.fillRect(x, y + h * 0.5, w, h * 0.5);
  // Waves.
  ctx.strokeStyle = 'rgba(220, 235, 250, 0.35)';
  ctx.lineWidth = 1.6;
  const rng = mulberry32(hashSeed('waves'));
  for (let i = 0; i < 7; i++) {
    const wy = y + h * 0.55 + rng() * h * 0.4;
    const sway = Math.sin(t * 0.7 + i * 1.7) * 4;
    ctx.beginPath();
    ctx.moveTo(x + 6, wy + sway);
    ctx.bezierCurveTo(x + w * 0.3, wy - 5 + sway, x + w * 0.6, wy + 5 + sway, x + w - 6, wy + sway);
    ctx.stroke();
  }
  // The ship, big enough to read through the window glass: a dark hull
  // with a cabin, a mast, and — once the lamp answers — warm lit
  // portholes, a mast lamp, and a glow, so the payoff is seen, not told.
  const sx = x + w * 0.42;
  const sy = y + h * 0.62;
  if (lit) warmGlow(ctx, sx, sy, 62, 0.45);
  ctx.strokeStyle = lit ? 'rgba(255, 240, 200, 0.85)' : 'rgba(220, 235, 250, 0.55)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(sx - 46, sy);
  ctx.lineTo(sx + 46, sy);
  ctx.lineTo(sx + 34, sy + 14);
  ctx.lineTo(sx - 34, sy + 14);
  ctx.closePath();
  ctx.stroke();
  ctx.fillStyle = '#0d1526';
  ctx.beginPath();
  ctx.moveTo(sx - 46, sy);
  ctx.lineTo(sx + 46, sy);
  ctx.lineTo(sx + 34, sy + 14);
  ctx.lineTo(sx - 34, sy + 14);
  ctx.closePath();
  ctx.fill();
  // Cabin block and mast.
  ctx.fillStyle = '#0d1526';
  ctx.fillRect(sx - 14, sy - 18, 28, 18);
  ctx.fillRect(sx - 3, sy - 34, 6, 34);
  ctx.strokeStyle = lit ? 'rgba(255, 240, 200, 0.85)' : 'rgba(220, 235, 250, 0.55)';
  ctx.strokeRect(sx - 14, sy - 18, 28, 18);
  // White wake curling under the hull.
  ctx.strokeStyle = 'rgba(220, 235, 250, 0.5)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(sx - 40, sy + 20);
  ctx.quadraticCurveTo(sx, sy + 26, sx + 40, sy + 20);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(sx - 30, sy + 27);
  ctx.quadraticCurveTo(sx, sy + 32, sx + 30, sy + 27);
  ctx.stroke();
  if (lit) {
    // Portholes and the mast lamp, warm in the dark. Each dot gets its
    // own path: several arcs in one filled path would fill the triangle
    // between the porthole row and the mast lamp.
    ctx.fillStyle = '#ffe9a8';
    for (const [px, py, pr] of [
      [sx - 24, sy + 6, 3],
      [sx - 8, sy + 6, 3],
      [sx + 8, sy + 6, 3],
      [sx + 24, sy + 6, 3],
      [sx, sy - 36, 4],
    ]) {
      ctx.beginPath();
      ctx.arc(px, py, pr, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

// ---- Characters: readable by silhouette ----

// Nara, apprentice keeper: blue coat, red scarf, dark hair in a bun.
// Drawn at feet position (x, y), facing left or right.
export function drawNara(ctx, x, y, facing = 1, t = 0) {
  const bob = Math.sin(t * 1.4) * 1.5;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(facing, 1);
  // Coat: a long bell shape.
  ctx.fillStyle = PALETTE.naraCoat;
  ctx.beginPath();
  ctx.moveTo(-16, 0);
  ctx.quadraticCurveTo(-20, -58, -8, -72);
  ctx.lineTo(10, -72);
  ctx.quadraticCurveTo(20, -58, 16, 0);
  ctx.closePath();
  ctx.fill();
  // Coat hem trim.
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(-16, -6, 32, 4);
  // Head.
  ctx.fillStyle = PALETTE.naraSkin;
  ctx.beginPath();
  ctx.arc(2, -86, 13, 0, Math.PI * 2);
  ctx.fill();
  // Hair bun.
  ctx.fillStyle = PALETTE.naraHair;
  ctx.beginPath();
  ctx.arc(0, -92, 13, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(-4, -102, 6, 0, Math.PI * 2);
  ctx.fill();
  // Red scarf: the silhouette's signature, fluttering.
  ctx.fillStyle = PALETTE.naraScarf;
  ctx.beginPath();
  ctx.moveTo(-10, -76);
  ctx.quadraticCurveTo(2, -70, 14, -76);
  ctx.lineTo(12, -66);
  ctx.quadraticCurveTo(0, -60, -12, -66);
  ctx.closePath();
  ctx.fill();
  const flutter = Math.sin(t * 2.2) * 3;
  ctx.beginPath();
  ctx.moveTo(10, -72);
  ctx.quadraticCurveTo(26, -70 + flutter, 34, -62 + flutter);
  ctx.lineTo(30, -56 + flutter);
  ctx.quadraticCurveTo(18, -62, 8, -64);
  ctx.closePath();
  ctx.fill();
  // Arm reaching out.
  ctx.strokeStyle = PALETTE.naraCoat;
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(6, -62);
  ctx.lineTo(22, -46);
  ctx.stroke();
  // Boots.
  ctx.fillStyle = PALETTE.ink;
  ctx.fillRect(-13, -4, 11, 5);
  ctx.fillRect(3, -4, 11, 5);
  ctx.restore();
}

// Pak Darma, the old keeper: hunched purple robe, white beard, lantern stick.
export function drawKeeper(ctx, x, y, t = 0) {
  const sway = Math.sin(t * 0.9) * 1.2;
  ctx.save();
  ctx.translate(x + sway, y);
  // Robe.
  ctx.fillStyle = PALETTE.keeperRobe;
  ctx.beginPath();
  ctx.moveTo(-20, 0);
  ctx.quadraticCurveTo(-26, -70, -10, -88);
  ctx.lineTo(12, -88);
  ctx.quadraticCurveTo(24, -66, 20, 0);
  ctx.closePath();
  ctx.fill();
  // Belt rope.
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-19, -34);
  ctx.lineTo(19, -34);
  ctx.stroke();
  // Head, slightly bowed.
  ctx.fillStyle = PALETTE.naraSkin;
  ctx.beginPath();
  ctx.arc(0, -100, 13, 0, Math.PI * 2);
  ctx.fill();
  // White beard.
  ctx.fillStyle = PALETTE.keeperBeard;
  ctx.beginPath();
  ctx.moveTo(-11, -96);
  ctx.quadraticCurveTo(0, -72, 11, -96);
  ctx.quadraticCurveTo(6, -88, 0, -88);
  ctx.quadraticCurveTo(-6, -88, -11, -96);
  ctx.closePath();
  ctx.fill();
  // Bushy eyebrows and cap.
  ctx.fillStyle = '#f0ead8';
  ctx.fillRect(-10, -108, 8, 3);
  ctx.fillRect(2, -108, 8, 3);
  ctx.fillStyle = PALETTE.keeperRobe;
  ctx.beginPath();
  ctx.arc(0, -110, 12, Math.PI, Math.PI * 2);
  ctx.fill();
  // Walking stick with a tiny lantern.
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(24, -60);
  ctx.lineTo(28, 0);
  ctx.stroke();
  ctx.fillStyle = PALETTE.lampCore;
  ctx.beginPath();
  ctx.arc(24, -66, 6, 0, Math.PI * 2);
  ctx.fill();
  warmGlow(ctx, 24, -66, 26, 0.5);
  ctx.restore();
}

// Kiki the cat: orange, curled, tail wrapped round. Asleep after her fish.
export function drawKiki(ctx, x, y, asleep, t = 0) {
  const breathe = asleep ? Math.sin(t * 1.1) * 1.5 : 0;
  ctx.save();
  ctx.translate(x, y);
  // Body: a curled loaf.
  ctx.fillStyle = PALETTE.catOrange;
  ctx.beginPath();
  ctx.ellipse(0, -12 + breathe * 0.4, 26, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  // Head.
  ctx.beginPath();
  ctx.arc(22, -24, 11, 0, Math.PI * 2);
  ctx.fill();
  // Ears.
  ctx.beginPath();
  ctx.moveTo(14, -32);
  ctx.lineTo(17, -42);
  ctx.lineTo(22, -33);
  ctx.closePath();
  ctx.moveTo(24, -33);
  ctx.lineTo(29, -42);
  ctx.lineTo(32, -32);
  ctx.closePath();
  ctx.fill();
  // Tail curling round the body.
  ctx.strokeStyle = PALETTE.catOrange;
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-24, -6);
  ctx.quadraticCurveTo(-36, -2, -30, 2);
  ctx.stroke();
  // Face: closed happy eyes when asleep, bright eyes when awake.
  ctx.fillStyle = PALETTE.ink;
  if (asleep) {
    ctx.beginPath();
    ctx.moveTo(17, -26);
    ctx.quadraticCurveTo(20, -23, 23, -26);
    ctx.moveTo(25, -26);
    ctx.quadraticCurveTo(28, -23, 31, -26);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(19, -26, 2, 0, Math.PI * 2);
    ctx.arc(29, -26, 2, 0, Math.PI * 2);
    ctx.fill();
  }
  // Cream chest patch.
  ctx.fillStyle = PALETTE.catCream;
  ctx.beginPath();
  ctx.ellipse(14, -12, 10, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// ---- Scenes ----

export function paintCottage(ctx, state, t) {
  const rng = mulberry32(hashSeed('cottage'));
  // Walls: warm plaster, darker toward the edges.
  const wall = ctx.createLinearGradient(0, 0, 0, SCENE_H);
  wall.addColorStop(0, PALETTE.wallWarm);
  wall.addColorStop(1, PALETTE.wallDark);
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, CANVAS_W, SCENE_H);
  brushDabs(ctx, rng, 0, 0, CANVAS_W, SCENE_H, 260, ['#8a6844', '#6b4a2f', '#9a7648'], 0.25);
  // Wooden floor.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(0, 470, CANVAS_W, 90);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 2;
  for (let y = 490; y < SCENE_H; y += 22) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(CANVAS_W, y);
    ctx.stroke();
  }
  brushDabs(ctx, rng, 0, 470, CANVAS_W, 90, 60, ['#5a3d26', '#3d2817'], 0.3);

  // Fireplace glow, far left, behind the door.
  warmGlow(ctx, 60, 430, 130, 0.35);

  // Window, right: the storm sea beyond.
  ctx.fillStyle = PALETTE.woodMid;
  ctx.fillRect(1020, 120, 170, 180);
  ctx.fillStyle = '#0c1a2e';
  ctx.fillRect(1032, 132, 146, 156);
  paintSea(ctx, 1032, 132, 146, 156, t, state.lampLit);
  paintRain(ctx, 1032, 132, 146, 156, t);
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 8;
  ctx.strokeRect(1020, 120, 170, 180);
  ctx.beginPath();
  ctx.moveTo(1105, 132);
  ctx.lineTo(1105, 288);
  ctx.moveTo(1032, 210);
  ctx.lineTo(1178, 210);
  ctx.stroke();

  // Door to the stairs, far left.
  ctx.fillStyle = PALETTE.woodMid;
  ctx.fillRect(40, 210, 100, 260);
  ctx.fillStyle = '#2a1a0e';
  ctx.fillRect(52, 222, 76, 248);
  ctx.fillStyle = '#120a04';
  ctx.fillRect(52, 222, 76, 248);
  // Stair light from above, faint.
  ctx.fillStyle = 'rgba(255, 200, 110, 0.12)';
  ctx.beginPath();
  ctx.moveTo(52, 222);
  ctx.lineTo(128, 222);
  ctx.lineTo(128, 300);
  ctx.lineTo(52, 340);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 8;
  ctx.strokeRect(40, 210, 100, 260);
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.arc(126, 350, 5, 0, Math.PI * 2);
  ctx.fill();

  // Shelf with the oil can.
  ctx.fillStyle = PALETTE.woodMid;
  ctx.fillRect(150, 280, 130, 12);
  ctx.fillRect(150, 300, 10, 40);
  ctx.fillRect(270, 300, 10, 40);
  // Jars beside the oil can, so the shelf never looks bare.
  ctx.fillStyle = '#7a6a4a';
  ctx.fillRect(166, 256, 16, 24);
  ctx.fillRect(258, 260, 14, 20);
  ctx.fillStyle = '#5a4a32';
  ctx.fillRect(166, 252, 16, 5);
  ctx.fillRect(258, 256, 14, 5);
  if (!state.hasOil) {
    // Brass oil can with a spout.
    ctx.fillStyle = PALETTE.brass;
    ctx.beginPath();
    ctx.ellipse(215, 262, 22, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(200, 238, 30, 12);
    ctx.beginPath();
    ctx.moveTo(232, 250);
    ctx.lineTo(252, 236);
    ctx.lineTo(254, 244);
    ctx.lineTo(234, 258);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = PALETTE.lampCore;
    ctx.beginPath();
    ctx.arc(208, 254, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Table, centre: logbook and the fish bowl.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(440, 420, 320, 16);
  ctx.fillRect(470, 436, 14, 60);
  ctx.fillRect(716, 436, 14, 60);
  // Logbook, open.
  ctx.fillStyle = PALETTE.paper;
  ctx.beginPath();
  ctx.moveTo(590, 408);
  ctx.lineTo(650, 398);
  ctx.lineTo(650, 420);
  ctx.lineTo(590, 428);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.paperDark;
  ctx.beginPath();
  ctx.moveTo(650, 398);
  ctx.lineTo(706, 406);
  ctx.lineTo(706, 424);
  ctx.lineTo(650, 420);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(60,40,20,0.7)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(598, 406 + i * 5);
    ctx.lineTo(644, 400 + i * 5);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(658, 404 + i * 5);
    ctx.lineTo(698, 410 + i * 5);
    ctx.stroke();
  }
  // Fish bowl / dried fish on the table.
  if (!state.hasFish) {
    ctx.fillStyle = '#c9a35a';
    ctx.beginPath();
    ctx.ellipse(500, 412, 26, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#8a6524';
    ctx.beginPath();
    ctx.moveTo(478, 412);
    ctx.lineTo(520, 408);
    ctx.lineTo(524, 414);
    ctx.lineTo(482, 418);
    ctx.closePath();
    ctx.fill();
  }

  // Hanging lamp over the table: the room's warm focal point.
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(600, 0);
  ctx.lineTo(600, 84);
  ctx.stroke();
  ctx.fillStyle = PALETTE.brassDark;
  ctx.beginPath();
  ctx.moveTo(584, 84);
  ctx.lineTo(616, 84);
  ctx.lineTo(608, 108);
  ctx.lineTo(592, 108);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.lampCore;
  ctx.beginPath();
  ctx.arc(600, 116, 9, 0, Math.PI * 2);
  ctx.fill();
  warmGlow(ctx, 600, 116, 190, 0.5);

  // Framed painting of the lighthouse, and the old wall clock — the room's
  // memory of better nights.
  ctx.fillStyle = PALETTE.brassDark;
  ctx.fillRect(330, 120, 110, 84);
  ctx.fillStyle = '#1c2f4d';
  ctx.fillRect(338, 128, 94, 68);
  ctx.fillStyle = '#e8e2c8';
  ctx.fillRect(376, 140, 14, 42);
  ctx.fillStyle = PALETTE.lampCore;
  ctx.beginPath();
  ctx.arc(383, 138, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.seaDark;
  ctx.fillRect(338, 172, 94, 24);
  ctx.fillStyle = PALETTE.woodMid;
  ctx.beginPath();
  ctx.arc(790, 130, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.paper;
  ctx.beginPath();
  ctx.arc(790, 130, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(790, 130);
  ctx.lineTo(790, 114);
  ctx.moveTo(790, 130);
  ctx.lineTo(802, 134);
  ctx.stroke();

  // Rug under the table.
  ctx.fillStyle = '#7a2e2e';
  ctx.beginPath();
  ctx.ellipse(600, 520, 180, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#c9a35a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(600, 520, 150, 16, 0, 0, Math.PI * 2);
  ctx.stroke();

  // The flint, sitting under Kiki until she trades it.
  if (!state.hasFlint && state.fedCat) {
    ctx.fillStyle = '#6a6f75';
    ctx.beginPath();
    ctx.moveTo(392, 512);
    ctx.lineTo(412, 500);
    ctx.lineTo(424, 514);
    ctx.lineTo(404, 522);
    ctx.closePath();
    ctx.fill();
  }

  drawKiki(ctx, 350, 520, state.fedCat, t);
  drawKeeper(ctx, 930, 470, t);
  drawNara(ctx, 760, 500, 1, t);
  vignette(ctx);
}

// Flint sparks at the wick, frozen mid-burst: a white flash, then long
// bright streaks that read even at small size.
function drawSparks(ctx, lx, ly) {
  ctx.fillStyle = 'rgba(255, 250, 220, 0.95)';
  ctx.beginPath();
  ctx.arc(lx, ly + 52, 15, 0, Math.PI * 2);
  ctx.fill();
  const sRng = mulberry32(hashSeed('sparks'));
  for (let i = 0; i < 26; i++) {
    const a = sRng() * Math.PI * 2;
    const d = 16 + sRng() * 62;
    const sx = lx + Math.cos(a) * d;
    const sy = ly + 52 + Math.sin(a) * d * 0.7;
    ctx.strokeStyle = i % 3 === 0 ? '#fff8d0' : '#ffb347';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + Math.cos(a) * 12, sy + Math.sin(a) * 12);
    ctx.stroke();
  }
  warmGlow(ctx, lx, ly + 52, 110, 0.6);
}

export function paintLampRoom(ctx, state, t) {
  const rng = mulberry32(hashSeed('lamproom'));
  // Curved tower walls, cold stone at night.
  const wall = ctx.createLinearGradient(0, 0, 0, SCENE_H);
  wall.addColorStop(0, '#3a3f52');
  wall.addColorStop(1, '#232838');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, CANVAS_W, SCENE_H);
  brushDabs(ctx, rng, 0, 0, CANVAS_W, SCENE_H, 220, ['#4a5068', '#2c3145', '#565d78'], 0.25);
  // Stone floor.
  ctx.fillStyle = '#1c2030';
  ctx.fillRect(0, 470, CANVAS_W, 90);
  ctx.strokeStyle = 'rgba(255,255,255,0.06)';
  ctx.lineWidth = 2;
  for (let x = 0; x < CANVAS_W; x += 90) {
    ctx.beginPath();
    ctx.moveTo(x, 470);
    ctx.lineTo(x - 30, SCENE_H);
    ctx.stroke();
  }

  // Sea window, right.
  ctx.fillStyle = PALETTE.woodMid;
  ctx.fillRect(1040, 130, 170, 190);
  ctx.fillStyle = '#0c1a2e';
  ctx.fillRect(1052, 142, 146, 166);
  paintSea(ctx, 1052, 142, 146, 166, t, state.lampLit);
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 8;
  ctx.strokeRect(1040, 130, 170, 190);
  ctx.beginPath();
  ctx.moveTo(1125, 142);
  ctx.lineTo(1125, 308);
  ctx.stroke();

  // Logbook page pinned to the wall, left.
  ctx.fillStyle = PALETTE.paper;
  ctx.fillRect(180, 200, 84, 104);
  ctx.fillStyle = PALETTE.paperDark;
  ctx.fillRect(180, 200, 84, 10);
  ctx.strokeStyle = 'rgba(60,40,20,0.7)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(190, 224 + i * 14);
    ctx.lineTo(254, 224 + i * 14);
    ctx.stroke();
  }
  // Red mark on the page.
  ctx.fillStyle = PALETTE.danger;
  ctx.beginPath();
  ctx.arc(222, 292, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8a6524';
  ctx.beginPath();
  ctx.arc(186, 206, 3, 0, Math.PI * 2);
  ctx.arc(258, 206, 3, 0, Math.PI * 2);
  ctx.fill();

  // Stairs down, far left.
  ctx.fillStyle = '#141824';
  ctx.fillRect(60, 380, 100, 130);
  ctx.fillStyle = '#2c3145';
  for (let i = 0; i < 4; i++) {
    ctx.fillRect(60, 390 + i * 30, 100 - i * 18, 10);
  }
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 6;
  ctx.strokeRect(60, 380, 100, 130);

  // Cliff-path door, far right, below the sea window: the way down to
  // the shore. A stone arch, a dark opening, and — once the lamp burns
  // — a sliver of its light spilling down the steps.
  ctx.fillStyle = '#2c3145';
  ctx.beginPath();
  ctx.moveTo(1150, 560);
  ctx.lineTo(1150, 470);
  ctx.quadraticCurveTo(1195, 430, 1240, 470);
  ctx.lineTo(1240, 560);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = PALETTE.woodDark;
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.fillStyle = '#0d101c';
  ctx.beginPath();
  ctx.moveTo(1162, 560);
  ctx.lineTo(1162, 478);
  ctx.quadraticCurveTo(1195, 448, 1228, 478);
  ctx.lineTo(1228, 560);
  ctx.closePath();
  ctx.fill();
  if (state.lampLit) {
    ctx.fillStyle = 'rgba(255, 200, 110, 0.18)';
    ctx.beginPath();
    ctx.moveTo(1162, 560);
    ctx.lineTo(1162, 500);
    ctx.lineTo(1228, 500);
    ctx.lineTo(1228, 560);
    ctx.closePath();
    ctx.fill();
  }
  // Steps down inside the doorway.
  ctx.fillStyle = '#3a3f52';
  ctx.fillRect(1166, 520, 58, 8);
  ctx.fillRect(1166, 540, 58, 8);

  // Brass pressure gauge on the wall, and a coiled rope on the floor.
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.arc(330, 180, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.paper;
  ctx.beginPath();
  ctx.arc(330, 180, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.danger;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(330, 180);
  ctx.lineTo(330 + Math.cos(-0.8) * 14, 180 + Math.sin(-0.8) * 14);
  ctx.stroke();
  ctx.strokeStyle = '#8a6844';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(980, 520, 26, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(980, 520, 16, 0, Math.PI * 2);
  ctx.stroke();

  // The great brass lamp: the room's focal point, centre.
  const lx = 640;
  const ly = 300;
  // Pedestal.
  ctx.fillStyle = PALETTE.brassDark;
  ctx.fillRect(lx - 46, 420, 92, 50);
  ctx.fillStyle = PALETTE.brass;
  ctx.fillRect(lx - 56, 412, 112, 12);
  // Glass housing.
  ctx.fillStyle = 'rgba(200, 220, 240, 0.18)';
  ctx.beginPath();
  ctx.ellipse(lx, ly - 10, 74, 92, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brass;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.ellipse(lx, ly - 10, 74, 92, 0, 0, Math.PI * 2);
  ctx.stroke();
  // Brass ribs: spokes from the top of the housing to the rim.
  ctx.lineWidth = 4;
  for (const a of [-0.9, -0.45, 0, 0.45, 0.9]) {
    ctx.beginPath();
    ctx.moveTo(lx, ly - 102);
    ctx.lineTo(lx + Math.sin(a) * 70, ly - 10 + Math.cos(a) * 88);
    ctx.stroke();
  }
  // The great lens: a pale disc at the heart of the housing, and a brass
  // cap on top, so the lamp reads as a lamp and not a tent.
  ctx.fillStyle = state.lampLit ? 'rgba(255, 240, 190, 0.9)' : 'rgba(190, 210, 235, 0.35)';
  ctx.beginPath();
  ctx.arc(lx, ly - 10, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.moveTo(lx - 26, ly - 100);
  ctx.lineTo(lx + 26, ly - 100);
  ctx.lineTo(lx + 12, ly - 118);
  ctx.lineTo(lx - 12, ly - 118);
  ctx.closePath();
  ctx.fill();
  // Wick, low in the housing, on a small brass holder.
  ctx.fillStyle = PALETTE.brassDark;
  ctx.fillRect(lx - 10, ly + 30, 20, 8);
  ctx.fillStyle = state.wickTrimmed ? '#f5ead2' : '#3a2a18';
  ctx.fillRect(lx - 5, ly + 38, 10, 26);
  // The flame / light.
  if (state.lampLit) {
    const flick = Math.sin(t * 6) * 3;
    const flame = ctx.createRadialGradient(lx, ly - 20, 2, lx, ly - 20, 70);
    flame.addColorStop(0, 'rgba(255, 246, 200, 0.95)');
    flame.addColorStop(0.5, 'rgba(255, 190, 80, 0.7)');
    flame.addColorStop(1, 'rgba(255, 150, 40, 0)');
    ctx.fillStyle = flame;
    ctx.beginPath();
    ctx.ellipse(lx, ly - 20 + flick, 34, 52, 0, 0, Math.PI * 2);
    ctx.fill();
    warmGlow(ctx, lx, ly - 20, 320, 0.75);
    // The beam: a wide shaft of light sweeping out to the sea window.
    const beam = ctx.createLinearGradient(lx, ly - 20, 1210, 200);
    beam.addColorStop(0, 'rgba(255, 230, 150, 0.7)');
    beam.addColorStop(1, 'rgba(255, 230, 150, 0.05)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(lx + 30, ly - 46);
    ctx.lineTo(1210, 150);
    ctx.lineTo(1210, 290);
    ctx.lineTo(lx + 30, ly + 6);
    ctx.closePath();
    ctx.fill();
  } else if (state.igniting) {
    // The lamp catching: the wick is lit, the lens glows amber, and a
    // first thin beam starts toward the sea window — a different moment
    // from the cold dark lamp, and from the full win beam.
    const flick = Math.sin(t * 6) * 3;
    const flame = ctx.createRadialGradient(lx, ly + 42, 2, lx, ly + 42, 44);
    flame.addColorStop(0, 'rgba(255, 246, 200, 0.95)');
    flame.addColorStop(0.5, 'rgba(255, 190, 80, 0.7)');
    flame.addColorStop(1, 'rgba(255, 150, 40, 0)');
    ctx.fillStyle = flame;
    ctx.beginPath();
    ctx.ellipse(lx, ly + 42 + flick, 20, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    warmGlow(ctx, lx, ly - 10, 240, 0.55);
    // The lens catches the new light.
    ctx.fillStyle = 'rgba(255, 220, 150, 0.55)';
    ctx.beginPath();
    ctx.arc(lx, ly - 10, 34, 0, Math.PI * 2);
    ctx.fill();
    // A thin first beam, narrower and lower than the win beam.
    const thinBeam = ctx.createLinearGradient(lx, ly + 10, 1210, 225);
    thinBeam.addColorStop(0, 'rgba(255, 230, 150, 0.5)');
    thinBeam.addColorStop(1, 'rgba(255, 230, 150, 0.04)');
    ctx.fillStyle = thinBeam;
    ctx.beginPath();
    ctx.moveTo(lx + 26, ly - 8);
    ctx.lineTo(1210, 205);
    ctx.lineTo(1210, 252);
    ctx.lineTo(lx + 26, ly + 28);
    ctx.closePath();
    ctx.fill();
    drawSparks(ctx, lx, ly);
  } else if (state.sparkBurst > 0) {
    drawSparks(ctx, lx, ly);
  } else {
    // Cold, dark lamp: a faint glint only.
    ctx.fillStyle = 'rgba(220, 230, 245, 0.25)';
    ctx.beginPath();
    ctx.ellipse(lx - 20, ly - 50, 10, 22, -0.4, 0, Math.PI * 2);
    ctx.fill();
  }
  // Lens wheel, right of the lamp, with the red mark.
  const wx = 850;
  const wy = 330;
  ctx.fillStyle = PALETTE.brassDark;
  ctx.beginPath();
  ctx.arc(wx, wy, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.brass;
  ctx.beginPath();
  ctx.arc(wx, wy, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.brassDark;
  ctx.lineWidth = 4;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(wx, wy);
    ctx.lineTo(wx + Math.cos(a) * 26, wy + Math.sin(a) * 26);
    ctx.stroke();
  }
  // The red mark: points at the sea when the lens is turned right.
  const markAngle = state.lensTurned ? -0.5 : 2.4;
  ctx.fillStyle = PALETTE.danger;
  ctx.beginPath();
  ctx.arc(wx + Math.cos(markAngle) * 20, wy + Math.sin(markAngle) * 20, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.ink;
  ctx.beginPath();
  ctx.arc(wx, wy, 6, 0, Math.PI * 2);
  ctx.fill();

  drawNara(ctx, 470, 490, 1, t);
  vignette(ctx);
}
