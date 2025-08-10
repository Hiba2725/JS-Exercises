const out = document.getElementById('output');
const timeLabel = document.getElementById('timeLabel');

function show(text) {
    const now = new Date();
    const ts = now.toLocaleTimeString();
    timeLabel.textContent = ts;
    // animate content change
    out.style.opacity = 0;
    setTimeout(() => {
        out.textContent = text;
        out.style.opacity = 1;
    }, 120);
}

function safePrompt(msg) {
    const v = prompt(msg);
    if (v === null) throw new Error('user-cancel');
    return v.trim();
}

// Task functions with basic validation & friendly messages:

function task1() {
    try {
        const a = parseFloat(safePrompt("Enter first number:"));
        const b = parseFloat(safePrompt("Enter second number:"));
        if (isNaN(a) || isNaN(b)) return show("Error: please enter valid numbers.");
        show(`Sum of ${a} and ${b} = ${a + b}`);
    } catch (e) { if (e.message !== 'user-cancel') console.error(e); }
}

function task2() {
    try {
        const a = parseFloat(safePrompt("Enter number 1:"));
        const b = parseFloat(safePrompt("Enter number 2:"));
        const c = parseFloat(safePrompt("Enter number 3:"));
        if (isNaN(a) || isNaN(b) || isNaN(c)) return show("Error: all three must be numbers.");
        show(`${a} + ${b} + ${c} = ${a + b + c}`);
    } catch (e) { }
}

function task3() {
    try {
        const a = parseFloat(safePrompt("Enter first number:"));
        const b = parseFloat(safePrompt("Enter second number:"));
        if (isNaN(a) || isNaN(b)) { alert("Error: invalid numbers"); show("Task 3 aborted"); return; }
        alert(`Sum is: ${a + b}`);
        show(`Alert displayed → ${a} + ${b} = ${a + b}`);
    } catch (e) { }
}

function task4() {
    try {
        const a = parseFloat(safePrompt("Enter first number:"));
        const b = parseFloat(safePrompt("Enter second number:"));
        if (isNaN(a) || isNaN(b)) return show("Error: invalid input.");
        const sum = a + b;
        const diff = a - b;
        const prod = a * b;
        const quot = (b === 0) ? 'Error: Division by zero' : (a / b);
        show(`Sum: ${sum}\nDifference: ${diff}\nProduct: ${prod}\nQuotient: ${quot}`);
    } catch (e) { }
}

function task5() {
    try {
        const name = safePrompt("Enter your name:");
        if (!name) return show("Error: name required.");
        const a = parseFloat(safePrompt("Enter first number:"));
        const b = parseFloat(safePrompt("Enter second number:"));
        if (isNaN(a) || isNaN(b)) return show("Error: numbers invalid.");
        show(`Hello ${name}, the sum of ${a} and ${b} is ${a + b}`);
    } catch (e) { }
}

function task6() {
    try {
        const a = parseInt(safePrompt("Enter first integer:"));
        const b = parseInt(safePrompt("Enter second integer:"));
        if (isNaN(a) || isNaN(b)) return show("Error: enter valid integers.");
        console.log("Integer Sum:", a + b);
        show(`Integer Sum logged to console: ${a + b}`);
    } catch (e) { }
}

function task7() {
    try {
        const v1 = safePrompt("Enter first value:");
        const v2 = safePrompt("Enter second value:");
        if (v1 === "" || v2 === "") return show("Error: empty input.");
        if (isNaN(Number(v1)) || isNaN(Number(v2))) return show("Error: Both inputs must be numbers.");
        show(`${v1} + ${v2} = ${Number(v1) + Number(v2)}`);
    } catch (e) { }
}

function task8() {
    try {
        const n = parseFloat(safePrompt("Enter a number:"));
        if (isNaN(n)) return show("Error: invalid number.");
        show(`${n} + 10 = ${n + 10}`);
    } catch (e) { }
}

function task9() {
    try {
        const a = parseFloat(safePrompt("Enter first number:"));
        const b = parseFloat(safePrompt("Enter second number:"));
        if (isNaN(a) || isNaN(b)) return show("Error: invalid numbers.");
        const sum = a + b;
        const parity = (Math.round(sum) % 2 === 0) ? 'Even' : 'Odd';
        show(`Sum = ${sum} (rounded ${Math.round(sum)}) → ${parity}`);
    } catch (e) { }
}

function task10() {
    try {
        const a = parseFloat(safePrompt("Enter first number:"));
        const b = parseFloat(safePrompt("Enter second number:"));
        if (isNaN(a) || isNaN(b)) return show("Error: invalid numbers.");
        const op = safePrompt("Enter operator (+, -, *, /):");
        let res;
        if (op === '+') res = a + b;
        else if (op === '-') res = a - b;
        else if (op === '*') res = a * b;
        else if (op === '/') res = (b === 0) ? 'Error: Division by zero' : (a / b);
        else return show("Invalid operator. Use +, -, * or /");
        show(`${a} ${op} ${b} = ${res}`);
    } catch (e) { }
}

function clearOutput() {
    timeLabel.textContent = 'Cleared';
    out.textContent = 'Results cleared. Click any task to begin.';
}