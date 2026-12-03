// const codingLanguages = ['JavaScript', 'Python', 'Java', 'C++', 'Ruby'];

// const values = codingLanguages.forEach((item) => {
//     console.log(item);
//     return item;
// });

// console.log(values); // Output: undefined

const myNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// const newNums = myNumbers.filter((num) => num > 4);
// const newNums = myNumbers.filter((num) => {
//     if(num > 4) {
//         return num;
//     }
// });

const newNums = [];

myNumbers.forEach((num) => {
    if(num > 4) {
        newNums.push(num);
    }
});
console.log(newNums); // Output: [5, 6, 7, 8, 9, 10]

const books = [
    { 
        title: 'The Great Gatsby', 
        author: 'F. Scott Fitzgerald', 
        genere: 'Fiction',
        published: 1925 
    },
    { 
        title: 'To Kill a Mockingbird', 
        author: 'Harper Lee', 
        genere: 'Fiction' ,
        published: 1960
    },
    { 
        title: '1984', 
        author: 'George Orwell', 
        genere: 'Dystopian', 
        published: 1949
    },
    { 
        title: 'Pride and Prejudice', 
        author: 'Jane Austen', 
        genere: 'Romance', 
        published: 1813
    },
    { 
        title: 'The Catcher in the Rye', 
        author: 'J.D. Salinger', 
        genere: 'Fiction', 
        published: 1951
        }
];

const newBooks = books.filter((book) => book.published > 1950);
console.log(newBooks); // Output: [ { title: 'To Kill a Mockingbird', author: 'Harper Lee', genere: 'Fiction', published: 1960 } ]