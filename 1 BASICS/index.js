let a = "Abhi";
console.log(a);


//Object
const person = {
    name: 'Abhishek',
    age: 20,
    gender: 'M'
};

//Dot Notation
person.age = 22;
console.log(person.name);

//Bracket Notation
let selected = 'name';
person[selected] = 'Ab';
console.log(person.name);

//Arrays
let ages = [20,7,39];
console.log(ages[1]); //7
ages.push(64)
console.log(ages[3]); //64

//Fxns.
function fname(param1, param2) {
    return param1 + param2;
}
console.log(fname(2,4)); //6