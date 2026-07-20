const userscore = 80;
const SCORETOALPHABET = [
  { score: 90, grade: "A" },
  { score: 80, grade: "B" },
];

function getGrade(score) {
  for (let i = 0; i < SCORETOALPHABET.length; i++) {
    if (score >= SCORETOALPHABET[i].score) {
      console.log(SCORETOALPHABET[i].grade);
      return;
    }
  }
  console.log("C"); // Default grade if none of the conditions are met
}


// if (userscore >= 90) {
//   console.log("A");
// }else if (userscore >= 80) {
//   console.log("B");
// }else {
//   console.log("C");
// }

getGrade(80);
