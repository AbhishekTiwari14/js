// 1: Default way to create iife (wrap fxn. in ())
(function a(){
    console.log("a is IIFE")
})()

//2: Any fxn. can be converted into fxn. expression be adding prefix +, - , !, etc.
+ function b(){
    console.log("b")
}() 

- function c(){
    console.log("c")
}() 

! function d(){
    console.log("d")
}() 