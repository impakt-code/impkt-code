// Inside the Engine, episode 5: The list that stays open
// Run it: node twice.js

function counter() {
  let count = 0;
  return function () {
    count = count + 1;
    return count;
  };
}
const a = counter();
const b = counter();
console.log(a(), a(), b());
