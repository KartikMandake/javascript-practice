//for of

const numbers = [1, 2, 3, 4, 5];

// for(const num of numbers) {
//     console.log(num);
// }

const greetings = "Hello World";

// for(const greet of greetings) {
//     console.log(`each character of string is: ${greet}`);
// }

//maps

const myMap = new Map();
myMap.set("name", "kartik");
myMap.set("age", 22);
myMap.set("city", "Pune");

// console.log(myMap);

for(const [key, value] of myMap) {
    console.log(`key is: ${key} and value is: ${value}`);
}

const myObject = {
    game1: "cricket",
    game2: "football",
    game3: "hockey"
};

for(const [key, value] of myObject) {
    console.log(`key is: ${key} and value is: ${value}`);
}//will throw an error because myObject is not iterable. To iterate over an object, we can use Object.entries() method.