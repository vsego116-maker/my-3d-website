class CustomCursor {
    constructor() {
        this.cursor = document.getElementById('custom-cursor');
        this.glow = document.getElementById('cursor-glow');

        this.pos = { x: -100, y: -100 };
        this.cursorPos = { x: -100, y: -100 };
        this.glowPos = { x: -100, y: -100 };

        this.speed = 0.15;
        this.glowSpeed = 0.08;
        this.visible = false;

        this.animate = this.animate.bind(this);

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

        // Add hover effects for interactable elements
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
        // Smooth interpolation for cursor (20px circle)
        this.cursorPos.x += (this.pos.x - this.cursorPos.x) * this.speed;
        this.cursorPos.y += (this.pos.y - this.cursorPos.y) * this.speed;

        // Laggy interpolation for glow effect
        this.glowPos.x += (this.pos.x - this.glowPos.x) * this.glowSpeed;
        this.glowPos.y += (this.pos.y - this.glowPos.y) * this.glowSpeed;

        // Apply transforms
        this.cursor.style.transform = `translate3d(${this.cursorPos.x}px, ${this.cursorPos.y}px, 0)`;
        this.glow.style.left = `${this.glowPos.x}px`;
        this.glow.style.top = `${this.glowPos.y}px`;

        requestAnimationFrame(this.animate);
    }
}

window.CustomCursor = CustomCursor;
