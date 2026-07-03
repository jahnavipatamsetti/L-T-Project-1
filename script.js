$(document).ready(function(){

    $(".submenu-item").click(function(){
        alert($(this).text() + " selected!");
    });

    $("#contactForm").submit(function(e){
        e.preventDefault();
        alert("Message Submitted!");
    });

    $(".action-btn").click(function(){
    alert("Button clicked!");
});

});