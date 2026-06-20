class CustomCursor {
    constructor() {
        this.cursor = document.getElementById('custom-cursor');
        this.glow = document.getElementById('cursor-glow');
        if (!this.cursor || !this.glow) return;

        this.pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
        this.cursorPos = { x: this.pos.x, y: this.pos.y };
        this.glowPos = { x: this.pos.x, y: this.pos.y };

        this.speed = 0.15; // 0.1s-ish lag
        this.visible = false;

        // Bind animate
        this.animate = this.animate.bind(this);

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

        // Handle hover states
        const interactables = document.querySelectorAll('a, button, .project-card, input, textarea');
        interactables.forEach(el => {
            el.addEventListener('mouseenter', () => this.cursor.classList.add('hover'));
            el.addEventListener('mouseleave', () => this.cursor.classList.remove('hover'));
        });

        this.animate();
    }

    animate() {
        // Smooth interpolation for cursor
        this.cursorPos.x += (this.pos.x - this.cursorPos.x) * this.speed;
        this.cursorPos.y += (this.pos.y - this.cursorPos.y) * this.speed;

        // More lag for glow
        this.glowPos.x += (this.pos.x - this.glowPos.x) * 0.05;
        this.glowPos.y += (this.pos.y - this.glowPos.y) * 0.05;

        this.cursor.style.transform = `translate3d(${this.cursorPos.x - 10}px, ${this.cursorPos.y - 10}px, 0)`;
        this.glow.style.transform = `translate3d(${this.glowPos.x}px, ${this.glowPos.y}px, 0) translate(-50%, -50%)`;

        requestAnimationFrame(this.animate);
    }
}

window.CustomCursor = CustomCursor;
