//1) call: passes current execution context to another function. 
// When we call an 'inner' fxn. from within an 'outer' fxn., then just as the call is made, the current context no longer remains the 'outer' fxn. , in such case, when the inner fxn. call is made, 'this' keyword starts refering to the global exec. context rather than current context of outer fxn.. So, to hold the current ex. context of 'outer' fxn. when calling the 'inner' fxn., we use call.

function inner(gender){ 
    this.gender = gender;
} 

function outer(name, age, gender){
    this.name = name; 
    this.age = age;
 // this.gender = gender // we have to executes this line via inner fxn.
  //inner(gender); //this code won't work bcoz current execution context of outer fxn. will be lost 
  inner.call(this, gender);  //this para will help pass the contect of outer fxn.
}

const userDet = new outer("Abhi", 22, "M");
console.log(userDet); // outer { name: 'Abhi', age: 22, gender: 'M' }
//if we would not have used call, it would give outer { name: 'Abhi', age: 22 }

//.....................................................................................

//2)  
