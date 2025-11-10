//1) bind() method:
Function.prototype.myBind = function(...args){
    let fxn = this;  //abc.myBind => 'this' refers to abc fxn.
    const params = args.slice(1); //params = [args[1], args[2], args[3] & so on...]; 
    return function(...args2){
        fxn.apply(args[0], [...params, ...args2]); //args[0] = arg. Object, & we have clubbed all other args. in an array. We are using apply & not call bcoz other args are wrapped in an array
    }
}

//Checking if it works properly

const obj = {
    firstname: "Aman",
    lastname: "Verma"
}
function data(city, state){
    console.log("Hello "+ this.firstname + " " + this.lastname + ", You belong to " + city + ", " + state);
}

const newData = data.myBind(obj, "Lucknow");
newData("UP") //Hello Aman Verma, You belong to Lucknow, UP


