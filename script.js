let memory = 0;

function appendValue(value) {
    document.getElementById("display").value += value;
}

function clearDisplay() {
    document.getElementById("display").value = "";
}

function calculate() {

    let expression = document.getElementById("display").value;

    try {

        expression = expression.replace(/sqrt\(/g, "Math.sqrt(");
        expression = expression.replace(/sin\(/g, "Math.sin(");
        expression = expression.replace(/cos\(/g, "Math.cos(");
        expression = expression.replace(/tan\(/g, "Math.tan(");
        expression = expression.replace(/log\(/g, "Math.log10(");

        let result = eval(expression);

        addHistory(
            document.getElementById("display").value + " = " + result
        );

        document.getElementById("display").value = result;

    } catch {
        document.getElementById("display").value = "Error";
    }
}

function addHistory(item) {

    let li = document.createElement("li");
    li.innerText = item;

    document.getElementById("history").prepend(li);
}

function memoryClear() {
    memory = 0;
}

function memoryRecall() {
    document.getElementById("display").value = memory;
}

function memoryAdd() {
    memory += Number(document.getElementById("display").value);
}

function memorySubtract() {
    memory -= Number(document.getElementById("display").value);
}

/* Dark / Light Mode */

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    if (document.body.style.background === "white") {

        document.body.style.background =
            "linear-gradient(135deg,#0f2027,#203a43,#2c5364)";

        document.body.style.color = "white";

        themeBtn.innerText = "🌙 Dark Mode";

    } else {

        document.body.style.background = "white";
        document.body.style.color = "black";

        themeBtn.innerText = "☀️ Light Mode";
    }

});

/* Keyboard Support */

document.addEventListener("keydown", function (event) {

    if (event.key >= '0' && event.key <= '9') {
        appendValue(event.key);
    }

    if (['+', '-', '*', '/', '.'].includes(event.key)) {
        appendValue(event.key);
    }

    if (event.key === "Enter") {
        calculate();
    }

    if (event.key === "Backspace") {
        let display = document.getElementById("display");
        display.value = display.value.slice(0, -1);
    }

});