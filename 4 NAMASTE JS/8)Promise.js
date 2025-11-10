// //1) Same ex. as callback hell

// // Function 1
// function asyncFn1() {
//     return new Promise(function(resolve, reject) {
//         setTimeout(function() {
//             console.log("Task 1 completed");
//             resolve();
//         }, 4000);
//     });
// }

// // Function 2
// const asyncFn2 = new Promise ((resolve, reject) => { 
//     setTimeout(function() {
//         console.log("Task 2 completed");
//         resolve();
//     }, 6000);
// })

// // Function 3
// function asyncFn3() {
//     return new Promise(function(resolve, reject) {
//         setTimeout(function() {
//             console.log("Task 3 completed");
//             resolve();
//         }, 2000);
//     });
// }

// // Execute functions in sequence
// asyncFn1()
//     .then(function() {
//         asyncFn2;
//     })
//     .then(() => {
//         return asyncFn3(); // return is used to send data recieved here to below .then method
//     })
//     .then(function() {
//         console.log("All tasks completed successfully");
//     })
//     .catch(function(error) {
//         console.error("An error occurred:", error);
//     });


//2) Promise Methods:
//a) Promise.all()
const p1 = new Promise((resolve, reject)=> {
    setTimeout(()=>{
        console.log("T1");
        resolve("T1 Data");
    },5000)
})
const p2 = new Promise((resolve, reject)=> {
    setTimeout(()=>{
        console.log("T2");
        resolve("T2 Data");
    },2000)
})
Promise.all([p1,p2])
.then((respones)=> (console.log(respones))) //[ 'T1 Data', 'T2 Data' ]
//it prints in the order:
//T2
//T1
//[ 'T1 Data', 'T2 Data' ]

//b) Promise.allSettled:
const p3 = new Promise((resolve, reject)=> {
    setTimeout(()=>{
        console.log("T3");
        reject("No data recieved");
    },1000)
})

Promise.allSettled([p1,p2,p3])
.then((responses)=> console.log(responses));
// T3
// T2
// T1
// [
//   { status: 'fulfilled', value: 'T1 Data' },
//   { status: 'fulfilled', value: 'T2 Data' },
//   { status: 'rejected', reason: 'No data recieved' }
// ]

//c) Promise.race:
Promise.race([p1,p2])
.then((response)=> console.log(response)); //T2 Data

Promise.race([p1,p2,p3])
.then((response)=> console.log(response))
.catch((error)=> console.log(error))//T3 error

//d) Promise.any():
Promise.any([p1,p2,p3])
.then(data=> console.log(data)) // T2 Data