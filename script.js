let stack = [""];

document.querySelectorAll(".btn").forEach((button) => {
    button.addEventListener("click", (event) => {
        let currentNum = stack[stack.length - 1];
        const num = event.currentTarget.textContent;
        if(num == '.') {
            if(currentNum.includes('.')) {
                return;
            }
        }
        if(num == '.' && currentNum == '') {
            currentNum = '0';
        }
        let result = currentNum + num;
        document.getElementById("display").value = result;
        stack[stack.length - 1] = result;
        console.log(stack);
    })
})

document.querySelector(".btn-clear").addEventListener("click", () => {
    document.getElementById("display").value = "";
    stack[stack.length - 1] = "";
    console.log(stack);
})

document.querySelector(".btn-clear-all").addEventListener("click", () => {
    document.getElementById("display").value = "";
    stack = [""];
    console.log(stack);
})

document.querySelectorAll(".btn-operator").forEach((button) => button.addEventListener("click", (event) => {
    let operator = event.currentTarget.textContent;
    if(operator == "/" || operator == "*" || operator == "-" || operator == "+") {
        if(stack.length == 1){
            stack.push(operator);
            stack.push("");
            document.getElementById("display").value = "";
        }
        else {
            let num2 = stack.pop();
            let op = stack.pop();
            let num1 = stack.pop();
            if(op == "+") {
                stack.push(String(parseFloat(num1) + parseFloat(num2)));
            }
            else if(op == "-") {
                stack.push(String(parseFloat(num1) - parseFloat(num2)));
            }
            else if(op == "*") {
                stack.push(String(parseFloat(num1) * parseFloat(num2)));
            }
            else if(op == "/") {
                stack.push(String(parseFloat(num1) / parseFloat(num2)));
            }
            document.getElementById("display").value = stack[stack.length - 1];
            stack.push(operator);
            stack.push("");
        }
    }
    else if(operator == "%") {
        let num = stack.pop();
        stack.push(String(parseFloat(num) / 100));
        document.getElementById("display").value = stack[stack.length - 1];
    }
    else if(operator == "√") {
        let num = stack.pop();
        stack.push(String(Math.sqrt(parseFloat(num))));
        document.getElementById("display").value = stack[stack.length - 1];
    }
    console.log(stack);
}))

document.querySelector(".btn-equals").addEventListener("click", () => {
    if(stack.length < 3) {
        console.log(stack);
        return;
    }
    let num2 = stack.pop();
    let op = stack.pop();
    let num1 = stack.pop();
    if(op == "+") {
        stack.push(String(parseFloat(num1) + parseFloat(num2)));
    }
    else if(op == "-") {
        stack.push(String(parseFloat(num1) - parseFloat(num2)));
    }
    else if(op == "*") {
        stack.push(String(parseFloat(num1) * parseFloat(num2)));
    }
    else if(op == "/") {
        stack.push(String(parseFloat(num1) / parseFloat(num2)));
    }
    document.getElementById("display").value = stack[stack.length - 1];
    console.log(stack);
})