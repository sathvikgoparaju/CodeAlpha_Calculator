const display = document.getElementById("display");

let expression = "";

// Add numbers
function appendNumber(number) {
    if (expression === "Error") {
        expression = "";
    }

    if (expression === "0" && number !== "00") {
        expression = number;
    } else if (expression !== "0" || number !== "00") {
        expression += number;
    }

    updateDisplay();
}

// Add operators
function appendOperator(operator) {
    if (expression === "Error") {
        expression = "";
    }

    if (expression === "" && operator !== "-") {
        return;
    }

    if (/[+\-*/%]$/.test(expression)) {
        expression = expression.slice(0, -1);
    }

    expression += operator;
    updateDisplay();
}

// Add decimal
function appendDecimal() {
    const parts = expression.split(/[+\-*/%]/);
    const currentNumber = parts[parts.length - 1];

    if (!currentNumber.includes(".")) {
        expression += ".";
        updateDisplay();
    }
}

// Update display
function updateDisplay() {
    display.value = expression || "0";
}

// Clear screen
function clearDisplay() {
    expression = "";
    updateDisplay();
}

// Delete last character
function deleteNumber() {
    expression = expression.slice(0, -1);
    updateDisplay();
}

// Calculate result
function calculate() {
    try {
        if (!expression || !/^[0-9+\-*/%.]+$/.test(expression)) {
            return;
        }

        if (/[+\-*/%.]$/.test(expression)) {
            return;
        }

        let result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid calculation");
        }

        expression = String(
            Number(result.toFixed(10))
        );

        updateDisplay();

    } catch {
        expression = "Error";
        updateDisplay();
    }
}

// Keyboard support
document.addEventListener("keydown", function(event) {

    const key = event.key;

    if (key >= "0" && key <= "9") {
        appendNumber(key);
    }

    else if (["+", "-", "*", "/", "%"].includes(key)) {
        appendOperator(key);
    }

    else if (key === ".") {
        appendDecimal();
    }

    else if (key === "Enter" || key === "=") {
        calculate();
    }

    else if (key === "Backspace") {
        deleteNumber();
    }

    else if (key === "Escape") {
        clearDisplay();
    }

});