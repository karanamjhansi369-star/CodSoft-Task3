let screen = document.getElementById('screen');
function addToScreen(value) {
    if (screen.value === '0') {
         screen.value = value;
    } else {
        screen.value = screen.value + value;
     }
}
    function calculate() {
    try {
        let expression = screen.value;
            expression = expression.replace('÷', '/');
            expression = expression.replace('×', '*');
            let result = eval(expression);
            screen.value = result;
    } catch(error) {
        screen.value = 'Error';
    }
}
function clearScreen() {
    screen.value = '0';
}
