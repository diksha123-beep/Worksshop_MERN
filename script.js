let display = document.getElementById("display");
let firstNumber = "";
let secondNumber = "";
let operator = "";
let isSecond = false;

function appendNumber(num) {
    if (!isSecond) {
        firstNumber += num;
        display.value = firstNumber;
    } else {
        secondNumber += num;
        display.value = secondNumber;
    }
}

function setOperator(op) {
    if (firstNumber === "") return;
    operator = op;
    isSecond = true;
}

function clearDisplay() {
    firstNumber = "";
    secondNumber = "";
    operator = "";
    isSecond = false;
    display.value = "";
}

function deleteLast() {
    if (!isSecond) {
        firstNumber = firstNumber.slice(0, -1);
        display.value = firstNumber;
    } else {
        secondNumber = secondNumber.slice(0, -1);
        display.value = secondNumber;
    }
}

function calculate() {
    let a = parseFloat(firstNumber);
    let b = parseFloat(secondNumber);
    let result = 0;

    switch (operator) {
        case '+':
            result = a + b;
            break;
        case '-':
            result = a - b;
            break;
        case '*':
            result = a * b;
            break;
        case '/':
            result = b !== 0 ? a / b : "Error";
            break;
        case '%':
            result = a % b;
            break;
        default:
            return;
    }

    display.value = result;
    firstNumber = result.toString();
    secondNumber = "";
    operator = "";
    isSecond = false;
}
