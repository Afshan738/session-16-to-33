const students = [
  { id: 1, firstName: "Ali", lastName: "Khan", score: 85 },
  { id: 2, firstName: "Fatima", lastName: "Ahmed", score: 92 },
  { id: 3, firstName: "Zainab", lastName: "Malik", score: 78 },
  { id: 4, firstName: "Bilal", lastName: "Raza", score: 95 },
];

let fullName = students.map((std) => {
  let fullName1 = `${std.firstName} ${std.lastName}`;
  let status = std.score >= 80 ? "pass" : "sorry you fail";
  let src = std.score;
  return { fullName1, status, src };
});

let container = document.getElementById("cont");

let final = fullName.map((std2) => {
  return `<h2>${std2.fullName1}</h2>
      <p>Score: ${std2.src}</p>
      <p>Status: ${std2.status}</p>`;
});
console.log(final);
let abc = final.join("");
console.log(abc);

container.innerHTML = abc;
