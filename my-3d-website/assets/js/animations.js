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
            const text = el.innerText;
            const words = text.split(" ");
            el.innerHTML = "";

            words.forEach(word => {
                const wordSpan = document.createElement("span");
                wordSpan.style.whiteSpace = "nowrap";
                wordSpan.style.display = "inline-block";

                [...word].forEach(char => {
                    const span = document.createElement("span");
                    span.innerText = char;
                    span.className = "char";
                    wordSpan.appendChild(span);
                });

                el.appendChild(wordSpan);
                // Add space
                el.appendChild(document.createTextNode("\u00A0"));
            });
        });
    }

    heroAnimations() {
        const tl = gsap.timeline();

        tl.from(".reveal-text .char", {
            y: 100,
            opacity: 0,
            duration: 1,
            ease: "power4.out",
            stagger: 0.03
        })
        .from(".reveal-text-sub .char", {
            y: 20,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.01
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
        const nav = document.getElementById("navbar");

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
        // About Section
        gsap.to("#about .about-card", {
            scrollTrigger: {
                trigger: "#about",
                start: "top 75%",
            },
            y: 0,
            opacity: 1,
            duration: 1.2,
            stagger: 0.3,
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
            duration: 1,
            stagger: 0.15,
            ease: "back.out(1.7)"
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
