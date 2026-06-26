# Agent Instructions for My 3D Website

## Project Overview
This is a modern, 3D-heavy portfolio website built using Three.js, GSAP, and plain HTML/CSS. It follows a dark-themed glassmorphism aesthetic.

## Tech Stack
- **Three.js (r128)**: Powering the background 3D scene in the hero section. Loaded via CDN.
- **GSAP & ScrollTrigger**: Handling all scroll-based and entry animations. Loaded via CDN.
- **Vanilla JS**: Coordinating the components without build tools or npm.
- **CSS3**: Using modern features like `backdrop-filter`, CSS variables, and flexbox/grid.
- **Space Grotesk**: Primary font loaded from Google Fonts.

## Design Rules
- **Dark theme**: body background `#0a0a0f`
- **Color palette**: purple `#7c3aed`, cyan `#06b6d4`, pink `#ec4899`
- **Glassmorphism cards**: background `rgba(255,255,255,0.05)`, backdrop-filter `blur(20px)`, border `1px solid rgba(255,255,255,0.1)`
- **Gradient text**: background `linear-gradient(135deg, #7c3aed, #06b6d4, #ec4899)`, `-webkit-background-clip text`
- **Custom cursor**: 20px circle that follows mouse with 0.1s lag, glows with cyan color.

## Development Guidelines
- All files in this project must be created with full, production-ready content; placeholders, TODOs, or incomplete sections are strictly prohibited.
- No npm or build steps are used. All libraries are loaded via CDN in `index.html`.
- Maintain the modular structure of JS and CSS files.
- The 3D scene is located in `assets/js/scene.js` and is explicitly attached to the `#hero-canvas` element.
- Animations should be smooth and trigger on scroll using GSAP ScrollTrigger.
- The project is built as a static 3D website.
- Project grid items in `animations.css` must have an initial state of `scale(0.8)` and `opacity: 0` for GSAP scroll animations.
- To prevent awkward word wrapping during character-level GSAP animations, the `splitText` utility in `animations.js` wraps individual words in spans with `white-space: nowrap` before decomposing them into characters.
- To maintain gradient text visibility when using GSAP to animate split characters, child spans must be configured to inherit `-webkit-text-fill-color` from the parent element to preserve `-webkit-background-clip: text` effects.
- For local development and verification, the project can be served using the command: `python3 -m http.server 8080 --directory my-3d-website/`.

## Code Verification
- Ensure Three.js canvas resizes correctly with the window.
- Verify that ScrollTrigger markers are removed in production.
- Check that the glassmorphism effect remains legible on different backgrounds.
- The custom cursor and its glow effect are initially hidden via CSS and only made visible through JavaScript upon the first detected 'mousemove' event.
