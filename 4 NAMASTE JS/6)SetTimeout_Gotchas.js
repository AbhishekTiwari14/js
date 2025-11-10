//1) timer = 0sec: cb. fxn. will be pushed to call stack (from callback queue) only after whole code is ececuted & GEC is removed from call stack

// setTimeout(()=>{
//     console.log("Timeout");
// }, 0)
// console.log("Hello");

// Hello
// Timeout

//2) Delay bcoz main thread(call stack) is blocked:

setTimeout(()=>{
    console.log("Timeout");
}, 2000)
let startTime = new Date().getTime(); //gives current time
let endTime = startTime;
while(endTime < startTime + 10000){ //will run for 10 sec(blocks main thread for 10 sec)
    endTime = new Date().getTime();
}
console.log("Hello");

// Hello   // @ t = 10s
// Timeout // @ t= 10 s 

