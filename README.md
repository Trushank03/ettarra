# Chayos

A single-page site for **Chaayos · Mindspace Airoli** — kettle-brewed chai, street-food bites and a slow pause from the corporate grind.

## Tech stack

- **React 19** + **TypeScript**
- **Vite 7** (build tool)
- **Tailwind CSS 4** + `clsx` / `tailwind-merge` for styling
- **Motion** (`motion/react`) for animations
- **Lenis** for smooth scrolling
- **React Router** for page navigation

## Getting started

```bash
npm install
npm run dev
```

Open the URL printed by Vite (usually http://localhost:5173).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Preview the production build |

## Project structure

```
src/
├── assets/        # Images
├── components/    # Shared UI (Chrome, PageHero, Ambient, ui)
├── lib/           # Data, audio, React context
├── pages/         # Home, Menu, Cafe, ChaiStudio, Visit, Reviews
├── utils/         # Helpers
├── index.css      # Tailwind + custom keyframe animations
└── main.tsx       # App entry
```
