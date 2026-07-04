# Agent Instructions for My 3D Website

## Project Overview
This is a high-performance 3D portfolio website built with a modern tech stack centered around Three.js and GSAP. The design follows a dark-themed, glassmorphism aesthetic with immersive animations.

## Tech Stack (CDN Only)
- **Three.js (r128)**: Main 3D engine for background visuals.
- **GSAP (3.9.1) & ScrollTrigger**: State-of-the-art animation orchestration.
- **Vanilla JS (ES6)**: No build tools or npm required.
- **CSS3**: Leveraging custom properties, flexbox/grid, and backdrop filters.

## Directory Structure
- `index.html`: Main entry point and layout.
- `assets/css/`: Modular stylesheets (`main.css`, `components.css`, `animations.css`).
- `assets/js/`: Logic separated by concern (`scene.js`, `animations.js`, `cursor.js`, `main.js`).
- `sections/`: HTML partials for reference or potential server-side inclusion.

## Key Implementation Details
- **3D Scene**: Located in `scene.js`. Targets `#hero-canvas`. Features a particle system and floating wireframe geometries with mouse-driven parallax.
- **Animations**: Driven by GSAP in `animations.js`. Includes a custom `splitText` utility for character-level entrance animations.
- **Custom Cursor**: Implemented in `cursor.js`. Features a following dot and a delayed glow effect.
- **Responsiveness**: Mobile-first approach with breakpoints at 768px and 992px.

## Maintenance Guidelines
- Avoid adding npm dependencies; keep it purely CDN-based.
- Ensure all new UI elements follow the glassmorphism rules defined in `components.css`.
- The 3D scene should remain lightweight to ensure smooth performance on mobile devices.
