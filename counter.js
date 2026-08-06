let countEl = document.getElementById('count');
let incrementBtn = document.getElementById('increment');
let decrementBtn = document.getElementById('decrement');
let resetBtn = document.getElementById('reset');
let count = 0;

incrementBtn.addEventListener('click', () => {
   count++;
   countEl.textContent = count;
   countEl.style.color = count > 0 ? 'green' : count < 0 ? 'red' : 'black';
});

decrementBtn.addEventListener('click', () => {
   ;
   if (count > 0) {
    count--;
    countEl.textContent = count;
    countEl.style.color = count === 0 ? 'black' : 'red';
   }
   else {
    resetBtn.click();
   }
});

resetBtn.addEventListener('click', () => {
   count = 0;
   countEl.textContent = count;
   countEl.style.color = 'black';
});