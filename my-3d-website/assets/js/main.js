document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Three.js Scene
    const scene = new HeroScene();

    // 2. Initialize Custom Cursor
    const cursor = new CustomCursor();

    // 3. Initialize Animations (GSAP)
    const animations = new Animations();

    // 4. Contact Form Simulated Logic
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;

            // Simple visual feedback
            submitBtn.textContent = 'SENDING...';
            submitBtn.disabled = true;

            setTimeout(() => {
                submitBtn.textContent = 'MESSAGE SENT!';
                contactForm.reset();

                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }

    // 5. Smooth Scroll for all internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    console.log('--- FUTURE VISION Initialized ---');
});
