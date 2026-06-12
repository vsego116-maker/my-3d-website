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
        const count = 800;
        const positions = new Float32Array(count * 3);

        for (let i = 0; i < count * 3; i++) {
            positions[i] = (Math.random() - 0.5) * 15;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        const material = new THREE.PointsMaterial({
            size: 0.015,
            color: 0x06b6d4,
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending
        });

        this.particleSystem = new THREE.Points(geometry, material);
        this.scene.add(this.particleSystem);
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

        // Icosahedron
        const ico = new THREE.Mesh(new THREE.IcosahedronGeometry(1.2, 0), material);
        ico.position.set(-3, 1.5, -2);
        this.floatingGroup.add(ico);

        // Torus
        const torus = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.3, 16, 100), material);
        torus.position.set(3, -1, -1);
        this.floatingGroup.add(torus);

        // Octahedron
        const octa = new THREE.Mesh(new THREE.OctahedronGeometry(1, 0), material);
        octa.position.set(0, -2, -3);
        this.floatingGroup.add(octa);

        this.geometries = [ico, torus, octa];
    }

    addFog() {
        this.scene.fog = new THREE.FogExp2(0x0a0a0f, 0.015);
    }

    addEventListeners() {
        window.addEventListener('mousemove', (e) => {
            // Max parallax ±0.3 on X and Y
            this.targetMouse.x = (e.clientX / window.innerWidth - 0.5) * 0.6;
            this.targetMouse.y = -(e.clientY / window.innerHeight - 0.5) * 0.6;
        });

        window.addEventListener('resize', () => {
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
        });
    }

    animate() {
        requestAnimationFrame(this.animate);

        const time = Date.now() * 0.001;

        // Smooth mouse parallax
        this.mouse.x += (this.targetMouse.x - this.mouse.x) * 0.05;
        this.mouse.y += (this.targetMouse.y - this.mouse.y) * 0.05;

        this.floatingGroup.position.x = this.mouse.x;
        this.floatingGroup.position.y = this.mouse.y;

        // Animate geometries
        this.geometries.forEach((mesh, i) => {
            mesh.rotation.x += 0.005 * (i + 1);
            mesh.rotation.y += 0.005 * (i + 1);
            mesh.position.y += Math.sin(time + i) * 0.002;
        });

        // Rotate particle system
        this.particleSystem.rotation.y += 0.0005;
        this.particleSystem.rotation.x += 0.0002;

        this.renderer.render(this.scene, this.camera);
    }
}

window.HeroScene = HeroScene;
