class User {
    constructor(name){
        this.name = name;
    }

    login() {
        console.log(`${this.name} has logged in`);
    }

}

class Teacher extends User {
    constructor(name, email, password) {
        super(name);
        this.email = email;
        this.password = password;
    }


    addCourse(courseName) {
        console.log(`${this.name} has added a new course ${courseName}`);
    }
}

const user1 = new User("kartik");
const teacher1 = new Teacher("vanshika", "vanshika@gmail.com", "vanshika123");

user1.login();
teacher1.login();
teacher1.addCourse("JavaScript");

console.log(user1 instanceof User); // true
console.log(teacher1 instanceof Teacher); // true
console.log(teacher1 instanceof User); // true