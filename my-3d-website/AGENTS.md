# Future Vision - 3D Portfolio Website

## Project Overview
This project is a high-performance, immersive 3D portfolio website. It features a Three.js background, GSAP-powered scroll animations, and a modern glassmorphism design system.

## Technical Specifications
- **Three.js (r128)**: Used for the WebGL hero background, featuring a particle system and floating geometries.
- **GSAP (3.9.1)**: Handles all animations, including character-level text reveals and scroll-triggered transitions.
- **Vanilla JavaScript**: Modular architecture with specialized files for scene logic, animations, and cursor behavior.
- **CSS3**: Implements a dark theme (#0a0a0f) with glassmorphism effects and responsive grids.

## Folder Structure
- `index.html`: Main entry point.
- `assets/css/`: Modular stylesheets.
- `assets/js/`: Modular JavaScript logic.
- `sections/`: HTML partials for reference.

## Design Rules
- **Colors**: Purple (#7c3aed), Cyan (#06b6d4), Pink (#ec4899).
- **Glassmorphism**: 20px blur, 0.05 opacity background, 0.1 opacity border.
- **Typography**: Space Grotesk via Google Fonts.
- **Cursor**: Custom circle with smoothing and glow effects.

## Development Notes
- No build tools or npm dependencies are required.
- All libraries are loaded via CDN.
- Three.js renderer is optimized for high DPI displays.
- Responsive from 320px to 1920px.
