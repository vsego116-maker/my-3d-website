class HeroScene {
    constructor() {
        this.canvas = document.querySelector('#hero-canvas');
        this.renderer = null;
        this.scene = null;
        this.camera = null;
        this.particles = null;
        this.geometries = [];
        this.mouseX = 0;
        this.mouseY = 0;
        this.targetX = 0;
        this.targetY = 0;

        this.init();
        this.addParticles();
        this.addGeometries();
        this.addLights();
        this.animate();
        this.handleResize();
        this.handleMouseMove();
    }

    init() {
        // Scene setup
        this.scene = new THREE.Scene();
        this.scene.fog = new THREE.FogExp2(0x0a0a0f, 0.015);

        // Camera setup
        const aspect = window.innerWidth / window.innerHeight;
        this.camera = new THREE.PerspectiveCamera(75, aspect, 0.1, 1000);
        this.camera.position.z = 5;

        // Renderer setup
        this.renderer = new THREE.WebGLRenderer({
            canvas: this.canvas,
            antialias: true,
            alpha: true
        });
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setClearColor(0x0a0a0f, 1);
    }

    addParticles() {
        const particlesCount = 800;
        const positions = new Float32Array(particlesCount * 3);
        const geometry = new THREE.BufferGeometry();

        for (let i = 0; i < particlesCount * 3; i++) {
            positions[i] = (Math.random() - 0.5) * 15;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

        const material = new THREE.PointsMaterial({
            size: 0.02,
            color: 0xffffff,
            transparent: true,
            opacity: 0.5
        });

        this.particles = new THREE.Points(geometry, material);
        this.scene.add(this.particles);
    }

    addGeometries() {
        const geometries = [
            new THREE.IcosahedronGeometry(1, 0),
            new THREE.TorusGeometry(0.7, 0.2, 16, 100),
            new THREE.OctahedronGeometry(1, 0)
        ];

        const materials = [
            new THREE.MeshStandardMaterial({ color: 0x7c3aed, wireframe: true }),
            new THREE.MeshStandardMaterial({ color: 0x06b6d4, wireframe: true }),
            new THREE.MeshStandardMaterial({ color: 0xec4899, wireframe: true })
        ];

        for (let i = 0; i < 3; i++) {
            const mesh = new THREE.Mesh(geometries[i], materials[i]);
            mesh.position.x = (i - 1) * 3;
            mesh.position.y = (Math.random() - 0.5) * 2;
            this.scene.add(mesh);
            this.geometries.push(mesh);
        }
    }

    addLights() {
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        this.scene.add(ambientLight);

        const purpleLight = new THREE.PointLight(0x7c3aed, 2);
        purpleLight.position.set(-2, 2, 2);
        this.scene.add(purpleLight);

        const cyanLight = new THREE.PointLight(0x06b6d4, 2);
        cyanLight.position.set(2, -2, 2);
        this.scene.add(cyanLight);
    }

    handleResize() {
        window.addEventListener('resize', () => {
            const width = window.innerWidth;
            const height = window.innerHeight;

            this.camera.aspect = width / height;
            this.camera.updateProjectionMatrix();

            this.renderer.setSize(width, height);
            this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        });
    }

    handleMouseMove() {
        window.addEventListener('mousemove', (e) => {
            this.mouseX = (e.clientX / window.innerWidth) - 0.5;
            this.mouseY = (e.clientY / window.innerHeight) - 0.5;
        });
    }

    animate() {
        requestAnimationFrame(this.animate.bind(this));

        // Smooth mouse parallax
        this.targetX += (this.mouseX - this.targetX) * 0.05;
        this.targetY += (this.mouseY - this.targetY) * 0.05;

        // Apply parallax to geometries (limited to ±0.3)
        this.geometries.forEach((mesh, i) => {
            mesh.rotation.x += 0.01;
            mesh.rotation.y += 0.01;

            mesh.position.x = ((i - 1) * 3) + (this.targetX * 0.6);
            mesh.position.y = (this.targetY * -0.6);
        });

        // Rotate particles
        if (this.particles) {
            this.particles.rotation.y += 0.001;
            this.particles.rotation.x = this.targetY * 0.2;
            this.particles.rotation.y = this.targetX * 0.2;
        }

        this.renderer.render(this.scene, this.camera);
    }
}

// Initialize on DOMContentLoaded
window.HeroScene = HeroScene;
