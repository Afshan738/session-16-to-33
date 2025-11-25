const students = [
  { id: 1, firstName: "Ali", lastName: "Khan", score: 85 },
  { id: 2, firstName: "Fatima", lastName: "Ahmed", score: 92 },
  { id: 3, firstName: "Zainab", lastName: "Malik", score: 78 },
  { id: 4, firstName: "Bilal", lastName: "Raza", score: 95 },
];

let fullName = students.map((std) => {
  let fullName1 = `${std.firstName} ${std.lastName}`;
  let status = std.score >= 80 ? "pass" : "fail";
  let src = std.score;
  return { fullName1, status, src };
});
// [fullName1,status,score]
console.log(fullName);
// let students_name = ["Javeria", "simra", "khadija", "aleena"];
// for (let i = 0; i < students_name.length; i++) {
//   console.log(students_name[i]);
// }
// students_name.forEach(function (num) {
//   console.log(num);
// });
