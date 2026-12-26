function getRandomHexColor() {
  const value = Math.floor(Math.random() * 0x1000000);
  return "#" + value.toString(16).padStart(6, "0");
}

$(function () {
  $("#color-btn").on("click", function () {
    $("body").css("background-color", getRandomHexColor());
  });
});
