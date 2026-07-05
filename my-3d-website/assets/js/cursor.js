class CustomCursor {
    constructor() {
        this.cursor = document.getElementById('custom-cursor');
        this.glow = document.getElementById('cursor-glow');

        this.pos = { x: -100, y: -100 };
        this.cursorPos = { x: -100, y: -100 };
        this.glowPos = { x: -100, y: -100 };

        this.cursorSpeed = 0.15;
        this.glowSpeed = 0.08;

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

        this.addHoverListeners();
        this.animate = this.animate.bind(this);
        this.animate();
    }

    addHoverListeners() {
        const interactables = document.querySelectorAll('a, button, .project-card, input, textarea, .mobile-toggle');

        interactables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                this.cursor.classList.add('hover');
            });
            el.addEventListener('mouseleave', () => {
                this.cursor.classList.remove('hover');
            });
        });
    }

    animate() {
        // Linear interpolation for smooth lag effect
        this.cursorPos.x += (this.pos.x - this.cursorPos.x) * this.cursorSpeed;
        this.cursorPos.y += (this.pos.y - this.cursorPos.y) * this.cursorSpeed;

        this.glowPos.x += (this.pos.x - this.glowPos.x) * this.glowSpeed;
        this.glowPos.y += (this.pos.y - this.glowPos.y) * this.glowSpeed;

        this.cursor.style.transform = `translate3d(${this.cursorPos.x - 10}px, ${this.cursorPos.y - 10}px, 0)`;
        this.glow.style.transform = `translate3d(${this.glowPos.x}px, ${this.glowPos.y}px, 0) translate(-50%, -50%)`;

        requestAnimationFrame(this.animate);
    }
}

window.CustomCursor = CustomCursor;
