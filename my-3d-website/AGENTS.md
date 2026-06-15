# Agent Instructions for My 3D Website

## Project Overview
A high-end, immersive 3D portfolio website featuring a dark aesthetic, glassmorphism UI, and smooth GSAP-driven animations. The project uses Three.js for a background particle system and floating geometries.

## Technical Stack
- **Three.js (r128)**: Core 3D engine.
- **GSAP & ScrollTrigger**: State-of-the-art animation library.
- **Google Fonts**: Space Grotesk for a modern, tech-focused feel.
- **Vanilla JS & CSS3**: No build tools, keeping it fast and lightweight via CDN.

## Architecture
- `index.html`: Main entry point, orchestrates component loading.
- `assets/css/`:
  - `main.css`: Global styles, theme variables, and layout.
  - `components.css`: Reusable UI elements (cards, buttons, sections).
  - `animations.css`: Keyframes, cursor styles, and animation initial states.
- `assets/js/`:
  - `scene.js`: Three.js implementation (800 particles + 3 geometries).
  - `animations.js`: GSAP logic (staggered text reveals + scroll triggers).
  - `cursor.js`: Custom cursor logic with lag and glow effect.
  - `main.js`: Project initialization and event handling.
- `sections/`: Contains HTML partials representing each section of the site.

## Development Guidelines
- **Strictly No npm**: Only use CDN links for libraries.
- **Dark Theme**: Stick to the defined color palette (#0a0a0f, purple, cyan, pink).
- **Responsive Design**: Ensure the 3D scene and grid layouts adapt perfectly to all screen sizes.
- **Performance**: Maintain 60fps animations. Use `requestAnimationFrame` for the 3D loop and cursor.
- **Visuals**: Maintain the glassmorphism aesthetic (background blur, subtle borders).

## Verification Checks
- 3D scene: 800 particles, Icosahedron, Torus, Octahedron.
- Animations: Staggered characters on hero load, fade-ins on scroll.
- Cursor: 20px circle, 0.1s lag, cyan glow.
- Forms: Simulated submission with feedback states.
