// Part 1: the tokenizer. Start here, and fill in the function as you watch.
// Run it with: node part01-start.mjs
import { detokenize } from "./toy.mjs";

// The vocabulary: pieces of text, each with a number. The numbers are made up.
const vocab = { un: 101, believ: 2045, able: 388, straw: 7311, berry: 1290, the: 5, cat: 912, " ": 1 };

// Takes some text, and gives back a list of numbers: one for each piece.
function tokenize(text) {
  const ids = [];
  // Start at the beginning of the text, and go round until it runs out:
  // 1. Find the longest piece in the vocabulary that matches here.
  // 2. Write down its number.
  // 3. Jump past the piece.
  return ids;
}

console.log(JSON.stringify(tokenize("unbelievable"))); // should be [101,2045,388]
console.log(JSON.stringify(tokenize("strawberry"))); // should be [7311,1290]
console.log(detokenize([7311, 1290])); // ready-made, in toy.mjs: numbers back to text

// Your challenge: a flag emoji. Work out all three numbers before you run these.
// const seen = (text) => [...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(text)].length;
// console.log("🇬🇧".length, [..."🇬🇧"].length, seen("🇬🇧"));
