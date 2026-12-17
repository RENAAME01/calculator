const display = document.getElementById('display');
const buttons = document.querySelector('.buttons');

buttons.addEventListener('click', (e) => {
    if (e.target.tagName !== 'BUTTON') return;

    const value = e.target.textContent;

    if (value === 'C') {
        display.value = '';
    } else if (value === 'DEL') {
        display.value = display.value.slice(0, -1);
    } else if (value === '=') {
        try {
            if (display.value.trim() !== '') {
                display.value = eval(display.value);
            }
        } catch {
            display.value = 'Error';
        }
    } else {
        if (display.value === 'Error') {
            display.value = '';
        }
        display.value += value;
    }
});
