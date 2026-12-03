function sayHello(name) {
    console.log(`Hello ${name}`);
}

// sayHello("kartik");

// function addTwoNumbers(num1, num2) {
//     console.log(num1 + num2);
// }

function addTwoNumbers(num1, num2) {
    // let sum = num1 + num2;
    // return sum;
    return num1 + num2;
}

const result = addTwoNumbers(5, 10);
// console.log("result: ", result);

function loginUserMessage(username = "vanshika") {
    if (username === undefined) {
        return "Please enter a valid username";
    }   
    return `${username} just logged in`;
}

// console.log(loginUserMessage("kartik")); // return value is not used anywhere
// console.log(loginUserMessage()); // return value is not used anywhere


function calculateCartPrice(...prices) {
    return prices;
}

// console.log(calculateCartPrice(200, 300, 400, 500)); // return value is not used anywhere

const user = {
    username: "kartik",
    price: 299,
}

function handleObject(anyobject) {
    console.log(`Username is ${anyobject.username} and price is ${anyobject.price}`);
}

// handleObject(user);
// handleObject({
//     username: "vanshika",
//     price: 399
// });
const mynewArray = [100, 200, 300, 400, 500];

function returnSecondValue(getArray) {
    return getArray[1];
}

// console.log(returnSecondValue(mynewArray)); // return value is not used anywhereq


