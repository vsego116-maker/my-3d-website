gsap.registerPlugin(ScrollTrigger);

class Animations {
    constructor() {
        this.init();
    }

    init() {
        this.splitAllText();
        this.heroAnimations();
        this.navbarAnimations();
        this.scrollAnimations();
    }

    splitText(element) {
        if (!element) return;
        const text = element.textContent;
        element.innerHTML = '';

        // Split into words first to prevent wrapping issues
        const words = text.split(' ');
        words.forEach((word, wordIdx) => {
            const wordSpan = document.createElement('span');
            wordSpan.className = 'word';

            // Split word into characters
            [...word].forEach(char => {
                const charSpan = document.createElement('span');
                charSpan.className = 'char';
                charSpan.textContent = char;
                wordSpan.appendChild(charSpan);
            });

            element.appendChild(wordSpan);

            // Add space after word if not the last one
            if (wordIdx < words.length - 1) {
                const space = document.createElement('span');
                space.className = 'char';
                space.innerHTML = '&nbsp;';
                element.appendChild(space);
            }
        });
    }

    splitAllText() {
        const revealElements = document.querySelectorAll('.reveal-text');
        revealElements.forEach(el => this.splitText(el));
    }

    heroAnimations() {
        const tl = gsap.timeline();

        tl.to(".char", {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "expo.out",
            stagger: 0.02
        })
        .from(".reveal-text-sub", {
            y: 30,
            opacity: 0,
            duration: 1.2,
            ease: "power3.out"
        }, "-=0.6")
        .from(".hero-btns .btn", {
            y: 30,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            stagger: 0.2
        }, "-=0.8")
        .from(".scroll-indicator", {
            opacity: 0,
            y: -20,
            duration: 1,
            ease: "power2.out"
        }, "-=0.5");
    }

    navbarAnimations() {
        const nav = document.querySelector("#navbar");

        ScrollTrigger.create({
            start: "top -100",
            onUpdate: (self) => {
                if (self.direction === 1) {
                    nav.classList.add("scrolled");
                } else if (self.scroll() < 100) {
                    nav.classList.remove("scrolled");
                }
            }
        });
    }

    scrollAnimations() {
        // About Section
        gsap.to("#about .about-card", {
            scrollTrigger: {
                trigger: "#about",
                start: "top 75%",
            },
            y: 0,
            opacity: 1,
            duration: 1.2,
            stagger: 0.2,
            ease: "power4.out"
        });

        // Projects Section
        gsap.to("#projects .project-card", {
            scrollTrigger: {
                trigger: "#projects",
                start: "top 75%",
            },
            scale: 1,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: "back.out(1.4)"
        });

        // Contact Section
        gsap.to("#contact .contact-container", {
            scrollTrigger: {
                trigger: "#contact",
                start: "top 75%",
            },
            y: 0,
            opacity: 1,
            duration: 1.5,
            ease: "power4.out"
        });
    }
}

window.Animations = Animations;
