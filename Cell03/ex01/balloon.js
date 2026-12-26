const MIN_SIZE = 200;
const MAX_SIZE = 420;
const COLORS = ["red", "green", "blue"];

document.addEventListener("DOMContentLoaded", () => {
  const balloon = document.getElementById("balloon");
  let size = MIN_SIZE;
  let colorIndex = 0;

  function render() {
    balloon.style.width = `${size}px`;
    balloon.style.height = `${size}px`;
    balloon.style.backgroundColor = COLORS[colorIndex];
  }

  balloon.addEventListener("click", () => {
    size += 10;
    colorIndex = (colorIndex + 1) % COLORS.length;

    if (size > MAX_SIZE) {
      size = MIN_SIZE;
      colorIndex = 0;
    }

    render();
  });

  balloon.addEventListener("mouseleave", () => {
    size = Math.max(MIN_SIZE, size - 5);
    colorIndex = (colorIndex - 1 + COLORS.length) % COLORS.length;
    render();
  });

  render();
});
