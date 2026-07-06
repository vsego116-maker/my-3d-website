gsap.registerPlugin(ScrollTrigger);

class Animations {
    constructor() {
        this.init();
    }

    init() {
        this.splitText(".reveal-text");
        this.heroAnimations();
        this.navbarAnimations();
        this.scrollAnimations();
    }

    splitText(selector) {
        const elements = document.querySelectorAll(selector);
        elements.forEach(el => {
            const text = el.textContent;
            el.innerHTML = '';

            // Split into words first to prevent awkward wrapping
            const words = text.split(' ');
            words.forEach((word, index) => {
                const wordSpan = document.createElement('span');
                wordSpan.style.display = 'inline-block';
                wordSpan.style.whiteSpace = 'nowrap';

                // Then split word into characters
                [...word].forEach(char => {
                    const span = document.createElement('span');
                    span.textContent = char;
                    span.className = 'char';
                    wordSpan.appendChild(span);
                });

                el.appendChild(wordSpan);

                // Add space after word if not the last one
                if (index < words.length - 1) {
                    el.appendChild(document.createTextNode('\u00A0'));
                }
            });
        });
    }

    heroAnimations() {
        const tl = gsap.timeline();

        tl.to(".char", {
            y: 0,
            duration: 1,
            stagger: 0.05,
            ease: "power4.out",
            delay: 0.5
        })
        .from(".reveal-text-sub", {
            y: 30,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        }, "-=0.5")
        .from(".hero-btns .btn", {
            y: 20,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.2
        }, "-=0.7")
        .from(".scroll-indicator", {
            opacity: 0,
            y: -20,
            duration: 1,
            ease: "power3.out"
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
        gsap.to("#about .about-card", {
            scrollTrigger: {
                trigger: "#about",
                start: "top 70%",
            },
            y: 0,
            opacity: 1,
            duration: 1.2,
            stagger: 0.2,
            ease: "power3.out"
        });

        // Projects Section Grid Items
        gsap.to("#projects .project-card", {
            scrollTrigger: {
                trigger: "#projects",
                start: "top 70%",
            },
            scale: 1,
            opacity: 1,
            duration: 1,
            stagger: 0.15,
            ease: "elastic.out(1, 0.8)"
        });

        // Contact Section Form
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

        // Parallax effect for section headers
        document.querySelectorAll(".section-header").forEach(header => {
            gsap.from(header, {
                scrollTrigger: {
                    trigger: header,
                    start: "top 90%",
                    toggleActions: "play none none none"
                },
                y: 50,
                opacity: 0,
                duration: 1,
                ease: "power3.out"
            });
        });
    }
}

// Global exposure
window.Animations = Animations;
