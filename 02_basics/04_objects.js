// const instaUser = new Object();

const instaUser = {};

instaUser.id = "12345";
instaUser.name = "kartik";
instaUser.isLoggedIn = false;

// console.log(instaUser);

const user = {
    email: "kartik@example.com",
    fullName: {
        userFullName: {
            firstName: "kartik",
            lastName: "mandake"
        }
    },
    age: 22
};

// console.log(user.fullName.userFullName.firstName);

const obj1 = {1: "a", 2: "b"};
const obj2 = {3: "c", 4: "d"};

// const obj3 = {obj1, obj2};
// const obj3 = Object.assign({}, obj1, obj2);
const obj3 = {...obj1, ...obj2};
// console.log(obj3);

const users = [
    {
        id: 1,
        name: "kartik",
        email: "kartik@example.com"
    },
    {
        id: 2,
        name: "vanshika",
        email: "vanshika@example.com"
    }
]
users[1].name = "vanshika mandake";
// console.log(users);

// console.log(Object.keys(users[0]));
// console.log(Object.values(users[0]));
// console.log(Object.entries(users[0]));

// console.log(users[0].hasOwnProperty("name"));

const course = {
    courseName: "JavaScript",
    price: 299,
    courseInstructor: "kartik mandake"
}

// console.log(course.courseName);
// console.log(course["courseInstructor"]);

const {courseInstructor : instructor} = course; //destructuringc
console.log(instructor);