// let myName = "kartik  ";
// let myName2 = "  vanshika";

// console.log(myName.trim().length); // Output: 8

let myHeros = ["thor", "spiderman", "ironman", "captain america"];

let heroPowers = {
    thor: "hammer",
    spiderman: "spider sense",
    ironman: "suit",
    captainAmerica: "shield",
    getSpiderManPower: function() {
        console.log(`Spiderman's power is ${this.spiderman}`);
    }
};

Object.prototype.kartik = function() {
    console.log("I am kartik");
}

// heroPowers.kartik();

// myHeros.kartik();

Array.prototype.heyKartik = function() {
    console.log("Hey Kartik");
}

// myHeros.heyKartik();
// heropowers.heyKartik(); // This will throw an error because heropowers is not defined. It should be heroPowers.


//Inheritance in JS

const user = {
    name: 'kartik',
    email: 'kartikmandake@gmail.com'
}
const Teacher = {
    makeVideo: true,
}

const TeachingSupport = {
    isAvailable: false,
}

const TASupport = {
    makeAssignment: "JS Assignment",
    fullTime: true,
    __proto__: TeachingSupport,
}

Teacher.__proto__ = user;


//modern syntax for inheritance in JS

Object.setPrototypeOf(TeachingSupport, Teacher);
Object.setPrototypeOf(TASupport, TeachingSupport);

let anotherUserName = "  kartik  ";

String.prototype.trueLength = function() {
    console.log(`${this}`);
    console.log(`${this.name}`);
    console.log(`True length of string is ${this.trim().length}`);
}

anotherUserName.trueLength(); 