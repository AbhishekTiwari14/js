//Generating random color
function generateRandomColor() {
    let color = "#";
    const val = "0123456789ABCDEF";
    for (let i = 0; i < 6; i++) {
        color += val[Math.floor(Math.random()*16)];
    }
    return color;
}

function changeBgColor(){
    document.body.style.backgroundColor = generateRandomColor();
}

let state;
const startChangingColor = function(){
    state = setInterval(changeBgColor, 1000);
}

const stopChangingColor = function(){
    clearInterval(state);
    // state = null;
}

const start = document.querySelector('#start');
const stop = document.querySelector('#stop');

start.addEventListener('click', startChangingColor);

stop.addEventListener('click', stopChangingColor);

