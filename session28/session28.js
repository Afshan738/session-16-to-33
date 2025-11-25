const fetchData = (recfunc) => {
  setTimeout(() => {
    const data = { name: "marium", age: 21 };
    recfunc(data);
  }, 7000);
};

const display = (data1) => {
  console.log(data1);
};

fetchData(display);
console.log("I am one");
console.log(2 * 3);
console.log(2 ** 4);

// const namedisplay = (name) => {
//     console.log(name);

// }

// namedisplay("afshan");
