// Mobile Navbar Toggle

const menuToggle = document.querySelector('.menu-toggle');

const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {

    navLinks.classList.toggle('active');

});


// Smooth Scrolling

document.querySelectorAll('a').forEach(link => {

    link.addEventListener('click', function(e) {

        e.preventDefault();

        const target = this.getAttribute('href');

        // Skip if href is #
        if(target === "#") return;

        document.querySelector(target).scrollIntoView({
            behavior: 'smooth'
        });

    });

});


// Hero Button Click

const heroButton = document.querySelector('.hero-text button');

heroButton.addEventListener('click', () => {

    alert("Welcome to CodeBoost!");

});


// Feature Card Hover Animation

const cards = document.querySelectorAll('.feature-card');

cards.forEach(card => {

    card.addEventListener('mouseenter', () => {

        card.style.transform = "translateY(-10px)";
        card.style.transition = "0.3s";

    });

    card.addEventListener('mouseleave', () => {

        card.style.transform = "translateY(0)";

    });

});