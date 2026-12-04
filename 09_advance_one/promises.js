const promiseOne = new Promise(function(resolve, reject){
    //do an asynchronous task
    //DB calls,cryptography,network calls
    setTimeout(function(){
        console.log('Async task is complete');
        resolve();
    },1000)

})

promiseOne.then(function(){
    console.log('Promise consumed');
})

new Promise(function(resolve, reject){
    setTimeout(function(){
        console.log('Async task 2 is complete');
        resolve();
    },1000)
}).then(function(){
    console.log('Promise 2 consumed');
})


const promiseThree = new Promise(function(resolve, reject){
    setTimeout(function(){
        resolve({user:'kartik',age:22,email:'kartik@example.com'})
    },1000)
})

promiseThree.then(function(user){
    console.log(user);
})

const promiseFour = new Promise(function(resolve, reject){
    let error = false;
    if(!error){
        setTimeout(function(){
            resolve({user:'kartik',age:22,email:'kartik@example.com'})
        },1000)
    } else {
        setTimeout(function(){
            reject('Error: Something went wrong')
        },1000)
    }
})

const userEmail = promiseFour.then((user) => {
    console.log(user);
    return user.email;
}).then((email) => {
    console.log(email);
}).catch((error) => {
    console.log(error);
}).finally(() => {
    console.log('Promise is either resolved or rejected');
})

const promiseFive = new Promise(function(resolve, reject){
    setTimeout(function(){
        let error = true;
        if(!error){
            resolve({user:'kartik',age:22,email:'kartik@example.com'})
        } else {
            reject('Error: Something went wrong')
        }
    },1000)
})

async function consumePromiseFive(){
    try{
        const response = await promiseFive
        console.log(response);
    }catch (error) {
        console.log(error);
    }
}


consumePromiseFive()

// async function getAllUsers(){
//    try{
//      const response = await fetch('https://jsonplaceholder.typicode.com/users')
//     const data = await response.json()
//     console.log(data);
//    }catch(error){
//     console.log(error);
//    }
// }

// getAllUsers()

fetch('https://jsonplaceholder.typicode.com/users')
    .then((response) => {
        return response.json()
    })
    .then((data) => {
        console.log(data);
    })
    .catch((error) => {
        console.log(error);
    })