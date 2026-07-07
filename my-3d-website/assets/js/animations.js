gsap.registerPlugin(ScrollTrigger);

class Animations {
    constructor() {
        this.init();
    }

    init() {
        this.splitText();
        this.heroAnimations();
        this.scrollTriggerAnimations();
        this.navbarShrink();
    }

    splitText() {
        const elements = document.querySelectorAll('.reveal-text');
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
                    charSpan.classList.add('char');
                    charSpan.innerText = char;
                    charSpan.style.display = 'inline-block';
                    wordSpan.appendChild(charSpan);
                });

                el.appendChild(wordSpan);

                // Add space after word
                const space = document.createTextNode('\u00A0');
                el.appendChild(space);
            });
        });
    }

    heroAnimations() {
        const tl = gsap.timeline();

        tl.from(".char", {
            y: 100,
            opacity: 0,
            duration: 1,
            ease: "power4.out",
            stagger: 0.05
        })
        .from(".reveal-text-sub", {
            y: 30,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        }, "-=0.6")
        .from(".hero-btns .btn", {
            y: 20,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.2
        }, "-=0.8")
        .from(".scroll-indicator", {
            opacity: 0,
            y: -20,
            duration: 1
        }, "-=0.5");
    }

    scrollTriggerAnimations() {
        // About Cards
        gsap.to("#about .glass-card", {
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

        // Project Cards
        gsap.to("#projects .project-card", {
            scrollTrigger: {
                trigger: "#projects",
                start: "top 70%",
            },
            scale: 1,
            opacity: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: "back.out(1.2)"
        });

        // Contact Section
        gsap.to("#contact .contact-card", {
            scrollTrigger: {
                trigger: "#contact",
                start: "top 75%",
            },
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: "power4.out"
        });
    }

    navbarShrink() {
        const nav = document.getElementById('navbar');
        ScrollTrigger.create({
            start: "top -100",
            onUpdate: (self) => {
                if (self.direction === 1) {
                    nav.classList.add('scrolled');
                } else if (self.scroll() < 100) {
                    nav.classList.remove('scrolled');
                }
            }
        });
    }
}

window.Animations = Animations;
