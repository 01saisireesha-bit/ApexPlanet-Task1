// Button Alert
function showMessage() {
    alert("Thank you for visiting my portfolio website!");
}

// Smooth Scroll
document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", function(e) {

        e.preventDefault();

        document.querySelector(this.getAttribute("href"))
        .scrollIntoView({
            behavior: "smooth"
        });

    });

});
