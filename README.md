# Rohan Gaikwad — Product Design Portfolio

A cinematic, responsive portfolio showcasing Rohan Gaikwad's work and interests in UI/UX and product design. It features project case studies, design skills and process, an interactive resume, and multiple viewing profiles.

## Getting started

You need **Node.js 18 or later**.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually <http://localhost:5173>).

To create and preview a production build:

```bash
npm run build
npm run preview
```

The production site is output to `dist/`. Deploy that directory to Vercel, Netlify, or another static host. For GitHub Pages or another host that serves the site from a subpath, configure Vite's `base` option for that path before building.

## Portfolio content

Most portfolio copy and project details are maintained in [`src/data/portfolio.ts`](src/data/portfolio.ts).

| Content | Data |
| --- | --- |
| Name, role, introduction, contact details, social links | `profile` |
| Education | `education` |
| Project descriptions, tools, features, links, thumbnails | `projects` |
| Skills and supporting notes | `skillCategories`, `skillEvidence` |
| Design journey and process | `seasons` |
| Design focus cards and intro slides | `topPicks`, `introSlides` |
| Profile choices and section order | `viewerProfiles` |

Project thumbnails are in `public/images/projects/`. The resume PDF and generated portrait and social-share images are in `public/assets/`.

### Rebuilding portrait and share images

The `npm run images` script uses Sharp to generate the responsive WebP portraits and `og-image.jpg` in `public/assets/`. It expects `pic1.jpeg` (the high-resolution photo) and `pic.png` (the transparent cutout mask) in the project root. These source images are not included in the repository; the existing generated assets can be used without running this script.

## Projects featured

- **BillWise — Personal Finance & Bill Management App:** Mobile finance experience for recurring bills, due dates, shared expenses, and monthly spending.
- **Sanovia — Healthcare Appointment Booking App:** Appointment-booking experience for doctor discovery, slot selection, and appointment management.
- **ReWear — Sustainable Fashion Marketplace:** E-commerce experience for product discovery, filtering, product details, and checkout.

The projects focus on product design and interactive prototypes, with Figma, FigJam, and design-system practices represented in the portfolio.

## Technology

- React 18 and TypeScript
- Vite 6
- Tailwind CSS 4
- Framer Motion 11
- Lenis smooth scrolling

## Project structure

```text
src/
  data/portfolio.ts       Portfolio content and project data
  components/             Portfolio sections, cards, and overlays
  hooks/                  Smooth scrolling, media queries, section progress
  App.tsx                 Main experience and view/profile composition
  index.css               Global styles
public/
  assets/                 Portraits, resume PDF, and social-share image
  images/projects/        Project thumbnails
scripts/
  build-images.mjs        Portrait and social-share image generator
```

## Accessibility and interaction

- The experience respects the user's reduced-motion preference.
- Touch devices use tap interactions and swipeable project rails; hover-only effects are limited to precise-pointer devices.
- The opening sequence can be skipped with **Enter** or **Esc**.
- The intro reel supports **Space** to pause, **Left/Right Arrow** to change slides, and **Esc** to close.
- Project and resume overlays can be closed with **Esc**.
