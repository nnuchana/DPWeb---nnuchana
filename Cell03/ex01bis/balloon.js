const MIN_SIZE = 200;
const MAX_SIZE = 420;
const COLORS = ["red", "green", "blue"];

$(function () {
  const $balloon = $("#balloon");
  let size = MIN_SIZE;
  let colorIndex = 0;

  function render() {
    $balloon.css({
      width: `${size}px`,
      height: `${size}px`,
      "background-color": COLORS[colorIndex]
    });
  }

  $balloon.on("click", function () {
    size += 10;
    colorIndex = (colorIndex + 1) % COLORS.length;

    if (size > MAX_SIZE) {
      size = MIN_SIZE;
      colorIndex = 0;
    }

    render();
  });

  $balloon.on("mouseleave", function () {
    size = Math.max(MIN_SIZE, size - 5);
    colorIndex = (colorIndex - 1 + COLORS.length) % COLORS.length;
    render();
  });

  render();
});
