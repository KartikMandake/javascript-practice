let myDate = new Date();
// console.log(myDate.toString());
// console.log(myDate.toDateString());
// console.log(myDate.toLocaleDateString());
// console.log(typeof myDate);

// let myCreatedDate = new Date(2026,5,6);
// console.log(myCreatedDate.toDateString());

let myCreatedDate = new Date("2026-06-06 12:30:00");
// console.log(myCreatedDate.toDateString());
// console.log(myCreatedDate.toTimeString());
// console.log(myCreatedDate.toLocaleString());
// console.log(myCreatedDate.toISOString());

let myTimeStamp = Date.now();
console.log(myTimeStamp);

console.log(myCreatedDate.getTime());

console.log(Math.floor(myTimeStamp / (1000 * 60 * 60 * 24 * 365)));

let newDate = new Date();
console.log(newDate.getFullYear());
console.log(newDate.getMonth());
console.log(newDate.getDate());
console.log(newDate.getDay());