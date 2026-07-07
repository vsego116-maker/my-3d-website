class CustomCursor {
    constructor() {
        this.cursor = document.getElementById('custom-cursor');
        this.glow = document.getElementById('cursor-glow');

        this.mousePos = { x: -100, y: -100 };
        this.cursorPos = { x: -100, y: -100 };
        this.glowPos = { x: -100, y: -100 };

        this.cursorSpeed = 0.15;
        this.glowSpeed = 0.08;
        this.active = false;

        this.init();
    }

    init() {
        window.addEventListener('mousemove', (e) => {
            if (!this.active) {
                this.active = true;
                this.cursor.style.opacity = 1;
                this.glow.style.opacity = 1;
            }
            this.mousePos.x = e.clientX;
            this.mousePos.y = e.clientY;
        });

        // Hover states
        const targets = document.querySelectorAll('a, button, .project-card, input, textarea, .hamburger');
        targets.forEach(el => {
            el.addEventListener('mouseenter', () => {
                this.cursor.classList.add('hover');
                this.glow.classList.add('hover');
            });
            el.addEventListener('mouseleave', () => {
                this.cursor.classList.remove('hover');
                this.glow.classList.remove('hover');
            });
        });

        this.animate();
    }

    animate() {
        // Smooth follow logic (lerp)
        this.cursorPos.x += (this.mousePos.x - this.cursorPos.x) * this.cursorSpeed;
        this.cursorPos.y += (this.mousePos.y - this.cursorPos.y) * this.cursorSpeed;

        this.glowPos.x += (this.mousePos.x - this.glowPos.x) * this.glowSpeed;
        this.glowPos.y += (this.mousePos.y - this.glowPos.y) * this.glowSpeed;

        this.cursor.style.transform = `translate3d(${this.cursorPos.x - 10}px, ${this.cursorPos.y - 10}px, 0)`;
        this.glow.style.left = `${this.glowPos.x}px`;
        this.glow.style.top = `${this.glowPos.y}px`;

        requestAnimationFrame(this.animate.bind(this));
    }
}

window.CustomCursor = CustomCursor;
