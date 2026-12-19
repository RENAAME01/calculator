const display = document.getElementById('display');
const buttons = document.querySelector('.buttons');

function calculate(expression) {
    const match = expression.match(/^(-?\d*\.?\d+)([+\-*/%])(-?\d*\.?\d+)$/);
    if (!match) return 'Error';

    const num1 = Number(match[1]);
    const operator = match[2];
    const num2 = Number(match[3]);

    if (operator === '+') return num1 + num2;
    if (operator === '-') return num1 - num2;
    if (operator === '*') return num1 * num2;
    if (operator === '/') return num2 === 0 ? 'Error' : num1 / num2;
    if (operator === '%') return num1 % num2;
}

buttons.addEventListener('click', (e) => {
    if (e.target.tagName !== 'BUTTON') return;

    const value = e.target.textContent;

    if (value === 'C') {
        display.value = '';
    } else if (value === 'DEL') {
        display.value = display.value.slice(0, -1);
    } else if (value === '=') {
        if (display.value.trim() !== '') {
            display.value = calculate(display.value);
        }
    } else {
        if (display.value === 'Error') {
            display.value = '';
        }
        display.value += value;
    }
});
