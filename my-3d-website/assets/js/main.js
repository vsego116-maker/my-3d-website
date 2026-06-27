document.addEventListener('DOMContentLoaded', () => {
    // Initialize 3D Scene
    const scene = new HeroScene();

    // Initialize Animations
    const animations = new Animations();

    // Initialize Custom Cursor
    const cursor = new CustomCursor();

    // Contact Form Handling
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.textContent;

            btn.textContent = 'SENDING...';
            btn.disabled = true;

            // Simulate API interaction
            setTimeout(() => {
                btn.textContent = 'MESSAGE SENT!';
                contactForm.reset();

                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.disabled = false;
                }, 3000);
            }, 1800);
        });
    }

    // Smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === "#") return;

            const target = document.querySelector(targetId);
            if (target) {
                window.scrollTo({
                    top: target.offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Mobile Menu Toggle (Basic)
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    if (mobileBtn && navLinks) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileBtn.classList.toggle('open');
        });
    }

    console.log('%c FUTURE VISION %c v1.0 initialized ', 'background: #7c3aed; color: #fff; font-weight: bold;', 'background: #06b6d4; color: #fff;');
});
