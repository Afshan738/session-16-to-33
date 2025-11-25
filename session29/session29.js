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

// check if the person exist
// post exist or not
// 1st comments exist or not

const fetchUser = (id, recfucn) => {
  setTimeout(() => {
    const fetchedUser = user.find((u) => {
      return u.id === id;
    });
    if (fetchedUser) {
      console.log(fetchedUser);
      recfucn(fetchedUser, comments);
    } else {
      recfucn(null);
    }
  }, 3000);
};
const fetchPost = (recpost, reccomments) => {
  setTimeout(() => {
    const post1 = recpost.post;
    if (post1) {
      console.log(post1);
      reccomments(recpost.Comment[0]);
    } else {
      reccomments(null);
    }
  }, 5000);
};

const comments = (recco) => {
  setTimeout(() => {
    console.log(recco);
  }, 6000);
};

fetchUser(2, fetchPost);
