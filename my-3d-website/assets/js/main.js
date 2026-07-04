document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Three.js 3D Scene
    const scene = new HeroScene();

    // 2. Initialize GSAP Animations
    const animations = new Animations();

    // 3. Initialize Custom Cursor
    const cursor = new CustomCursor();

    // 4. Form Submission Handling
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button');
            const originalText = submitBtn.textContent;

            submitBtn.textContent = 'SENDING...';
            submitBtn.disabled = true;

            // Simulate API Call
            setTimeout(() => {
                submitBtn.textContent = 'MESSAGE SENT!';
                submitBtn.classList.add('success');
                contactForm.reset();

                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    submitBtn.classList.remove('success');
                }, 3000);
            }, 1800);
        });
    }

    // 5. Smooth Scroll for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetID = this.getAttribute('href');
            if (targetID === '#') return;

            const targetElement = document.querySelector(targetID);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 6. Mobile Menu Toggle logic
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            // Since we didn't specify a mobile menu design in depth,
            // we'll just toggle a simple class for now.
            // This can be expanded with GSAP for production.
            console.log('Mobile menu toggled');
        });
    }

    console.log('FUTURE VISION initialization complete.');
});
