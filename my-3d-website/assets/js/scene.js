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

        this.mouse = new THREE.Vector2();
        this.targetMouse = new THREE.Vector2();

        this.geometries = [];
        this.particles = null;

        // Bind animate for requestAnimationFrame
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
        const count = 800;
        const positions = new Float32Array(count * 3);
        const geometry = new THREE.BufferGeometry();

        for (let i = 0; i < count * 3; i++) {
            positions[i] = (Math.random() - 0.5) * 15;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

        const material = new THREE.PointsMaterial({
            size: 0.03,
            color: 0x06b6d4,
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
        this.geometries.push(ico);

        // 2. Torus
        const torus = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.25, 16, 100), material);
        torus.position.set(3, -1.5, -1);
        this.floatingGroup.add(torus);
        this.geometries.push(torus);

        // 3. Octahedron
        const octa = new THREE.Mesh(new THREE.OctahedronGeometry(1, 0), material);
        octa.position.set(0.5, 2, -3);
        this.floatingGroup.add(octa);
        this.geometries.push(octa);
    }

    addFog() {
        this.scene.fog = new THREE.FogExp2(0x0a0a0f, 0.015);
    }

    addEventListeners() {
        window.addEventListener('mousemove', (e) => {
            // Parallax intensity limited to ±0.3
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

        // Smooth mouse parallax lerping
        this.mouse.x += (this.targetMouse.x - this.mouse.x) * 0.05;
        this.mouse.y += (this.targetMouse.y - this.mouse.y) * 0.05;

        this.floatingGroup.position.x = this.mouse.x;
        this.floatingGroup.position.y = this.mouse.y;

        // Rotate geometries
        this.geometries.forEach((mesh, i) => {
            mesh.rotation.x += 0.005 * (i + 1);
            mesh.rotation.y += 0.008 * (i + 1);
        });

        // Rotate particles
        if (this.particles) {
            this.particles.rotation.y += 0.001;
            this.particles.rotation.x += 0.0005;
        }

        // Animate lights
        const time = Date.now() * 0.001;
        this.purpleLight.position.x = Math.sin(time * 0.7) * 3;
        this.cyanLight.position.x = Math.cos(time * 0.5) * 3;

        this.renderer.render(this.scene, this.camera);
    }
}

window.HeroScene = HeroScene;
