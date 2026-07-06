class CustomCursor {
    constructor() {
        this.cursor = document.getElementById('custom-cursor');
        this.glow = document.getElementById('cursor-glow');

        this.pos = { x: 0, y: 0 };
        this.cursorPos = { x: 0, y: 0 };
        this.glowPos = { x: 0, y: 0 };

        this.cursorSpeed = 0.15;
        this.glowSpeed = 0.08;
        this.visible = false;

        this.init();
    }

    init() {
        if (!this.cursor || !this.glow) return;

        window.addEventListener('mousemove', (e) => {
            if (!this.visible) {
                this.visible = true;
                this.cursor.style.opacity = 1;
                this.glow.style.opacity = 1;

                // Set initial position to mouse to avoid jumping from (0,0)
                this.pos.x = this.cursorPos.x = this.glowPos.x = e.clientX;
                this.pos.y = this.cursorPos.y = this.glowPos.y = e.clientY;
            }
            this.pos.x = e.clientX;
            this.pos.y = e.clientY;
        });

        // Use event delegation for better performance with dynamically added elements
        document.body.addEventListener('mouseenter', (e) => {
            if (e.target.closest('a, button, .project-card, input, textarea, .mobile-menu-btn')) {
                this.cursor.classList.add('hover');
            }
        }, true);

        document.body.addEventListener('mouseleave', (e) => {
            if (e.target.closest('a, button, .project-card, input, textarea, .mobile-menu-btn')) {
                this.cursor.classList.remove('hover');
            }
        }, true);

        // Bind and start animation loop
        this.animate = this.animate.bind(this);
        this.animate();
    }

    animate() {
        // Smooth interpolation for cursor
        this.cursorPos.x += (this.pos.x - this.cursorPos.x) * this.cursorSpeed;
        this.cursorPos.y += (this.pos.y - this.cursorPos.y) * this.cursorSpeed;

        // Even smoother interpolation for glow
        this.glowPos.x += (this.pos.x - this.glowPos.x) * this.glowSpeed;
        this.glowPos.y += (this.pos.y - this.glowPos.y) * this.glowSpeed;

        // Apply transforms
        this.cursor.style.transform = `translate3d(${this.cursorPos.x}px, ${this.cursorPos.y}px, 0)`;

        // Use translate3d for glow as well for better performance
        this.glow.style.transform = `translate3d(${this.glowPos.x}px, ${this.glowPos.y}px, 0) translate(-50%, -50%)`;

        requestAnimationFrame(this.animate);
    }
}

// Global exposure
window.CustomCursor = CustomCursor;
