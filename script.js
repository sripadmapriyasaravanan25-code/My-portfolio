
// ===== SCROLL REVEAL ANIMATION =====

const revealElements = document.querySelectorAll(
    '.section, .hero-card, .skill-card, .project-card, .cert-card, .internship-card'
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    element.classList.add('reveal');
    observer.observe(element);
});


// ===== ACTIVE NAVIGATION LINK =====

const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {

    let currentSection = '';

    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove('active');

        if (link.getAttribute('href') === '#' + currentSection) {
            link.classList.add('active');
        }
    });

});


// ===== AUTOMATIC FOOTER YEAR =====

const footer = document.querySelector('footer p');

if (footer) {
    footer.textContent =
        '© ' + new Date().getFullYear() +
        ' Sri Padma Priya T S. All Rights Reserved.';
}
