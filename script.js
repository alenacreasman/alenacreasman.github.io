var savedTheme = localStorage.getItem("theme");
var currentYear = new Date().getFullYear();
$("#year").text(currentYear);
if (savedTheme === "dark") {
  $("html").attr("data-bs-theme", "dark");
  $("#dark-mode-toggle").text("☀️");
  $("#dark-mode-toggle").attr("aria-label", "Switch to light mode");
}
$("#subscribe-form").on("submit", function(event) {
  event.preventDefault();
  $("#subscribe-form").addClass("d-none");
  $("#thank-you").removeClass("d-none");
  $(".envelope-outline").attr("stroke", "green");
  $("#envelope").addClass("pop");
});

$("#dark-mode-toggle").on("click", function() {
  var currentTheme = $("html").attr("data-bs-theme");
  if (currentTheme === "dark"){
    $("html").attr("data-bs-theme", "light");
    $("#dark-mode-toggle").text("🌙");
    $("#dark-mode-toggle").attr("aria-label", "Switch to dark mode");
    localStorage.setItem("theme", "light");
  }
  else {
    $("html").attr("data-bs-theme", "dark");
    $("#dark-mode-toggle").text("☀️");
    $("#dark-mode-toggle").attr("aria-label", "Switch to light mode");
    localStorage.setItem("theme", "dark");
  }
});
