class CustomCursor {
    constructor() {
        this.cursor = document.querySelector('.cursor');
        this.mouseX = 0;
        this.mouseY = 0;
        this.cursorX = 0;
        this.cursorY = 0;
        this.speed = 0.1; // Delay/lag factor

        this.init();
        this.animate();
        this.handleHovers();
    }

    init() {
        document.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
        });

        // Hide default cursor
        document.body.style.cursor = 'none';
    }

    animate() {
        const distX = this.mouseX - this.cursorX;
        const distY = this.mouseY - this.cursorY;

        this.cursorX = this.cursorX + (distX * this.speed);
        this.cursorY = this.cursorY + (distY * this.speed);

        this.cursor.style.left = this.cursorX + 'px';
        this.cursor.style.top = this.cursorY + 'px';
        this.cursor.style.transform = `translate(-50%, -50%)`;

        requestAnimationFrame(this.animate.bind(this));
    }

    handleHovers() {
        const hoverables = document.querySelectorAll('a, button, input, textarea, .project-item');

        hoverables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                this.cursor.classList.add('hover');
                gsap.to(this.cursor, {
                    scale: 3,
                    duration: 0.3,
                    backgroundColor: '#06b6d4'
                });
            });

            el.addEventListener('mouseleave', () => {
                this.cursor.classList.remove('hover');
                gsap.to(this.cursor, {
                    scale: 1,
                    duration: 0.3,
                    backgroundColor: '#06b6d4'
                });
            });
        });
    }
}

window.CustomCursor = CustomCursor;
