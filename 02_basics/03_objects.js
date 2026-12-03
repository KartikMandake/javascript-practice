

//object literal

const mySymbol = Symbol("key1");
const person = {
    name: "kartik",
    "full name": "kartik mandake",
    [mySymbol]: "mykey1",
    age: 22,
    hobbies: ["coding", "reading"],
    location: "pune",
    email: "kartik@example.com",
    lastLoginDays: ["Monday", "Tuesday"],
}

// console.log(person.email);
// console.log(person["email"]);
// console.log(person["full name"]);
// console.log(person[mySymbol]);

person.email = "kartik@gmail.com";
// Object.freeze(person);
person.email = "vanshika@gmail.com";
// console.log(person.email);

person.greeting = function() {
    console.log(`Hello my name is ${this.name}`);
}
console.log(person.greeting()); 
