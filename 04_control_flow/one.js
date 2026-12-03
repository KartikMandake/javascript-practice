//if

const isUserLoggedIn = true;
const temprature = 30;

// if(isUserLoggedIn) {
//     console.log("Inside if block");
// }

// if(2==="2"){
//     console.log("Executed");
// }

// if(temprature < 50) {
//     console.log("Temprature is less than 50");
// } else {
//     console.log("Temprature is greater than 50");
// }

// const score = 200;

// if(score > 100) {
//     let power = "flying";
//     console.log(`User power is ${power}`);
// }

// console.log(`User power is ${power}`);

// const balance = 1000;

// if(balance > 500) console.log("User can purchase item");


// if(balance < 500) {
//     console.log("less than 500");
// } else if(balance > 500 && balance < 1000) {
//     console.log("between 500 and 1000");
// } else {
//     console.log("greater than 1000");
// }

const userLoggedIn = true;
const debitCard = true;
const loggedInFromGoogle = false;
const loggedInFromFacebook = false;

// if(userLoggedIn && debitCard) {
//     console.log("Allow user to purchase item");
// } else {
//     console.log("User is not allowed to purchase item");
// }

if(userLoggedIn || loggedInFromGoogle || loggedInFromFacebook) {
    console.log("Allow user to purchase item");
} else {
    console.log("User is not allowed to purchase item");
}

