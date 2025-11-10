// 1) Var. v/s fxn.: fxn. is hoisted but variable is not

console.log(fn); //prints whole fxn. definition
fn(2);  //4
console.log(n); //Error: n is not defined

let n = 5;
function fn(num){
    console.log(num*num);
}

//2) fxn. v/s arrow fxn.: arrow fxn. is not hoisted bcoz they are treated as expressions/vars.( &not fxn. declarations). Also, arrow fxns. follow lexical scoping (ie, value of 'this' inside an arrow function is determined by the surrounding lexical context and not the global context)

console.log(af); //error: not defined
af(2); //error: not defined

const af = (num) => {
    console.log(num*num);
}
// this is same as let af = function (){}
