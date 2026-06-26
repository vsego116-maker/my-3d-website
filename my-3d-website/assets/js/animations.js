gsap.registerPlugin(ScrollTrigger);

class Animations {
    constructor() {
        this.init();
    }

    init() {
        this.splitText();
        this.heroAnimations();
        this.navbarAnimations();
        this.scrollAnimations();
    }

    /**
     * Splits text into words and then characters to facilitate staggered animations.
     * Uses white-space: nowrap on words to prevent awkward wrapping.
     */
    splitText() {
        const revealElements = document.querySelectorAll('.reveal-text');

        revealElements.forEach(el => {
            const text = el.textContent;
            const words = text.split(' ');
            el.textContent = '';

            words.forEach((word, index) => {
                const wordSpan = document.createElement('span');
                wordSpan.style.whiteSpace = 'nowrap';
                wordSpan.style.display = 'inline-block';

                // Characters within word
                [...word].forEach(char => {
                    const charSpan = document.createElement('span');
                    charSpan.textContent = char;
                    charSpan.className = 'char';
                    wordSpan.appendChild(charSpan);
                });

                el.appendChild(wordSpan);

                // Add space after word if not the last one
                if (index < words.length - 1) {
                    const space = document.createTextNode('\u00A0'); // Non-breaking space
                    el.appendChild(space);
                }
            });
        });
    }

    heroAnimations() {
        const tl = gsap.timeline();

        // Reveal character by character
        tl.from(".reveal-text .char", {
            y: 100,
            opacity: 0,
            duration: 1,
            ease: "power4.out",
            stagger: 0.03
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
            stagger: 0.15
        }, "-=0.5")
        .from(".scroll-indicator", {
            opacity: 0,
            duration: 1
        }, "-=0.4");
    }

    navbarAnimations() {
        const nav = document.querySelector("#navbar");

        ScrollTrigger.create({
            start: "top -80",
            onUpdate: (self) => {
                if (self.direction === 1) {
                    // Scrolling down
                    nav.classList.add("scrolled");
                } else if (self.scroll() < 80) {
                    // Back at top
                    nav.classList.remove("scrolled");
                }
            }
        });
    }

    scrollAnimations() {
        // About Section Cards
        gsap.to("#about .about-card", {
            scrollTrigger: {
                trigger: "#about",
                start: "top 75%",
            },
            y: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.2,
            ease: "power3.out"
        });

        // Projects Section Cards - scale from 0.8 as per directive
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
            duration: 1.2,
            ease: "power3.out"
        });
    }
}

window.Animations = Animations;
