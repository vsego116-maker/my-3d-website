/**
 * Custom Cursor Logic
 * Implements a smooth-following cursor and glow effect
 */
class CustomCursor {
    constructor() {
        this.cursor = document.getElementById('custom-cursor');
        this.glow = document.getElementById('cursor-glow');

        if (!this.cursor || !this.glow) return;

        // Current mouse position
        this.mouse = { x: -100, y: -100 };
        // Current cursor position (interpolated)
        this.pos = { x: -100, y: -100 };
        // Glow position (slower interpolation)
        this.glowPos = { x: -100, y: -100 };

        this.isMoving = false;
        this.speed = 0.15; // Speed for main cursor
        this.glowSpeed = 0.08; // Speed for glow

        this.init();
    }

    init() {
        this.addEventListeners();

        // Start animation loop
        this.animate = this.animate.bind(this);
        this.animate();
    }

    addEventListeners() {
        window.addEventListener('mousemove', (e) => {
            if (!this.isMoving) {
                this.isMoving = true;
                this.cursor.style.opacity = '1';
                this.glow.style.opacity = '1';
            }
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });

        // Hover effects for interactive elements
        const targets = 'a, button, .project-card, input, textarea, .social-link';
        document.addEventListener('mouseover', (e) => {
            if (e.target.closest(targets)) {
                this.cursor.classList.add('hover');
            }
        });

        document.addEventListener('mouseout', (e) => {
            if (e.target.closest(targets)) {
                this.cursor.classList.remove('hover');
            }
        });

        // Hide cursor when leaving window
        document.addEventListener('mouseleave', () => {
            this.cursor.style.opacity = '0';
            this.glow.style.opacity = '0';
        });

        document.addEventListener('mouseenter', () => {
            this.cursor.style.opacity = '1';
            this.glow.style.opacity = '1';
        });
    }

    animate() {
        // Linear interpolation: current + (target - current) * speed
        this.pos.x += (this.mouse.x - this.pos.x) * this.speed;
        this.pos.y += (this.mouse.y - this.pos.y) * this.speed;

        this.glowPos.x += (this.mouse.x - this.glowPos.x) * this.glowSpeed;
        this.glowPos.y += (this.mouse.y - this.glowPos.y) * this.glowSpeed;

        // Apply transformations
        this.cursor.style.transform = `translate3d(${this.pos.x}px, ${this.pos.y}px, 0) translate(-50%, -50%)`;
        this.glow.style.left = `${this.glowPos.x}px`;
        this.glow.style.top = `${this.glowPos.y}px`;

        requestAnimationFrame(this.animate);
    }
}

// Export to window
window.CustomCursor = CustomCursor;
