//array

const fruits = ["apple", "banana", "orange"];

//accessing elements
// console.log(fruits[0]); //apple
// console.log(fruits[1]); //banana
// console.log(fruits[2]); //orange

const myArray = new Array("item1", "item2", "item3");

// console.log(myArray[0]); //item1

//array methods

myArray.push("item4"); //adds item to the end of the array
myArray.push("item5"); //adds item to the end of the array
// console.log(myArray); //["item1", "item2", "item3", "item4"]
myArray.pop(); //removes item from the end of the array
// console.log(myArray);

myArray.unshift("item0"); //adds item to the beginning of the array
// console.log(myArray); //["item0", "item1", "item2", "item3", "item4"]

myArray.shift(); //removes item from the beginning of the array
// console.log(myArray); //["item1", "item2", "item3", "item4"]

// console.log(myArray.includes("item2")); //true
// console.log(myArray.includes("item5")); //false

const newArray = myArray.join(", "); //converts array to string
// console.log(newArray); //item1, item2, item3, item4

const newArray2 = newArray.split(", ");
// console.log(newArray2); //["item1", "item2", "item3", "item4"]  

const myArray3 = myArray.slice(1, 3); //creates a new array from the original array
console.log(myArray3); //["item2", "item3"]
console.log("B  ",myArray); //["item1", "item2", "item3", "item4"]

const myArray4 = myArray.splice(1, 2); //removes items from the original array
console.log(myArray4); //["item2", "item3"]
console.log("C  ",myArray); //["item1", "item4"]