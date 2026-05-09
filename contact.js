// contact.js – form validation and submission feedback

document.addEventListener('DOMContentLoaded', function () {

    var contactForm = document.getElementById('contactForm');
    var contactMsg = document.getElementById('contactMsg');

    if (contactForm) {
        contactForm.addEventListener('submit', function (event) {
            // Stop the form from actually submitting (no backend)
            event.preventDefault();

            // Get the form fields
            var name = document.getElementById('name').value.trim();
            var email = document.getElementById('email').value.trim();
            var subject = document.getElementById('subject').value;
            var message = document.getElementById('message').value.trim();

            // Clear any previous message
            contactMsg.textContent = '';
            contactMsg.className = 'form-message';

            // Simple validation
            if (!name || !email || !message) {
                contactMsg.textContent = 'Please fill in all required fields.';
                contactMsg.className = 'form-message form-error';
                return;
            }

            // Basic email check (contains @ and .)
            if (email.indexOf('@') === -1 || email.indexOf('.') === -1) {
                contactMsg.textContent = 'Please enter a valid email address.';
                contactMsg.className = 'form-message form-error';
                return;
            }

            // Success! Show message, reset form
            contactMsg.textContent = 'Thank you, ' + name + '! We will get back to you soon. 🐾';
            contactMsg.className = 'form-message form-success';
            contactForm.reset();

            // Hide success message after 6 seconds
            setTimeout(function () {
                contactMsg.textContent = '';
                contactMsg.className = 'form-message';
            }, 6000);
        });
    }

});