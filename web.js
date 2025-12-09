$(document).ready(function () {
  console.log("jQuery connected ✔");

  $(".eyeR").on("click", function () {
    $(".red").fadeToggle(400);
    $(".redcctv").fadeToggle(400);
  });

  $(".eyeL").on("click", function () {
    $(".eye").fadeToggle(400);
  });

  $(".lip").on("click", function () {
    $(".mouse").fadeToggle(400);
  });

  $(".tie").on("click", function () {
    $(".city").fadeToggle(400);
    $(".cctv").fadeToggle(400);
  });

  $(".hands").on("click", function () {
    $(".xray").fadeToggle(400);
  });
});
