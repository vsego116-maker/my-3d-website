# Agent Instructions for My 3D Website

## Project Overview
This is a modern, 3D-heavy portfolio website built using Three.js, GSAP, and plain HTML/CSS. It features a dark-themed glassmorphism aesthetic with immersive background particles and geometries.

## Tech Stack
- **Three.js (r128)**: Background 3D scene in the hero section.
- **GSAP & ScrollTrigger**: All scroll-based and entry animations.
- **Vanilla JS**: Modular coordination without build tools.
- **CSS3**: Variables, glassmorphism (`backdrop-filter`), and responsive grid.

## Design Rules
- **Theme**: Dark background (`#0a0a0f`).
- **Colors**: Purple (`#7c3aed`), Cyan (`#06b6d4`), Pink (`#ec4899`).
- **Glassmorphism**: `rgba(255,255,255,0.05)` with `20px` blur.
- **Cursor**: Custom 20px circle with cyan glow and 0.1s lag.

## File Structure
- `index.html`: Main entry point.
- `assets/css/`: Modular stylesheets.
- `assets/js/`: Specialized logic files (scene, animations, cursor, main).
- `sections/`: HTML partials for reference and future modularity.

## Development Guidelines
- Always load libraries via CDN.
- Maintain the 60fps performance in Three.js.
- Ensure the character splitting utility in `animations.js` is used for title reveals.
- Parallax intensity must be capped at ±0.3.
