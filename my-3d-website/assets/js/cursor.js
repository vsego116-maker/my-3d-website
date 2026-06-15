class CustomCursor {
    constructor() {
        this.cursor = document.getElementById('custom-cursor');
        this.glow = document.getElementById('cursor-glow');

        this.mousePos = { x: -100, y: -100 };
        this.cursorPos = { x: -100, y: -100 };
        this.glowPos = { x: -100, y: -100 };

        this.lag = 0.1; // 0.1s lag as requested
        this.glowLag = 0.05;
        this.isVisible = false;

        this.init();
    }

    init() {
        if (!this.cursor || !this.glow) return;

        window.addEventListener('mousemove', (e) => {
            if (!this.isVisible) {
                this.isVisible = true;
                this.cursor.style.opacity = 1;
                this.glow.style.opacity = 1;
            }
            this.mousePos.x = e.clientX;
            this.mousePos.y = e.clientY;
        });

        // Hover effect for links and buttons
        const interactables = document.querySelectorAll('a, button, .project-card, input, textarea');
        interactables.forEach(el => {
            el.addEventListener('mouseenter', () => this.cursor.classList.add('hover'));
            el.addEventListener('mouseleave', () => this.cursor.classList.remove('hover'));
        });

        this.animate();
    }

    animate() {
        // Interpolate cursor position with lag
        this.cursorPos.x += (this.mousePos.x - this.cursorPos.x) * this.lag;
        this.cursorPos.y += (this.mousePos.y - this.cursorPos.y) * this.lag;

        // Interpolate glow position with more lag
        this.glowPos.x += (this.mousePos.x - this.glowPos.x) * this.glowLag;
        this.glowPos.y += (this.mousePos.y - this.glowPos.y) * this.glowLag;

        this.cursor.style.transform = `translate3d(${this.cursorPos.x - 10}px, ${this.cursorPos.y - 10}px, 0)`;
        this.glow.style.left = `${this.glowPos.x}px`;
        this.glow.style.top = `${this.glowPos.y}px`;

        requestAnimationFrame(() => this.animate());
    }
}

window.CustomCursor = CustomCursor;
