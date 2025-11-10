// //1) Fxn. along with its lexical scope is called closure. A fxn. remembers its lexical scope even after its parent fxn. is executed & removed from the call stack

// function outer(){
//     var a = 5;
//     return function b(){
//         console.log(a);
//     }
// }

// var c = outer();
// c(); //5 

// //2) SetTimeout + Closure: 
// //a)Using var in loop: inner fxn.(here setTimeout) remebers its lexical scope, so here setTimeout remembers the reference to (memory location of) i & not the value itself.Since, var is global/fxn. scoped & not block-scoped, their will be only 1 global var 'i' be created. Since loop runs 5 times within milliseconds, so even before the 1st setTimeout is executed, the value of i (at its refernce memory location) is already updated to 6 & all the setTimouts have same reference of i, all of them print 6.  
// // function fn(){
// //     for(var i = 1; i<=5; i++){
// //         setTimeout(() => {
// //             console.log(i);
// //         }, 5000);
// //     }
// //     console.log("Hello");
// // }
// // fn(); 
// //prints: Hello @ t=0; 6 6 6 6 6 @t=5s (ie, prints 6 five times together at t = 5s)


// //b)using let in loop: Since let is block-scoped, it will create new copies of i for each iteration.
// function fn(){
//     for(let i = 1; i<=5; i++){
//         setTimeout(() => {
//             console.log(i);
//         }, 5000);
//     }
//     console.log("Hello");
// }
// fn(); 

// //c) 
// function fn(){
//     for(var i = 1; i<=5; i++){
//         setTimeout(() => {
//             console.log(i);
//         }, i*5000);
//     }
//     console.log("Hello");
// }
// fn(); 
// //prints: Hello @ t=0; 6 @t=5s; 6 @t=10s; 6 @t=15s 6 @t=20s 6 @t=25s (ie, prints 6 five times with a gap of 5s for each)

// //d) 
// function fn(){
//     for(let i = 1; i<=5; i++){
//         setTimeout(() => {
//             console.log(i);
//         }, i*5000);
//     }
//     console.log("Hello");
// }
// fn(); 
// //prints: Hello @ t=0; 1 @t=5s; 2 @t=10s; 3 @t=15s 4 @t=20s 5 @t=25s 

// //e) Creating let vali functionality(unique i values: 1to5) with var by using closure:
function fn(){
    for(var i=1; i<=5; i++){
        function outer(x){
            setTimeout(() => {
                console.log(x);
            }, x*5000);
        }
        outer(i);
    }
    console.log("Hello");
} 

fn();
//prints: Hello @ t=0; 1 @t=5s; 2 @t=10s; 3 @t=15s 4 @t=20s 5 @t=25s 

//3) Practical use-case of closure: Data Encapsulation/Hiding


............................................................fn.