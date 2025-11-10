//Getters & Setters: They allow you to define custom behavior when getting or setting the value of an object's property from outside the class. get & set can only be used together & not individually

class User{
    constructor(name, password){
        this.name = name;
        this.password = password;
    }
    get name(){
        return this._name.toUpperCase(); // _ prefix is standard, here, basically we are creating a new variable (name & _name are 2 diff. variables) bcoz if we use the same variable, then there will be a race of who sets the name-> constructor or setter, leading to a 'call stack full' error. This new variable (ie, with _) will overwrite the original var. when its value is set 
    }
    set name(value){
        this._name = value;   
    }  
    get password(){
        return `Sorry ${this.name}, password cannot be accessed`;
    }
    set password(value){
        this._password = value;
    }
}

const u1 = new User("Abhi", "easy123");

u1.name = "zara"; //setting name
u1.password = "hard456";

console.log(u1.name); // "ZARA"
console.log(u1.password); // "Sorry ZARA, password cannot be accessed"
console.log(u1); // User { _name: 'zara', _password: 'hard456' }