JS is a "Synchronous Single Threaded" Language:
-> It can only execute one command(line of code) at a time & in a specefic order(order in which lines are written)
-> JS is loosely-typed: need not to explicitly provide data-type to each var.

EXECUTION CONTEXT:
= environment in which JS code is executed. Their are 3 execution contexts in JS: 1)global execution context, 2)function execution context, and 3)eval execution context.
-> any execution context Has 2 Components:

1.  Memory Component(or variable env.): data(vars./fxns/arrays/objects/etc.) are stored here
2.  Code Execution Component(thread of execution): code is executed here

-> Execution context is created in 2 phases:
1st) Memory creation phase: JS engine just skimms through the whole program
-> Global object is created(window object for browser & this keyword are created)
-> 'var' are initialized with value of 'undefined' and fxns. are stored with their definition(hoisting happens)
2nd) Execution phase: JS engine actually executes the program
-> Code is executed line-by-line
-> variables are assigned values & fxn. calls are executed(function execution context is created in 2 phases: memory creation phase & execution phase. As the fxn. is executed completely, its execution context gets deleted)

Ex.) code:
var n = 2
function square(num){
var ans = num\*num;
return num
}
var value = square(n);

Step1: Memory Creation Phase of global execution context:
Memory Component: n = undefined, square{def.}, value = undefined  
 Execution Phase: -

Step2: Execution phase of GEC:
2.1) Memory Component: n = 2
2.2) fxn. call => fxn. EC is created:  
 2.2.1) Fxn. Memory Creation Phase: ans = undefined
2.2.2) Fxn. execution Phase: ans = 4-> return 4 -> GEC: memory component: value = 4 & fxn. EC is deleted

Call Stack( or execution context stack): GEC is always at the bottom of the stack. Whenever a new execution context(FEC) is created, it goes on top of the stack.

Not defined v/s undefined: undefined=> memory is reserved/allocated for the variable('var' is initiaised), it is like a placeholder & not-defined=> no memory reserved for the variable

...................................................................................

HOISTING:
-> 'var' is hoisted while 'let' & 'const' are not(actually they are also hoisted but are in TDZ):
Ex.) console.log(v); //undefined
console.log(c); //error: not defined
console.log(l); //error: not defined
const c = 1;
let l = 2;
var v = 3;

-> normal Fxn. is hoisted
Ex.) console.log(fn(2)) //prints 4
function fn(n) {log(n\*n)};

-> arrow Fxn. is not hoisted: Arrow Fxn. are treated as expressions/vars.(& not fxn. declarations). Also, they follow lexical scoping( inside arrow fxn., value of 'this' depends on the surrounding lexical context and not the global context)
Ex.) console.log(fn(2)); //error: not defined (if var. is used, then it prints undefined)
const fn = () => {log(n\*n)};
//this is same as const fn = function(){}

......................................................................

WINDOW OBJECT :
-> When a GEC is created, it also creates a global object called window object. 'this' keyword points to window object in global scope in browser, ie, in global context: this === window

.......................................................................

SCOPE:
-> implies where can we access a particular variable
-> There are 4 scopes: (1) Global (2) Fxnl, (3) Block (ex. if-else, for loops) (4) Lexical Scope (Note: there is nothing called object scope, don't consider object {} with block scope)
-> Lexical Env. => Local memory + lexical env. of its parent. Basically, child gets access to parent/ancestor memory but not v.v.. Lexical env. is created whenever execution context is created
Ex.) function gp(){
var b = 2;
console.log(c); //error
function p(){
var c = 3;
console.log(c,b,a); //prints 3,2,1
}
}
var a = 1;
console.log(b,c); //error, error

->Scope Chain: = heirarchical chain of lexical envs.  
In above ex.), if fxn. p does not have a local var 'a', it will search 'a' in its parent scope, ie, in gp, but since gp also does not have local var 'a' it will search in gp's parent scope(ie, global scope in above ex.), and so on untill we find 'a' or exhaust till global scope.

...........................................................

'var' V/S 'let' & 'const':
-> similar to var, let & const are also hoisted(initilized & assigned value of undefined in memory ccreation phase), but unlike var, let & const are not kept in global scope(ie, in window object) untill they are assigned some value. They are kept in Temporal Dead Zone(TDZ) for the time duration b/w when thehy are initialized till they are assigned some value. We don't have access to TDZ.

Ex.) console.log(v); //undefined
console.log(c); //error: not defined(bcoz it is in TDZ & hence we cannot access it)
console.log(l); //error: not defined(bcoz it is in TDZ & hence we cannot access it)
const c = 1;
let l = 2;
var v = 3;

-> let & const are {BLOCK SCOPED}, ie, we cannot access them outside there block
-> var is not block scoped, it is fxn./global scoped

Ex.) ->a) var is not block scoped
// if(true){
// var v = 2;
// const c = 5;
// }
// console.log(v); //2
// console.log(c); //error

->b) var is fxn. scoped
function a(){
var v = 2;  
 const c = 5;  
}
console.log(v); //error
console.log(c); //error

-> Shadowing in 'var'(doen not happen with const/let): inner-most block scope(not fxn. scope) ka same name vala var will overshadow global scope vale var (of same name) ki value

var a = 1;
{
var a = 10;
console.log(a); //10
function fn(){
var a = 100;
console.log(a); //100
}
}
console.log(a); // 10

-> scoping works same for normal fxns. & arrow fxns.

,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,

CLOSURES:
-> Fxn. along with reference to its lexical env. is called closure.
-> A fxn. remembers its lexical scope even after its parent fxn. is executed & removed from the call stack

Ex.) function outer(){
var a = 5;
return function b(){
console.log(a);
}
}
var c = outer(); //c = fx. definition of fxn. b
c(); //5

-> Applications of closures:

1. Module Design Pattern 2) Currying 3) memoization
2. Maintaining states in async world 5) setTimeouts

setTimeout + Closure:

//a)Using var in loop: inner fxn.(here setTimeout) remebers its lexical scope, so here setTimeout remembers the reference to (memory location of) i & not the value itself.Since, var is global/fxn. scoped & not block-scoped, their will be only 1 global var 'i' be created. Since loop runs 5 times within milliseconds, so even before the 1st setTimeout is executed, the value of i (at its refernce memory location) is already updated to 6 & all the setTimouts have same reference of i, all of them print 6.

function fn(){
for(var i = 1; i<=5; i++){
setTimeout(() => {
console.log(i);
}, i\*5000);
}
console.log("Hello");
}
fn();
//prints: Hello @ t=0; 6 @t=5s; 6 @t=10s; 6 @t=15s 6 @t=20s 6 @t=25s (ie, prints 6 five times with a gap of 5s for each)

//b)using let in loop: Since let is block-scoped, it will create new copies of i for each iteration.

function fn(){
for(let i = 1; i<=5; i++){
setTimeout(() => {
console.log(i);
}, i\*5000);
}
console.log("Hello");
}
fn();
//prints: Hello @ t=0; 1 @t=5s; 2 @t=10s; 3 @t=15s 4 @t=20s 5 @t=25s

........................................................................

FUNCTIONS:
-> function statement/declaration: function fn(){} //it can be called before declaration(bcoz function is hoisted and initiaized with the fxn. definition)

-> function expression: let/const/var a = function fn(){} //cannot be called before declaration(bcoz, although var is hoisted, but it is initiaised with 'undefined', so we don't have access to fn as a = 'undefined' at that time)

-> first-class fxns.: The ability to store fxns. as values, pass fxn. as an argument, return another fxn. from a fxn.(just like other DTs). In JS, fxns. are first-class citizens.

-> Callback fxn.: passing a fxn. as an argument to another fxn. It gives us the power of async world.

....................................................................

ASYNC JS & EVENT LOOP:
-> JS is synchronous single-threaded language. It has a single call stack(main thread) & it can do only 1 thing at a time. This call stack is inside JS engine.
-> Browser = JS Runtime env. = JS ENGINE + Web APIs(present in global/window object). So, browser has a JS engine + it provides us with web apis such as: setTimeout(), DOM Apis(document.addEventListener), fetch(), localStorage(), console & location; via window object.
Async:
-> eventListeners, setTimeout(cb, timer), setInterval, etc.: when JS engine encouters setTimeout() etc. in the code, their callback fxn. is temporary stored in the broweser env. & JS engine moves to below code. When the timer of this cb fxn. expires, this cb fxn. will be puuhed into the callback queue(task queue/macro-task queue);
-> event loop: continously monitors the call stack(in JS engine) & callback queue; Whenever there is a case that call stack is empty & their is a cb fxn. in callback queue, event loop pushes the cb fxn. in the call stack where js engine executes it.
-> fetch(cb)/priomises: when js engine encouters fetch/promise in the code, its cb fxn. is temporary kept in the internal memory where browser makes the required fetch call to recieve data. As soon as the fetch request is resolved, its cb fxn. is pushed into the micro-task queue where event loop pushes it into call stack if call stack is empty & js engine executes it.
-> Note: micro-task queue has higher pririty than callback queue, ie, cb fxn. in the callback queue won't be pushed into the call stack if at that time, micro-task queue is not empty.
-> Mutation observer: observes DOM manipulation. It is also pushed in micro-task queue.
-> Starvation: when cb fxn. in callback queue has to wait for long (bcoz maybe micro-task queue is busy or call stack is busy)

.............................................................

JS ENGINE: (V8 in chrome):
-> JS Enginetakes JS code written by us as input and executes in in 3 steps:
->S1: Parsing: Creates AST(abstract syntax tree) of our code.
->S2: Compilation: JS engine uses JIT Compilation, which is a combination of interpretation & compilation.
->Compiled v/s interpreted language: interpretted language executes code line by line(ex. python), while in compiled language, the whole code is first compiled into an optimized version & then executed(ex. c++). Interpreted lang is fast while compiled is more efficient.

...............................................

SETTIMEOUT() GOTCHAS:
//1) timer = 0sec: cb. fxn. will be pushed to call stack (from callback queue) only after whole code is ececuted & GEC is removed from call stack

// setTimeout(()=>{
// console.log("Timeout");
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

// Hello // @ t = 10s
// Timeout // @ t= 10 s

.......................................................

HOF (Higher Order Fxns.):
-> HOFs are fxns. that can take another fxn. as an argument and/or return another function.
-> In JS, fxns. are first-class citizens & hence HOFs exist in JS.
-> map() method: is used to create a new array by applying a function to each element of the original array. const arr2 = arr1.map(cb fxn.)
-> It does not mutate original array(ie, arr1 here)
-> fiter() method: is used to create a new array which has only those elements of orginal array which return true when passed through cb fxn. It does not mutate original array
-> reduce() method: is used to return 1 single output(can be var/obj/array) iterating through the elements of original array.
//orgArr.reduce((acc, curr) => {
// logic to apply & update accumulator
// return acc
//})
// acc is a var(or obj or array) that is used to hold the answer & curr is the value of element for the current iteration.

...........................................................

CALLBACKS:
-> Callback Hell(pyramid of doom): Before introduction of promises(& async/await syntax), async operations in JavaScript were often handled using callback functions, leading to deeply nested code structures.
-> If there are multiple such async fxns. which we eant to execute in some order (fxn1 must be executed first, only the fxn2 should be executed & so on..), then we will form a deep 'nesting' of cb fxns., which makes the code ugly
If we want to execute a fxn.(let's say f2) only after f1(where f1 is asynchronous fxn., ie, it takes some time to execute) is executed. Then we can pass f2 as argument to f1 & call f1() at the last line of f2(after f2 ki saari lines are done).
Ex.) asynFn1(){
setTimeout("task 1 completed",4000);
}
asynFn2(){
setTimeout("task 2 completed",6000);
}
asynFn3(){
setTimeout("task 3 completed",2000);
}
asyncFn1();
asyncFn2();
asyncFn3();
//this will print 3 1 2 & not 1 2 3 but if we want them in order:

    asyncFn1(cb){
        setTimeout("task 1 completed",4000);
        cb();
    }
    asyncFn2(cb){
        setTimeout("task 2 completed",6000);
        cb();
    }
    asyncFn3(cb){
        setTimeout("task 3 completed",2000);
        cb();
    }
    asyncFn1(()=> {
        asyncFn2(()=> {
            asyncFn3();
        })
    })
    // this will print 1 2 3 in order.

-> Inversion of control: the cb fxn. gives its control to the outer fxn.

........................................................................

PROMISES:
-> promise is an object representing an eventual completeion or failure of an asyc. task.
=> promise is initially an empty object(promise: {state: "pending", data: undefined}) but as soon as data is fetched, it gets stored in it(ie, promise: {state: "fullfilled",data: apiData})
-> syntax: new Promise (cb(resolve, reject)=> {async. fxn.})

PROMISE APIs:
->1) Promise.all([p1, p2, p3]): takes an array of promises as input and when all the promises are 'fulfilled', it returns an array of data : [d1,d2,d3].
-> It waits for all the promises to fulfill before returning array of data(So, if p1 takes ->3sec, p2->5s, p3->2s to fulfill, then promise.all will fulfill at t = 5s).
-> Even if 1 of the promises is rejected, the promise.all() will be rejected immediately and no data will be recieved(it will go in .catch(err){}).
-> all api calls happen concurrently(are initiated as soon as js engine reads promise.all() wali line & their execution takes place independent of each other)

->2) Promise.allSettled([p1,p2,p3]): same as Promise.all() but it waits for all the promises to fulfill/rejected and returns array where element corresponding to fulfilled promise is its data recieved & corresponding to rejected promise is its error message.
-> It returns array of objects: ex.)
[
{ status: 'fulfilled', value: 'T1 Data' },
{ status: 'fulfilled', value: 'T2 Data' },
{ status: 'rejected', reason: 'No data recieved' }
]

->3) Promise.race([p1,p2,p3]): same as Promise.all() but it returns the data/error meesage of the promise which is settled(either fulfilled or rejected) first & ignore other promises. So, p1->8s(resolve), p2->2s(reject), p3-> 4s(resolve) then Promise.race([p1,p2,p3]) will return error message of p2, & Promise.race([p1,p3]) will return the data of p3.

->4) Promise.any([p1,p2,p3]): same as race() but it returns first fulfiiled promise data(ex. p1->2s(rejected), p2->5s(resolved), p3->8s(resolved)), then it will return d2(data from p2);
-> If all promises are rejected, then it will return an aggregated error for all promises

-> fetch method returns a promise(const call = fetch('http:...')) call.then((data)=> c.log(data))
.............................................................

ASYNC/AWAIT:
->Async keyword is used to create an async fxn. async function(){} or const fn = async()=> {}
-> async fxn. always returns a promise (whatever we return(if it itself is not a promise) will be automatically wrapped inside a promise)
-> async/await are used to handle promises
-> await works similar to promise.then, ie, it waits for the promise to settle.
-> The key difference b/w promises & async/await is that when JS engine starts executing an 'async' fxn. & it encounters await, then the engine suspends/removes this 'async' fxn. untill that promise is settled & once it is settled, the fxn. fets back into call stack and JS engine starts executing the fxn. from where it left
-> Catching errors in async/await: promise.catch() in promises -> try{}catch{} blocks in async/await

...............................................................



-> INSIDE DOM ELEMENT: 'this' refers to the element/tag itself:
ex.) <button id="sign-in" onclick = {()=> console.log(this)}>Sign In</button> //will print the whole element, ie, "<button id="sign-in" onclick = {()=> console.log(this)}>Sign In</button>"

-> INSIDE CLASSES:

...............................................

CALL, APPLY & BIND methods:
call() method: helps us do fxn. borrowing.
->(a): Borrowing fxn./method form an object & calling it with other object: 'this' will change reference from method's original object to the argument object. Note: object should be the first argument(if function takes its own args as well): Syntax: orgObj.methodOfOrgObj.call(arg. obj, ...other args)
const obj1 = {
firstname: "Abhishek",
lastname: "Tiwari",
printFullName: function(){
console.log(this.firstname + " " + this.lastname); //inside obj1, this => obj1
}
}

const obj2 = {
firstname: "Aman",
lastname: "Verma"
}
obj1.printFullName.call(obj2); //Aman Verma

->(b): calling an independent function with object as argument: 'this' refers to argument object; Note: object should be the first argument(if function takes its own args as well)
//i)
function userName(){
console.log(this.firstname + " " + this.lastname);
}
userName.call(obj2); //Aman Verma
//ii)
function data(city, state){
console.log(city + ", " + state + " se " + this.firstname + " " + this.lastname + " ka swagat!!");
}
data.call(obj2, "Lucknow", "UP"); //Lucknow, UP se Aman Verma ka swagat!!

apply method:
->exactly same as call(), only difference is that we pass other args. as an arraylist.
//ie, fxnName.apply(argObj, [other objects])
//ex.)
data.apply(obj2, ["Lucknow", "UP"]); // Lucknow, UP se Aman Verma ka swagat!!

bind method: creates copy of a fxn. and assign 'this' to the arg. object.
//ex.)
onst newData = data.bind(obj2); //newData is a fxn. which is a copy of data fxn. with 'this' => obj2
console.log(newData); // Fxn. Def.[same as obj2]
newData("Lucknow", "UP"); //Lucknow, UP se Aman Verma ka swagat!!

.....................................................

POLYFILLS:
-> writing pollyfill means converting modern code/syntax to make them compatible to older browesr versions. Pollyfills are mostly written by tools like babel, etc. automatcally, but there can be situations where we may need to write a polyfill manually -> ex.) to implement custom features.

......................................................

CURRYING():
-> currying is a texhnique to transform a fxn. with multiple arguments into a sequence of functions, each taking 1 arg.
-> It callbackonverts fxn. calling from fn(a,b,c) to fn(a)(b)(c)
ex.)
function sum(a){
return function(b){
return function(c){
console.log(a+b+c);
}
}
}
sum(2)(3)(7); //12
-> Infinite Currying: using recursion
function infiniteSum(a){
return function(b){
if(b) return infiniteSum(a+b);
else return a;
}
}
console.log(infiniteSum(1)(2)(3)(4)()); //10
-> currying v/s partial application: no. of arguments for each fxn. != 1 => partial application
ex.)
const sum = (a) => {
return function(b,c){
return a+b+c;
}
}
//const x = sum(5);
console.log(x(4,7)) //16
//or
console.log(sum(5)(4,7)) //16

->practical use of currying: DOM Manipulation
//suppose HTML: <div id = "heading"> Hello </div>, then in js:
function updateElementText(id){
return function(content){
document.getElementById(id).innerHTML = content;
}
}
const updateHeader = updateElementText('heading'); //using this, we can update heading as many times as we want. ex.)
updateHeader("Hi!!");
-> other applications: Code Reusability, Fxnl. programming -> fxn. returns another fxn.(1st class citizen), parameter preloading, etc.

->Curry implementation: convert func(a,b,c) to func(a)(b)(c)
//dry run ex.) sum(2,4)(5)(8) // o/p = 2+4+5+8 = 19 where sum = function(a,b,c,d) => return a+b+c+d;
function curry(func){
return function curriedFunc(...args){
//1st iteration => args = [2,4], func.length = 4 (Always), 2nd Iteration => args.length = 4(2,4,5,8) => if mein jayega
if(args.length >=func.length){  
//1st iteration => args.length = 2(so, else mein jayega), 2nd iteration => return func(2,4,5,8) => gives O/P = 19 (DONE).
return func(...args);
}
else{
return function(...next){
return curriedFunc(...args, ...next);
//1st iteration => ...next = 5,8 => it will call curried Func(2,4,5,8)
}
}
}
}
function fun(a,b,c,d){ //fun.length = 4;
return a+b+c+d;
}
const curriedFunc = curry(fun);
console.log(curriedFunc(7,8,9,10)); //34
console.log(curriedFunc(7,8)(9)(10)); //34
console.log(curry(fun)(7,8)(9)(10)); //34

............................................................................................................

EVENT DELEGATION:

- a technique in JS where instead of attaching event listeners to individual child elements, we attach a single event listener to a parent element as we can get the exact child element clicked using event.target.

- Why not attach event listener on each child intead?
  Bcoz its memory expensive (take up a lot of memory specially if no. of children is large (ex. 1000))

-Event Flow in the DOM (3 Phases):
Capturing Phase (Travels from Outermost Parent(root) -> Target Child):
The event travels from the root (document) down to the target element.

Target Phase (reaching target child element):
The event reaches the actual target element that was interacted with.

Bubbling Phase (Travel back form Target Child -> Root Element):
The event then bubbles up from the target back to the root.

- We can decide during which phase (bubbling or capturing) our event listener should learn; by default it is bubbling phase & event delegation is its use case.

- Note: Event.target points to clicked child but Event.currentTarget points to element where event is attached

............................................................................................................

IIFE(immediately Invoked Function Expression):

- IIFE is a function in that is defined and executed immediately after it’s created.
  It’s commonly used to create a private scope, avoiding polluting the global namespace.

- Any fxn. "expression" when called immediately () will be IIFE

// 1: Default way to create iife (wrap fxn. in ())
(function a(){
console.log("a is IIFE")
})()

//2: Any fxn. can be converted into fxn. expression be adding prefix +, - , !, etc.

- function b(){
  console.log("b")
  }()

! function d(){
console.log("d")
}()

.....................................................................................................

PROTOTYPE & PROTOTYPAL INHERITENCE:

![alt text](image.png)

- Every object has a hidden property [[Prototype]] (accessible via obj.**proto** OR Object.getPrototypeOf(obj)). This prototype is another object from which the current object inherits properties/methods.

const animal = {
type: "monkey"
}

console.log(Object.getPrototypeOf(animal)) //: {**defineGetter**: ƒ, \_defineSetter: ƒ, **proto** : null, …}
console.log(animal.**proto**) //: {**defineGetter**: ƒ, \_defineSetter: ƒ, **proto** : null, …}
console.log(animal.**proto**.**proto**) // null

- All prototype chains ends at object prototype (after that, its null, ie. Object.prototype.**proto** = null)

//ie, animal.**proto = object.prototype
console.log(animal.**proto\_\_ == Object.prototype) // true

- Note: properties like Object.keys, Object.values etc. are static properties that are directly assigned to object and not the prototype (see diagram)

- obj.hasOwnProperty("<key>") returns true if obj directly has the key property and not its prototype

console.log(animal.hasOwnProperty("type")) //true
console.log(animal.hasOwnProperty("toString")) //false, bcoz obj is inheriting it from Object prototype

//Array
const arr = [13,5,26,2,5]
console.log(arr.**proto**) // [at: ƒ, concat: ƒ, copyWithin: ƒ, fill: ƒ, splice: ƒ splice(), find: ƒ, …]
console.log(arr.**proto** == Array.prototype) //true

// prototype of Array prototype = Object Prototype
console.log(arr.**proto**.**proto** == Object.prototype) //true
console.log(arr.**proto**.**proto**.**proto**) //null

//similarly for fxns.:
fn = function object
fn.__proto__ = Function.prototype
Function.prototype.**proto** = Object.prototype
Object.prototype.**proto** = null

- For Primitives (ex. int, bool, etc.): When you access a method on a primitive (like "abc".toUpperCase()), JS automatically wraps it in an object of its corresponding type:

  ![alt text](image-1.png)

let a = 6
console.log(a.__proto__) //Number prototype
console.log(a.__proto__.__proto__) //object prototype
console.log(a.__proto__.__proto__.__proto__) // null

............................................................................................................

this keyword: 
- refers/points to calling context:

const person = {
    name: "abhi",
    greet: function(){
        console.log(`${this.name} says hi`) 
    }
}

person.greet() // abhi says hi 

const animal = {
    name: "Hippo",
    welcome: {
        intro: function(){
            console.log(`${this.name} says hi`) 
        }
    }
}

animal.welcome.intro() // undefined says hi
- here, this.name = undefined bcoz calling context = animal.welcome object which does not have a name key

=call, bind and apply methods can be used to do custom binding:
// syntax: Obj1.fn.call(customThisObj2, ...args: optional)
ex. animal.welcome.intro.call({name: "Lion"}) // Lion says hi
//here, 'this' will refer to {name: lion} object


- new keyword: 

ex.)
function Fn(a){
    this.name = "fname"
    this.b = a**2 
}

const newobj = new fn()

It will do 4 steps: 
Step 1: Create a new empty object // newobj = {}
Step 2: Set the prototype of this new object to Fn.prototype // newobj.__proto__= Fn.prototype

Note: Fn.prototype != Function.prototype (Fn.__proto == Function.prototype). Fn.prototype = {constructor: Fn} , ie, Fn.prototype = object with constructor key pointing back to Fn, ie, Fn.prototype.construtor == Fn

Step 3: Bind 'this' to the new object and call the constructor (ie, Fn is called with 'this' = newobj)
Step 4: Determine what to return:
    -If the constructor returns an object(or anything with typeof = object, ex. array), that object is returned.
    -If it returns nothing or a primitive, the newly created object is returned.


- A function can be called in 4 different ways:
function fn(){ console.log("Hi from fn") }

(1) Direct call-> fn() : this is not provided, hence 'this' = globalThis (window object in browser). BUT in strict mode it will be undefined , ie, if "use strict", this = undefined, else this = window object here

(2) Via new keyword-> const obj1 = new fn() : 'this' = obj1

(3) via call/apply/bind-> fn.call(customThisObj, ...args): this = customThisObj

(4) When function is present as method inside an object : this = calling context, ie , thing before .method().
Ex. const animal = {
    name: "Hippo",
    welcome: {
        intro: function(){
            console.log(`${this.name} says hi`) 
        }
    }
}

animal.welcome.intro() //undefined says hi. //this.name = undefined bcoz this-> animal.welcome: and in the welcome function scope, there is no name var.

- 'this' in arrow function: 'this' is found lexically, ie, it will try to first find it in local scope, if not found, then in parent scope and so on. 
Note: Object{} does not form any scope. So, variables decalred inside object are not in any scope and can be accessed only via obbject (ie, obj1.name or if this->obj1, then this.name)

Note: var when declared in global scope creates a global variable as well as creates a property on window object(ex. var x = 25) => x = 25 is global var as well as window.x = 25 BUT in case of let/const, they also create global var(accessible to whole file) but does not create a property on window object, ie, let y = 3 => y= 3 is a global var. but window.y = undefined. Hence, if this = window object, then using this.varName, var can be accesses but not let/const.
ex.
const constspeed = 10
let letspeed = 20
var varspeed = 30

const obj3 = {
  constspeed: 1000,
  letspeed: 1000,
  varspeed: 1000,
  getSpeed: () => console.log("const: ", this.constspeed, ", let: ", this.letspeed, " var: ", this.varspeed),
}

obj3.getSpeed() // in browser: const:  undefined , let:  undefined  var:  30
                // in node env.: const:  undefined , let:  undefined  var:  undefined
............................................................................................................

Objects:
-> Shallow v/s deep copy: for non-primitive data types, on doing const a = b, no new memory will be alloted to a, instead just another pointer 'b' will point to the same memory location a. This means a is a shallow copy of b.

const a = [2,4]
const b = a
a.push(8)
console.log(b) // [ 2, 4, 8 ] 

-> To create deep copy, use Object.assign(newobj or {}, oldobj) or use const newObj = StructutredClone(oldObj) 

............................................................................................................

OOPS:

