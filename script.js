$("#subscribe-form").on("submit", function(event) {
  event.preventDefault();
  $("#subscribe-form").addClass("d-none");
  $("#thank-you").removeClass("d-none");
  $(".envelope-outline").attr("stroke", "green");
  $("#envelope").addClass("pop");
});
