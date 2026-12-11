// Part 3: Temperature. The scores are for "cat", "dog" and "mat".
import { softmax } from "./toy.mjs";
console.log(JSON.stringify(softmax([2, 1, 0])));
console.log(JSON.stringify(softmax([2, 1, 0], 0.5)));
console.log(JSON.stringify(softmax([2, 1, 0], 2)));
