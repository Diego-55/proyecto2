const display = document.getElementById("display");

function appendNumber(num) {
  display.value += num;
}

function appendOperator(op) {
  const lastChar = display.value.slice(-1);
  if ("+-*/".includes(lastChar)) return;
  display.value += op;
}

function appendDot() {
  const parts = display.value.split(/[\+\-\*\/]/);
  const last = parts[parts.length - 1];
  if (!last.includes(".")) display.value += ".";
}

function clearDisplay() {
  display.value = "";
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {

    let expression = display.value.replace(/×/g, "*").replace(/÷/g, "/");

    let result = eval(expression);
    display.value = result % 1 === 0 ? result : result.toFixed(4).replace(/\.?0+$/, '');
  } catch {
    display.value = "Error";
  }
}
