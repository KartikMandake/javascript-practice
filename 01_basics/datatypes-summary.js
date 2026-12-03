//primptive

//7 types of primitive data types in javascript
//1. Number
//2. String
//3. Boolean
//4. Null
//5. Undefined
//6. Symbol
//7. BigInt

const score = 100;
const scoreValue = 100.5;

const isLoggedIn = false;
let outsideTemp = null;
let userEmail;

const id = Symbol("123");
const anotherId = Symbol("123");

// console.log(id === anotherId);

const bigNumber = 1234567890123456789012345678901234567890n;
// console.log(bigNumber);



//reference data types or non-primitive data types
//1. Object
//2. Array
//3. Function

const heros = ["shaktiman", "naagraj", "doga"];
let myObj = {
  name: "kartik",
  age: 22,
};

const myFunction = function () {
  console.log("hello world");
};

// myFunction();
// console.log(typeof myFunction);
// console.log(typeof heros);


//stack (primitive data types) and heap (reference data types) memory allocation

let userOne = {
    name: "kartik",
    email: "kartikmandake@gmail.com"
}

let userTwo = userOne;

userTwo.email = "vamshika@gmail.com";

console.log(userOne);
console.log(userTwo);