document.addEventListener('DOMContentLoaded', () => {
    console.log('Initializing FUTURE VISION Experience...');

    // 1. Initialize 3D Scene
    const scene = new HeroScene();

    // 2. Initialize Custom Cursor
    const cursor = new CustomCursor();

    // 3. Initialize Animations (should be after scene and cursor)
    const animations = new Animations();

    // 4. Form Handling with Feedback
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.textContent;

            btn.textContent = 'SENDING...';
            btn.disabled = true;
            btn.style.opacity = '0.7';

            // Simulate API call for 1.5s
            setTimeout(() => {
                btn.textContent = 'SUCCESS!';
                btn.style.background = 'linear-gradient(135deg, #06b6d4, #22c55e)';
                contactForm.reset();

                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.style.background = '';
                    btn.style.opacity = '1';
                    btn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }

    // 5. Smooth Scroll for all internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const navHeight = document.querySelector('#navbar').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - (navHeight / 2);

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 6. Log completion
    console.log('FUTURE VISION fully initialized.');
});
