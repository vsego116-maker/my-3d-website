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
        this.geometries = [];

        // Bind animate to this
        this.animate = this.animate.bind(this);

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

        this.purpleLight = new THREE.PointLight(0x7c3aed, 2, 15);
        this.purpleLight.position.set(5, 5, 2);
        this.scene.add(this.purpleLight);

        this.cyanLight = new THREE.PointLight(0x06b6d4, 2, 15);
        this.cyanLight.position.set(-5, -5, 2);
        this.scene.add(this.cyanLight);

        // Add a small helper light for the center
        const centerLight = new THREE.PointLight(0xffffff, 0.5, 10);
        centerLight.position.set(0, 0, 2);
        this.scene.add(centerLight);
    }

    createParticles() {
        const geometry = new THREE.BufferGeometry();
        const count = 800;
        const positions = new Float32Array(count * 3);

        for (let i = 0; i < count * 3; i++) {
            positions[i] = (Math.random() - 0.5) * 15;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

        const material = new THREE.PointsMaterial({
            size: 0.015,
            color: 0xffffff,
            transparent: true,
            opacity: 0.6,
            blending: THREE.AdditiveBlending
        });

        this.particles = new THREE.Points(geometry, material);
        this.scene.add(this.particles);
    }

    createGeometries() {
        this.floatingGroup = new THREE.Group();
        this.scene.add(this.floatingGroup);

        const material = new THREE.MeshPhongMaterial({
            color: 0xffffff,
            wireframe: true,
            transparent: true,
            opacity: 0.15,
            shininess: 100
        });

        // 1. Icosahedron
        const ico = new THREE.Mesh(new THREE.IcosahedronGeometry(1.2, 0), material);
        ico.position.set(-3, 1, -2);
        this.floatingGroup.add(ico);

        // 2. Torus
        const torus = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.25, 16, 100), material);
        torus.position.set(3, -1.5, -1);
        torus.rotation.x = Math.PI / 4;
        this.floatingGroup.add(torus);

        // 3. Octahedron
        const octa = new THREE.Mesh(new THREE.OctahedronGeometry(1, 0), material);
        octa.position.set(0.5, 2.5, -3);
        this.floatingGroup.add(octa);

        this.geometries = [ico, torus, octa];
    }

    addFog() {
        this.scene.fog = new THREE.FogExp2(0x0a0a0f, 0.015);
    }

    addEventListeners() {
        window.addEventListener('mousemove', (e) => {
            // Max ±0.3 parallax intensity as requested
            this.targetMouse.x = (e.clientX / window.innerWidth - 0.5) * 0.6;
            this.targetMouse.y = -(e.clientY / window.innerHeight - 0.5) * 0.6;
        });

        window.addEventListener('resize', () => {
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
            this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        });
    }

    animate() {
        requestAnimationFrame(this.animate);

        // Smooth mouse parallax interpolation
        this.mouse.x += (this.targetMouse.x - this.mouse.x) * 0.05;
        this.mouse.y += (this.targetMouse.y - this.mouse.y) * 0.05;

        this.floatingGroup.position.x = this.mouse.x;
        this.floatingGroup.position.y = this.mouse.y;

        // Animate geometries
        const time = Date.now() * 0.0005;

        this.geometries.forEach((mesh, i) => {
            mesh.rotation.x += 0.003 * (i + 1);
            mesh.rotation.y += 0.005 * (i + 1);
            // Subtle floating motion
            mesh.position.y += Math.sin(time + i) * 0.002;
        });

        // Rotate particle system
        this.particles.rotation.y += 0.0008;
        this.particles.rotation.x += 0.0004;

        // Pulse lights
        this.purpleLight.intensity = 1.5 + Math.sin(time) * 0.5;
        this.cyanLight.intensity = 1.5 + Math.cos(time) * 0.5;

        this.renderer.render(this.scene, this.camera);
    }
}

// Global exposure
window.HeroScene = HeroScene;
