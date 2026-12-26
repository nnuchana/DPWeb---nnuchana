function getRandomHexColor() {
  const value = Math.floor(Math.random() * 0x1000000);
  return "#" + value.toString(16).padStart(6, "0");
}

document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("color-btn");
  button.addEventListener("click", () => {
    document.body.style.backgroundColor = getRandomHexColor();
  });
});
