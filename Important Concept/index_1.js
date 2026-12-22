// Spread Operator - it is used to expand or copy the elements of array or the properties of the object.

// let arr = ["Abis", "Om", "Ishant", "Abis"];
// console.log(arr);
// let arr2 = ["Akshat", "Qayam"];

// arr[3] = "Kasif";
// // arr[3] = "Kasif";
// let res = [...arr]; // it copy the elements of array
// // but if any elemnts change before this line then the elements of this array will also change

// console.log(res); // ['Abis', 'Om', 'Ishant', 'Kasif']

// De - Structuring - it is a shorthand syntax to get specific elements
//  from array and specific properties from the object (Pulls values out of an object or array into variables)

// let bag = {
//   name: "Mohd Abis Siddiqui",
//   book_1: "Mathematics",
//   book_2: "Sceince",
//   book_3: "EVS",
// };
// // console.log(bag.greet());

// let { name, book_1, book_3 } = bag; // de structuring is done here now we can use the properties of the object by writing key name
// console.log(book_1); // Mathematics

// De Structuring 1 level inside the object

// let obj = {
//   name: "Mohd Abis Siddiqui",
//   age: 17,
//   address: {
//     houseNo: 448,
//     landMark: "Mosque",
//     streetNo: 62,
//     sector: 12,
//   },
// };

// let {
//   name,
//   age,
//   address: { landMark, sector },
// } = obj;

// console.log(landMark); // Mosque

// HOF - Higher Order Function - Those functions which returns another function / Or those functions which accepts another function
// let func = () => {
//   return () => {};
// };
// console.log(func());

// these are HOF function
// map(()=>{})
// forEach(()=>{})
// reduce(()=>{})
// so on....

//  Pure & Impure Functions

// Pure Functions - Those functions which dosen't use any code of outside the function block
// let greet = () => {
//   console.log("Hello");
// };
// greet();

// Impure Functions - Those functions which  use  code of outside the function block
// let num1 = 10;
// let num2 = 40;
// let sum = () => {
//   return num1 + num2; // this function become impure because it uses two variables of outside the block
// };
// let res = sum();
// console.log(res);

// Rest Operator - it is used to gather reaming arugements in the array

// let nums = (a, b, ...rest) => {
//   console.log(a, b, rest); // 10 5 // (5)[(11, 46, 8, 6, 4)];
// };
// nums(10, 5, 11, 46, 8, 6, 4);

// Problem 1

// function findMax(...numbers) {
//   let maxNum = numbers[0];
//   for (let i = 0; i < numbers.length; i++) {
//     if (numbers[i] > maxNum) {
//       maxNum = numbers[i];
//     }
//   }
//   return maxNum;
// }
// console.log(findMax(4, 12, 7, 25, 3));
// console.log(findMax(1, 2, 3));
// console.log(findMax(-10, -5, -2));

// console.log(maxNum);

// Problem 2

// const students = [
//   { name: "Abis", marks: 80 },
//   { name: "Sara", marks: 95 },
// ];
// // let [{ marks }, { marks: second }] = students;

// function updateStudents(students, formatter) {
//   let newArr = [];
//   for (let i = 0; i < students.length; i++) {
//     newArr.push(formatter(students[i]));
//   }
//   return newArr;
// }

// let callBack = () => {

// };

// Retry of Problem 2

// let students = [
//   { name: "Abis", marks: 80 },
//   { name: "Sara", marks: 95 },
// ];

// function updateStudents(students, formatter) {
//   let newList = [];
//   for (let i = 0; i < students.length; i++) {
//     newList.push(formatter(students[i]));
//   }
//   return newList;
// }

// let callBack = (obj) => {
//   let { marks } = obj;
//   let newObj = { ...obj };
//   if (marks >= 40) {
//     newObj.passed = true;
//   } else {
//     newObj.passed = false;
//   }
//   return newObj;
// };

// let res = updateStudents(students, callBack);
// console.log(res);
// console.log(students);
