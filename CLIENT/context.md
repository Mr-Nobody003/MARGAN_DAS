# Portfolio Context and Aesthetics

## Overview
Margan Das's portfolio is a modern, single-page application built with React, Vite, and Tailwind CSS. It is heavily focused on a premium, dark-mode aesthetic with fluid animations, glassmorphism, and a distinct futuristic/developer vibe.

## Color Palette & Theme
- **Background**: Very dark blue/black (`#030712`).
- **Primary Accents**: Teal (`#14b8a6` / `teal-400`, `teal-500`) used for highlights, glowing text, and borders.
- **Secondary Accents**: Occasional emeralds, indigos, and subtle colorful gradients used in backgrounds and project thumbnails to break up the monochromatic darkness.
- **Typography**: 
  - Sans: "Inter" for body text.
  - Display: "Outfit" for large headings.
  - Mono: "JetBrains Mono" for tech stacks and small labels.
- **Text Color**: Primarily `white` or `gray-300` / `gray-400` for body text to maintain high contrast without being overly harsh.

## Key Visual Elements
- **Glassmorphism**: Cards (Projects, Skills, Experience, About) use `bg-white/5` with `backdrop-blur-md` and subtle white borders (`border-white/10`).
- **Gradients & Glows**: Radial gradients in the background of sections provide subtle backlighting. Elements like the custom cursor, timeline line, and buttons cast a soft teal shadow/glow.
- **Custom Cursor**: A customized cursor with a trailing glow and an arrow icon that expands on hover over clickable elements.
- **3D Assets**: The Hero section features an interactive 3D robot built with Spline, adding depth and interactivity right at the start.

## Section Breakdown
1. **Navbar**: Floating, glassmorphic top navigation with a Pacman loading animation as a brand element. Contains standard anchor links and a hit counter.
2. **Hero**: Split layout. Left side features a dynamic typing effect, a rotating adjective list ("Modern", "Scalable", "Secure"), and a CTA to download the resume. Right side features the 3D Spline robot.
3. **About**: Split layout with a glowing, stylized profile image on the left and a glassmorphic card with staggered text animations revealing the background story on the right.
4. **Experience**: A vertical timeline layout. A lit-up glowing teal line connects the experiences, which are presented in glassmorphic cards with tech stack tags and links to certificates/reports.
5. **Projects**: A grid layout. Each project card features an image or gradient placeholder, hover effects that reveal a GitHub icon, and tech stack tags.
6. **Skills**: Categorized into a 2-column grid. Each category is a glass card containing skill badges. Skill badges have distinct colors for their respective icons.
7. **Contact**: A clean, centralized layout with a typing effect for a closing statement and an email button CTA.

## Animation & Interaction
- Powered primarily by `framer-motion`.
- Elements fade in and slide up (`y: 20` to `y: 0`) when scrolling into view.
- Hovering over buttons and cards scales them slightly, increases their border opacity, or intensifies their glow.
- The scrollbar is customized to be thin, dark, and teal on hover.
