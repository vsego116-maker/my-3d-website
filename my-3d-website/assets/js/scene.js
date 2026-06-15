class HeroScene {
    constructor() {
        this.canvas = document.getElementById('hero-canvas');
        if (!this.canvas) return;

        this.renderer = new THREE.WebGLRenderer({
            canvas: this.canvas,
            antialias: true,
            alpha: true
        });

        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.camera.position.z = 5;

        this.mouse = { x: 0, y: 0 };
        this.targetMouse = { x: 0, y: 0 };

        this.init();
    }

    init() {
        this.setupRenderer();
        this.createLights();
        this.createParticles();
        this.createGeometries();
        this.addFog();
        this.addEventListeners();
        this.animate();
    }

    setupRenderer() {
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.setClearColor(0x0a0a0f, 0);
    }

    createLights() {
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
        this.scene.add(ambientLight);

        this.purpleLight = new THREE.PointLight(0x7c3aed, 2, 10);
        this.purpleLight.position.set(5, 5, 2);
        this.scene.add(this.purpleLight);

        this.cyanLight = new THREE.PointLight(0x06b6d4, 2, 10);
        this.cyanLight.position.set(-5, -5, 2);
        this.scene.add(this.cyanLight);
    }

    createParticles() {
        const geometry = new THREE.BufferGeometry();
        const count = 800; // EXACTLY 800 particles
        const positions = new Float32Array(count * 3);

        for (let i = 0; i < count * 3; i++) {
            positions[i] = (Math.random() - 0.5) * 15;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        const material = new THREE.PointsMaterial({
            size: 0.03,
            color: 0xffffff,
            transparent: true,
            opacity: 0.6
        });

        this.particles = new THREE.Points(geometry, material);
        this.scene.add(this.particles);
    }

    createGeometries() {
        this.floatingGroup = new THREE.Group();
        this.scene.add(this.floatingGroup);

        const wireframeMat = new THREE.MeshPhongMaterial({
            color: 0xffffff,
            wireframe: true,
            transparent: true,
            opacity: 0.15
        });

        // 1. Icosahedron
        this.ico = new THREE.Mesh(new THREE.IcosahedronGeometry(1.2, 0), wireframeMat);
        this.ico.position.set(-3.5, 1.5, -2);
        this.floatingGroup.add(this.ico);

        // 2. Torus
        this.torus = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.25, 16, 100), wireframeMat);
        this.torus.position.set(3.5, -1.5, -1);
        this.floatingGroup.add(this.torus);

        // 3. Octahedron
        this.octa = new THREE.Mesh(new THREE.OctahedronGeometry(1, 0), wireframeMat);
        this.octa.position.set(0, 2.5, -3);
        this.floatingGroup.add(this.octa);

        this.geometries = [this.ico, this.torus, this.octa];
    }

    addFog() {
        // THREE.FogExp2(0x0a0a0f, 0.015)
        this.scene.fog = new THREE.FogExp2(0x0a0a0f, 0.015);
    }

    addEventListeners() {
        window.addEventListener('mousemove', (e) => {
            // Mouse parallax limit: max ±0.3 on X and Y
            this.targetMouse.x = (e.clientX / window.innerWidth - 0.5) * 0.6;
            this.targetMouse.y = (e.clientY / window.innerHeight - 0.5) * 0.6;
        });

        window.addEventListener('resize', () => {
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
        });
    }

    animate() {
        requestAnimationFrame(this.animate.bind(this));

        // Smooth mouse parallax interpolation
        this.mouse.x += (this.targetMouse.x - this.mouse.x) * 0.05;
        this.mouse.y += (this.targetMouse.y - this.mouse.y) * 0.05;

        // Apply parallax to floating group
        this.floatingGroup.position.x = this.mouse.x;
        this.floatingGroup.position.y = -this.mouse.y;

        // Rotate geometries
        this.geometries.forEach((mesh, i) => {
            mesh.rotation.x += 0.005 * (i + 1);
            mesh.rotation.y += 0.005 * (i + 1);
        });

        // Rotate particles slowly
        this.particles.rotation.y += 0.0005;
        this.particles.rotation.x += 0.0002;

        this.renderer.render(this.scene, this.camera);
    }
}

// Export for main.js
window.HeroScene = HeroScene;
