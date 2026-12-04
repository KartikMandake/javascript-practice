const descriptor = Object.getOwnPropertyDescriptor(Math, "PI");


console.log(descriptor);


// console.log(Math.PI);
// Math.PI = 5;
// console.log(Math.PI);

const user = {
    name: 'kartik',
    loginCount: 0,
    signedIn: false,
    loggedIn: function() {
        this.signedIn = true;
        this.loginCount++;
    }
}

console.log(user);
console.log(Object.getOwnPropertyDescriptor(user, "name"));

// Object.defineProperty(user, "name", {
//     writable: false,
//     configurable: false,
//     enumerable: true,
//     value: "kartik"
// })

// console.log(Object.getOwnPropertyDescriptor(user, "name"));

for(let [key, value] of Object.entries(user)) {
    if(typeof value === "function") {
        continue;
    }
    console.log(`${key}: ${value}`);
}

