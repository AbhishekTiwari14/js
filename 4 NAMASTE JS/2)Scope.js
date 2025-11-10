// 1) Lexical Scope: => local memory + lexical scope of parent. Basically, child gets access to parent/ancestor memory but not v.v.

// function gp(){
//     var b = 2;
//     console.log(c); //error
//     function p(){
//         var c = 3;
//         console.log(c,b,a); //prints 3,2,1
//     }
// }
// var a = 1;
// console.log(b,c); //error, error

//2) Block Scoped: let & const V/S fxn./Global Scoped: var
//->a) var is not block scoped

// if(true){
//     var v = 2;
//     const c = 5;
// }
// console.log(v); //2 
// console.log(c); //error

//->b) var is fxn. scoped

// function a(){
//     var v = 2;  
//     const c = 5;  
// }
// console.log(v); //error
// console.log(c); //error


//Shadowing in var: inner-most block scope(not fxn. scope) ka same name vala var will overshadow global scope vale var (of same name) ki value 

var a = 1;
{
    var a = 10;
    console.log(a); //10
    function fn(){
        var a = 100;
        console.log(a); //100
    }
}
console.log(a); // 10