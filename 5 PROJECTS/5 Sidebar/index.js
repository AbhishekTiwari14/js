sidebar = document.querySelector('.sidebar');
menu = document.querySelector(".menu");
xmark = document.querySelector(".xmark");

menu.addEventListener('click', () => {
    sidebar.classList.contains("hidebar")? sidebar.classList.remove("hidebar"): sidebar.classList.add("hidebar");
    console.log("click");
})

xmark.addEventListener('click', () => {
    sidebar.classList.contains("hidebar")? sidebar.classList.remove("hidebar"): sidebar.classList.add("hidebar");
    console.log("click");
})