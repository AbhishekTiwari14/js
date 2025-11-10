//suppose html:
    <ul id="parent">
        <li>A</li>
        <li>B</li>
        <li>C</li>
        <li>D</li>
        <li>E</li>
    </ul>

const parent = document.getElementById("parent")

parent.addEventListener("click", (event) => {
    console.log(event.target)
})

// if we click on D, we get: <li>D</li>  

//To run event listener in capturing phase: 
parent.addEventListener("click", (event) => {
    console.log(event.target)
}, true) 



//....................................................

<li data-id = "1" data-user-naam="abhi"> D </li>

event.target.dataset.userName // will give abhi on clicking D.
