let subjects = [
  "SNA",
  "wireless",
  "Cyber Security",
  "quran",
  "networking",
  "information security",
];

let list = document.getElementById("list");
let content = "";
for (let i = 0; i < subjects.length; i++) {
  content = content + `<li>${subjects[i]}</li>`;
  console.log(content);
}
list.innerHTML = content;
