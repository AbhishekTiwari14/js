const form = document.querySelector('form');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const height = parseInt(document.querySelector('#height').value);
    const weight = parseInt(document.querySelector('#weight').value);
    
    const result = document.querySelector('#results');
    const ans = (weight/ ((height*height) / 10000)).toFixed();
    let outcome = "";
    if (ans < 18.6) outcome="underweight";
    else if(ans < 24.9) outcome = "Healthy";
    else outcome = "Overweight";
    result.innerHTML = `<span> ${ans} : ${outcome}</span>`;
})