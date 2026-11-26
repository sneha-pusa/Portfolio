
const menuIcon = document.getElementById("menu-icon");
const navLinks = document.getElementById("nav-links");

menuIcon.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuIcon.setAttribute("aria-expanded", isOpen);
});

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuIcon.setAttribute("aria-expanded", "false");
    });
});

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        formStatus.textContent = "Please fill in all fields.";
        formStatus.style.color = "#DC2626";
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        formStatus.textContent = "Please enter a valid email address.";
        formStatus.style.color = "#DC2626";
        return;
    }

    formStatus.textContent =
        "Thank you! Your form was submitted successfully (Demo only).";

    formStatus.style.color = "#15803D";

    contactForm.reset();
});

document.getElementById("current-year").textContent =
    new Date().getFullYear();
