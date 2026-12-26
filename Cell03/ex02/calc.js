function isNonNegativeInt(value) {
  return /^\d+$/.test(value.trim());
}

function calculate(left, op, right) {
  switch (op) {
    case "+":
      return left + right;
    case "-":
      return left - right;
    case "*":
      return left * right;
    case "/":
      return right === 0 ? null : left / right;
    case "%":
      return right === 0 ? null : left % right;
    default:
      return null;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("calc-form");
  const leftInput = document.getElementById("left");
  const opSelect = document.getElementById("op");
  const rightInput = document.getElementById("right");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const leftRaw = leftInput.value;
    const rightRaw = rightInput.value;
    const op = opSelect.value;

    if (!isNonNegativeInt(leftRaw) || !isNonNegativeInt(rightRaw)) {
      alert("Error :(");
      return;
    }

    const left = Number(leftRaw);
    const right = Number(rightRaw);

    if ((op === "/" || op === "%") && right === 0) {
      alert("It's over 9000!");
      return;
    }

    const result = calculate(left, op, right);
    console.log(result);
    alert(result);
  });

  setInterval(() => {
    alert("Please, use me...");
  }, 30000);
});
