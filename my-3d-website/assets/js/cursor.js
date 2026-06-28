class CustomCursor {
    constructor() {
        this.cursor = document.getElementById('custom-cursor');
        this.glow = document.getElementById('cursor-glow');

        this.pos = { x: 0, y: 0 };
        this.cursorPos = { x: 0, y: 0 };
        this.glowPos = { x: 0, y: 0 };

        this.cursorSpeed = 0.15;
        this.glowSpeed = 0.08;
        this.hasMoved = false;

        this.init();
    }

    init() {
        window.addEventListener('mousemove', (e) => {
            if (!this.hasMoved) {
                this.hasMoved = true;
                this.cursor.style.display = 'block';
                this.glow.style.display = 'block';
            }
            this.pos.x = e.clientX;
            this.pos.y = e.clientY;
        });

        // Hover listeners
        const links = document.querySelectorAll('a, button, .project-card, input, textarea');
        links.forEach(link => {
            link.addEventListener('mouseenter', () => {
                this.cursor.style.transform = 'scale(4)';
                this.cursor.style.background = 'rgba(255, 255, 255, 0.1)';
                this.cursor.style.border = '1px solid white';
                this.cursor.style.mixBlendMode = 'normal';
            });
            link.addEventListener('mouseleave', () => {
                this.cursor.style.transform = 'scale(1)';
                this.cursor.style.background = 'white';
                this.cursor.style.border = 'none';
                this.cursor.style.mixBlendMode = 'difference';
            });
        });

        this.animate();
    }

    animate() {
        // Smooth lag implementation
        this.cursorPos.x += (this.pos.x - this.cursorPos.x) * this.cursorSpeed;
        this.cursorPos.y += (this.pos.y - this.cursorPos.y) * this.cursorSpeed;

        this.glowPos.x += (this.pos.x - this.glowPos.x) * this.glowSpeed;
        this.glowPos.y += (this.pos.y - this.glowPos.y) * this.glowSpeed;

        if (this.cursor) {
            this.cursor.style.left = `${this.cursorPos.x - 10}px`;
            this.cursor.style.top = `${this.cursorPos.y - 10}px`;
        }

        if (this.glow) {
            this.glow.style.left = `${this.glowPos.x}px`;
            this.glow.style.top = `${this.glowPos.y}px`;
        }

        requestAnimationFrame(this.animate.bind(this));
    }
}

window.CustomCursor = CustomCursor;
