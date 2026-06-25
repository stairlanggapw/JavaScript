const minusBtn = document.getElementById('minus');
const plusBtn = document.getElementById('plus');
const inputBtn = document.getElementById('input');

minusBtn.addEventListener('click', () => {
    inputBtn.stepDown();
});

plusBtn.addEventListener('click', () => {
    inputBtn.stepUp();
});