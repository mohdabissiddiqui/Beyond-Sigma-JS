// fetch api in js
// let data = fetch("https://fakestoreapi.com/products");
// console.log(data); // return a promise which is in pending state that why we need promise handlers
// data
//   .then((val) => {
//     console.log(val);
//   })
//   .catch((error) => {
//     console.log(error);
//   });

// fromating the data to make it readable using json()
// let data = fetch("https://fakestoreapi.com/products");
// data
//   .then((val) => val.json())
//   .then((val) => console.log(val))
//   .catch((error) => console.log(error));

// doing the same thing by async / await
// let data = fetch("https://fakestoreapi.com/products");
// let resolve = async () => {
//   try {
//     let response = await data;
//     let res = await response.json();
//     console.log(res);
//   } catch (error) {
//     console.log(error);
//   }
// };
// resolve();

// Practice

// Problem 1

// let data = fetch("https://jsonplaceholder.typicode.com/posts/1");
// data
//   .then((val) => val.json())
//   .then((val) => console.log(val.title))
//   .catch((error) => console.log(error));

// Problem 2

// async function getUser(id) {
//   try {
//     let response = await fetch(
//       `https://jsonplaceholder.typicode.com/users/${id}`,
//     );
//     let user = await response.json();
//     console.log(user.name);
//   } catch (error) {
//     console.log(error);
//   }
// }

// getUser(1);
// getUser(2);
