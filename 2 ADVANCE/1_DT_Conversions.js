let age = "23"
let name = "abhi123"
console.log(typeof(age)) //string

//convert to no.
let ageValue = Number(age) 
console.log(typeof(ageValue)) //no.
console.log(ageValue) //23

let nameValue = Number(name) 
console.log(typeof(nameValue)) //no.
console.log(nameValue) //NaN (not a no.)

//.......................................

//operation Conversions
console.log(1 + "2"); // "12"
console.log("1" + 2); // "12"
console.log("1" + 2 + 2); // "122" 
console.log(1 + 2 + "2"); // "32"
console.log("1" + 2 + "3"); // "123"
console.log(1 + "2" + 3); // "123"

//String Literals
let nam = "abhi"
let amount = 5
console.log(nam + " has" + amount + "shirts")  //normal concatenation 
console.log(`${nam} has ${amount} shirts`)  // string literals