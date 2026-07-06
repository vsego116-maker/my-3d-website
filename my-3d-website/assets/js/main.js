document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize 3D Scene
    let scene;
    if (window.HeroScene) {
        scene = new HeroScene();
    }

    // 2. Initialize Animations
    let animations;
    if (window.Animations) {
        animations = new Animations();
    }

    // 3. Initialize Custom Cursor
    let cursor;
    if (window.CustomCursor) {
        cursor = new CustomCursor();
    }

    // 4. Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    // Create mobile overlay dynamically
    const mobileOverlay = document.createElement('div');
    mobileOverlay.className = 'mobile-nav-overlay';
    const mobileLinksContainer = document.createElement('div');
    mobileLinksContainer.className = 'mobile-nav-links';

    // Copy nav links to mobile overlay
    document.querySelectorAll('.nav-links a').forEach(link => {
        const mobileLink = link.cloneNode(true);
        mobileLink.addEventListener('click', () => {
            toggleMobileMenu();
        });
        mobileLinksContainer.appendChild(mobileLink);
    });

    mobileOverlay.appendChild(mobileLinksContainer);
    document.body.appendChild(mobileOverlay);

    function toggleMobileMenu() {
        mobileMenuBtn.classList.toggle('active');
        mobileOverlay.classList.toggle('active');
        document.body.style.overflow = mobileOverlay.classList.contains('active') ? 'hidden' : 'auto';
    }

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }

    // 5. Form Handling
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.textContent;

            btn.textContent = 'SENDING...';
            btn.disabled = true;

            // Simulate API call
            setTimeout(() => {
                btn.textContent = 'MESSAGE SENT!';
                btn.style.background = 'linear-gradient(135deg, #06b6d4, #7c3aed)';
                contactForm.reset();

                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.disabled = false;
                    btn.style.background = '';
                }, 3000);
            }, 1500);
        });
    }

    // 6. Smooth scroll for all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                const navHeight = document.querySelector('#navbar').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - (navHeight / 2);

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    console.log('Future Vision website initialized successfully.');
});
