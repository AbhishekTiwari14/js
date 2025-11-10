// //1) fn(a,b) -> fn(a)(b)
function sum(a){
    return function(b){
        console.log(a+b);
    }
}
sum(2)(3); //5

// //2) infinite currying: use recursion
function infiniteSum(a){
    return function(b){
        if(b) return infiniteSum(a+b);
        else return a;
    }
}
console.log(infiniteSum(1)(2)(3)(4)()); //10

// //3) partial application => atleast 1 of nested fxn. hase >1 arg. 
const partialSum = (a) => {
    return function(b,c){
       return a+b+c;
    }
}
const x = sum(5);
console.log(x(4,7)) //16
//or
console.log(sum(5)(4,7)) //16 

// //4) practical use of currying: DOM Manipulation
// //suppose HTML: <div id = "heading"> Hello </div>, then in js:
function updateElementText(id){
    return function(content){
        document.getElementById(id).innerHTML = content;
    }
}
const updateHeader = updateElementText('heading'); //using this, we can update heading as many times as we want. ex.)
updateHeader("Hi!!");

//5)Curry implementation: convert func(a,b,c) to func(a)(b)(c)
//dry run ex.) sum(2,4)(5)(8) // o/p = 2+4+5+8 = 19 where sum = function(a,b,c,d) => return a+b+c+d;
function curry(func){
    return function curriedFunc(...args){ //1st iteration => args = [2,4], func.length = 4 (Always), 2nd Iteration => args.length = 4(2,4,5,8) => if mein jayega
        if(args.length >=func.length){   //1st iteration => args.length = 2(so, else mein jayega), 2nd iteration => return func(2,4,5,8) => gives O/P = 19 (DONE).
            return func(...args);
        }
        else{
            return function(...next){
                return curriedFunc(...args, ...next); //1st iteration => ...next = 5,8 => it will call curried Func(2,4,5,8)
            }
        }
    }
}
function fun(a,b,c,d){  //fun.length = 4;
    return a+b+c+d;
}
const curriedFunc = curry(fun);
console.log(curriedFunc(7,8,9,10)); //34
console.log(curriedFunc(7,8)(9)(10)); //34
console.log(curry(fun)(7,8)(9)(10)); //34