function calculate() {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);
    let operator = document.getElementById("operator").value;

    let random = Math.random();
    let result;
    let expression;

    
    document.getElementById("clickSound").play();

    if (random < 0.1) {
       
        if (operator === "+") result = a - b;
        else if (operator === "-") result = a + b;
        else if (operator === "*") result = a / b;
        else if (operator === "/") result = a ** b;

        expression = `⚠️ Faulty: ${a} ${operator} ${b} = ${result}`;
    } else {
        // ✅ Correct
        if (operator === "+") result = a + b;
        else if (operator === "-") result = a - b;
        else if (operator === "*") result = a * b;
        else if (operator === "/") result = a / b;

        expression = `${a} ${operator} ${b} = ${result}`;
    }

    let resultText = document.getElementById("result");
    resultText.innerText = "Result: " + result;

    
    resultText.classList.add("flash");
    setTimeout(() => {
        resultText.classList.remove("flash");
    }, 300);

    
    let historyList = document.getElementById("history");
    let li = document.createElement("li");
    li.innerText = expression;
    historyList.prepend(li);
}