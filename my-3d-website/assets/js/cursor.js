class CustomCursor {
    constructor() {
        this.cursor = document.getElementById('custom-cursor');
        this.glow = document.getElementById('cursor-glow');
        this.pos = { x: -100, y: -100 };
        this.cursorPos = { x: -100, y: -100 };
        this.glowPos = { x: -100, y: -100 };
        this.speed = 0.1;
        this.visible = false;

        // Bind animate for performance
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

        // Use event delegation for better performance and to handle dynamic elements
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
        // Smooth interpolation
        this.cursorPos.x += (this.pos.x - this.cursorPos.x) * this.speed;
        this.cursorPos.y += (this.pos.y - this.cursorPos.y) * this.speed;

        this.glowPos.x += (this.pos.x - this.glowPos.x) * 0.05;
        this.glowPos.y += (this.pos.y - this.glowPos.y) * 0.05;

        this.cursor.style.transform = `translate3d(${this.cursorPos.x}px, ${this.cursorPos.y}px, 0)`;
        this.glow.style.left = `${this.glowPos.x}px`;
        this.glow.style.top = `${this.glowPos.y}px`;

        requestAnimationFrame(this.animate);
    }
}

window.CustomCursor = CustomCursor;
