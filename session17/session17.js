const gradingsystem = (grade) => {
  let capitalcase = grade.toUpperCase();
  switch (capitalcase) {
    case "A":
      console.log("80+ marks");
      break;
    case "B":
      console.log("70+ makrs");
      break;
    case "C":
      console.log("60+ marks");
      break;
    case "D":
      console.log("50+ marks");
      break;
    default:
      console.log("Areesha arshad");
      break;
  }
};
let grade = "b";
gradingsystem(grade);
