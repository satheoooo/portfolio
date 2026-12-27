# Satrio Lehandika Putra — Portfolio

A responsive, design-led portfolio built with React and TypeScript. It brings together UI/UX case studies, frontend prototypes, product management work, and an interactive design-system playground.

**[Live portfolio ↗](https://portofolio.satriolehandika.workers.dev/)** · [LinkedIn](https://www.linkedin.com/in/satrio-lehandika-putra-727a70313/) · [GitHub profile](https://github.com/satheoooo)

![Live portfolio homepage — dark theme](docs/screenshots/portfolio-home.jpg)

*Current live portfolio homepage, captured from the public site.*

## Selected work

| Project | Focus | Explore |
| --- | --- | --- |
| **LensaHire** | Role-based recruitment workflows, web/mobile UI and reusable design system | [Case study ↗](https://portofolio.satriolehandika.workers.dev/#case-study/lensahire) |
| **Satu Cakrawala** | Cross-functional product planning and campus service coordination | [Case study ↗](https://portofolio.satriolehandika.workers.dev/#case-study/satu-cakrawala) |
| **KunciKarya** | React frontend prototype for creative freelancers; simulated payment and file delivery | [Case study ↗](https://portofolio.satriolehandika.workers.dev/#case-study/kunci-karya) · [Source](https://github.com/satheoooo/kunci-karya) |
| **Dibimbing** | Brand design, editorial feeds, social stories and thumbnails | [Selected work ↗](https://portofolio.satriolehandika.workers.dev/#case-study/dibimbing) |

| LensaHire | KunciKarya |
| :---: | :---: |
| ![LensaHire project cover](public/projects/lensahire-cover.png) | ![KunciKarya project cover](public/projects/kuncikarya-cover.webp) |

## Engineering highlights

- Responsive layout with light and dark themes, floating navigation, an editor-inspired hero, and keyboard-friendly controls.
- Hash-based case-study navigation, a category-filtered selected-work gallery, and a media gallery for brand work.
- Interactive design-system lab with button variants, copyable color tokens, and motion exploration.
- GSAP and Remotion for interaction and product walkthroughs; reduced-motion preferences are respected by the hero/reveal animations.
- Structured content and case studies stored separately from reusable UI components.

## Stack

| Area | Technology |
| --- | --- |
| UI | React 19, TypeScript |
| Styling | Tailwind CSS v4, CSS design tokens |
| Motion | GSAP, Remotion Player |
| Build | Vite 7, TypeScript compiler |

## Run locally

Use Node.js 20.19+ or 22.12+ and npm.

```bash
git clone https://github.com/satheoooo/portfolio.git
cd portfolio
npm install
npm run dev
```

Open the local URL shown by Vite (usually `http://localhost:5173`).

```bash
npm run build   # TypeScript check and production bundle to dist/
npm run preview # Preview the production build
```

## Project structure

```text
src/
  App.tsx                 Page composition and case-study routing
  components/             Reusable UI, navigation, gallery and motion
  data/portfolio.ts       Profile, work, experience and skills
  data/journal.ts          Case-study content
  pages/CaseStudyPage.tsx Case-study layout
  index.css               Design tokens, responsive layout, reduced motion
public/
  projects/               Case-study media and project assets
  logos/                  Organisation logos
```

Update profile and work entries in `src/data/portfolio.ts` and case-study details in `src/data/journal.ts`. The profile photo, logo and downloadable CV are local assets in `public/`.

## Accessibility and responsive design

The desktop composition is based on a 1440px Figma frame, with responsive CSS adapting layout at smaller widths. Native links and buttons support keyboard navigation, the marquee includes a pause/play control, and GSAP respects `prefers-reduced-motion`. Verify desktop, tablet and mobile layouts before publishing a design change.
