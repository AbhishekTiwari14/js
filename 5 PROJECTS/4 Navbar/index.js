const menu = document.querySelector('.menu');

const places = document.querySelector('.places');

menu.addEventListener('click', () => {
    let myClasses = places.classList;
    myClasses.contains("listDown")?places.classList.remove("listDown"):places.classList.add("listDown");
})