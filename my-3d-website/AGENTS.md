# Agent Instructions for My 3D Website

## Project Overview
This project is a high-performance, immersive 3D portfolio website. It leverages Three.js for 3D rendering and GSAP for sophisticated scroll-based animations. The design follows a modern dark-theme glassmorphism aesthetic.

## Technical Stack
- **Three.js (r128)**: Used for the interactive WebGL background in the hero section.
- **GSAP (GreenSock Animation Platform)**: Handles all UI animations and ScrollTrigger effects.
- **Vanilla JavaScript**: Orchestrates the interaction between components without any build tools.
- **CSS3**: Utilizes CSS variables, Flexbox/Grid, and `backdrop-filter` for glassmorphism.
- **Fonts**: Space Grotesk (Google Fonts).
- **Libraries**: All loaded via CDN in `index.html`.

## Directory Structure
- `my-3d-website/`: Root directory.
- `assets/css/`: Modular stylesheets (`main.css`, `animations.css`, `components.css`).
- `assets/js/`: Component-based JavaScript (`scene.js`, `animations.js`, `cursor.js`, `main.js`).
- `assets/fonts/`: Placeholder for local fonts (currently using CDN).
- `sections/`: HTML partials for each main site section.

## Design System
- **Background**: `#0a0a0f`
- **Primary**: `#7c3aed` (Purple)
- **Secondary**: `#06b6d4` (Cyan)
- **Accent**: `#ec4899` (Pink)
- **Glassmorphism**: `rgba(255, 255, 255, 0.05)` background with `blur(20px)`.

## Development Guidelines
- **No NPM**: Do not add a `package.json` or use `npm install`. Stick to CDN links.
- **Modular JS**: Logic is separated into classes (e.g., `HeroScene`, `Animations`, `CustomCursor`).
- **Performance**: The 3D scene should be optimized; use `requestAnimationFrame` and handle window resizing.
- **Responsive**: Ensure the layout works from 320px to 1920px.
- **Cursor**: The custom cursor must be smooth and interact with links/buttons.

## Testing and Verification
- Verify the 3D canvas is properly attached to `#hero-canvas`.
- Ensure ScrollTrigger animations trigger at the correct scroll positions.
- Test form submission simulation.
- Check responsive breakpoints in the browser.
