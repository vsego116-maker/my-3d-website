gsap.registerPlugin(ScrollTrigger);

class Animations {
    constructor() {
        this.init();
    }

    init() {
        this.splitHeroText();
        this.heroEntrance();
        this.navbarScroll();
        this.sectionReveal();
    }

    splitHeroText() {
        const textElement = document.querySelector('.split-text');
        if (!textElement) return;

        const text = textElement.textContent;
        textElement.textContent = '';

        text.split('').forEach(char => {
            const span = document.createElement('span');
            span.textContent = char === ' ' ? '\u00A0' : char;
            span.className = 'char';
            textElement.appendChild(span);
        });
    }

    heroEntrance() {
        const tl = gsap.timeline();

        tl.from(".char", {
            y: 100,
            opacity: 0,
            duration: 1,
            ease: "power4.out",
            stagger: 0.05
        })
        .to(".hero-subtext", {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out"
        }, "-=0.6")
        .to(".hero-btns", {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out"
        }, "-=0.8");
    }

    navbarScroll() {
        const nav = document.getElementById('navbar');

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

    sectionReveal() {
        // About Cards Reveal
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

        // Project Cards Reveal
        gsap.to(".project-card", {
            scrollTrigger: {
                trigger: "#projects",
                start: "top 70%",
            },
            scale: 1,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: "back.out(1.5)"
        });

        // Contact Form Reveal
        gsap.to(".contact-container", {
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
