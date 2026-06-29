# Project Overview
This repository contains a high-performance 3D portfolio website built with vanilla JavaScript, Three.js, and GSAP. The design focuses on a futuristic, glassmorphism aesthetic with immersive animations and interactive background elements.

## Technical Specifications
- **3D Engine**: Three.js (r128) - Particle systems and floating geometries with mouse parallax.
- **Animations**: GSAP 3.x + ScrollTrigger - Character-level reveals and scroll-driven entry effects.
- **Styling**: Modern CSS3 - Glassmorphism, backdrop filters, and custom CSS variables.
- **Architecture**: Modular vanilla JS components.

## Key Features
- **Immersive Hero**: Dynamic Three.js scene with 800 particles and interactive geometries.
- **Custom Interaction**: Lag-following custom cursor with cyan glow and hover states.
- **Responsive Design**: Fluid layout from mobile (320px) to desktop (1920px).
- **Glassmorphism UI**: High-legibility UI elements using `backdrop-filter` and translucent borders.

## Design System
- **Background**: `#0a0a0f`
- **Primary (Purple)**: `#7c3aed`
- **Secondary (Cyan)**: `#06b6d4`
- **Accent (Pink)**: `#ec4899`
- **Font**: Space Grotesk (Google Fonts)

## Animation Guidelines
- Hero title reveal uses character-splitting for staggered entry.
- Projects scale from `0.8` on entry to provide a "popping" effect.
- Navbar adds a backdrop blur and shrinks when scrolled past 80px.
- Smooth scrolling is implemented for all internal navigation.
