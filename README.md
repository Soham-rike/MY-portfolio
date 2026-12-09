# Soham Mukherjee — Vanilla Portfolio

A 1:1 port of the React/TanStack portfolio to plain **HTML + CSS + JavaScript**.
No build step, no framework, no npm install. Just open `index.html` in a browser.

## Files

```
vanilla/
├── index.html      # Markup for every section
├── styles.css      # All design tokens, animations, components
├── script.js       # Loader, cursor, particles, typing, reveal,
│                   # nav, tilt, projects + modal, skills, journey, form
└── assets/         # Images (hero, portrait, project shots)
```

## Run locally

Just double-click `index.html`, or for nicer behavior (relative paths, fetch):

```bash
# Any one of these from inside the vanilla/ folder:
python3 -m http.server 8080
# or
npx serve .
```

Then open [https://sohamdev.netlify.app/](https://sohamdev.netlify.app/)

## Editing tips

- **Change text / links** → edit `index.html` directly.
- **Change colors / spacing / fonts** → edit the CSS variables at the top of `styles.css` (`:root { --neon-cyan: ... }` etc.).
- **Add / edit projects** → edit the `projects` array near the top of `script.js`.
- **Add / edit timeline items** → edit the `items` array inside the `journey()` function in `script.js`.
- **Add / edit skill bars** → edit the `data` array inside `skills()` in `script.js`.

## What was preserved

- Dark cosmic palette (oklch colors) and all neon glow shadows
- Glassmorphism (`.glass`, `.glass-strong`) with backdrop blur
- Custom cursor (big glow + trailing ring + center dot)
- Animated particles canvas in the hero
- Typing effect with blinking caret
- Loader with spinning gradient ring
- Hero parallax (translateY + scale on scroll)
- Reveal-on-scroll for every section
- Project cards with 3D tilt and full-screen modal (screenshots, features, stack, live/code links)
- Animated SVG skill rings that fill in on scroll
- Alternating timeline layout
- Floating-label contact form with fake-send toast
