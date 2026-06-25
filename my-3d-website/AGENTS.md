# Future Vision - 3D Experience

A modern, immersive portfolio website built with Three.js, GSAP, and plain HTML/CSS.

## Project Structure
- `index.html`: Main entry point.
- `assets/css/`: Modular stylesheets.
  - `main.css`: Core layout and variables.
  - `components.css`: Reusable UI elements.
  - `animations.css`: Keyframes and custom cursor styles.
- `assets/js/`: JavaScript logic.
  - `scene.js`: Three.js WebGL scene management.
  - `animations.js`: GSAP and ScrollTrigger logic.
  - `cursor.js`: Custom cursor implementation.
  - `main.js`: App initialization.
- `sections/`: HTML partials (for reference and potential modular loading).

## Tech Stack
- **Three.js (r128)**: 3D background and geometries.
- **GSAP 3 + ScrollTrigger**: High-performance animations and scroll effects.
- **Space Grotesk**: Primary typeface via Google Fonts.
- **No Build Tools**: Pure vanilla implementation for maximum transparency.

## Key Features
- Floating 3D geometries with mouse parallax.
- Particle system with 800 points.
- Glassmorphism design system.
- Smooth staggered text reveal animations.
- Custom interactive cursor with glow effect.
- Responsive design from 320px to 1920px.

## Development Guidelines
- Always use the provided color palette:
  - Purple: `#7c3aed`
  - Cyan: `#06b6d4`
  - Pink: `#ec4899`
  - Dark BG: `#0a0a0f`
- Maintain glassmorphism consistency: `rgba(255,255,255,0.05)` bg with `20px` blur.
- Ensure all animations are handled via GSAP `animations.js`.
- The Three.js scene is attached to `#hero-canvas` and should remain full-screen.
