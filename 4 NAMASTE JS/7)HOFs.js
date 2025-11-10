//1) map() method: is used to create a new array by applying a function to each element of the original array. const arr2 = arr1.map(cb fxn.) It does not mutate original array(ie, arr1 here)

const square = function(num){
    return num*num;
}
const arr1 = [1,2,3,5,9]
const arr2 = arr1.map(square); 
console.log(arr2);  //[ 1, 4, 9, 25, 81 ]
//this is same as passing cb fxn.:
const arr3 = arr1.map(x=> x*x) 
console.log(arr3); ////[ 1, 4, 9, 25, 81 ]

//2) fiter() method: is used to create a new array which has only those elements of orginal array which return true when passed through cb fxn. It does not mutate original array
const orgArr = [1,2,5,6,12,31];
const filterEvenNos = orgArr.filter(x=> x%2 ==0); 
console.log(filterEvenNos); //[ 2, 6, 12 ]

//3) reduce() method: is used to return 1 single output(can be var/obj/array) iterating through the elements of original array. 
//orgArr.reduce((acc, curr) => {
//  logic to apply & update accumulator 
//  return acc 
//}, initial value of acc) 
// acc is a var(or obj or array) that is used to hold the answer & curr is the value of element for the current iteration.  

//a) sum of array
const a1 = [2,1,6,3];
const sum = a1.reduce((acc, curr) => {
    acc+= curr;
    return acc;
}, 0) 
console.log(sum); //12

//b) max value in array 
const max = a1.reduce((acc, curr) => {
    if(curr> acc) acc = curr;
    return acc;
}, 0)
console.log(max); //6

//c) return count of same values in array
const arrCount = [1,9,1,9,9,9,9,1,1,2,1,2,1,1,2,2,2,2,7]

const countObj = arrCount.reduce((acc, curr) => {
    if(acc[curr]) ++acc[curr];
    else{
        acc[curr] = 1;
    }
    return acc;
}, {})

console.log(countObj); //{ '1': 7, '2': 6, '7': 1, '9': 5 }
