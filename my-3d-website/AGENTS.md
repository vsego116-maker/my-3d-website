# Future Vision Platform

A modern, high-performance 3D portfolio website built with vanilla technologies and cutting-edge libraries.

## 🚀 Technology Stack
- **Three.js (r128)**: Powering the interactive WebGL background.
- **GSAP + ScrollTrigger**: Delivering smooth, scroll-based animations and text reveals.
- **Vanilla JavaScript**: Lightweight coordination without the overhead of build tools.
- **Modern CSS**: Utilizing CSS variables, glassmorphism, and responsive grid layouts.

## ✨ Core Features
- **Immersive 3D Scene**: Features a dynamic particle system and floating geometric shapes with mouse-parallax interaction.
- **Advanced Animations**: Staggered character reveals and smooth entry transitions for all major sections.
- **Glassmorphism UI**: High-end aesthetic using backdrop-filters and semi-transparent layers.
- **Custom Interaction**: A custom JavaScript-driven cursor with smooth-follow logic and interactive glow effects.
- **Responsive Design**: Fluid layout from mobile up to ultra-wide displays.

## 📁 Directory Structure
- `index.html`: Main entry point and layout definition.
- `assets/css/`: Modular stylesheets (main, components, animations).
- `assets/js/`: Component-specific logic (scene, animations, cursor, main).
- `sections/`: Reusable HTML partials for each site segment.

## 🛠 Development Guidelines
- Always load libraries via the provided CDN links in `index.html`.
- Maintain the separation of concerns between logic files.
- Ensure the custom cursor remains high-visibility across all sections.
- Test 3D performance across different viewport sizes.
