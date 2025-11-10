//Micro-task queue has higher priority than callback queue

setTimeout(()=> {
    console.log("callback queue")
}, 5000)

fetch('https://google.com') //will take less than 5 sec to resolve
.then(()=>{ 
    console.log("micro-task queue");
})

console.log("Hello");

//Hello
// micro-task queue
// callback queue
