# FUTURE VISION | 3D Portfolio Project

## Project Overview
A high-performance, immersive 3D portfolio website featuring Three.js backgrounds, GSAP ScrollTrigger animations, and a modern glassmorphism UI.

## Directory Structure
- `index.html`: Main entry point.
- `assets/css/`: Modular stylesheets.
  - `main.css`: Base layout, variables, and typography.
  - `components.css`: Glassmorphism cards, buttons, and grids.
  - `animations.css`: GSAP initial states, keyframes, and custom cursor.
- `assets/js/`: Modular JavaScript logic.
  - `scene.js`: Three.js WebGL scene (particles + geometries).
  - `animations.js`: GSAP & ScrollTrigger orchestration.
  - `cursor.js`: Custom interactive cursor.
  - `main.js`: Initialization and global event handlers.
- `sections/`: HTML partials for each main section.

## Technical Rules
- **No npm/Build Tools**: All libraries (Three.js r128, GSAP 3.9.1) are loaded via CDN.
- **Three.js**: Renderer attached to `#hero-canvas`. Uses a particle system (800 count) and mouse parallax (±0.3).
- **GSAP**: Registered ScrollTrigger for on-scroll reveals. Character splitting for hero text.
- **Glassmorphism**: Defined in `components.css` with `backdrop-filter: blur(20px)`.

## Visual Guidelines
- **Palette**: Dark (#0a0a0f), Purple (#7c3aed), Cyan (#06b6d4), Pink (#ec4899).
- **Typography**: Space Grotesk.
- **Cursor**: 20px circle with a 0.15s lag and cyan glow.

## Development Commands
Serve locally for testing:
```bash
python3 -m http.server 8000 --directory my-3d-website/
```
