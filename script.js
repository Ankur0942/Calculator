//DOM Selectors
const display = document.getElementById('display');
const clearButton = document.querySelector('.clear');
const numButtons = document.querySelectorAll('.num');
const opButtons = document.querySelectorAll('.op');
const equalButton = document.querySelector('.equals');

//Global Variables
let firstNum = "";
let secondNum = "";
let operator = "";

//Operate()
function operate(a, b, op) {
    a = Math.floor(a);
    b = Math.floor(b);

    switch (op) {
        case "+":
            return a + b;
        case "-":
            return a - b;
        case "/":
            if (b === 0) return "Error";
            return a / b;
        case "*":
            return a * b;
    }
}

//Display
// function updateDisplay() {
//     display.textContent = ""; 
// }


//Functions for EventListeners
function numberSelection(e) {
    let target = e.target.dataset.num;

    let equalButtonClicked = function() {
        firstNum != "";
        secondNum != "";
        operator != "";
    };
 
    if (firstNum === "" && secondNum === "" && operator ==="") {
        firstNum += target;
        console.log(target);

        display.textContent = target;
    }
    else if (operator !== "") {
        secondNum += target;
        console.log(target);

        display.textContent += target;
    }
    else if (equalButtonClicked){
        firstNum = "";
        secondNum = "";
        operator = "";

        display.textContent = "";
    }
    // else { don't proceed }
}

function operatorSelection(e) {
    let target = e.target.dataset.op;
        operator = target;
        console.log(target);

        display.textContent += target;
    
    // else { don't proceed }
}

function calculate() {
    let result = operate(firstNum, secondNum, operator);
    console.log(result);

    firstNum = result;
    secondNum = "";
    operator = "";

    display.textContent = result;

}


//Event Listeners for each buttons
clearButton.addEventListener('click', () => {
        firstNum = "";
        secondNum = "";
        operator = "";

        display.textContent = "";
    });

numButtons.forEach(button => {
    button.addEventListener('click', numberSelection)
});

opButtons.forEach(button => {
    button.addEventListener('click', operatorSelection)
});

equalButton.addEventListener('click', calculate);