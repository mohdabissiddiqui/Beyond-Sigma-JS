// DOM - Document Object Model

// Selection of an HTMl Element
// by query selector -  it is a uiversal selector

// Selection
// let h1 = document.querySelector("h1");

// Manupulation
// h1.textContent = "Hello World!!"; // text change from Hello.. to Hello World!!

// Appliying DOM on div
// let div = document.querySelector("div");
// div.style.backgroundColor = "pink";

// let h2 = document.querySelector("h2");
// h2.style.color = "green";
// h2.textContent = "It is a DOM";

// let head_1 = document.getElementById("heading1");
// head_1.classList.remove("red"); // remove the red color which is given by the class red in the css
// head_1.classList.add("green"); // add the green color which is given by the class green in the css
// head_1.classList.toggle("pink"); // the work of toggle is that if the class exists then toggle remove that and if not then it add that class
// let isExist = head_1.classList.contains("blue"); // gives false because this class dosen't exists
// console.log(isExist);
// head_1.classList.replace("green", "red"); // replace the class green with the class red

// Events & Event Listner

let head1 = document.querySelector("h1");
let btn = document.querySelector("button");
btn.addEventListener("click", () => {
  head1.textContent = "Triggered...";
  head1.style.color = "aqua";
  console.log("Triggered");
});
