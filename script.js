// Simple JavaScript for mobile menu and testimonial slider
document.addEventListener('DOMContentLoaded', function () {
    // Mobile menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.querySelector('.nav-links');

    menuToggle.addEventListener('click', function () {
        navLinks.classList.toggle('active');
    });

    // Header scroll effect
    window.addEventListener('scroll', function () {
        const header = document.getElementById('header');
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Testimonial slider
    const dots = document.querySelectorAll('.slider-dot');
    const slider = document.querySelector('.testimonial-slider');

    dots.forEach(dot => {
        dot.addEventListener('click', function () {
            const slideIndex = this.getAttribute('data-slide');
            slider.style.transform = `translateX(-${slideIndex * 33.333}%)`;

            dots.forEach(d => d.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Auto-rotate testimonials
    let currentSlide = 0;
    setInterval(() => {
        currentSlide = (currentSlide + 1) % 3;
        slider.style.transform = `translateX(-${currentSlide * 33.333}%)`;

        dots.forEach(d => d.classList.remove('active'));
        dots[currentSlide].classList.add('active');
    }, 5000);

    // Fade in elements on scroll
    const fadeElements = document.querySelectorAll('.fade-in');

    const fadeInOnScroll = function () {
        fadeElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;

            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', fadeInOnScroll);
    fadeInOnScroll(); // Initial check
});