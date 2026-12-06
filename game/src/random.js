// The Last Lantern — random.js
// One job: deterministic pseudo-random numbers. The game never calls
// the built-in unseeded random source or the wall clock in its logic or
// its rendering, so a screenshot state drawn from a seed always paints
// the same picture.

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function nextRandom() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Pick an integer in [min, max] from a seeded source.
export function randomInt(rng, min, max) {
  return min + Math.floor(rng() * (max - min + 1));
}

// Pick one element of an array from a seeded source.
export function randomPick(rng, list) {
  return list[Math.floor(rng() * list.length)];
}

// A tiny deterministic hash of a string, so scene names can seed their own
// texture without any caller having to invent a number.
export function hashSeed(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
