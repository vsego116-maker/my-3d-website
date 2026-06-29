gsap.registerPlugin(ScrollTrigger);

class Animations {
    constructor() {
        this.init();
    }

    init() {
        this.splitText('.reveal-text');
        this.heroAnimations();
        this.navbarAnimations();
        this.scrollTriggerAnimations();
    }

    splitText(selector) {
        const elements = document.querySelectorAll(selector);
        elements.forEach(el => {
            const text = el.innerText;
            const words = text.split(' ');
            el.innerHTML = '';

            words.forEach(word => {
                const wordSpan = document.createElement('span');
                wordSpan.style.whiteSpace = 'nowrap';
                wordSpan.style.display = 'inline-block';

                [...word].forEach(char => {
                    const charSpan = document.createElement('span');
                    charSpan.innerText = char;
                    charSpan.className = 'char';
                    charSpan.style.display = 'inline-block';
                    wordSpan.appendChild(charSpan);
                });

                el.appendChild(wordSpan);
                el.appendChild(document.createTextNode('\u00A0')); // Add space
            });
        });
    }

    heroAnimations() {
        const tl = gsap.timeline();

        tl.from('.char', {
            y: 100,
            opacity: 0,
            duration: 1,
            ease: "power4.out",
            stagger: 0.03
        })
        .from('.reveal-subtext', {
            y: 30,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        }, "-=0.6")
        .from('.hero-btns .btn', {
            y: 20,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "power3.out"
        }, "-=0.4")
        .from('.scroll-down', {
            opacity: 0,
            duration: 1
        }, "-=0.2");
    }

    navbarAnimations() {
        const navbar = document.getElementById('navbar');

        ScrollTrigger.create({
            start: 'top -80',
            onUpdate: (self) => {
                if (self.direction === 1) {
                    navbar.classList.add('scrolled');
                } else if (self.scroll() < 80) {
                    navbar.classList.remove('scrolled');
                }
            }
        });
    }

    scrollTriggerAnimations() {
        // About Cards
        gsap.to('#about .glass-card', {
            scrollTrigger: {
                trigger: '#about',
                start: 'top 70%',
            },
            y: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.2,
            ease: "power3.out"
        });

        // Projects
        gsap.to('#projects .project-card', {
            scrollTrigger: {
                trigger: '#projects',
                start: 'top 70%',
            },
            scale: 1,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: "back.out(1.4)"
        });

        // Contact Box
        gsap.to('#contact .contact-box', {
            scrollTrigger: {
                trigger: '#contact',
                start: 'top 70%',
            },
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out"
        });
    }
}

window.Animations = Animations;
