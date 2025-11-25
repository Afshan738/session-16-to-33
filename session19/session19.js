// const showInfo = () => {
//   alert(`Chief Minister's Honhaar Undergraduate Scholarship Program`);
// };
// showInfo();

// const confirmInfo = () => {
//     let value=confirm(`do u want to delete this item`);

// };
// confirmInfo();

// function getInput() {
//   let userName = prompt(`Enter your name`);
//   if (userName) {
//     alert(`Welcome ${userName}`);
//   }
// }
// getInput();

const changeColor = () => {
  let section_one = document.querySelector("#one");
  //   console.log(section_one);
  let para = section_one.querySelector("p");

  console.log(para);
  let color = userinput;
  para.style.color = color;
  para.style.backgroundColor = "green";
  para.style.fontSize = "128px";
};
