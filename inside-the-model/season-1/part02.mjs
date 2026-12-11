// Part 2: The next token.
import { train, nextOdds, generate } from "./toy.mjs";
const weights = train(["the cat sat on the mat"]);
console.log(JSON.stringify(nextOdds(weights, "the")));
console.log(generate(weights, "the", 6));
console.log(generate(weights, "the", 10));
