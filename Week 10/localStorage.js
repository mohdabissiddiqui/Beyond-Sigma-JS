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

localStorage.setItem("name", "Mohd Abis Siddiqui");
localStorage.setItem("age", 16);

// item deleted
localStorage.removeItem("name");
