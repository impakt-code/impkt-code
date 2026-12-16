# Inside the Model, season 1

The code from each episode, part by part. Each part builds on the one before, so it reads like a short course.
You need Node 22 or later, and nothing to install.

Run any file from this folder, for example `node part01.mjs`. Each part has three files:

- `partNN.mjs` is the puzzle the part opens with.
- `partNN-start.mjs` is where to start. Fill in the functions as you watch. It runs before you fill them in, but the answers are wrong.
- `partNN-build.mjs` runs the finished code from the part, and the challenge.

`toy.mjs` is the small model the season builds. Each part adds a section to it, and it holds the finished functions to check yours against.

## Build a language model

- Part 1: Tokens, not letters. `part01.mjs` and `part01-build.mjs`
- Part 2: The next token. `part02.mjs` and `part02-build.mjs`
- Part 3: Temperature, ending with the whole model writing its own sentences. `part03.mjs` and `part03-build.mjs`
