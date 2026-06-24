# Agent Instructions for My 3D Website

## Project Overview
A complete, production-ready 3D portfolio website built with Three.js, GSAP, and ScrollTrigger. The design follows a dark-themed glassmorphism aesthetic with immersive animations.

## Folder Structure
- `index.html`: Main entry point.
- `assets/css/`: Modular stylesheets (`main.css`, `components.css`, `animations.css`).
- `assets/js/`: Specialized logic (`scene.js`, `animations.js`, `cursor.js`, `main.js`).
- `sections/`: HTML partials for each main section.
- `assets/fonts/`: Empty directory for local font assets (currently using Google Fonts).

## Tech Stack (CDN based)
- **Three.js (r128)**: 3D background with particles and floating wireframe geometries.
- **GSAP 3.9.1**: Core animation engine.
- **ScrollTrigger**: Scroll-based interactions and triggers.
- **Space Grotesk**: Primary typography.

## Key Features
- **3D Hero Scene**: Custom WebGL renderer, particle system (800 particles), and mouse-parallax wireframe geometries.
- **Custom Cursor**: A 20px circle with a cyan glow that follows the mouse with 0.1s lag and interacts with UI elements.
- **Glassmorphism**: High-blur background effects on cards and navigation bar.
- **Split-Text Reveal**: Hero title characters staggered on page load.
- **Responsive Design**: Fluid layout adapting from mobile (320px) to ultra-wide desktop (1920px).

## Maintenance
- No npm build steps. Ensure CDN links remain functional.
- Keep `scene.js` optimized to maintain 60fps.
- Verify `ScrollTrigger` markers are disabled in production.
