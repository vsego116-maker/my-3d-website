gsap.registerPlugin(ScrollTrigger);

class Animations {
    constructor() {
        this.init();
    }

    init() {
        this.heroAnimations();
        this.navbarAnimations();
        this.scrollAnimations();
    }

    heroAnimations() {
        const title = document.querySelector(".hero-content h1");
        const text = title.textContent;
        title.innerHTML = text.split("").map(char =>
            `<span class="char" style="display: inline-block;">${char === " " ? "&nbsp;" : char}</span>`
        ).join("");

        const tl = gsap.timeline();

        // Hero title reveal staggered
        tl.from(".hero-content h1 .char", {
            y: 100,
            opacity: 0,
            duration: 1,
            stagger: 0.05,
            ease: "power4.out"
        })
        .from(".hero-content p", {
            y: 30,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        }, "-=1")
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
            duration: 1,
            stagger: 0.3,
            ease: "power3.out"
        });

        // Projects Section Grid
        gsap.to("#projects .project-card", {
            scrollTrigger: {
                trigger: "#projects",
                start: "top 70%",
            },
            scale: 1,
            y: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.15,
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
            ease: "power4.out"
        });
    }
}

window.Animations = Animations;
