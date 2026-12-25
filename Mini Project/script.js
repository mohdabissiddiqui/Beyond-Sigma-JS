// GitHub Profile & Repo Explorer

import { profile, repo } from "./api.js";

let option = Number(
  prompt(
    "Pick a Option \n 1. Search a user \n 2. See recent searches \n 3. Clear recent searches \n 4. Exit",
  ),
);
let user = String(prompt("Enter Username"));
if (option === 1) {
  // profile("gaearon");
  profile(user);
  // console.log("Details of Repo: ");
  repo(user);
}
//  else {
// repo("gaearon");
// repo("wesbos");
// }
