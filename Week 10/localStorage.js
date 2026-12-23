// Local Storage

// to insert data in the local storage
// localStorage.setItem("name" , "Mohd Abis Siddiqui")
// localStorage.setItem("Sports","Cricket")

// // to access the data of local storage
// let access = localStorage.getItem("name");
// console.log(access); // Mohd Abis Siddiqui

// inserting non string data in the local storage

// let user = [
//   {
//     name: "Mohd Abis Siddiqui",
//     age: 17,
//     isPassed: true,
//   },
// ];
// localStorage.setItem("User Data", JSON.stringify(user));
// let access = localStorage.getItem("User Data");

// // De Structuring the data with JSON
// let original = JSON.parse(access);
// console.log(original);

// deleting item form the local storage

// localStorage.setItem("name", "Mohd Abis Siddiqui");
// localStorage.setItem("age", 16);

// // item deleted
// localStorage.removeItem("name");

// Practice

// Problem 1

// let user = {
//   name: "Mohd Abis Siddiqui",
//   role: "Developer",
// };
// localStorage.setItem("userProfile", JSON.stringify(user));
// let access = localStorage.getItem("userProfile");
// let format = JSON.parse(access);
// console.log(format.name);

// let access_2 = localStorage.getItem("theme");
// if (access_2 === null) {
//   console.log("Default: dark");
// }
