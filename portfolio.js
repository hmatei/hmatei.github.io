//Waits until the HTML page has fully loaded.
document.addEventListener("DOMContentLoaded", function() {
    
    //Selects contact form.
    const contactForm = document.getElementById("contactForm");

    //Selects the confirmation message paragraph.
    const formMessage = document.getElementById("formMessage");

    //Selects the back to top button.
    const backToTopButton = document.getElementById("backToTop");

    //Runs when the contact form is submitted.
    contactForm.addEventListener("submit", function (event) {
        
        //Prevents the page from refreshing.
        event.preventDefault();

        //Gets the name entered in the form.
        const visitorName = document.getElementById("name").value.trim();

        //Displays a confirmation message.
        const message = document.getElementById("formMessage");
        message.style.display = "block";
        message.innerHTML = "<strong>Thank you, " + visitorName + "! </strong> <br><br>Your message has been received.<br> We will get back to you as soon as possible.";

        //Clears the form.
        contactForm.reset();
    });

    //Runs whenever the user scrolls.
    window.addEventListener("scroll", function () {
        //Shows the button after scrolling 300 pixels down.
        if (window.scrollY > 300) {
            backToTopButton.style.display = "block";
        } else {
            backToTopButton.style.display = "none";
        }
    });

    //Returns the user to the top of the webpage.
    backToTopButton.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
});    