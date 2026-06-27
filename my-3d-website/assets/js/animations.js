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
            el.innerHTML = "";

            // Split by words first to prevent awkward wrapping
            const words = text.split(" ");
            words.forEach((word, index) => {
                const wordSpan = document.createElement("span");
                wordSpan.style.whiteSpace = "nowrap";
                wordSpan.style.display = "inline-block";

                [...word].forEach(char => {
                    const charSpan = document.createElement("span");
                    charSpan.className = "char";
                    charSpan.textContent = char;
                    wordSpan.appendChild(charSpan);
                });

                el.appendChild(wordSpan);

                // Add space after word if not the last one
                if (index < words.length - 1) {
                    const space = document.createElement("span");
                    space.innerHTML = "&nbsp;";
                    el.appendChild(space);
                }
            });
        });
    }

    heroAnimations() {
        const tl = gsap.timeline();

        tl.from(".char", {
            y: 100,
            opacity: 0,
            duration: 1.2,
            ease: "power4.out",
            stagger: {
                amount: 0.8,
                from: "start"
            }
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
            duration: 1
        }, "-=0.4");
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

        // Projects Section Grid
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
    }
}

window.Animations = Animations;
