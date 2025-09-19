let display = document.getElementById('display');
let currentInput = '0';
let operator = '';
let firstOperand = '';
let waitingForOperand = false;

function updateDisplay() {
    display.textContent = currentInput;
}

function appendToDisplay(value) {
    if (waitingForOperand) {
        currentInput = value;
        waitingForOperand = false;
    } else {
        if (currentInput === '0') {
            currentInput = value;
        } else {
            currentInput += value;
        }
    }
    updateDisplay();
}

function clearAll() {
    currentInput = '0';
    operator = '';
    firstOperand = '';
    waitingForOperand = false;
    updateDisplay();
}

function clearEntry() {
    currentInput = '0';
    updateDisplay();
}

function calculate() {
    if (operator && firstOperand !== '' && !waitingForOperand) {
        let result;
        const first = parseFloat(firstOperand);
        const second = parseFloat(currentInput);

        switch (operator) {
            case '+':
                result = first + second;
                break;
            case '-':
                result = first - second;
                break;
            case '*':
                result = first * second;
                break;
            case '/':
                if (second === 0) {
                    alert('Cannot divide by zero');
                    return;
                }
                result = first / second;
                break;
            default:
                return;
        }

        currentInput = result.toString();
        operator = '';
        firstOperand = '';
        waitingForOperand = false;
        updateDisplay();
    }
}

// Handle operator buttons
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.operator').forEach(button => {
        button.addEventListener('click', function() {
            const selectedOperator = this.textContent;
            
            if (operator && !waitingForOperand) {
                calculate();
            }
            
            firstOperand = currentInput;
            operator = selectedOperator === '×' ? '*' : selectedOperator;
            waitingForOperand = true;
        });
    });

    // Handle decimal point
    document.addEventListener('click', function(e) {
        if (e.target.textContent === '.') {
            if (currentInput.indexOf('.') === -1) {
                appendToDisplay('.');
            }
        }
    });

    // Keyboard support
    document.addEventListener('keydown', function(e) {
        if (e.key >= '0' && e.key <= '9') {
            appendToDisplay(e.key);
        } else if (e.key === '.') {
            if (currentInput.indexOf('.') === -1) {
                appendToDisplay('.');
            }
        } else if (e.key === '+' || e.key === '-') {
            const button = document.querySelector(button[onclick="appendToDisplay('${e.key}')"]);
            if (button) button.click();
        } else if (e.key === '*') {
            const button = document.querySelector('button[onclick="appendToDisplay(\'*\')"]');
            if (button) button.click();
        } else if (e.key === '/') {
            e.preventDefault();
            const button = document.querySelector('button[onclick="appendToDisplay(\'/\')"]');
            if (button) button.click();
        } else if (e.key === 'Enter' || e.key === '=') {
            calculate();
        } else if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') {
            clearAll();
        } else if (e.key === 'Backspace') {
            clearEntry();
        }
    });
});