const student = {
  id: 1,
  name: "aleena",
  post: "Happy to share I have completed frontend course",
  Comments: ["great work", "congratulations"],
  address: {
    city: "Chakwal",
    postal_code: 48800,
    street: "ashraf town",
  },
  intro: function () {
    console.log(this.name);
  },
};
// console.log(student.name);
// console.log(student["fisrt name"]);
// console.log("after updation");

// student.post = "I am a new post";
// console.log(student);
// console.log("before deletion");

// console.log(student);

// delete student.post;
// console.log("after deletion");
// console.log(student);

console.log(student.Comments[1]);
console.log(student.address.postal_code);
student.intro();
