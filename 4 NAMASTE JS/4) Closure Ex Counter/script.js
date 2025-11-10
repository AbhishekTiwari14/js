const currentCount = document.getElementById('current-count');
const incrementBtn = document.getElementById('Increment-btn');

//M-1) Creating a global variable: works but not good practice(bcoz the value of this global variable 'count' can be changed from anywhere in the code base)
// let count = 0;
// incrementBtn.addEventListener('click',()=>{
//     count = count+1;
//     currentCount.innerHTML = count;
//     console.log(count);
// })

//M-2: Crating closure: wrapping the code with an outer fxn.
function eventListen(){
    let count = 0;
    incrementBtn.addEventListener('click',function innerCallback(){
        count = count+1;
        currentCount.innerHTML = count;
        console.log(count);
    })
}
eventListen();

//Negatives of closures: They occupt memory(have to remember their lexical scope even if their parent is already executed & has been removed from the call stack)