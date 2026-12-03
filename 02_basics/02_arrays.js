const marvelHeroes = ['Iron Man', 'Captain America', 'Thor', 'Hulk', 'Black Widow'];
const dcHeroes = ['Batman', 'Superman', 'Wonder Woman', 'Flash', 'Aquaman'];

// marvelHeroes.push(dcHeroes); //adds dcHeroes array to the end of marvelHeroes array
// console.log(marvelHeroes); //["Iron Man", "Captain America", "Thor", "Hulk", "Black Widow", Array(5)]
// console.log(marvelHeroes[5][0]); //Batman

// const allHeroes = marvelHeroes.concat(dcHeroes); //combines two arrays
// console.log(allHeroes); //["Iron Man", "Captain America", "Thor", "Hulk", "Black Widow", "Batman", "Superman", "Wonder Woman", "Flash", "Aquaman"]

const allHeroes2 = [...marvelHeroes, ...dcHeroes]; //combines two arrays using spread operator
console.log(allHeroes2); //["Iron Man", "Captain America", "Thor", "Hulk", "Black Widow", "Batman", "Superman", "Wonder Woman", "Flash", "Aquaman"]

const anotherArray = [1, 2, 3, 4, 5, [6, 7, 8, 9, 10], [11, 12, 13, 14, 15]]; //nested array

const flatArray = anotherArray.flat(); //flattens the nested array
// console.log(flatArray); //[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]

console.log(Array.isArray("kartik")); //true
console.log(Array.from("kartik")); //["k", "a", "r", "t", "i", "k"]


let score1 = 100;
let score2 = 200;
let score3 = 300;

console.log(Array.of(score1, score2, score3)); //[100, 200, 300]

