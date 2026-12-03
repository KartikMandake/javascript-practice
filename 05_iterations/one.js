//for

for(let i = 0; i <=10; i++) {
    const element = i;
    if(i==5){
        // console.log("5 is my favorite number");
    }
    // console.log(element);
}

// for(let i = 1; i <=10; i++) {
//     console.log(`outerLoop value: ${i}`);
//     for(let j = 1; j <=10; j++) {
//         // console.log(`innerLoop value: ${j}`);
//         console.log(i + '*' + j + '=' + i*j);
//     }
// }

let myArray = ["flash", "batman", "superman", "wonder woman", "aquaman"];

for(let index = 0; index < myArray.length; index++) {
    const element = myArray[index];
    console.log(element);
}


//break and continue

for(let index = 0; index <=10; index++) {
    if(index === 5) {
        // break;
        continue;
    }
    console.log(`value of index is: ${index}`);
}