document.getElementById("contactForm").addEventListener("submit", function(e) {

    e.preventDefault();

    document.getElementById("formStatus").textContent = "Thanks for contacting!";

    this.reset();

});

