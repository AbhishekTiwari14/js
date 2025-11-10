const person = {
  name: "abhi",
  greet: function () {
    const name = "aman"
    console.log(`${this.name} says hi`)
  },
}

person.greet() // abhi says hi // and not aman bcoz this->person object

const animal = {
  name: "Hippo",
  welcome: {
    intro: function () {
      console.log(`${this.name} says hi`)
    },
  },
}

animal.welcome.intro() // undefined says hi
// here, this.name = undefined bcoz calling context = animal.welcome object which does not have a name key

//call method: custom binding
const obj2 = { name: "Lion", age: 20 }
animal.welcome.intro.call(obj2) // Lion says hi

// new keyword:

function fn(a) {
  this.a = a
  this.name = "fname"
  this.type = "function"
  this.b = this.a ** 2
  return "Fn returns hi"
}

const obj = new fn(3)
console.log(fn.prototype) // {constructor: fn}
console.log(fn.prototype.constructor == fn) // true
console.log(fn.__proto__) // Function Prototype
console.log(fn.__proto__ == fn.prototype) // false

console.log(obj) // fn { a: 3, name: 'fname', type: 'function', b: 9 }  //note: fn = constructor function used to make obj

console.log(obj.__proto__) // = fn.prototype
console.log(obj.__proto__.constructor) // = fn
console.log(obj.__proto__.__proto__) // = Object prototype

//arrow function: this -> lexical scope

//ex1)

const constspeed = 10
let letspeed = 20
var varspeed = 30

const obj3 = {
  constspeed: 1000,
  letspeed: 1000,
  varspeed: 1000,
  getSpeed: () =>
    console.log(
      "const: ",
      this.constspeed,
      ", let: ",
      this.letspeed,
      " var: ",
      this.varspeed
    ),
}

obj3.getSpeed() // in browser: const:  undefined , let:  undefined  var:  30
// in node env.: const:  undefined , let:  undefined  var:  undefined

//ex2)
const obj4 = {
  hero: "batman",
  strength: 90,
  getStrength: function () {
    const bodyStrength = () =>
      console.log(`${this.hero} has strength: ${this.strength}`)
    bodyStrength()
  },
}
obj4.getStrength() //batman has strength: 90. // Here, bodyStrength : this -> getStrength(fxn. scope) and obj4.getStrength() => this->obj4
