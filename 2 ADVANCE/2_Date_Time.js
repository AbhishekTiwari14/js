const today = new Date();  //today is 31st Dec 2023

console.log(today); //2023-12-31T05:55:04.606Z
console.log(today.toString()); // Sun Dec 31 2023 11:25:04 GMT+0530 (India Standard Time)
console.log(today.toDateString()); //Sun Dec 31 2023
console.log(today.toLocaleString()); // 12/31/2023, 11:25:04 AM
console.log(today.toJSON()); // 2023-12-31T05:55:04.606Z
console.log(today.getDay());  //0 => sunday(6=>Saturday)
console.log(today.getMonth()); // 11 (bcoz 0 => Jan, so 11 => Dec)
console.log(today.toLocaleDateString()); // 12/31/2023 

const birthDay = new Date("4-14-2002"); 
console.log(birthDay.toLocaleString()); // 3/14/2002, 12:00:00 AM

let timestamp = Date.now();
console.log(timestamp); //1704002419660 (which is equal to no. of milliseconds passed since 1 jan 1970 till now)
console.log(birthDay.getTime()); //1016044200000 (= no. of milliseconds passed since 1 jan 1970 till birthDay(ie, 14/4/2002))

//To custmize the format: 
birthDay.toLocaleString('default',{
    weekday: "long", //It will write full Sunday (instead of just S or 0)
    day: "2-digit"  // (7-> 07)
})
