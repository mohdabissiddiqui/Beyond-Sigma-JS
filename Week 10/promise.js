// Promises in JS - An object representing a value that is not available yet

// Promise it is a synchronous code

// let tempVal = new Promise((resolve, reject) => {
//   if (true) {
//     return resolve("Yes, it is true");
//   } else {
//     return reject("No, it is not true");
//   }
// });

// console.log(tempVal); // Promise {<fulfilled>: 'Yes, it is true'}

// Promise Handlers

// old way - .then() - accepts resolve, .catch() - accepts reject (errors)
// tempVal
//   .then((val) => {
//     console.log(val);
//   })
//   .catch((error) => {
//     console.log(error);
//   });
// Yes, it is true

// new way - async / await - will only work in the function

// for resolve
// async function promiseResolve() {
//   let response = await tempVal;
//   console.log(response);
// }
// promiseResolve();

// for resolve and reject

// let tempVal = new Promise((resolve, reject) => {
//   if (true) {
//     return resolve("Yes, it is true");
//   } else {
//     return reject("No, it is not true");
//   }
// });

// try - for resolve , catch() - for reject

// async function promiseResolve() {
//   try {
//     let response = await tempVal;
//     console.log(response);
//   } catch (error) {
//     console.log(error);
//   }
// }
// promiseResolve();

// Promise Practice

// Problem 1

// function checkAge(age) {
//   return new Promise((resolve, reject) => {
//     if (age >= 18) {
//       return resolve("Access Granted");
//     } else {
//       return reject("Access Denied");
//     }
//   });
// }
// checkAge(20)
//   .then((val) => {
//     console.log(val);
//   })
//   .catch((error) => {
//     console.log(error);
//   });

// checkAge(15)
//   .then((val) => {
//     console.log(val);
//   })
//   .catch((error) => {
//     console.log(error);
//   });

// Problem 2

// function fetchData(shouldFail) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (shouldFail === false) {
//         resolve("Data Loaded");
//       } else {
//         reject("Network error");
//       }
//     }, 1000);
//   });
// }
// console.log("Loading...");
// fetchData(false)
//   .then((val) => {
//     console.log(val);
//   })
//   .catch((error) => {
//     console.log(error);
//   });

// Problem 3
// function formatName(rawName) {
//   return new Promise((resolve) => {
//     resolve(rawName);
//   });
// }
// formatName("   abis   ")
//   .then((val) => {
//     return val.trim();
//   })
//   .then((val) => {
//     return val.toUpperCase();
//   })
//   .then((val) => {
//     console.log(`HELLO, ${val}`);
//   });

// Problem 4

// function fetchData(shouldFail) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (shouldFail === false) {
//         resolve("Data Loaded");
//       } else {
//         reject("Network error");
//       }
//     }, 1000);
//   });
// }

// async function runFetch(shouldFail) {
//   console.log("Loading...");

//   try {
//     let response = await fetchData(shouldFail);
//     console.log(response);
//   } catch (error) {
//     console.log(error);
//   }
// }

// runFetch(false);
// runFetch(true);

// Problem 5

// function getUser(id) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (id === 1) {
//         return resolve("Abis");
//       } else {
//         return reject("User Not Found");
//       }
//     }, 500);
//   });
// }

// function getWelcomeMessage(name) {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       resolve(`Welcome Back, ${name}`);
//     }, 500);
//   });
// }

// let login = async (id) => {
//   try {
//     let response = await getUser(id);
//     let res = await getWelcomeMessage(response);
//     console.log(res);
//   } catch (error) {
//     console.log(error);
//   }
// };

// login(1);
// login(2);
