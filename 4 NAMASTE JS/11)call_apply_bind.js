//1) Call -> Fxn. Borrowing: 

//a) Borrowing fxn./method form an object & calling it with other object: 'this' will change reference from method's original object to the argument object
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

//b) calling an independent function with object as argument: 'this' refers to argument object; Note: object should be the first argument(if function takes its own args as well). Syntax: fxnName(arg.obj., other args.)
//i)
function userName(){
    console.log(this.firstname + " " + this.lastname);
}
userName.call(obj2);  //Aman Verma
//ii) 
function data(city, state){
    console.log(city + ", " + state + " se " + this.firstname + " " + this.lastname + " ka swagat!!");
}
data.call(obj2, "Lucknow", "UP"); //Lucknow, UP se Aman Verma ka swagat!!

//..............................................

//2) Apppy(): exactly same as call(), only difference is that we pass other args. as an arraylist.
//ie, fxnName.apply(argObj, [other objects])
data.apply(obj2, ["Lucknow", "UP"]); // Lucknow, UP se Aman Verma ka swagat!!

//3)bind(): creates copy of a fxn. and assign 'this' to the arg. object.

const newData = data.bind(obj2); //newData is a fxn. which is a copy of data fxn. with 'this' => obj2
console.log(newData);   // Fxn. Def.[same as obj2]
newData("Lucknow", "UP"); //Lucknow, UP se Aman Verma ka swagat!!