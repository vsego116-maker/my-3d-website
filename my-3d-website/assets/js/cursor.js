class CustomCursor {
    constructor() {
        this.cursor = document.getElementById('custom-cursor');
        this.glow = document.getElementById('cursor-glow');
        this.pos = { x: -100, y: -100 };
        this.cursorPos = { x: -100, y: -100 };
        this.glowPos = { x: -100, y: -100 };
        this.speed = 0.15;
        this.visible = false;

        this.init();
    }

    init() {
        window.addEventListener('mousemove', (e) => {
            if (!this.visible) {
                this.visible = true;
                this.cursor.style.display = 'block';
                this.glow.style.display = 'block';
                gsap.to([this.cursor, this.glow], { opacity: 1, duration: 0.5 });
            }
            this.pos.x = e.clientX;
            this.pos.y = e.clientY;
        });

        const interactables = document.querySelectorAll('a, button, .project-card, input, textarea');

        interactables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                this.cursor.classList.add('hover');
            });
            el.addEventListener('mouseleave', () => {
                this.cursor.classList.remove('hover');
            });
        });

        this.animate = this.animate.bind(this);
        this.animate();
    }

    animate() {
        // Smooth interpolation for 0.1s lag
        this.cursorPos.x += (this.pos.x - this.cursorPos.x) * this.speed;
        this.cursorPos.y += (this.pos.y - this.cursorPos.y) * this.speed;

        this.glowPos.x += (this.pos.x - this.glowPos.x) * 0.05;
        this.glowPos.y += (this.pos.y - this.glowPos.y) * 0.05;

        this.cursor.style.transform = `translate3d(${this.cursorPos.x}px, ${this.cursorPos.y}px, 0)`;
        this.glow.style.transform = `translate3d(${this.glowPos.x}px, ${this.glowPos.y}px, 0)`;

        requestAnimationFrame(this.animate);
    }
}

window.CustomCursor = CustomCursor;
