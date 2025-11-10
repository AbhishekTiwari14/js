let randomNumber = Math.floor(Math.random()*100 + 1);

const userInput = document.querySelector('#guessField'); 
const submit = document.querySelector('#subt'); 
const startOver = document.querySelector('.start-over'); 
const resultParas = document.querySelector('.resultParas'); 
const guesses = document.querySelector('.guesses'); 
const remaining = document.querySelector('.lastResult'); 
const lowOrHi = document.querySelector('.lowOrHi'); 

let count = 0;
let prevGuess = [];
let playGame = true;

if(playGame){
 submit.addEventListener('click', (e) => {
    e.preventDefault();
    const guess = parseInt(userInput.value);
    validateGuess(guess);
 })   
}

function validateGuess(guess) {
    if(isNaN(guess)){
        alert('Enter valid no.');
    }
    else if(guess<1 || guess>100){
        alert('Enter a no. in the range 1-100');
    }
    else{
        guessOutcome(guess);
        updateGuessData(guess);
    }
}

function updateGuessData(guess) {
    count++;
    prevGuess.push(guess);
    remaining.innerHTML = `${10 - count}`;
    guesses.innerHTML = prevGuess;
    if(count >= 10){
        displayMessage(`Oops! You exhausted all the attempts, ans was ${randomNumber}`);
        endGame();
    }
}

function guessOutcome(guess) {
    if(guess == randomNumber){
        displayMessage(`Yay! you got it right in ${count} attempts`);
        endGame();
    }
    else{
        if(guess < randomNumber){
            displayMessage('Guess Higher!!');
        }
        else{
            displayMessage('Guess Lower!!');
        }
    }
}

function displayMessage(message) {
    lowOrHi.innerHTML = message;
}

function endGame() {
    userInput.value = '';
    count = 0;
    prevGuess = [];
    playGame = false;
    submit.classList.add('display-none');
    startOver.classList.remove('display-none');
}

startOver.addEventListener('click', (e)=>{
    newGame();
})

function newGame() {
    submit.classList.remove('display-none');
    startOver.classList.add('display-none');
    randomNumber = Math.floor(Math.random()*100 + 1);
    playGame = true;
}
 