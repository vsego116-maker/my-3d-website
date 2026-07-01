# Agent Instructions for My 3D Website

## Project Overview
This is a modern, 3D-heavy portfolio website built using Three.js, GSAP, and vanilla JavaScript. The project emphasizes immersive design with glassmorphism, 3D backgrounds, and smooth scroll animations.

## Tech Stack
- **Three.js (r128)**: Handles the 3D WebGL background in the hero section.
- **GSAP (with ScrollTrigger)**: Manages all scroll-driven and entry animations.
- **Vanilla JavaScript**: Orchestrates the interaction between components.
- **CSS3**: Uses modern layout techniques (Flexbox, Grid) and styling features (backdrop-filter).
- **External Resources**: All libraries and fonts are loaded via free CDNs (cdnjs, Google Fonts).

## Directory Structure
- `index.html`: Main entry point.
- `assets/css/`: Modular stylesheets (`main.css`, `animations.css`, `components.css`).
- `assets/js/`: Logic modules (`scene.js`, `animations.js`, `cursor.js`, `main.js`).
- `sections/`: HTML partials representing the main site sections (About, Projects, etc.).

## Development Rules
- **No Build Tools**: Do not use npm, webpack, or any other build systems.
- **Performance**: The 3D scene should use an optimized animation loop and proper resizing logic.
- **Responsive Design**: Ensure the site is fully functional and visually appealing from 320px to 1920px width.
- **Custom Cursor**: The default cursor is hidden globally; all interactions must be compatible with the custom JS-driven cursor.

## Design Specs
- **Color Palette**:
  - Dark Background: `#0a0a0f`
  - Purple: `#7c3aed`
  - Cyan: `#06b6d4`
  - Pink: `#ec4899`
- **Glassmorphism**:
  - Background: `rgba(255, 255, 255, 0.05)`
  - Blur: `20px`
  - Border: `1px solid rgba(255, 255, 255, 0.1)`

## Verification
- Run a local server: `python3 -m http.server 8080 --directory my-3d-website/`
- Ensure the 3D canvas fills the hero section and responds to mouse movement.
- Verify that GSAP ScrollTriggers activate correctly as you scroll through sections.
