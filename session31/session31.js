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
        return e.id === 1;
      });
      if (person) {
        Resolve(person);
      } else {
        reject("the person manahil is missing");
      }
    }, 5000);
  });
};
console.log("data being fetched");

fetchData()
  .then(fetchThroughId)
  .then((per) => {
    console.log(per.name);
  })
  .catch((err) => {
    console.log(err);
  });
