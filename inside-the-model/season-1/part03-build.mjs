// Part 3, build and real code: Sampler rolls 1,000 times at each temperature.
import { softmax, seeded, sample, train, nextOdds } from "./toy.mjs";
const words = ["cat", "dog", "mat"];
for (const t of [0.5, 1, 2]) {
  const random = seeded(42);
  const counts = { cat: 0, dog: 0, mat: 0 };
  for (let i = 0; i < 1000; i++) counts[words[sample(softmax([2, 1, 0], t), random)]]++;
  console.log(t, JSON.stringify(counts));
}
// Top-p 0.9: keep the smallest group of favourites whose odds reach 0.9, then share the odds out again.
function topP(probs, p) {
  const order = probs.map((q, i) => [q, i]).sort((a, b) => b[0] - a[0]);
  const kept = [];
  let sum = 0;
  for (const [q, i] of order) {
    if (sum >= p) break;
    kept.push(i);
    sum += q;
  }
  return probs.map((q, i) => (kept.includes(i) ? Math.round((q / sum) * 1000) / 1000 : 0));
}
console.log(JSON.stringify(topP(softmax([2, 1, 0]), 0.9)));
// The challenge: equal scores stay equal at any temperature.
console.log(JSON.stringify(softmax([5, 5, 5], 0.1)), JSON.stringify(softmax([5, 5, 5], 10)));
// Put it together: generate from Part 2, with Sampler picking each word instead of the favourite.
function generate(weights, start, length, temperature, random) {
  const words = start.split(" ");
  while (words.length < length) {
    const odds = nextOdds(weights, words.at(-1));
    const next = Object.keys(odds);
    if (next.length === 0) break;
    const scores = Object.values(odds).map(Math.log);
    words.push(next[sample(softmax(scores, temperature), random)]);
  }
  return words.join(" ");
}
const weights = train(["the cat sat on the mat", "the dog sat on the cat", "the cat saw the dog"]);
for (const dice of [7, 8, 2]) console.log(generate(weights, "the", 6, 1, seeded(dice)));
