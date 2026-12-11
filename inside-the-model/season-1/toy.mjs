// The toy models for Inside the Model, season 1. Plain JavaScript, no live model and no real randomness,
// so every run prints the same thing. Each episode adds a section below.

// --- Episode 1: Tokens, not letters ---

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
