//DOM Selectors
const display = document.getElementById('display');
const clearButton = document.querySelector('.clear');
const deleteButton = document.querySelector('.delete');
const numButtons = document.querySelectorAll('.num');
const opButtons = document.querySelectorAll('.op');
const equalButton = document.querySelector('.equals');

//Global Variables
let firstNum = "";
let secondNum = "";
let operator = "";
let justCalculated = false; //"tracks" when to reset number

//Operate()
function operate(a, b, op) {
    a = Number(a);
    b = Number(b);

    switch (op) {
        case "+":
            return a + b;
        case "-":
            return a - b;
        case "/":
            if (b === 0) return "Error";
            return Math.round((a / b) * 100000) / 100000;
        case "*":
            return a * b;
        default:
            return "Error";
    }
}

//Display
function updateDisplay(value) {
    display.textContent = value;
}


//Functions for EventListeners
function numberSelection(e) {
    const num = e.target.dataset.num;

    //Start Fresh
    if (justCalculated) {
        firstNum = "";
        secondNum = ""
        operator = "";
        justCalculated = false;
    }
    //Update first and second num
    if (operator === "") {
        firstNum += num;
        updateDisplay(firstNum);
    } else {
        secondNum += num;
        updateDisplay(secondNum);
    }
}

function operatorSelection(e) {
    const op = e.target.dataset.op;

    //if everything is not null, then calculate it first
    if (firstNum !== "" && operator !== "" && secondNum !== "") {
        const result = operate(firstNum, secondNum, operator);
        updateDisplay(result);

        firstNum = result.toString();
        secondNum = "";
    }
    //only set operator if we have firstNum
    if (firstNum !== "") {
        operator = op;
        justCalculated = false;
        updateDisplay(operator);
    }
}

function calculate() {
    //Only calculate if we have everything
    if (firstNum === "" || secondNum === "" || operator === "") {
        return;
    }

    const result = operate(firstNum, secondNum, operator)
    updateDisplay(result);
    //Prepare for next calculation
    firstNum = result.toString();
    secondNum = "";
    operator = "";
    justCalculated = true;
}


function clear() {
    firstNum = "";
    secondNum = "";
    operator = "";
    justCalculated = false;
    updateDisplay("0");
}

function deleteLastDigit() {
    if (operator === "" && firstNum !== ""){
        firstNum = firstNum.slice(0, -1);
        updateDisplay(firstNum || "0");
    } else if (operator !== "" && secondNum !== ""){ 
        secondNum = secondNum.slice(0, -1);
        updateDisplay(secondNum || "0");
    }
}
//Event Listeners for each buttons
clearButton.addEventListener('click', clear);

deleteButton.addEventListener('click', deleteLastDigit)

numButtons.forEach(button => {
    button.addEventListener('click', numberSelection)
});

opButtons.forEach(button => {
    button.addEventListener('click', operatorSelection)
});

equalButton.addEventListener('click', calculate);