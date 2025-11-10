//1) Treating fxn. as an object
function user(name, id, marks){
    this.name = name;
    this.id = id;
    this.marks = marks;
}

//creting instances of user fxn.
const patla = new user("Aman", 1, 89);
const motaa = new user("Aditya", 2, 38);

//creating a method for a fxn. using prototype
user.prototype.increment = function(){
    this.marks++;
}
//creating another method
user.prototype.printMarks = function(){
    console.log(this.marks);  
}

//using methods on an instance of user fxn.
patla.increment();
patla.printMarks(); // 90

//..........................................................

//2) creating method for all objects & all arrays
Object.prototype.ahamBrahmasmi = function (){
    console.log('Main sabhi object ke paas hun');
}

Array.prototype.mhd = function(){
    console.log('Main sabhi array ke paas hun');
} 

const myArray = [2,5,"Hello"];
function animal(name, legs){
    this.name = name;
    this.legs = legs;
}
const anim1 = new animal("Horse", 4);
const anim2 = new animal("Ostrich", 2);

//using created methods
anim1.ahamBrahmasmi(); // prints "Main sabhi object ke paas hun"
anim2.ahamBrahmasmi(); // prints "Main sabhi object ke paas hun"
myArray.ahamBrahmasmi(); // prints "Main sabhi object ke paas hun"
//ie, since ahamBrahmasmi method is available to all objects, and array is also an object therirfore it can also access the method

myArray.mhd(); // prints "Main sabhi array ke paas hun"
anim1.mhd(); // gives error
anim2.mhd(); // gives error
//ie, since mhd method is available to all arrays, therefore myArray has access to it while objects such as anim1 & anim2 don't have its access and hence they throw error

//....................................................................................................

//3) INHERITANCE: if we want to inherit properties/methods of an object  into another object, old way is to use __proto: {inheritedObjectName} or {inheriterObjectName}.__proto__ = {inheritedObjectName}
//In modern syntax: Object.setPrototypeOf({inheriterObjectName}, {inheritedObjectName})

//creating few objects:

const diet = {
    carbs: 50,
    protein: 90,
}

//if we want user object to inherit properties of diet object
const user = {
    name: "chintu",
    age: 22,
    //M1:
    // __proto: diet,
}
//M-2:
// user.__proto__ = diet;
//M-3: Modern Syntax
Object.setPrototypeOf(user, diet)