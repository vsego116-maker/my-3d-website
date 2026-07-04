class CustomCursor {
    constructor() {
        this.cursor = document.getElementById('custom-cursor');
        this.glow = document.getElementById('cursor-glow');

        this.pos = { x: -100, y: -100 };
        this.cursorPos = { x: -100, y: -100 };
        this.glowPos = { x: -100, y: -100 };

        this.cursorSpeed = 0.15; // 0.1s lag approx
        this.glowSpeed = 0.08;

        this.isVisible = false;

        this.init();
    }

    init() {
        if (!this.cursor || !this.glow) return;

        window.addEventListener('mousemove', (e) => {
            if (!this.isVisible) {
                this.isVisible = true;
                this.cursor.style.opacity = '1';
                this.glow.style.opacity = '1';
            }
            this.pos.x = e.clientX;
            this.pos.y = e.clientY;
        });

        this.setupHovers();
        this.animate();
    }

    setupHovers() {
        const links = document.querySelectorAll('a, button, .project-card, .form-group input, .form-group textarea');

        links.forEach(link => {
            link.addEventListener('mouseenter', () => {
                this.cursor.classList.add('hover');
                gsap.to(this.glow, { scale: 1.5, duration: 0.3 });
            });

            link.addEventListener('mouseleave', () => {
                this.cursor.classList.remove('hover');
                gsap.to(this.glow, { scale: 1, duration: 0.3 });
            });
        });
    }

    animate() {
        // Linear interpolation for smooth follow
        this.cursorPos.x += (this.pos.x - this.cursorPos.x) * this.cursorSpeed;
        this.cursorPos.y += (this.pos.y - this.cursorPos.y) * this.cursorSpeed;

        this.glowPos.x += (this.pos.x - this.glowPos.x) * this.glowSpeed;
        this.glowPos.y += (this.pos.y - this.glowPos.y) * this.glowSpeed;

        this.cursor.style.transform = `translate3d(${this.cursorPos.x}px, ${this.cursorPos.y}px, 0) translate(-50%, -50%)`;

        // Use translate3d for glow too for better performance
        this.glow.style.transform = `translate3d(${this.glowPos.x}px, ${this.glowPos.y}px, 0) translate(-50%, -50%)`;

        requestAnimationFrame(this.animate.bind(this));
    }
}

window.CustomCursor = CustomCursor;
