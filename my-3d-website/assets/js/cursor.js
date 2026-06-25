class CustomCursor {
    constructor() {
        this.cursor = document.getElementById('custom-cursor');
        this.glow = document.getElementById('cursor-glow');
        if (!this.cursor || !this.glow) return;

        this.pos = { x: -100, y: -100 };
        this.cursorPos = { x: -100, y: -100 };
        this.glowPos = { x: -100, y: -100 };

        this.speed = 0.15; // 0.1s lag approx
        this.initialized = false;

        this.animate = this.animate.bind(this);
        this.init();
    }

    init() {
        window.addEventListener('mousemove', (e) => {
            if (!this.initialized) {
                this.initialized = true;
                this.cursor.style.display = 'block';
                this.glow.style.display = 'block';
            }
            this.pos.x = e.clientX;
            this.pos.y = e.clientY;
        });

        const interactables = document.querySelectorAll('a, button, .project-card, input, textarea');

        interactables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                this.cursor.classList.add('hover');
                gsap.to(this.glow, { scale: 1.5, duration: 0.3 });
            });
            el.addEventListener('mouseleave', () => {
                this.cursor.classList.remove('hover');
                gsap.to(this.glow, { scale: 1, duration: 0.3 });
            });
        });

        this.animate();
    }

    animate() {
        // Smooth interpolation for cursor
        this.cursorPos.x += (this.pos.x - this.cursorPos.x) * this.speed;
        this.cursorPos.y += (this.pos.y - this.cursorPos.y) * this.speed;

        // Even smoother for the glow
        this.glowPos.x += (this.pos.x - this.glowPos.x) * 0.08;
        this.glowPos.y += (this.pos.y - this.glowPos.y) * 0.08;

        this.cursor.style.transform = `translate3d(${this.cursorPos.x - 10}px, ${this.cursorPos.y - 10}px, 0)`;
        this.glow.style.left = `${this.glowPos.x}px`;
        this.glow.style.top = `${this.glowPos.y}px`;

        requestAnimationFrame(this.animate);
    }
}

window.CustomCursor = CustomCursor;
