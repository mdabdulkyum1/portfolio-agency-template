MD Abdul Kyum – Portfolio (Full Stack Developer)
===============================================

This is a static portfolio website template. The demo uses sample content
(author's info). Replace name, email, phone, projects, and images with your
own before publishing your site.


Overview
--------
This is a modern, responsive, multi-page portfolio website built with:
- HTML5
- Tailwind CSS (local build; no CDN)
- Vanilla JavaScript

Pages included:
- index.html
- about.html
- services.html
- portfolio.html
- contact.html

Assets included:
- assets/css/style.css
- assets/js/main.js
- assets/images/*.svg (safe placeholders)


Getting Started (Local)
-----------------------
This is a static HTML template. The pre-built CSS (assets/css/tailwind.css)
is included, so no build step is required to run the site.

Option A (recommended):
- Use any local web server (VS Code Live Server, etc.)

Option B:
- Open index.html in your browser
  (Some browsers may restrict certain features when opened as file://. A local server is better.)

To rebuild Tailwind CSS (e.g. after editing tailwind.config.js or HTML):
- Run: npm install then npm run build


Customization
-------------
1) Brand name / text
- Edit the HTML content inside each page.

2) Colors
- Most colors are Tailwind utility classes in the HTML.
- Custom cursor + reveal animation colors are defined in:
  assets/css/style.css
  Search for: --np-accent

3) Replace images
- Placeholders are in: assets/images/
- Replace these files with your own images (or update the <img src="..."> paths):
  - assets/images/hero.svg
  - assets/images/project-1.svg
  - assets/images/project-2.svg
  - assets/images/project-3.svg

4) Theme (Dark/Light)
- Toggle button is already included in the header.
- Theme preference is saved in localStorage key: np-theme

5) Animations
- Scroll reveal: add data-reveal to any element you want to animate.
- Optional delay: data-reveal-delay="120" (in milliseconds)

6) Custom cursor
- Enabled automatically on desktop.
- Automatically disabled on touch devices and when the user prefers reduced motion.


Notes for CodeCanyon Upload
---------------------------
- Replace the placeholder social links on About/Contact/Portfolio pages (they are marked with "(update)").
- Keep the placeholders (SVG) or replace them with your own licensed images.
- Support email is set to: kyummdabdul@gmail.com


Changelog
---------
Version 1.0.0
- Initial release
- Added theme persistence, scroll reveal animations, and custom cursor
- Added placeholders + full documentation

