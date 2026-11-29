
// Get the display from HTML
let display = document.getElementById("display");

// Get all number buttons
let numbers = document.querySelectorAll(".number");

// Get all operator buttons
let operators = document.querySelectorAll(".operator");

// Get the clear button
let clear = document.getElementById("clear");

// Get the equal button
let equal = document.getElementById("equal");

// Get the decimal button
let decimal = document.getElementById("decimal");

// Get the delete button
let deleteBtn = document.getElementById("delete");

// Variables to store numbers and operator
let firstNumber = "";
let secondNumber = "";
let operator = "";

// When we click a number
numbers.forEach(function(button) {

    button.addEventListener("click", function() {

        // If no operator is selected
        if (operator === "") {

            firstNumber = firstNumber + button.dataset.value;

            display.innerText = firstNumber;

        } else {

            secondNumber = secondNumber + button.dataset.value;

            display.innerText = secondNumber;

        }

    });

});


// When we click an operator
operators.forEach(function(button) {

    button.addEventListener("click", function() {

        operator = button.dataset.value;

    });

});


// When we click the equal button
equal.addEventListener("click", function() {

    let result = 0;

    let num1 = Number(firstNumber);
    let num2 = Number(secondNumber);

    if (operator === "+") {

        result = num1 + num2;

    } else if (operator === "-") {

        result = num1 - num2;

    } else if (operator === "*") {

        result = num1 * num2;

    } else if (operator === "/") {

        if (num2 === 0) {
            display.innerText = "Cannot divide by 0";
            return;
        }

        result = num1 / num2;

    }

    display.innerText = result;

    // Prepare for another calculation
    firstNumber = result.toString();
    secondNumber = "";
    operator = "";

});


// When we click the clear button
clear.addEventListener("click", function() {

    firstNumber = "";
    secondNumber = "";
    operator = "";

    display.innerText = "0";

});


// When we click the delete button
deleteBtn.addEventListener("click", function() {

    if (operator === "") {

        firstNumber = firstNumber.slice(0, -1);

        display.innerText = firstNumber || "0";

    } else {

        secondNumber = secondNumber.slice(0, -1);

        display.innerText = secondNumber || "0";

    }

});


// When we click the decimal button
decimal.addEventListener("click", function() {

    if (operator === "") {

        if (!firstNumber.includes(".")) {

            firstNumber = firstNumber + ".";

            display.innerText = firstNumber;

        }

    } else {

        if (!secondNumber.includes(".")) {

            secondNumber = secondNumber + ".";

            display.innerText = secondNumber;

        }

    }

});

