const addTask = document.querySelector('.addTask');
const tasks = document.querySelector('.tasks')
const popup = document.querySelector('.popup')
const closePopup = document.querySelector('.closePopup')
const wrapper = document.querySelector('.wrapper')
const insertTaskButton = document.querySelector('.insertTaskButton')
const newTask = document.querySelector('#newTask')



insertTaskButton.addEventListener('click', () => {
    const userInput = newTask.value;
    const timestamp = Date.now();
    tasks.innerHTML+= `<div class="task" data-timestamp="${timestamp}">
    <div class="taskData">
        ${userInput}
    </div>
    <div class="removeTask" data-timestamp="${timestamp}">X</div>
    </div>`
    popup.style.display = "none";
    wrapper.style.display = "block";
    newTask.value = ''; 
})

addTask.addEventListener('click', () => {
    popup.style.display = "block";
    wrapper.style.display = "none";
})

closePopup.addEventListener('click',() => {
    popup.style.display = "none";
    wrapper.style.display = "block";
})

tasks.addEventListener('click', (e) => {
    if(e.target.classList.contains('removeTask')){
        const timestamp = e.target.getAttribute('data-timestamp');
        
        const selectedTask = document.querySelector(`.task [data-timestamp ="${timestamp}"]`);
        selectedTask.parentElement.remove();
    }
})

