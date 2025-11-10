//Creating promises
const promise1 = new Promise((resolve, reject) => {
    //Do an async task, exx.) DB Call,etc.
    setTimeout(() => {
        console.log('Async task completed');
        resolve(); //helps consume promise with .then()
    }, 1000)
})

//Consuming/using a promise
promise1.then(()=>{
    console.log("Promise consumed");
})
//prints: Async task completed
//        Promise consumed

//....................................

const promise2 = new Promise((resolve, reject)=>{
    setTimeout(() => {
        resolve({username: "Abhi", email: "abhi@example.com"});
    }, 1000);
})

promise2.then((user) => console.log(user)); //prints: { username: 'Abhi', email: 'abhi@example.com' }

//..............................

const promise3 = new Promise((resolve, reject) => {
    setTimeout(() => {
        let errorVal = false;
        if(!errorVal){
            resolve({username: "Abhi", email: "abhi@example.com"})
        }
        else{
            reject("ERROR: Something went wrong");
        }
    }, 1000);
}) 

promise3.then((user) => {
    return user.email;
}).then((email) => {
    console.log(email);
}).catch((err) => console.log(err)
).finally(() => {console.log("promise is no more pending");})
  //if we put errorVal = true, it prints "ERROR: Something went wrong"      "promise is no more pending"; and if we put errorVal = false, it prints "abhi@example.com"  "promise is no more pending"

//.............................................

const promise4 = new Promise((resolve, reject) => {
    setTimeout(() => {
        let errorVal = true;
        if(!errorVal){
            resolve({username: "Abhi", email: "abhi@example.com"})
        }
        else{
            reject("ERROR: Something went wrong");
        }
    }, 1000);
})

// async await can also be used to consume a promise as it works same as .then and .catch()
async function consumeP4(){
    try {
        const response = await promise4;
        console.log(response);
    } catch (error) {
        console.log(error);
    }
} 

consumeP4();    //if we put errorVal = true, it prints "ERROR: Something went wrong"      "promise is no more pending"; and if we put errorVal = false, it prints "abhi@example.com"  "promise is no more pending"

//.................................................................................................

//Using fetch() api
fetch('https://api.github.com/users/octocat').then((response) => {
    return response.json();
}).then((data) => console.log(data));
//gives respone

//the same can be done using async awailt as: 
async function fetchDetails(){
    try {
        const response = await fetch('https://api.github.com/users/octocat');
        const data = await response.json();
    console.log(data);
    } catch (error) {
        console.log(error);
    }
    
}

fetchDetails(); //gives respone


