"use strict";


/*
    ========================================
    Accessible Portfolio JavaScript
    ========================================
*/


/* ========================================
   UPDATE FOOTER YEAR
======================================== */

const yearElement =
    document.getElementById("year");

if (yearElement) {

    yearElement.textContent =
        new Date().getFullYear();

}


/* ========================================
   CONTACT FORM
======================================== */

const contactForm =
    document.getElementById("contact-form");

const formStatus =
    document.getElementById("form-status");


if (contactForm) {

    contactForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            /*
                Use native browser validation.
            */

            if (!contactForm.checkValidity()) {

                contactForm.reportValidity();

                return;

            }


            /*
                Display accessible status message.
            */

            if (formStatus) {

                formStatus.textContent =
                    "Thank you! Your message has been submitted successfully.";

            }


            /*
                Reset the form after submission.
            */

            contactForm.reset();

        }
    );

}