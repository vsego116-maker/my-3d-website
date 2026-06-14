# AI Agent Instructions for 3D Portfolio Website

This project is a high-performance, visually stunning 3D website built with Three.js and GSAP.

## Technical Stack
- **Three.js (r128)**: 3D scene rendering and animations.
- **GSAP & ScrollTrigger**: Smooth scroll animations and element reveals.
- **Vanilla JS**: Modularity and state management.
- **CSS3**: Layout, glassmorphism, and responsive design.

## Design Rules
- **Theme**: Ultra-dark background (`#0a0a0f`).
- **Accent Colors**: Purple (`#7c3aed`), Cyan (`#06b6d4`), Pink (`#ec4899`).
- **Glassmorphism**: Use `backdrop-filter: blur(20px)` and semi-transparent backgrounds/borders.
- **Typography**: 'Space Grotesk' via Google Fonts.

## Development Guidelines
- **No NPM/Build Tools**: Use CDN links for all external libraries.
- **Modular JS**: Keep `scene.js`, `animations.js`, `cursor.js`, and `main.js` separate.
- **Performance**: Optimize Three.js animate loops and use ScrollTrigger's performance features.
- **Responsiveness**: Ensure the 3D canvas and UI scale gracefully from mobile to desktop.

## Key Files
- `index.html`: Main entry point.
- `assets/js/scene.js`: Three.js setup and particle system.
- `assets/js/animations.js`: GSAP logic.
- `assets/js/cursor.js`: Custom cursor logic.
- `assets/js/main.js`: Coordination and initialization.
