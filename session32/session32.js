const user = [
  {
    id: 1,
    name: "aleena",
    post: "Happy to share I have completed frontend course",
    Comments: ["great work", "congratulations"],
  },
  {
    id: 2,
    name: "ainy",
    post: "ever founded that how c++ work at the background of js",
    Comment: ["insightful", "worth thinking"],
  },
  {
    id: 3,
    name: "afshan",
    post: "Today is our session 29 about error handling",
    Comment: "nice to hear",
  },
];

const fetchData = () => {
  return new Promise((Resolve, reject) => {
    setTimeout(() => {
      const data = user;
      if (data) {
        Resolve(data);
      } else {
        reject("user array not found!");
      }
    }, 3000);
  });
};
const fetchThroughId = (recData) => {
  return new Promise((Resolve, reject) => {
    setTimeout(() => {
      const person = recData.find((e) => {
        return e.id === 6;
      });
      if (person) {
        Resolve(person);
      } else {
        reject("the person manahil is missing");
      }
    }, 5000);
  });
};

async function display() {
  try {
    let allUsers = await fetchData();
    console.log(allUsers);

    let person1 = await fetchThroughId(allUsers);
    console.log(person1);
    console.log("this is our final output *****");

    console.log(person1.name);
  } catch (e) {
    console.log(e);
  }
}
display();
console.log("hello");
