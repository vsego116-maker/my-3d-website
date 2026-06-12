# Agent Instructions for My 3D Website

## Project Overview
This is a modern, 3D-heavy portfolio website built using Three.js, GSAP, and plain HTML/CSS. It follows a dark-themed glassmorphism aesthetic.

## Tech Stack
- **Three.js (r128)**: Powering the background 3D scene in the hero section.
- **GSAP (3.9.1) & ScrollTrigger**: Handling all scroll-based and entry animations.
- **Vanilla JS**: Coordinating the components without build tools.
- **CSS3**: Using modern features like `backdrop-filter`, `grid`, `flexbox`, and CSS variables.

## Design System
- **Background**: `#0a0a0f` (Dark)
- **Primary Color**: `#7c3aed` (Purple)
- **Secondary Color**: `#06b6d4` (Cyan)
- **Accent Color**: `#ec4899` (Pink)
- **Typography**: Space Grotesk (via Google Fonts)
- **Glassmorphism**: `background: rgba(255, 255, 255, 0.05)`, `backdrop-filter: blur(20px)`, `border: 1px solid rgba(255, 255, 255, 0.1)`

## Development Guidelines
- **No npm or build tools**: All libraries are loaded via CDN in `index.html`.
- **Modular Structure**: Keep JS in `assets/js/` and CSS in `assets/css/`.
- **3D Scene**: Located in `assets/js/scene.js`.
    - Exactly 800 particles.
    - 3 floating geometries: Icosahedron, Torus, Octahedron.
    - Mouse parallax limited to ±0.3 intensity.
    - Fog: `THREE.FogExp2(0x0a0a0f, 0.015)`.
- **Animations**: Located in `assets/js/animations.js`.
    - Hero text reveal on load.
    - Scroll-triggered animations for About, Projects, and Contact sections.
    - Navbar shrinks and blurs on scroll.
- **Custom Cursor**: Located in `assets/js/cursor.js`.
    - 20px circle, 0.1s lag, cyan glow (#06b6d4).
- **Responsive**: Ensure the site looks great from 320px to 1920px.

## Code Verification
- Run `python3 -m http.server 8000 --directory my-3d-website/` to preview.
- Ensure the custom cursor is visible and follows the mouse with the specified lag.
- Check that the Three.js canvas fills the hero section and responds to resize.
- Verify GSAP animations trigger correctly at the specified scroll points.
