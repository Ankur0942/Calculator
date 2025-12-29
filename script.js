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
    a = Number(a);
    b = Number(b);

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
function updateDisplay(e) {
    display.textContent = e; //don't forget to handle += !
}


//Functions for EventListeners
function numberSelection(e) {
    let target = e.target;
    if (firstNum === "" && secondNum === "" && operator) {
        firstNum += target.dataset.num;
        console.log(target.dataset.num);
    }
    if ((operator !== "" && firstNum !== "") || (firstNum !== "")) {
        secondNum += target.dataset.num;
        console.log(target.dataset.num);
    }
    // else { don't proceed }

}

function operatorSelection(e) {
    let target = e.target;
    if ((firstNum === result) || (firstNum !== "")) {
        operator = target.dataset.op;
        console.log(target.dataset.op);
    }
    // else { don't proceed }

}

function calculate() {
    let result = operate(firstNum, secondNum, operator);
    console.log(result);

    firstNum = result;
    secondNum = "";
    operator = "";

}


//Event Listeners for each buttons
// clearButton.forEach(button => {
//     button.addEventListener('click', () => {})
// })

numButtons.forEach(button => {
    button.addEventListener('click', numberSelection)
});

opButtons.forEach(button => {
    button.addEventListener('click', operatorSelection)
});

equalButton.addEventListener('click', calculate);




