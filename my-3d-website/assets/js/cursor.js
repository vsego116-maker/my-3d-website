class CustomCursor {
    constructor() {
        this.cursor = document.getElementById('custom-cursor');
        this.glow = document.getElementById('cursor-glow');

        this.pos = { x: -100, y: -100 };
        this.cursorPos = { x: -100, y: -100 };
        this.glowPos = { x: -100, y: -100 };

        this.cursorSpeed = 0.15; // 0.1s lag approx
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

        // Event delegation for interactables
        document.addEventListener('mouseover', (e) => {
            if (e.target.closest('a, button, .project-card, input, textarea')) {
                this.cursor.classList.add('hover');
            }
        });

        document.addEventListener('mouseout', (e) => {
            if (e.target.closest('a, button, .project-card, input, textarea')) {
                this.cursor.classList.remove('hover');
            }
        });

        this.animate();
    }

    animate() {
        // Smooth interpolation for cursor
        this.cursorPos.x += (this.pos.x - this.cursorPos.x) * this.cursorSpeed;
        this.cursorPos.y += (this.pos.y - this.cursorPos.y) * this.cursorSpeed;

        // Smoother interpolation for glow
        this.glowPos.x += (this.pos.x - this.glowPos.x) * this.glowSpeed;
        this.glowPos.y += (this.pos.y - this.glowPos.y) * this.glowSpeed;

        // Update styles
        this.cursor.style.transform = `translate3d(${this.cursorPos.x - 10}px, ${this.cursorPos.y - 10}px, 0)`;
        this.glow.style.transform = `translate3d(${this.glowPos.x}px, ${this.glowPos.y}px, 0) translate(-50%, -50%)`;

        requestAnimationFrame(this.animate.bind(this));
    }
}

window.CustomCursor = CustomCursor;
