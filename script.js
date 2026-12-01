

// Select the button
let button = document.getElementById("greetBtn");

// Select the message paragraph
let message = document.getElementById("message");

// Add click event
button.addEventListener("click", function() {

    message.innerHTML =
        "Hello! Welcome to Roshini's Portfolio 💜";

});

let topBtn = document.getElementById("topBtn");

// Show button when scrolling
window.onscroll = function() {

    if (window.scrollY > 200) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

};

// Scroll to homepage
topBtn.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

