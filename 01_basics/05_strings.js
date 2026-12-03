const name = "kartik";
const repoCount = 25;

// console.log(name + repoCount);

console.log(`Hello ${name} you have ${repoCount} repos`);

const gameName = new String("Pubg");

// console.log(gameName);
// console.log(gameName.__proto__);

// console.log(gameName.length);
// console.log(gameName.toUpperCase());
console.log(gameName.charAt(0));
console.log(gameName.indexOf("g"));

const newString = gameName.substring(0, 2);
console.log(newString);

const anotherString = gameName.slice(0, -2);
console.log(anotherString);

const newString2 = gameName.replace("Pubg", "BGMI");
console.log(newString2);


const newString3 = " kartik mandake";
console.log(newString3.trim());

const url = "https://www.youtube.com/watch?v=1234567890";

url.replace("https://www.youtube.com/watch?v=", "");
console.log(url);