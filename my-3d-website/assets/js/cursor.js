class CustomCursor {
    constructor() {
        this.cursor = document.getElementById('custom-cursor');
        this.glow = document.getElementById('cursor-glow');

        if (!this.cursor || !this.glow) return;

        this.pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
        this.cursorPos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
        this.glowPos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

        this.speed = 0.15; // 0.1s lag approx
        this.visible = false;

        this.animate = this.animate.bind(this);

        this.init();
    }

    init() {
        window.addEventListener('mousemove', (e) => {
            if (!this.visible) {
                this.visible = true;
                this.cursor.style.opacity = 1;
                this.glow.style.opacity = 0.6;
            }
            this.pos.x = e.clientX;
            this.pos.y = e.clientY;
        });

        const interactables = document.querySelectorAll('a, button, .project-card, input, textarea');

        interactables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                this.cursor.classList.add('hover');
                gsap.to(this.glow, { scale: 2, duration: 0.3 });
            });
            el.addEventListener('mouseleave', () => {
                this.cursor.classList.remove('hover');
                gsap.to(this.glow, { scale: 1, duration: 0.3 });
            });
        });

        // Handle iframe/out of bounds
        document.addEventListener('mouseleave', () => {
            this.cursor.style.opacity = 0;
            this.glow.style.opacity = 0;
        });

        document.addEventListener('mouseenter', () => {
            this.cursor.style.opacity = 1;
            this.glow.style.opacity = 0.6;
        });

        this.animate();
    }

    animate() {
        requestAnimationFrame(this.animate);
        // Smooth interpolation for cursor (0.15 for ~0.1s feel)
        this.cursorPos.x += (this.pos.x - this.cursorPos.x) * this.speed;
        this.cursorPos.y += (this.pos.y - this.cursorPos.y) * this.speed;

        // Glow follows slightly slower
        this.glowPos.x += (this.pos.x - this.glowPos.x) * 0.08;
        this.glowPos.y += (this.pos.y - this.glowPos.y) * 0.08;

        this.cursor.style.transform = `translate3d(${this.cursorPos.x - 10}px, ${this.cursorPos.y - 10}px, 0)`;
        this.glow.style.transform = `translate3d(${this.glowPos.x - 30}px, ${this.glowPos.y - 30}px, 0)`;
    }
}

window.CustomCursor = CustomCursor;
