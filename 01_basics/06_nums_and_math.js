const score = 100;

const balance = new Number(100);

// console.log(score);
// console.log(balance);

// console. log(balance.toString().length);
// console.log(balance.toFixed(2));

const othernumber = 123.456789;
// console.log(othernumber.toPrecision(4));

const hundreds = 1000000;
// console.log(hundreds.toLocaleString("en-IN"));

const hundreds2 = 1000000.1234;
// console.log(hundreds2.toLocaleString("en-IN", {style: "currency", currency: "INR"}));

// +++++++++++ Maths +++++++++++++

// console.log(Math);
// console.log(Math.PI);
// console.log(Math.abs(-7.7));
// console.log(Math.round(7.7));
// console.log(Math.floor(7.7));
// console.log(Math.ceil(7.7));

// console.log(Math.min(0, 150, 30, 20, -8, -200));
// console.log(Math.max(0, 150, 30, 20, -8, -200));

console.log(Math.random());
console.log(Math.floor((Math.random() * 10) + 1)); // random number between 1 to 10

const min = 10;
const max = 20;

console.log(Math.floor(Math.random() * (max - min + 1) + min)); // random number between 10 to 20