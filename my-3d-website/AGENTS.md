# Agent Instructions for My 3D Website

## Project Overview
This is a modern, 3D-heavy portfolio website built using Three.js, GSAP, and plain HTML/CSS. It follows a dark-themed glassmorphism aesthetic.

## Tech Stack
- **Three.js (r128)**: Powering the background 3D scene in the hero section.
- **GSAP & ScrollTrigger**: Handling all scroll-based and entry animations.
- **Vanilla JS**: Coordinating the components without build tools.
- **CSS3**: Using modern features like `backdrop-filter` and CSS variables.

## Design System
- **Background**: `#0a0a0f` (Dark)
- **Primary Color**: `#7c3aed` (Purple)
- **Secondary Color**: `#06b6d4` (Cyan)
- **Accent Color**: `#ec4899` (Pink)
- **Typography**: Space Grotesk (via Google Fonts)

## Development Guidelines
- No npm or build steps are used. All libraries are loaded via CDN in `index.html`.
- Maintain the modular structure of JS and CSS files.
- All files must be complete and production-ready. No placeholders.
- The 3D scene in `assets/js/scene.js` must feature exactly 800 particles and 3 floating geometries.
- Mouse parallax should be smooth and limited to ±0.3 intensity.
- Text animations should use character-level staggering via the `splitText` utility.

## Code Verification
- Ensure Three.js canvas resizes correctly with the window.
- Verify that ScrollTrigger correctly triggers animations for each section.
- Custom cursor must have a 0.1s lag and a cyan glow effect.
