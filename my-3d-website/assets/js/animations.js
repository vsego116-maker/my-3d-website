class SiteAnimations {
    constructor() {
        gsap.registerPlugin(ScrollTrigger);
        this.init();
    }

    init() {
        this.heroAnimation();
        this.navbarAnimation();
        this.sectionReveals();
        this.projectHoverEffects();
    }

    heroAnimation() {
        const title = document.querySelector('#hero-title');
        const subtext = document.querySelector('#hero-subtext');
        const cta = document.querySelector('.hero-cta');

        // Split text into characters for staggered animation
        if (title) {
            const text = title.textContent;
            title.innerHTML = '';
            text.split('').forEach(char => {
                const span = document.createElement('span');
                span.textContent = char === ' ' ? '\u00A0' : char;
                span.className = 'char';
                title.appendChild(span);
            });

            gsap.to('.char', {
                translateY: 0,
                stagger: 0.05,
                duration: 1,
                ease: 'power4.out',
                delay: 0.5
            });
        }

        if (subtext) {
            gsap.from(subtext, {
                opacity: 0,
                y: 20,
                duration: 1,
                delay: 1.2,
                ease: 'power3.out'
            });
        }

        if (cta) {
            gsap.from(cta, {
                opacity: 0,
                y: 20,
                duration: 1,
                delay: 1.4,
                ease: 'power3.out'
            });
        }
    }

    navbarAnimation() {
        const nav = document.querySelector('#main-nav');

        ScrollTrigger.create({
            start: 'top -80',
            onUpdate: (self) => {
                if (self.direction === 1) {
                    nav.classList.add('scrolled');
                } else {
                    if (self.scroll() < 80) {
                        nav.classList.remove('scrolled');
                    }
                }
            }
        });
    }

    sectionReveals() {
        // About Section Cards
        gsap.from('#about .glass-card', {
            scrollTrigger: {
                trigger: '#about',
                start: 'top 80%',
            },
            opacity: 0,
            y: 40,
            duration: 1,
            stagger: 0.2,
            ease: 'power3.out'
        });

        // Project Items
        gsap.from('.project-item', {
            scrollTrigger: {
                trigger: '#projects',
                start: 'top 80%',
            },
            opacity: 0,
            scale: 0.8,
            duration: 0.8,
            stagger: 0.1,
            ease: 'back.out(1.7)'
        });

        // Contact Form
        gsap.from('.contact-form-wrapper', {
            scrollTrigger: {
                trigger: '#contact',
                start: 'top 80%',
            },
            opacity: 0,
            y: 50,
            duration: 1,
            ease: 'power3.out'
        });
    }

    projectHoverEffects() {
        const projects = document.querySelectorAll('.project-item');
        projects.forEach(project => {
            project.addEventListener('mouseenter', () => {
                gsap.to(project.querySelector('.project-overlay'), {
                    opacity: 1,
                    duration: 0.3
                });
            });
            project.addEventListener('mouseleave', () => {
                gsap.to(project.querySelector('.project-overlay'), {
                    opacity: 0,
                    duration: 0.3
                });
            });
        });
    }
}

window.SiteAnimations = SiteAnimations;
