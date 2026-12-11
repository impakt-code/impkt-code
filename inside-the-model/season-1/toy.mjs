// The toy models for Inside the Model, season 1. Plain JavaScript, no live model and no real randomness,
// so every run prints the same thing.

/** Episode 1: a tiny tokenizer. It takes the longest piece of the vocabulary that fits, again and again. */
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

/**
 * Episodes 2, 5 and 7: an n-gram model. It counts which word follows each run of `context` words, and nothing else.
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

/** Episode 5: can the model produce this sentence at all? Every step must have odds above zero. */
export function canGenerate(weights, sentence) {
  const words = sentence.split(" ");
  return words.slice(0, -1).every((w, i) => (nextOdds(weights, w)[words[i + 1]] ?? 0) > 0);
}

/** Episode 5: every sentence of this many words the model can produce from a start word. */
export function everything(weights, start, length) {
  if (length === 1) return [start];
  const last = start.split(" ").at(-1);
  return Object.keys(nextOdds(weights, last)).flatMap((w) => everything(weights, `${start} ${w}`, length - 1));
}

/** Episode 3: softmax with a temperature. Rounded to three places for the screen. */
export function softmax(scores, temperature = 1) {
  const exps = scores.map((s) => Math.exp(s / temperature));
  const total = exps.reduce((a, b) => a + b, 0);
  return exps.map((e) => Math.round((e / total) * 1000) / 1000);
}

/** Episode 3: a seeded random number generator, so a "random" run gives the same result every time. */
export function seeded(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Episode 3: Sampler's weighted dice. Returns the index it picked. */
export function sample(probs, random) {
  let roll = random();
  for (let i = 0; i < probs.length; i++) {
    roll -= probs[i];
    if (roll < 0) return i;
  }
  return probs.length - 1;
}

/** Episode 6: hand-made three-dimensional embeddings. The axes are alive, wheels and small. Real ones have hundreds or thousands of dimensions. */
export const vec = {
  cat: [0.9, 0.1, 0.3],
  kitten: [0.9, 0.2, 0.4],
  car: [0, 1, 0.4],
  puppy: [0.8, 0.1, 0.5],
  truck: [0, 1, 0],
  bicycle: [0, 0.7, 0.7],
};

export function cosine(a, b) {
  let dot = 0, aa = 0, bb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    aa += a[i] ** 2;
    bb += b[i] ** 2;
  }
  return Math.round((dot / Math.sqrt(aa * bb)) * 1000) / 1000;
}

/** Episode 6: search by meaning. Every stored word, closest first. */
export function nearest(query, vectors = vec) {
  return Object.entries(vectors)
    .map(([word, v]) => [word, cosine(query, v)])
    .sort((a, b) => b[1] - a[1]);
}

/**
 * Episode 4: a stand-in for a chat API. It builds the request body a real call would send
 * and returns it, so the episode can show exactly what reaches the model. No network.
 */
export async function ask(messages) {
  return { model: "toy-model", max_tokens: 100, messages: structuredClone(messages) };
}
