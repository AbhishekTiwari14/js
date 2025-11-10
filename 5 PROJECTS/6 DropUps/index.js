const exp1 = document.querySelector('.exp1');
const exp2 = document.querySelector('.exp2');
const exp3 = document.querySelector('.exp3');

const a1 = document.querySelector('.a1');
const a2 = document.querySelector('.a2');
const a3 = document.querySelector('.a3');

exp1.addEventListener('click', () => {
    console.log("clicked");
    a1.classList.toggle("hideans");
})
exp2.addEventListener('click', () => {
    a2.classList.toggle("hideans");
})
exp3.addEventListener('click', () => {
    a3.classList.toggle("hideans");
})