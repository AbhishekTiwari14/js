//class is nothing but syntactical suger over traditional constructor fxn. & prototype

class User {
    constructor(name, id){
        this.name = name;
        this.id = id;
    }

    printData(){
        console.log(`Name is ${this.name} & id is ${this.id}`);
    }

    updateData(){
        this.name = `${this.name.toUpperCase()}`;
    }
}

const u1 = new User("abhi", 21);
u1.updateData();
u1.printData(); //Name is ABHI & id is 21

//..................................................

//The same can be done using : (actually below is what the above code boils down to)

function user(name, id){
    this.name = name;
    this.id = id;
}

user.prototype.updateData = function () {
    this.name = `${this.name.toUpperCase()}`;
}

user.prototype.printData = function(){
    console.log(`Name is ${this.name} & id is ${this.id}`);
}

const u2 = new user("abcd", 12); 

u2.updateData();
u2.printData(); // Name is ABCD & id is 12

//.................................................................................

//2) Inheritance: __proto__ -> extends; call: -> super in classes
class Person{
    constructor(name){
        this.name = name;
    }

    printName(){
        console.log(this.name);
    }
}  

class Student extends Person{   //ie, person class is inherited by Student class
    constructor(name, bmi){
        super(name);  //this is same as Person.call(this, name)
        this.bmi = bmi;
    }

    printBMI(){
        console.log(this.bmi);
    }
}

const p1 = new Person("Aman");
const s1 = new Student("Suman", 18); 

p1.printName(); //Aman
s1.printBMI(); // 18
s1.printName(); // Suman (does'nt give error bcoz Student class inherits Person class)
p1.printBMI(); //throws error bcoz Person call does'nt inherit Student class

//..................................................................
