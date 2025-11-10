let count = 0;

let counter = document.getElementById('currCount');

let buttons = document.querySelectorAll('.btns');

buttons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
        
        let classes = e.currentTarget.classList;
         if(classes.contains("decrease")){
          count--;
        }
        else if(classes.contains("increase")){
            count++;
        }
        else{
            count = 0
        }
        counter.textContent = count;
    })
})