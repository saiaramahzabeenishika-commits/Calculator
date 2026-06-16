const display = document.getElementById("display");

// Add numbers/operators
function appendValue(value) {
    display.value += value;
}

// Clear display
function clearDisplay() {
    display.value = "";
}

// Delete last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculate without eval()
function calculate() {
    try {
        let expression = display.value;

        let operator;
        if (expression.includes("+")) operator = "+";
        else if (expression.includes("-")) operator = "-";
        else if (expression.includes("*")) operator = "*";
        else if (expression.includes("/")) operator = "/";
        else return;

        let parts = expression.split(operator);

        let num1 = parseFloat(parts[0]);
        let num2 = parseFloat(parts[1]);

        let result;

        switch (operator) {
            case "+":
                result = num1 + num2;
                break;
            case "-":
                result = num1 - num2;
                break;
            case "*":
                result = num1 * num2;
                break;
            case "/":
                result = num2 !== 0 ? num1 / num2 : "Cannot divide by 0";
                break;
        }

        display.value = result;
    } catch {
        display.value = "Error";
    }
}

// Live date & time
function updateDateTime() {
    const now = new Date();

    document.getElementById("datetime").textContent =
        `${now.toLocaleDateString()} | ${now.toLocaleTimeString()}`;
}

updateDateTime();
setInterval(updateDateTime, 1000);