function setUserName(userName) {
    //complex DB operation to set the user name
    this.name = userName;
    console.log(`User name is set to ${this.name}`);
    
}

function createUser(name, email, passsword) {
    setUserName.call(this,name);
    this.email = email;
    this.passsword = passsword;
}

const user1 = new createUser("kartik", "kartikmandake@gmail.com", "kartik123");
console.log(user1);