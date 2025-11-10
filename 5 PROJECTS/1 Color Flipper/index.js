const button = document.getElementById('btn');
const main = document.querySelector('.main');
const currColor = document.querySelector('.currColor');

const randomIndex = () => {
    return Math.floor((Math.random() *16)) //returns integer b/w [0,15]
} 

let generateHexColor = () => {
    const myArray = [0,1,2,3,4,5,6,7,8,9,'A','B','C','D','E','F'];
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += myArray[randomIndex()];
    }
    return color;
}

let changeColor = () => {
    let color = generateHexColor();
    main.style.backgroundColor = `${color}`;
    currColor.innerHTML = `${color}`;
    console.log("Clicked");
}

button.addEventListener('click', changeColor);
