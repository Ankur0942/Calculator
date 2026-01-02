## Approach
- Multiple Event Listeners, instead of Event Delegation I used multiple event listeners for buttons.
- Created different functions for, different event listeners and code readability.
- Global variables amd a Flag for easier Reference inside functions.

## PseudoCode

1. Create a Basic HTML Structure containing:
    - Create a display for the for the numbers, operators, result to show,
    - Buttons for numbers and operators with a data attribute(`data-` for easier reference while building a logic),
    - Add a clear Button for "All Clear".

2. Store the HTML elements using DOM selectors.

3. Create a function to operate() functions like add, subtract, multiply, divide.
    - Should take an operator and two numbers

4. Create variables to store the display (numbers, operator).

5. Create functions for eventListeners
    - One is to handle numbers,
    - One is to handle operators,
    - One is to calculate when the user presses `=` (should call operate() based on the operator selected),
    - One to update display (so when calling `operate()` -> `updateDisplay`),
    - One for AC.

6. Add evenListeners

7. Gotchas
    - Calculate single pair of numbers at a time.
    - round answers with long decimals (So that the display don't overflow).
    - Pressing `=` before entering all the numbers and operator can cause problems.
    - Pressing `clear` should wipe out the existing data.
    - Display "error" when a number is divided by 0.
    - Make sure the calculator only runs when : 2 numbers and an operator, are there.
    - Pressing a digit should clear the result and start new calculation (instead of appending the digit to the existing result).

## Click <a href="https://ankur0942.github.io/Calculator/">HERE<a> for live demo