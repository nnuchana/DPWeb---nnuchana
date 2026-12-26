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

$(function () {
  $("#calc-form").on("submit", function (event) {
    event.preventDefault();

    const leftRaw = $("#left").val();
    const rightRaw = $("#right").val();
    const op = $("#op").val();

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

  setInterval(function () {
    alert("Please, use me...");
  }, 30000);
});
