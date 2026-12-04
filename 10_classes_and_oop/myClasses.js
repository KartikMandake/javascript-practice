// ES6
// class User {
//     constructor(name, email, password) {
//         this.name = name;
//         this.email = email;
//         this.password = password;
//     }
//     encyptPassword() {
//         return this.password.split("").reverse().join("");
//     }

//     changeUserName(){
//         return `${this.name.toLowerCase()} is the new user name`;
//     }
// }

const user1 = new User("kartik", "kartikmandake@gmail.com", "kartik123");

// console.log(user1.encyptPassword());
// console.log(user1.changeUserName())
// 
//behind the scenes of the above code

function User(name, email, password) {
    this.name = name;
    this.email = email;
    this.password = password;
}

User.prototype.encyptPassword = function() {
    return this.password.split("").reverse().join("");
}

User.prototype.changeUserName = function() {
    return `${this.name.toLowerCase()} is the new user name`;
}
const user2 = new User("vanshika", "vanshika@gmail.com", "vanshika123");

console.log(user2.encyptPassword());
console.log(user2.changeUserName());



