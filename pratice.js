const pricesUSD = [10, 25, 50];
// Your code here -> should give [16000, 40000, 80000]
const pricesNGN = pricesUSD.map(price => price * 1600)
console.log(pricesNGN)
const students1 = [
  {name: "Sawa", score: 78},
  {name: "Abraham", score: 42},
  {name: "Grace", score: 55}
];
// Your code here -> should give Sawa and Grace
const noOfPassedUser = students1.filter(student => student.score >= 50).map(student => student.name);
console.log(noOfPassedUser)
const students = [
  {name: "Sawa", score: 78},
  {name: "Abraham", score: 42},
  {name: "Grace", score: 55}
];
// Your code here -> should give 175
const total = students.reduce((sum,student)=> sum + student.score,0)
console.log(total)
