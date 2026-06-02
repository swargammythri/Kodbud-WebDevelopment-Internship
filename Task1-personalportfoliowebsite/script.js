// Smooth Scroll for Navigation Links

document.querySelectorAll('nav a').forEach(link => {

    link.addEventListener('click', function(e) {

        e.preventDefault();

        const targetId = this.getAttribute('href');

        const targetSection = document.querySelector(targetId);

        targetSection.scrollIntoView({
            behavior: 'smooth'
        });

    });

});


// Contact Form Validation

const form = document.querySelector('form');

form.addEventListener('submit', function(e) {

    e.preventDefault();

    const name = document.querySelector('input[type="text"]').value.trim();

    const email = document.querySelector('input[type="email"]').value.trim();

    const message = document.querySelector('textarea').value.trim();

    if(name === "" || email === "" || message === "") {

        alert("Please fill all fields.");

        return;
    }

    // Email Validation
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if(!email.match(emailPattern)) {

        alert("Please enter a valid email.");

        return;
    }

    alert("Message sent successfully!");

    form.reset();

});


// Resume Button Click

const resumeBtn = document.querySelector('.hero-text button');

resumeBtn.addEventListener('click', function() {

    alert("Resume download feature coming soon!");

});