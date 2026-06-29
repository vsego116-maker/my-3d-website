class CustomCursor {
    constructor() {
        this.cursor = document.getElementById('custom-cursor');
        this.glow = document.getElementById('cursor-glow');

        this.pos = { x: 0, y: 0 };
        this.cursorPos = { x: 0, y: 0 };
        this.glowPos = { x: 0, y: 0 };

        this.cursorSpeed = 0.15;
        this.glowSpeed = 0.08;
        this.isVisible = false;

        this.init();
        this.animate = this.animate.bind(this);
        this.animate();
    }

    init() {
        window.addEventListener('mousemove', (e) => {
            if (!this.isVisible) {
                this.isVisible = true;
                this.cursor.style.display = 'block';
                this.glow.style.display = 'block';
            }
            this.pos.x = e.clientX;
            this.pos.y = e.clientY;
        });

        const interactables = document.querySelectorAll('a, button, .project-card, input, textarea');
        interactables.forEach(el => {
            el.addEventListener('mouseenter', () => this.cursor.classList.add('hover'));
            el.addEventListener('mouseleave', () => this.cursor.classList.remove('hover'));
        });
    }

    animate() {
        // Smooth interpolation
        this.cursorPos.x += (this.pos.x - this.cursorPos.x) * this.cursorSpeed;
        this.cursorPos.y += (this.pos.y - this.cursorPos.y) * this.cursorSpeed;

        this.glowPos.x += (this.pos.x - this.glowPos.x) * this.glowSpeed;
        this.glowPos.y += (this.pos.y - this.glowPos.y) * this.glowSpeed;

        if (this.isVisible) {
            this.cursor.style.left = `${this.cursorPos.x}px`;
            this.cursor.style.top = `${this.cursorPos.y}px`;

            this.glow.style.left = `${this.glowPos.x}px`;
            this.glow.style.top = `${this.glowPos.y}px`;
        }

        requestAnimationFrame(this.animate);
    }
}

window.CustomCursor = CustomCursor;
