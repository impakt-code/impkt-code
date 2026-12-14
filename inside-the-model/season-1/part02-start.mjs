// Part 2: the model. Start here, and fill in the functions as you watch.
// Run it with: node part02-start.mjs

// Takes some sentences, and counts which word follows which. `context` is how many words to look back.
function train(sentences, context = 1) {
  const weights = {};
  // For each sentence, split it into words. Then, for each word after the first:
  // 1. Join the words just before it into a key.
  // 2. Add one to the count for this word after that key.
  return weights;
}

// Takes the counts and a key, and gives back the odds of each next word. They add up to 1.
function nextOdds(weights, key) {
  // Look up the key's counts, and divide each one by their total.
  return {};
}

// Takes the counts and a first word, and writes words until there are `length` of them.
function generate(weights, start, length, context = 1) {
  const words = start.split(" ");
  // 1. Get the odds for the next word. If there are none, stop.
  // 2. Keep the word with the highest odds, and add it to the end.
  // 3. Go round again until there are enough words.
  return words.join(" ");
}

const pairs = train(["the cat sat on the mat"]);
console.log(JSON.stringify(pairs));
console.log(JSON.stringify(nextOdds(pairs, "the"))); // should be {"cat":0.5,"mat":0.5}
console.log(generate(pairs, "the", 10)); // should get stuck: the cat sat on the cat sat on the cat

// Two words of context fix it.
const triples = train(["the cat sat on the mat"], 2);
console.log(JSON.stringify(nextOdds(triples, "on the"))); // should be {"mat":1}
console.log(generate(triples, "the cat", 10, 2)); // should be: the cat sat on the mat

// Your challenge: what does this write? Work it out by hand before you run it.
// console.log(generate(train(["i like tea and i like cake"]), "i", 8));
