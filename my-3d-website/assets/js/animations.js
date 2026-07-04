gsap.registerPlugin(ScrollTrigger);

class Animations {
    constructor() {
        this.init();
    }

    init() {
        this.splitText();
        this.initHero();
        this.initNavbar();
        this.initScrollAnimations();
    }

    splitText() {
        const revealElements = document.querySelectorAll('.reveal-text');
        revealElements.forEach(el => {
            const text = el.innerText;
            const words = text.split(' ');
            el.innerHTML = '';

            words.forEach((word, wordIdx) => {
                const wordSpan = document.createElement('span');
                wordSpan.className = 'word';

                // Spread operator to handle emoji or special chars if any
                [...word].forEach(char => {
                    const charSpan = document.createElement('span');
                    charSpan.className = 'char';
                    charSpan.innerText = char;
                    wordSpan.appendChild(charSpan);
                });

                el.appendChild(wordSpan);

                // Add space between words (using non-breaking space for layout consistency)
                if (wordIdx < words.length - 1) {
                    const space = document.createTextNode('\u00A0');
                    el.appendChild(space);
                }
            });
        });
    }

    initHero() {
        const tl = gsap.timeline();

        tl.from(".char", {
            y: 100,
            opacity: 0,
            duration: 1.2,
            stagger: 0.03,
            ease: "power4.out",
            delay: 0.5
        })
        .from(".reveal-text-sub", {
            y: 30,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        }, "-=0.8")
        .from(".hero-btns .btn", {
            y: 20,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "power3.out"
        }, "-=0.6")
        .from(".nav-links li", {
            y: -20,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power2.out"
        }, "-=1")
        .from(".scroll-indicator", {
            opacity: 0,
            duration: 1
        }, "-=0.5");
    }

    initNavbar() {
        const nav = document.getElementById('navbar');

        ScrollTrigger.create({
            start: "top -80",
            onUpdate: (self) => {
                if (self.direction === 1) {
                    nav.classList.add('scrolled');
                } else if (self.scroll() < 80) {
                    nav.classList.remove('scrolled');
                }
            }
        });
    }

    initScrollAnimations() {
        // About Cards
        gsap.to(".about-card", {
            scrollTrigger: {
                trigger: "#about",
                start: "top 70%",
            },
            y: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.2,
            ease: "power3.out"
        });

        // Project Grid Items
        gsap.to(".project-card", {
            scrollTrigger: {
                trigger: "#projects",
                start: "top 65%",
            },
            scale: 1,
            opacity: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: "back.out(1.4)"
        });

        // Contact Form
        gsap.to(".contact-container", {
            scrollTrigger: {
                trigger: "#contact",
                start: "top 75%",
            },
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out"
        });
    }
}

window.Animations = Animations;
