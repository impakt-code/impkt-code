// Part 2, build and real code: more context fixes the loop.
import { train, generate, nextOdds } from "./toy.mjs";
const pairs = train(["the cat sat on the mat"]);
console.log(JSON.stringify(pairs));
const triples = train(["the cat sat on the mat"], 2);
console.log(JSON.stringify(nextOdds(triples, "on the")));
console.log(generate(triples, "the cat", 10, 2));
// The challenge.
const tea = train(["i like tea and i like cake"]);
console.log(generate(tea, "i", 8));
