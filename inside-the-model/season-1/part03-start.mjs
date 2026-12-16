// Part 3: the sampler. Start here, and fill in the functions as you watch.
// Run it with: node part03-start.mjs
import { seeded, train, nextOdds } from "./toy.mjs";

// Takes a list of scores, and gives back odds that add up to 1.
function softmax(scores, temperature = 1) {
  // 1. Divide each score by the temperature, and raise e to the power of the answer: Math.exp(...)
  // 2. Divide each one by the total. Round to three places to match the video.
  return scores.map(() => 0);
}

// Takes the odds and a random number maker, and gives back the position of the one it picked.
function sample(probs, random) {
  // Roll a number between 0 and 1. Walk along the odds, taking each one away.
  // Where the number drops below zero, that's the pick.
  return 0;
}

// Takes the odds and a limit, and cuts off the unlikely ones.
function topP(probs, p) {
  // 1. Sort the odds from biggest to smallest.
  // 2. Keep adding them up until the total reaches p.
  // 3. Divide each one you kept by that total. The rest become 0.
  return probs;
}

// The scores for cat, dog and mat.
console.log(JSON.stringify(softmax([2, 1, 0]))); // should be [0.665,0.245,0.09]
console.log(JSON.stringify(softmax([2, 1, 0], 0.5))); // should be [0.867,0.117,0.016]
console.log(JSON.stringify(softmax([2, 1, 0], 2))); // should be [0.506,0.307,0.186]

// Roll a thousand times at each temperature. `seeded` is ready-made, in toy.mjs: the same random numbers every run.
const words = ["cat", "dog", "mat"];
for (const t of [0.5, 1, 2]) {
  const odds = softmax([2, 1, 0], t);
  const random = seeded(42);
  const counts = { cat: 0, dog: 0, mat: 0 };
  for (let i = 0; i < 1000; i++) counts[words[sample(odds, random)]]++;
  console.log(t, JSON.stringify(counts));
}

console.log(JSON.stringify(topP(softmax([2, 1, 0]), 0.9))); // should be [0.731,0.269,0]

// Put it together. This is generate from Part 2, with one change: Sampler picks each word, not the favourite.
// `train` and `nextOdds` are ready-made, in toy.mjs, the same as the ones you built in Part 2.
function generate(weights, start, length, temperature, random) {
  const words = start.split(" ");
  while (words.length < length) {
    const odds = nextOdds(weights, words.at(-1));
    const next = Object.keys(odds);
    if (next.length === 0) break;
    // 1. Turn the odds back into scores: Object.values(odds).map(Math.log)
    // 2. Push the word Sampler picks: next[sample(softmax(scores, temperature), random)]
    words.push(next[0]);
  }
  return words.join(" ");
}
const weights = train(["the cat sat on the mat", "the dog sat on the cat", "the cat saw the dog"]);
for (const dice of [7, 8, 2]) console.log(generate(weights, "the", 6, 1, seeded(dice)));
// should be: the cat sat on the mat / the cat saw the dog sat / the dog sat on the dog

// Your challenge: three equal scores. What are the odds at each temperature?
// console.log(softmax([5, 5, 5], 0.1), softmax([5, 5, 5], 10));
