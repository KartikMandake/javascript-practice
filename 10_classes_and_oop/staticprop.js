class User {
    constructor(name){
        this.name = name;
    }

    logMe(){
        console.log(`User name is ${this.name}`);
    }

    static createId(){
        return 6605;
    }
}

const user1 = new User("kartik");
// console.log(user1.createId());

class Teacher extends User {
    constructor(username,email){
        super(username)
        this.email = email;
    }
}

const teacher1 = new Teacher("vanshika", "vanshika@gmail.com");
teacher1.logMe();
console.log(teacher1.createId()); // error because static methods are not inherited by child classes