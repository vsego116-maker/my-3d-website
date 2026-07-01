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

    // Utility to split text into characters
    splitText(selector) {
        const elements = document.querySelectorAll(selector);
        elements.forEach(el => {
            const text = el.textContent;
            el.textContent = "";
            el.style.display = "block";

            // Split by characters but keep words together for better wrapping
            const words = text.split(" ");
            words.forEach((word, wordIdx) => {
                const wordSpan = document.createElement("span");
                wordSpan.style.display = "inline-block";
                wordSpan.style.whiteSpace = "nowrap";

                [...word].forEach(char => {
                    const charSpan = document.createElement("span");
                    charSpan.textContent = char;
                    charSpan.className = "char";
                    wordSpan.appendChild(charSpan);
                });

                el.appendChild(wordSpan);

                // Add space between words
                if (wordIdx < words.length - 1) {
                    const space = document.createTextNode("\u00A0");
                    el.appendChild(space);
                }
            });
        });
    }

    heroAnimations() {
        const tl = gsap.timeline();

        tl.to("body", { opacity: 1, duration: 0.5 })
          .from(".reveal-text .char", {
              y: 100,
              opacity: 0,
              duration: 1,
              ease: "power4.out",
              stagger: 0.03
          })
          .to(".reveal-text-sub", {
              y: 0,
              opacity: 1,
              duration: 1,
              ease: "power3.out"
          }, "-=0.6")
          .to(".hero-btns", {
              y: 0,
              opacity: 1,
              duration: 1,
              ease: "power3.out"
          }, "-=0.8")
          .from(".scroll-indicator", {
              opacity: 0,
              y: -20,
              duration: 1,
              repeat: -1,
              yoyo: true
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
        // About Cards
        gsap.to("#about .about-card", {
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
            stagger: 0.1,
            ease: "back.out(1.2)"
        });

        // Contact Section
        gsap.to("#contact .contact-container", {
            scrollTrigger: {
                trigger: "#contact",
                start: "top 70%",
            },
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: "power4.out"
        });
    }
}

// Export for main.js
window.Animations = Animations;
