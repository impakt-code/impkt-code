// Inside the Engine, episode 4: Ready or locked
// Run it: node teaser.js

function counter() {
  let count = 0;
  return function () {
    count = count + 1;
    return count;
  };
}
const next = counter();
console.log(next(), next());
