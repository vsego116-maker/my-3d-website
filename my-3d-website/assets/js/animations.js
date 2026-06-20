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
            text.split('').forEach(char => {
                const span = document.createElement('span');
                span.className = 'char';
                span.textContent = char === ' ' ? '\u00A0' : char; // Preserve spaces
                el.appendChild(span);
            });
        });
    }

    heroAnimations() {
        const tl = gsap.timeline();

        tl.to(".reveal-text .char", {
            y: 0,
            duration: 1,
            stagger: 0.02,
            ease: "power4.out",
            delay: 0.5
        })
        .from(".reveal-text-sub", {
            y: 30,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        }, "-=0.6")
        .from(".hero-btns", {
            y: 20,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out"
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
        gsap.to(".about-card", {
            scrollTrigger: {
                trigger: "#about",
                start: "top 75%",
            },
            y: 0,
            opacity: 1,
            duration: 1.2,
            stagger: 0.2,
            ease: "power3.out"
        });

        // Projects Grid Items
        gsap.to(".project-card", {
            scrollTrigger: {
                trigger: "#projects",
                start: "top 75%",
            },
            scale: 1,
            opacity: 1,
            duration: 1,
            stagger: 0.15,
            ease: "back.out(1.4)"
        });

        // Contact Section Form
        gsap.to(".contact-container", {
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
