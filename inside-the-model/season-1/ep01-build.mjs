// Episode 1, build and real code: a tiny tokenizer, counting what people see, and a truncation bug.
import { tokenize, detokenize } from "./toy.mjs";
console.log(JSON.stringify(tokenize("unbelievable")));
console.log(JSON.stringify(tokenize("strawberry")));
console.log(detokenize([7311, 1290]));
// Counting what a person sees: grapheme clusters.
const seen = (s) => [...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(s)].length;
console.log(seen("👨‍👩‍👧"));
// Cutting a string by length can cut an emoji in half.
const cut = "Hi 👍".slice(0, 4);
console.log(JSON.stringify(cut), cut.isWellFormed());
// The challenge: a flag.
console.log("🇬🇧".length, [..."🇬🇧"].length, seen("🇬🇧"));
