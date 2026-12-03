const user = {
    username: "kartik",
    price: 299,

    welcomeMessage: function() {
        console.log(`Welcome ${this.username} to website and your price is ${this.price}`);
        // console.log(this);
    }
}

// user.welcomeMessage();
// user.username = "vanshika";
// user.welcomeMessage();

// console.log(this); // this will point to window object in browser and global object in nodejs

// function one() {
//     let username = "kartik";
//     console.log(this.username); // this will point to window object in browser and global object in nodejs
// }

// one(); // this will point to window object in browser and global object in nodejs

// const one = function() {
//     let username = "kartik";
//     console.log(this.username); // this will point to window object in browser and global object in nodejs
// }

// one(); // this will point to window object in browser and global object in nodejs

const one = () => {
    let username = "kartik";
    console.log(this); // this will point to window object in browser and global object in nodejs
}

// one(); // this will point to window object in browser and global object in nodejs

// const addTwoNumbers = (num1, num2) => {
//     return num1 + num2;
// }

// console.log(addTwoNumbers(5, 10)); // return value is not used anywhere

// const addTwoNumbers = (num1, num2) => num1 + num2;

// const addTwoNumbers = (num1, num2) => (num1 + num2);

const addTwoNumbers = (num1, num2) => ({username: "kartik"});

console.log(addTwoNumbers(5, 10)); // return value is not used anywhere

const myarray = [1, 2, 3, 4, 5];

myarray.forEach((element, index) => {
    console.log(`Element is ${element} and index is ${index}`);
});

