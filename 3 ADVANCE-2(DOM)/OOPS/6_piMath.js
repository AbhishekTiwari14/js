// Math.PI ki value 3.14... hai , par kya hum is value ko change kar sakte hain (for ex. hum jab bhi Math.PI likhen to computer value 7 le, always). Ans is NO. Why? bcoz Math object ke 'PI' property ke discription mein uski writable: false set hai.

console.log(Math.PI); // 3.14...

Math.PI = 7;
console.log(Math.PI); // still prints 3.14...

console.log(Object.getOwnPropertyDescriptor(Math, "PI")) // prints { value: 3.141592653589793, writable: false, enumerable: false, configurable: false }

//So, we can make our own object propery non overwritable as well
const PM = {
    name: "Modi",
    age: 72
}

Object.defineProperty(PM, "name", {
    writable: false    
})

PM.name = "Gandhi";
console.log(PM.name); // "Modi"