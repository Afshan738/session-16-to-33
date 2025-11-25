// searchbar => useInput =>
//     id=4

const students = [
  { id: 1, firstName: "Ali", lastName: "Khan", score: 85 },
  { id: 2, firstName: "Fatima", lastName: "Ahmed", score: 92 },
  { id: 3, firstName: "Zainab", lastName: "Malik", score: 78 },
  { id: 4, firstName: "Bilal", lastName: "Raza", score: 95 },
  { id: 5, firstName: "Zainab", lastName: "Malik", score: 80 },
  { id: 6, firstName: "Zainab", lastName: "fatima", score: 80 },
];

let stdDisplay = students.filter((std) => {
  return std.firstName == "Zainab";
});
console.log(stdDisplay);
