/**
 * GSAP Animations Logic
 * Handles scroll triggers, text reveals, and entry animations
 */
gsap.registerPlugin(ScrollTrigger);

class Animations {
    constructor() {
        this.init();
    }

    init() {
        this.splitTextIntoChars();
        this.heroAnimations();
        this.navbarAnimations();
        this.scrollTriggerAnimations();
    }

    /**
     * Utility to split text into individual character spans for staggered animation
     */
    splitTextIntoChars() {
        const elements = document.querySelectorAll('.reveal-text');
        elements.forEach(el => {
            const text = el.innerText;
            el.innerHTML = '';

            // Handle words to prevent breaking them
            const words = text.split(' ');
            words.forEach((word, wordIdx) => {
                const wordSpan = document.createElement('span');
                wordSpan.style.whiteSpace = 'nowrap';
                wordSpan.style.display = 'inline-block';

                [...word].forEach(char => {
                    const charSpan = document.createElement('span');
                    charSpan.innerText = char;
                    charSpan.classList.add('char');
                    // Ensure gradient text works on child spans
                    charSpan.style.webkitTextFillColor = 'inherit';
                    wordSpan.appendChild(charSpan);
                });

                el.appendChild(wordSpan);

                // Add space after word if not the last word
                if (wordIdx < words.length - 1) {
                    const space = document.createTextNode('\u00A0');
                    el.appendChild(space);
                }
            });
        });
    }

    heroAnimations() {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        tl.from(".char", {
            y: 100,
            opacity: 0,
            duration: 1.5,
            stagger: 0.03,
            delay: 0.5
        })
        .from(".reveal-text-sub", {
            y: 30,
            opacity: 0,
            duration: 1
        }, "-=1")
        .from(".hero-btns .btn", {
            y: 20,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2
        }, "-=0.8")
        .from(".scroll-indicator", {
            opacity: 0,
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
                } else {
                    if (self.scroll() < 80) {
                        nav.classList.remove("scrolled");
                    }
                }
            }
        });
    }

    scrollTriggerAnimations() {
        // About Cards Reveal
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

        // Projects Scale-in Reveal
        gsap.to("#projects .project-card", {
            scrollTrigger: {
                trigger: "#projects",
                start: "top 70%",
            },
            scale: 1,
            opacity: 1,
            duration: 1,
            stagger: 0.1,
            ease: "back.out(1.4)"
        });

        // Contact Form Slide-up
        gsap.to("#contact .contact-container", {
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
}

// Export to window
window.Animations = Animations;
