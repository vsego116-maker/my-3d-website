document.addEventListener('DOMContentLoaded', () => {
    // Initialize Components
    const scene = new HeroScene();
    const animations = new Animations();
    const cursor = new CustomCursor();

    // Form Submission Handling
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;

            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;

            // Simulate form submission
            setTimeout(() => {
                submitBtn.textContent = 'Message Sent!';
                submitBtn.style.background = 'var(--cyan)';
                contactForm.reset();

                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.background = '';
                }, 3000);
            }, 1500);
        });
    }

    // Refresh ScrollTrigger on resize to ensure animations trigger correctly
    window.addEventListener('resize', () => {
        ScrollTrigger.refresh();
    });

    console.log('FUTURE VISION initialization complete.');
});
