//1) this keyword: denotes current context-> within user object, this keyword will return the whole user object, but in global context, it returns empty object {} in local env.(ie, vs code) but it will return window object when called in browser's console
const user = {
    username: "Abhi",
    age: 22,
    getUserDetails: function() { //when fxn. is called, it prints: 
        console.log(this);  //{ username: 'Abhi',age: 22,getUserDetails: [Function: getUserDetails] }
        console.log(this.username); // Abhi
        // console.log(username); // error: username is not defined
    }
}

user.getUserDetails(); 
console.log(this); // prints {} ,ie, empty object

//................................................................

//2) Constructor Fxns. -> are used to create multiple objects with the same structure and behavior. Instances are created using 'new' keyword

//creating a constructor fxn. (it's same as any fxn.)
function student(username, id, gender){
    this.username = username; // this.variable = value
    this.id = id;
    this.gender = gender;
    this.greeting = function(){
        console.log(`Hi ${this.username}`);
    }
   //return this;    //-> 'this' is returned by default from a constructor fxn., so no need to explicitly write this line
}

//making multiple instances 
    //Wrong Way
const student1 = student("Monu", 1, "M");
const student2 = student("Shradha", 2, "F");
console.log(student1); // prints student{username: 'Shradha', id: 2, gender: 'F'}, greeting: [Function (anonymous)]
//ie, if we don't use 'new' keyword, it will just overwrite the existing data rather than creating new/separate instance of that fxn

    //Right Way
const student3 = new student("Chintu", 3, "M");
const student4 = new student("Munni", 2, "F");
console.log(student3); //student {username: 'Chintu',id: 3,gender: 'M',greeting: [Function (anonymous)]}
console.log(student4);// student { username: 'Munni',id: 2,gender: 'F',greeting: [Function (anonymous)] }