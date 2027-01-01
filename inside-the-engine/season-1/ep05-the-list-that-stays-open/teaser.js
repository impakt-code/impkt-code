// Inside the Engine, episode 5: The list that stays open
// Run it: node teaser.js

class Team {
  name = "impakt";
  show() {
    console.log(this.name);
  }
}
const team = new Team();
team.show();
const show = team.show;
show();
