const animal = {
    type: "monkey"
}

console.log(Object.getPrototypeOf(animal)) //: {__defineGetter__: ƒ, _defineSetter: ƒ, __proto__ : null, …}
console.log(animal.__proto__) //: {__defineGetter__: ƒ, _defineSetter: ƒ, __proto__ : null, …}
console.log(animal.__proto__.__proto__) // null 

//ie, animal.__proto = object.prototype
console.log(animal.__proto__ == Object.prototype) // true

//obj.hasOwnProperty("<key>") returns true  if obj directly has the key property and not its prototype
console.log(animal.hasOwnProperty("type"))  //true
console.log(animal.hasOwnProperty("toString"))  //false, bcoz obj is inheriting it from Object prototype

//Array
const arr = [13,5,26,2,5]
console.log(arr.__proto__) // [at: ƒ, concat: ƒ, copyWithin: ƒ, fill: ƒ, splice: ƒ splice(), find: ƒ, …]
console.log(arr.__proto__ == Array.prototype) //true

// prototype of Array prototype = Object Prototype
console.log(arr.__proto__.__proto__ == Object.prototype) //true
console.log(arr.__proto__.__proto__.__proto__) //null

// function sum(a, b){
//     return a+b
// }

// console.log(sum.__proto__.__proto__)
// console.log(sum.__proto__.__proto__.__proto__)

let a = 6
console.log(a.__proto__) //Number prototype
console.log(a.__proto__.__proto__) //object prototype
console.log(a.__proto__.__proto__.__proto__) // null