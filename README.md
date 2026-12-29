<div align="center">

<h1>Satrio · Portfolio</h1>

<p><strong>Bridging product strategy, UI/UX design, and frontend execution.</strong></p>

<p>A design-led portfolio that brings together case studies, interactive prototypes,<br>and product management work in a responsive browser experience.</p>

<p>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript" alt="TypeScript 5.9">
  <img src="https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite" alt="Vite 7">
  <img src="https://img.shields.io/badge/Tailwind-4-06B6D4?style=flat-square&logo=tailwindcss" alt="Tailwind CSS 4">
</p>

<p>
  <a href="https://portofolio.satriolehandika.workers.dev/"><strong>Live portfolio ↗</strong></a> ·
  <a href="#features">Features</a> ·
  <a href="#getting-started">Getting started</a> ·
  <a href="#testing">Testing</a> ·
  <a href="#project-structure">Structure</a>
</p>

<img src="docs/screenshots/portfolio-home.jpg" width="960" alt="Portfolio homepage in dark mode with the editor-inspired introduction">

</div>

## Overview

This portfolio is a personal showcase of **Satrio Lehandika Putra's** work across UI/UX design, product management, frontend development and brand design. Its visual direction combines a design-workspace canvas with restrained glass surfaces, a floating navigation bar, and interactive motion.

The website itself is a React application; the work featured within it spans different disciplines. The case studies identify the contribution and scope of each project.

## Features

| Experience | What to explore |
| --- | --- |
| **Interactive introduction** | Editor-inspired hero with animated collaboration cursors and navigation shortcuts |
| **Selected works** | Category filters and dedicated case studies with shareable hash-based routes |
| **Brand gallery** | Feeds, stories and thumbnails grouped for easier browsing |
| **Design playground** | Button state explorer, copyable color tokens and component anatomy |
| **Motion** | GSAP transitions and Remotion-powered product walkthroughs |
| **Responsive interface** | Light and dark themes, mobile navigation and reduced-motion handling |

## Selected work

| Project | Contribution | Explore |
| --- | --- | --- |
| **LensaHire · PT TOG Indonesia** | UI/UX design and design system: recruitment workflows and reusable Figma components (design, not application development) | [Case study ↗](https://portofolio.satriolehandika.workers.dev/#case-study/lensahire) |
| **Satu Cakrawala** | Product management: cross-functional coordination, requirements and sprint planning | [Case study ↗](https://portofolio.satriolehandika.workers.dev/#case-study/satu-cakrawala) |
| **KunciKarya** | Frontend development: React prototype with simulated payment and file delivery | [Case study ↗](https://portofolio.satriolehandika.workers.dev/#case-study/kunci-karya) · [Source](https://github.com/satheoooo/kunci-karya) |
| **Dibimbing** | Brand design: editorial feeds, social stories and thumbnails | [Gallery ↗](https://portofolio.satriolehandika.workers.dev/#case-study/dibimbing) |

| LensaHire | KunciKarya |
| :---: | :---: |
| <img src="public/projects/lensahire-cover.png" alt="LensaHire project cover" width="460"> | <img src="public/projects/kuncikarya-cover.webp" alt="KunciKarya project cover" width="460"> |

Images are existing portfolio assets; the homepage screenshot represents the site when captured.

## Technology

| Layer | Tools |
| --- | --- |
| User interface | React 19, TypeScript |
| Styling | Tailwind CSS 4, CSS design tokens |
| Motion | GSAP, Remotion Player |
| Tooling | Vite 7, npm, TypeScript compiler |

## Getting started

### Requirements

The portfolio is a browser application, so no desktop installer is needed. Local development targets Linux, Windows and macOS with the following tools:

- [Git](https://git-scm.com/downloads).
- [Node.js 24](https://nodejs.org/) with npm, recommended so the TypeScript tests run natively. The locked Vite 7 dependency accepts Node.js 20.19+ in the 20.x series or 22.12+.
- A modern browser (Chrome, Edge, Firefox or Safari).

| OS | Terminal |
| --- | --- |
| Linux | Terminal (Bash or compatible shell) |
| Windows | PowerShell; alternatively Git Bash |
| macOS | Terminal (zsh or Bash) |

These are cross-platform setup instructions, not a claim of a completed test matrix across all three operating systems.

### Linux

Install Git and Node.js using the official installers or your distribution's package manager. Check versions before cloning.

```bash
git --version
node --version
npm --version
git clone https://github.com/satheoooo/portfolio.git
cd portfolio
npm ci
npm run dev
```

### Windows

Install Git and Node.js from the links above. Open a new PowerShell window after installation.

```powershell
git --version
node --version
npm --version
git clone https://github.com/satheoooo/portfolio.git
cd portfolio
npm ci
npm run dev
```

If PowerShell blocks the npm script wrapper, use Command Prompt or Git Bash rather than disabling system execution policies.

### macOS

Install Git and Node.js from the links above; if macOS prompts for developer tools when running Git, follow its installation prompt. Open Terminal.

```bash
git --version
node --version
npm --version
git clone https://github.com/satheoooo/portfolio.git
cd portfolio
npm ci
npm run dev
```

On all platforms, open the local URL printed by Vite (usually `http://localhost:5173`). Keep the terminal running while browsing. Press **Ctrl+C** to stop the server. No API keys or backend setup are needed for this frontend.

## Testing

### Automated checks

From the project directory, with Node.js 24 and dependencies installed:

```bash
node --test tests/heroTimeline.test.mjs
npm run build
npm run preview
```

- The Node test runner checks hero cursor waypoints, arc interpolation, press, drag, fade and placement states. This is a direct test command; the manifest does not define `npm test`.
- `npm run build` runs TypeScript compilation and creates the production bundle in `dist/`.
- Open the preview URL printed by Vite (usually `http://localhost:4173`) to inspect that bundle. Stop the preview with **Ctrl+C**.

### Manual browser checklist

| Check | Expected result |
| --- | --- |
| Open the homepage | Hero and navigation appear; introduction finishes in its readable state |
| Works | Category filters update the visible projects; open and close each case study |
| Direct links | Open `/#case-study/lensahire`, refresh and verify that the case study remains accessible |
| Playground | Button states respond, token values can be copied (or shown for manual copying), component anatomy can be explored |
| Theme and viewport | Toggle light/dark and use browser responsive tools at 390px, 768px and 1440px |
| Keyboard and motion | Navigate with Tab, activate links and controls, test mobile menu Escape, enable reduced motion |
| Production preview | Inspect DevTools for errors or missing images, and repeat the navigation checks |

These checks verify the portfolio website, not the external products or services represented in the case studies.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm ci` | Install exact dependencies from the lockfile |
| `npm run dev` | Start a development server with live updates |
| `node --test tests/heroTimeline.test.mjs` | Run hero motion tests with Node.js 24 |
| `npm run build` | Type-check and build static output |
| `npm run preview` | Serve the production bundle locally |

## Project structure

```text
src/
  App.tsx                    Page composition and case-study routing
  components/                UI, navigation, galleries and motion
  data/portfolio.ts           Work and profile content
  data/journal.ts             Case-study content
  data/heroMotion.ts          Hero timeline data
  pages/CaseStudyPage.tsx     Case-study layout
  index.css                  Tokens and responsive styles
public/
  projects/                  Project media
  logos/                     Organization and tool logos
docs/screenshots/            README preview
tests/                       Hero motion tests
```

For content updates, start with `src/data/portfolio.ts` and `src/data/journal.ts`. See [design notes](DESIGN.md) and [architecture notes](specs/architecture.md) for the original design direction and implementation context.

## Troubleshooting

| Symptom | What to do |
| --- | --- |
| `git` or `npm` not recognized | Install the required tool, reopen the terminal and check its version |
| Vite or TypeScript rejects the Node version | Use Node.js 24 and run `npm ci` again |
| Local page does not open | Keep the server running and use the exact URL/port it prints |
| Clipboard permission unavailable | Use the hex value displayed under the swatch, or open the app on localhost |
| Missing images or case study URL | Run through Vite or its production preview, not by opening `index.html` directly. Preserve the hash fragment for case studies |

---

<div align="center">

<strong>Satrio Lehandika Putra</strong><br>
<a href="https://portofolio.satriolehandika.workers.dev/">Portfolio</a> · <a href="https://www.linkedin.com/in/satrio-lehandika-putra-727a70313/">LinkedIn</a> · <a href="https://github.com/satheoooo">GitHub</a>

</div>
