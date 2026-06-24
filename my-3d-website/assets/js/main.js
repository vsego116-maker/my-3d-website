document.addEventListener('DOMContentLoaded', () => {
    // Initialize 3D Scene
    if (typeof HeroScene !== 'undefined') {
        new HeroScene();
    }

    // Initialize Animations
    if (typeof Animations !== 'undefined') {
        new Animations();
    }

    // Initialize Custom Cursor
    if (typeof CustomCursor !== 'undefined') {
        new CustomCursor();
    }

    // Form Handling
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
            }, 1500);
        });
    }

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                window.scrollTo({
                    top: target.offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    console.log('Future Vision website initialized successfully.');
});
