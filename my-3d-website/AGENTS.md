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
- The 3D scene is located in `assets/js/scene.js` and should be optimized for performance.
- Animations should be smooth and trigger on scroll using GSAP ScrollTrigger.
- The custom cursor is global and defined in `assets/js/cursor.js`.
- The `splitText` utility in `animations.js` should be used for staggered text reveals to ensure consistent animation behavior across headers.

## Code Verification
- Ensure Three.js canvas resizes correctly with the window.
- Verify that ScrollTrigger markers are removed in production.
- Check that the glassmorphism effect remains legible on different backgrounds.
- Confirm that the custom cursor follows the mouse with the specified 0.1s lag.
