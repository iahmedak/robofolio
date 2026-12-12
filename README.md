# robofolio — ROBO/LAB

Light-theme robots / sci-fi portfolio of **Ahmed Irfan Akrami** (BE Robotics & AI, AITM Bhatkal — VTU).
15 projects: competition robotics (EdgeBot @ NRL 2025 IIT Bombay, eYRC Niti-Vahan), school builds (drone + moon rover, 2023), embedded (Croc OS), IoT, and full-stack software.

Built with Vite + React 19 + Tailwind CSS v4 + GSAP + Three.js + ShaderGradient.

## Run locally

```bash
npm install
npm run dev        # development server
```

## Build & test

```bash
npm run build:typecheck   # tsc -b && vite build
npm run test              # vitest
npm run lint              # oxlint
npm run preview           # preview production build
```

## Deployment

- **GitHub Pages:** `.github/workflows/deploy.yml` builds and publishes `dist/` on push to `main`. Base path is `/robofolio/` (see `vite.config.ts`).
- **Cloudflare Pages:** set `CF_PAGES=1` so the base path becomes `/` (handled in `vite.config.ts`).

Live: https://iahmedak.github.io/robofolio/

## Editing projects

All portfolio entries live in **`src/data/projects.ts`** — add/edit an object there (`slug`, `title`, `role`, `year`, `blurb`, `specs`) and it appears in the work index automatically. Status wording is deliberate: built / competed / in-progress / concept are labelled honestly.

## Structure

- `src/data/projects.ts` — project catalogue (source of truth)
- `src/components/` — Hero, RobotStage (3D), WorkIndex, LabBento, ProjectCard, etc.
- `docs/superpowers/plans/2026-09-14-robo-light-folio.md` — original build plan

## Author

Ahmed Irfan Akrami · GitHub [iahmedak](https://github.com/iahmedak) · LinkedIn [linkedin.com/in/iahmedak](https://linkedin.com/in/iahmedak)
