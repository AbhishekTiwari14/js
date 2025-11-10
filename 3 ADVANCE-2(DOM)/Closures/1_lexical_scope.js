//Lexical scope: Outer fxn. shares its scope with the inner fxn. Here, Outer fxn. can be parent or ancestor 
//Sibling fxns. don't share each others' scope.

//ex.) here inner fxns. ,ie, inner1 & inner2 has acces to o1 var. bcoz outer is parent of inner1&2 but inner1 does'nt have access to i2 var. bcoz inner1&2 are siblings. Also, outer fxn. does'nt have acccess to i1 or i2.

// function outer(){
//     const o1 = "bahar";
//     console.log(i1); // throws error
//     function inner1(){
//         const i1 = "anadar1";
//         console.log(o1);  //prints "bahar"
//         console.log(i2);  //throws error
//     }
//     function inner2(){
//         const i2 = "anadar2";
//         console.log(o1);  //prints "bahar"
//         console.log(i1);  //throws error
//     }
//     inner1(); 
//     inner2();
// }

// outer();  

//.....................................................

//closure: when outer fxn. returns inner fxn., then not just the context of inner fxn. but also its lexical scope(ie, outer fxn. ka scope) is passed

function out(){
    const lex = "bahar ka scope";
    function inn() {
        console.log(lex);
    }
    return inn;
}

const andar = out();
andar(); //prints "bahar ka scope"