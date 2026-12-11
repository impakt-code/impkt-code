// The toy models for Inside the Model, season 1. Plain JavaScript, no live model and no real randomness,
// so every run prints the same thing. Each part adds a section below.

// --- Part 1: Tokens, not letters ---

/** A tiny tokenizer. It takes the longest piece of the vocabulary that fits, again and again. */
export const vocab = { un: 101, believ: 2045, able: 388, straw: 7311, berry: 1290, the: 5, cat: 912, " ": 1 };

export function tokenize(text, pieces = vocab) {
  const ids = [];
  let i = 0;
  while (i < text.length) {
    let piece = "";
    for (const p of Object.keys(pieces)) if (text.startsWith(p, i) && p.length > piece.length) piece = p;
    if (!piece) throw new Error(`no piece for "${text[i]}"`);
    ids.push(pieces[piece]);
    i += piece.length;
  }
  return ids;
}

export function detokenize(ids, pieces = vocab) {
  const byId = Object.fromEntries(Object.entries(pieces).map(([p, id]) => [id, p]));
  return ids.map((id) => byId[id]).join("");
}

// --- Part 2: The next token ---

/**
 * An n-gram model. It counts which word follows each run of `context` words, and nothing else.
 * Pass existing weights to keep training them.
 */
export function train(sentences, context = 1, weights = {}) {
  for (const sentence of sentences) {
    const words = sentence.split(" ");
    for (let i = context - 1; i < words.length - 1; i++) {
      const key = words.slice(i - context + 1, i + 1).join(" ");
      const next = (weights[key] ??= {});
      next[words[i + 1]] = (next[words[i + 1]] ?? 0) + 1;
    }
  }
  return weights;
}

/** The odds for the next word, as fractions that add up to 1. */
export function nextOdds(weights, key) {
  const counts = weights[key] ?? {};
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  return Object.fromEntries(Object.entries(counts).map(([w, c]) => [w, c / total]));
}

/** Greedy generation: always take the likeliest next word. Ties go to the word seen first. */
export function generate(weights, start, length, context = 1) {
  const words = start.split(" ");
  while (words.length < length) {
    const odds = Object.entries(nextOdds(weights, words.slice(-context).join(" ")));
    if (odds.length === 0) break;
    let best = odds[0];
    for (const pair of odds) if (pair[1] > best[1]) best = pair;
    words.push(best[0]);
  }
  return words.join(" ");
}

// --- Part 3: Temperature ---

/** Softmax with a temperature. Rounded to three places for the screen. */
export function softmax(scores, temperature = 1) {
  const exps = scores.map((s) => Math.exp(s / temperature));
  const total = exps.reduce((a, b) => a + b, 0);
  return exps.map((e) => Math.round((e / total) * 1000) / 1000);
}

/** A seeded random number generator, so a "random" run gives the same result every time. */
export function seeded(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Sampler's weighted dice. Returns the index it picked. */
export function sample(probs, random) {
  let roll = random();
  for (let i = 0; i < probs.length; i++) {
    roll -= probs[i];
    if (roll < 0) return i;
  }
  return probs.length - 1;
}
