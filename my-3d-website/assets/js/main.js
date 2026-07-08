document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize 3D Scene
    const scene = new HeroScene();

    // 2. Initialize Animations (GSAP)
    const animations = new Animations();

    // 3. Initialize Custom Cursor
    const cursor = new CustomCursor();

    // 4. Contact Form Simulation
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.textContent;

            btn.textContent = 'SENDING...';
            btn.disabled = true;

            // Simulated API Delay
            setTimeout(() => {
                btn.textContent = 'MESSAGE SENT!';
                btn.style.background = 'linear-gradient(135deg, #059669, #10b981)';
                contactForm.reset();

                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.style.background = '';
                    btn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }

    // 5. Mobile Menu Toggle (Simplified)
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            document.querySelector('.nav-links').classList.toggle('active');
            mobileBtn.classList.toggle('open');
        });
    }

    // 6. Smooth Scroll for Nav Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                document.querySelector('.nav-links').classList.remove('active');
                if (mobileBtn) mobileBtn.classList.remove('open');
            }
        });
    });

    console.log('--- Future Vision Platform Initialized ---');
});
