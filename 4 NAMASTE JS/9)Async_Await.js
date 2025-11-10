//1) 'async' fxn. always returns a promise
async function af1(){
    return 'Hello';
}
console.log(af1()); //Promise { 'Hello' }
af1()
.then((data) => console.log(data)) // Hello

//2) await is similar to promise.then
const p1 = new Promise((resolve, reject)=> {
    setTimeout(()=>{
        resolve("P1 Resolved");
    }, 5000)
})

p1.then(data=> console.log(data)) // P1 Resolved@t=5s

async function af1(){
    const data = await p1;
    console.log(data);
}
af1(); // P1 Resolved@t=5s

//3) await works such that when JS engine starts exectuing 'async' fxn. and encouters await keyword, then it suspends/removes this fxn. from call stack untill this promise is settled, & then takes back thiis fxn.again into the call stack & starts executing the fxn. from where it left.

const promise1 = new Promise((resolve, reject)=> {
    setTimeout(()=>{
        resolve("P1 Resolved");
    }, 5000)
})

const promise2 = new Promise((resolve, reject)=> {
    setTimeout(()=>{
        resolve("P2 Resolved");
    }, 10000)
})

//a) 
const asyncF1 = async()=> {
    console.log("Just inside fxn.");
    const data1 = await promise1;
    console.log(data1);
    const data2 = await promise2;
    console.log(data2);
}  
console.log("Just below fxn.");
asyncF1();

//prints: 
// Just below fxn. @ t = 0s
// Just inside fxn. @ t = 0s
// P1 Resolved @ t = 5s 
// P2 Resolved @ t = 10s 

//b)
const asyncF2 = async()=> {
    console.log("Just inside fxn.");
    const data2 = await promise2;
    console.log(data2);
    const data1 = await promise1;
    console.log(data1);
} 
asyncF2();
// Just inside fxn. @t=0s
// P2 Resolved @t=10s
// P1 Resolved @t=10s (ie, when call stack reach the line const data1 = await promise1, promise1 was already resolved(bcoz t=10s at that time, & it was already resolved at t=5s), so JS engine did not had to wait for it)

