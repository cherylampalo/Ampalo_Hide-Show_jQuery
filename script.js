$(document).ready(function(){
  $(".profile-pic").on("mouseenter", function(){
    // fade out picture
    $(this).css({
      "opacity": "0",
      "margin-bottom": "0"
    });
    // shrink card height by reducing padding
    $(".card").css({
      "padding-top": "0px",
      "padding-bottom": "10px"
    });
  });

  $(".profile-pic").on("mouseleave", function(){
    // fade in picture
    $(this).css({
      "opacity": "1",
      "margin-bottom": "15px"
    });
    // restore card height
    $(".card").css({
      "padding-top": "20px",
      "padding-bottom": "20px"
    });
  });
});