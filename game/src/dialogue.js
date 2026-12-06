// The Last Lantern — dialogue.js
// One job: the dialogue bar's text. Lines arrive prefixed with a speaker
// ("NARA: ...", "PAK DARMA: ...", "LOGBOOK: ...", "KIKI: ..."); this file
// splits the speaker from the line so the bar can style them apart, and
// wraps the text to the bar's width.

export function splitSpeaker(line) {
  const cut = line.indexOf(': ');
  if (cut > 0 && cut < 16) {
    return { speaker: line.slice(0, cut), text: line.slice(cut + 2) };
  }
  return { speaker: '', text: line };
}

// Wrap text to fit a pixel width, using the canvas font already set.
export function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let current = '';
  for (const word of words) {
    const trial = current ? current + ' ' + word : word;
    if (ctx.measureText(trial).width <= maxWidth || !current) {
      current = trial;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

// The hint shown under the dialogue when nothing has been said yet.
export function hintLine() {
  return 'Click a glowing spot to look, take, talk or use. Click an item, then a spot, to use it.';
}
