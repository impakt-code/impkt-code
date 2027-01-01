// Inside the Engine, episode 5: The list that stays open
// Run it: node once.js

function counter() {
  let count = 0;
  return function () {
    count = count + 1;
    return count;
  };
}
const next = counter();
console.log(next(), next());
