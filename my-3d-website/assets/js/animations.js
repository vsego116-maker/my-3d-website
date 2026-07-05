gsap.registerPlugin(ScrollTrigger);

class Animations {
    constructor() {
        this.init();
    }

    init() {
        this.splitText(".reveal-text");
        this.splitText(".reveal-text-sub");

        this.heroAnimations();
        this.navbarAnimations();
        this.scrollAnimations();
    }

    splitText(selector) {
        const elements = document.querySelectorAll(selector);
        elements.forEach(el => {
            const text = el.textContent;
            el.innerHTML = '';
            el.style.opacity = 1;

            // Split by words first to prevent wrapping issues
            const words = text.split(' ');
            words.forEach((word, wordIdx) => {
                const wordSpan = document.createElement('span');
                wordSpan.className = 'word';

                // Split word into characters
                [...word].forEach(char => {
                    const charSpan = document.createElement('span');
                    charSpan.className = 'char';
                    charSpan.textContent = char;
                    // Inherit text fill color for gradient text visibility
                    charSpan.style.webkitTextFillColor = 'inherit';
                    wordSpan.appendChild(charSpan);
                });

                el.appendChild(wordSpan);

                // Add space after word if not the last one
                if (wordIdx < words.length - 1) {
                    const space = document.createTextNode('\u00A0');
                    el.appendChild(space);
                }
            });
        });
    }

    heroAnimations() {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        tl.from(".reveal-text .char", {
            y: 100,
            opacity: 0,
            duration: 1,
            stagger: 0.02
        })
        .from(".reveal-text-sub .char", {
            y: 20,
            opacity: 0,
            duration: 0.8,
            stagger: 0.005
        }, "-=0.6")
        .from(".hero-btns", {
            y: 30,
            opacity: 0,
            duration: 1
        }, "-=0.8")
        .from(".scroll-indicator", {
            opacity: 0,
            y: -20,
            duration: 1
        }, "-=0.5");
    }

    navbarAnimations() {
        const nav = document.querySelector("#navbar");

        ScrollTrigger.create({
            start: "top -80",
            onUpdate: (self) => {
                if (self.direction === 1) {
                    nav.classList.add("scrolled");
                } else if (self.scroll() < 80) {
                    nav.classList.remove("scrolled");
                }
            }
        });
    }

    scrollAnimations() {
        // About Section Cards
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

        // Project Cards
        gsap.to(".project-card", {
            scrollTrigger: {
                trigger: "#projects",
                start: "top 70%",
            },
            scale: 1,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: "back.out(1.4)"
        });

        // Contact Card
        gsap.to(".contact-card", {
            scrollTrigger: {
                trigger: "#contact",
                start: "top 70%",
            },
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out"
        });
    }
}

window.Animations = Animations;
