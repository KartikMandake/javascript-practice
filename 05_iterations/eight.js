const myNumers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// const mySum = myNumers.reduce(function(accumulator, currentValue) {
//     console.log(`accumulator: ${accumulator}, currentValue: ${currentValue}`);
//     return accumulator + currentValue;
// }, 0);

const mySum = myNumers.reduce((accumulator, currentValue) => accumulator + currentValue, 0);

console.log(mySum); // Output: 55

const shoppingCart = [
    { product: 'Laptop', price: 1000 },
    { product: 'Phone', price: 500 },
    { product: 'Tablet', price: 300 },
    { product: 'Headphones', price: 100 },
    { product: 'Keyboard', price: 50 }
];

const totalPrice = shoppingCart.reduce((accumulator, item) => accumulator + item.price, 0);
console.log(totalPrice); // Output: 1950