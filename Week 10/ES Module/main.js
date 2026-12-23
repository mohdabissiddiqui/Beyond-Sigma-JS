// code we export from main.js to script.js

// export let name = "Mohd Abis Siddiqui";

// Practice

export function saveData(key, data) {
  localStorage.setItem(`${key}`, JSON.stringify(data));
}

export function loadData(key) {
  let read = localStorage.getItem(key);
  if (read === null) {
    return null;
  } else {
    return JSON.parse(read);
  }
}
