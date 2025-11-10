//Shallow v/s deep copy:

const a = [2, 4]
const b = a
a.push(8)
console.log(b) // [ 2, 4, 8 ] // ie, on changing a, b will also change & vv bcoz they point to same object/array in the memory 

const oldObj = { name: "Abhi", surname: "tiwari" }
const newObj = Object.assign({}, oldObj)
oldObj.name = "Ab"
console.log(newObj)

const c = Object.assign([], b)
console.log(c) // [2,4,8]

const anotherObj = structuredClone(oldObj) 
console.log(anotherObj) // { name: 'Ab', surname: 'tiwari' }
