const myNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// const newNumbers = myNumbers.map((num) => num + 10);

const newNumbers = myNumbers
                    .map((num) => num * 10)
                    .map((num) => num + 1)
                    .filter((num) => num > 50)
console.log(newNumbers); // Output: [11, 12, 13, 14, 15, 16, 17, 18, 19, 20]
// const newNumbers = myNumbers
//                     .filter((num) => num > 4)
//                     .map((num) => num * 10)
//                     .map((num) => num + 1)
// console.log(newNumbers); // Output: [51, 61, 71, 81, 91, 101]