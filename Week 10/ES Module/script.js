// code we import from main.js

// import { name } from "./main.js";
// console.log("Hello World!!");
// console.log(name);

// Practice

import { loadData } from "./main.js";
import { saveData } from "./main.js";

async function run() {
  try {
    let data = await fetch("https://jsonplaceholder.typicode.com/users/1");
    let user = await data.json();
    saveData("savedUser", user);
    let loadUser = loadData("savedUser");
    console.log(loadUser.email);
  } catch (error) {
    console.log(error);
  }
}
run();
