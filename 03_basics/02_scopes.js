// let a = 10;
// const b = 20;
// var c = 30;

// var c = 300;
let a = 100;
if(true) {
    let a = 10;
    const b = 20;
    var c = 30;
    // console.log("Inside if block: ", a);
}

// for(let i = 0;i<array.length;i++) {
//     const element = array[i];
// }

// console.log(a);
// console.log(b);
// console.log(c);

function one() {
    const username = "kartik";

    function two() {
        const website = "kartikmandake.com";
        console.log(username);
    }
    // console.log(website);
    two();
}
// one();

if(true) {
    const username = "kartik";
    if(username === "kartik") {
        const website = "kartikmandake.com";
        // console.log(username + " " + website);
    }
    // console.log(website);
}

// console.log(username); // ReferenceError: username is not defined

//++++++++++++++++++intresting example of scope+++++++++++++++++++++++
console.log(addOne(5)); // 6
function addOne(num){
    return num + 1;
}


console.log(addTwo(5)); // ReferenceError: Cannot access 'addTwo' before initialization
const addTwo = function(num){
    return num + 2;
}

