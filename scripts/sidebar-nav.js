
$("#button-hamburger").click(function() {
    if ($("#sidebar").hasClass("hidden")) {
        $("#sidebar").removeClass("hidden");
    } else {
        $("#sidebar").addClass("hidden");
    }
    $("#button-hamburger").addClass("hidden");
    $("#button-close").removeClass("hidden");
})

$("#button-close").click(function() {
    $("#button-close").addClass("hidden");
    $("#sidebar").addClass("hidden");
    $("#button-hamburger").removeClass("hidden");
})
