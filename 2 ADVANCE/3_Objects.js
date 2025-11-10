//Using symbol DT as key
const mySym = Symbol("key2");

const user = {
    name: "Abhi",
    [mySym] : "12321",      //use sq. braket oherwise it is treated as string
    age: 20,
    place: 'Lko'
}

user.gender = "M";

//if you don't want values of an obj to change -> use freeze()
// user.freeze();

//Using fxns. within object;

user.greet = function () {
    console.log(`Hello ${user.name}`);
}
user.greet(); // "Hello Abhi"

//object merge : assign() v/s spread operator 
const obj1 = {1: 'a', 2: 'b'} 
const obj2 = {3: 'c', 4: 'd'}
const obj3 = Object.assign({}, obj1, obj2);  // obj3 = {1: 'a', 2: 'b', 3: 'c', 4: 'd'}
                //.assign(target, source1, source2, s3,s4, and so on)
//Note: if we don't use    {}, then obj1 will become target and will get modified into {1: 'a', 2: 'b', 3: 'c', 4: 'd'}
  
//Access all keys and values
Object.keys(obj1); // [1,2] ,ie, returns "Array" of all keys of obj1
Object.values(obj1); // ['a','b'] ,ie, returns "Array" of all values of obj1

//Destructuring: used to access object value(via key) without using objName.k1()
const {name: nm} = user; //now "name" of user object can be directly accessed using "nm" var.
console.log(nm); // "Abhi" , bcoz nm == user.name();


