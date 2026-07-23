// ON Service Website JavaScript

console.log("JavaScript Loaded Successfully!");

// Mobile Menu
const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
        navLinks.classList.toggle("open");
    });
}

// Highlight Current Page
const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll(".nav-links a").forEach(link => {
    if (link.getAttribute("href") === currentPage) {
        link.classList.add("active");
    }
});

// Contact Form
const form = document.getElementById("contact-form");

if (form) {
    form.addEventListener("submit", function () {
        alert("Thank you! Your message has been submitted successfully.");
    });
}