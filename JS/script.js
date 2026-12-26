
// ==============================
// PORTFOLIO WEBSITE JAVASCRIPT
// ==============================


// 1. HIGHLIGHT ACTIVE NAVIGATION LINK

const currentPage = window.location.pathname.split("/").pop();

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(link => {

    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
        link.classList.add("active");
    } else {
        link.classList.remove("active");
    }

});


// 2. WELCOME MESSAGE IN CONSOLE

console.log("Welcome to my portfolio website!");


// 3. CONTACT FORM VALIDATION

const contactForm = document.querySelector(".contact-form form");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name === "" || email === "" || message === "") {

            alert("Please fill in all required fields.");

            return;
        }

        alert("Thank you, " + name + "! Your form is ready.");

        contactForm.reset();

    });

}


// 4. AUTOMATIC FOOTER YEAR

const footer = document.querySelector(".footer p");

if (footer) {

    footer.innerHTML = 
        "© " + new Date().getFullYear() +
        " Khalasi Diya. All Rights Reserved.";

}
