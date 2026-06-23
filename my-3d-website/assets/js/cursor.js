class CustomCursor {
    constructor() {
        this.cursor = document.getElementById('custom-cursor');
        this.glow = document.getElementById('cursor-glow');

        this.pos = { x: -100, y: -100 };
        this.cursorPos = { x: -100, y: -100 };
        this.glowPos = { x: -100, y: -100 };

        this.speed = 0.15; // 0.1s lag approx
        this.visible = false;

        this.init();
    }

    init() {
        window.addEventListener('mousemove', (e) => {
            if (!this.visible) {
                this.visible = true;
                this.cursor.style.display = 'block';
                this.glow.style.display = 'block';
            }
            this.pos.x = e.clientX;
            this.pos.y = e.clientY;
        });

        // Add hover effect for interactable elements
        const interactables = document.querySelectorAll('a, button, .project-card, input, textarea');
        interactables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                gsap.to(this.cursor, { scale: 3, duration: 0.3 });
                this.cursor.style.mixBlendMode = 'difference';
            });
            el.addEventListener('mouseleave', () => {
                gsap.to(this.cursor, { scale: 1, duration: 0.3 });
                this.cursor.style.mixBlendMode = 'difference';
            });
        });

        this.animate();
    }

    animate() {
        // Smooth interpolation for cursor
        this.cursorPos.x += (this.pos.x - this.cursorPos.x) * this.speed;
        this.cursorPos.y += (this.pos.y - this.cursorPos.y) * this.speed;

        // Smoother lag for glow
        this.glowPos.x += (this.pos.x - this.glowPos.x) * 0.05;
        this.glowPos.y += (this.pos.y - this.glowPos.y) * 0.05;

        // Apply transformations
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
