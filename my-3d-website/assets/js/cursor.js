class CustomCursor {
    constructor() {
        this.cursor = document.getElementById('custom-cursor');
        this.glow = document.getElementById('cursor-glow');

        this.mousePos = { x: -100, y: -100 };
        this.cursorPos = { x: -100, y: -100 };
        this.glowPos = { x: -100, y: -100 };

        this.cursorSpeed = 0.15;
        this.glowSpeed = 0.08;

        this.init();
    }

    init() {
        // Show cursor on first move
        window.addEventListener('mousemove', (e) => {
            this.mousePos.x = e.clientX;
            this.mousePos.y = e.clientY;

            if (this.cursor.style.display !== 'block') {
                this.cursor.style.display = 'block';
                this.glow.style.display = 'block';
            }
        });

        // Hover effects
        const interactiveElements = document.querySelectorAll('a, button, .project-card, .form-group input, .form-group textarea');

        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                this.cursor.classList.add('hover');
                gsap.to(this.glow, { scale: 1.5, duration: 0.3 });
            });

            el.addEventListener('mouseleave', () => {
                this.cursor.classList.remove('hover');
                gsap.to(this.glow, { scale: 1, duration: 0.3 });
            });
        });

        this.animate = this.animate.bind(this);
        this.animate();
    }

    animate() {
        // Smooth interpolation for cursor
        this.cursorPos.x += (this.mousePos.x - this.cursorPos.x) * this.cursorSpeed;
        this.cursorPos.y += (this.mousePos.y - this.cursorPos.y) * this.cursorSpeed;

        // Smooth interpolation for glow (slower for "lag" effect)
        this.glowPos.x += (this.mousePos.x - this.glowPos.x) * this.glowSpeed;
        this.glowPos.y += (this.mousePos.y - this.glowPos.y) * this.glowSpeed;

        // Apply transforms
        this.cursor.style.transform = `translate3d(${this.cursorPos.x - 10}px, ${this.cursorPos.y - 10}px, 0)`;
        this.glow.style.left = `${this.glowPos.x}px`;
        this.glow.style.top = `${this.glowPos.y}px`;

        requestAnimationFrame(this.animate);
    }
}

// Export for main.js
window.CustomCursor = CustomCursor;
