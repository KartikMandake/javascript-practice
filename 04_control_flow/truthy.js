// const userEmail = "";

// if(userEmail) {
//     console.log("You have a valid email address");
// } else {
//     console.log("Please provide a valid email address");
// }

//falsy values in javascript
// 1. false
// 2. 0
// 3. "" (empty string)
// 4. null
// 5. undefined
// 6. NaN

//truthy values in javascript
// 1. true
// 2. any number other than 0
// 3. any string other than empty string
// 4. any object
// 5. any array
// 6. any function
// 7. "0"
// 8. "false"
// 9. "null"
// 10. []

const emptyObject = {};

// if(Object.keys(emptyObject).length === 0) {
//     console.log("Object is empty");
// } else {
//     console.log("Object is not empty");
// }

//nullish coalescing operator (??) is used to provide a default value when the left-hand side is null or undefined

let val1;
// val1 = 5 ?? 10;
val1 = null ?? 10;
// console.log(val1); // Output: 10

var1 = undefined ?? 15;
// console.log(var1); // Output: 15

val1 =null ?? undefined ?? 20;
// console.log(val1); // Output: 20


//Ternary operator is used to provide a default value when the left-hand side is falsy

let val2 = 0;
val2 = val2 ? val2 : 10;
// console.log(val2); // Output: 10

let iceCream = "chocolate";
iceCream = iceCream === "chocolate" ? "I love chocolate ice cream" : "I love vanilla ice cream";
// console.log(iceCream); // Output: I love chocolate ice cream 

