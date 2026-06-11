class CustomCursor {
    constructor() {
        this.cursor = document.getElementById('custom-cursor');
        this.glow = document.getElementById('cursor-glow');
        this.pos = { x: -100, y: -100 };
        this.cursorPos = { x: -100, y: -100 };
        this.glowPos = { x: -100, y: -100 };
        this.speed = 0.1; // 0.1s lag
        this.visible = false;

        this.init();
    }

    init() {
        window.addEventListener('mousemove', (e) => {
            if (!this.visible) {
                this.visible = true;
                this.cursor.style.opacity = 1;
                this.glow.style.opacity = 1;
            }
            this.pos.x = e.clientX;
            this.pos.y = e.clientY;
        });

        // Add hover effect for interactable elements
        const interactables = document.querySelectorAll('a, button, .project-card, input, textarea');

        interactables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                this.cursor.classList.add('hover');
            });
            el.addEventListener('mouseleave', () => {
                this.cursor.classList.remove('hover');
            });
        });

        this.animate();
    }

    animate() {
        // Smooth interpolation
        this.cursorPos.x += (this.pos.x - this.cursorPos.x) * this.speed;
        this.cursorPos.y += (this.pos.y - this.cursorPos.y) * this.speed;

        // Glow follows with slightly different speed for effect
        this.glowPos.x += (this.pos.x - this.glowPos.x) * 0.05;
        this.glowPos.y += (this.pos.y - this.glowPos.y) * 0.05;

        if (this.cursor) {
            this.cursor.style.transform = `translate3d(${this.cursorPos.x - 10}px, ${this.cursorPos.y - 10}px, 0)`;
        }

        if (this.glow) {
            this.glow.style.left = `${this.glowPos.x}px`;
            this.glow.style.top = `${this.glowPos.y}px`;
        }

        requestAnimationFrame(this.animate.bind(this));
    }
}

window.CustomCursor = CustomCursor;
