// Show a message when the contact form is submitted.
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {
    // Stop the page from refreshing when the form is submitted.
    event.preventDefault();

    const studentName = document.getElementById("name").value;
    alert("Thank you, " + studentName + ". Your message is ready!");

    contactForm.reset();
});
