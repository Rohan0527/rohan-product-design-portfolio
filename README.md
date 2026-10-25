# Rohan Gaikwad — Product Design Portfolio

A personal portfolio for showcasing product design and UI/UX projects, design skills and process, and professional information. The experience includes interactive project details, multiple portfolio views, an intro reel, and a resume viewer.

## Featured projects

- **[BillWise — Personal Finance & Bill Management App](https://uxpilot.ai/s/43e5cf6321025e417daa33048baea207):** A mobile-first finance experience for recurring bills, due dates, shared expenses, and monthly spending.
- **[Sanovia — Healthcare Appointment Booking App](https://uxpilot.ai/s/540510b118a1cb13ce64acf96d92cda9):** An appointment-booking experience for doctor discovery, appointment slots, and appointment management.
- **[ReWear — Sustainable Fashion Marketplace](https://uxpilot.ai/s/1aeaa550593bfe2d3e5a83e6c0d72834):** An e-commerce experience for product discovery, search filters, product details, and checkout.

The links above are the project destinations configured in the portfolio.

## Technology

- React 18 and TypeScript
- Vite 6
- Tailwind CSS 4
- Framer Motion 11
- Lenis smooth scrolling

## Getting started

Requires **Node.js 18 or later** and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually <http://localhost:5173>.

## Build and preview

Create a production build and serve it locally:

```bash
npm run build
npm run preview
```

The static production site is generated in `dist/`.

## Project structure

```text
public/
  assets/                 Portraits, resume PDF, social-share image
  images/projects/        BillWise, Sanovia, and ReWear thumbnails
scripts/
  build-images.mjs        Portrait and social-share image generator
src/
  components/             Portfolio sections, project cards, and overlays
  data/portfolio.ts       Portfolio content, project details, and links
  hooks/                  Smooth scrolling, media queries, section progress
  App.tsx                 Main experience and portfolio-view composition
  index.css               Global styles
  main.tsx                Application entry point
index.html                Page metadata and Vite entry
package.json              Dependencies and npm scripts
vite.config.ts            Vite and build configuration
tsconfig*.json            TypeScript configuration
```

## Portfolio assets and content

- Project thumbnails are stored in `public/images/projects/`.
- The resume PDF is `public/assets/Rohan-Gaikwad-Resume-2026.pdf`.
- Portrait and social-sharing images are stored in `public/assets/`.
- Project descriptions, contact and social links, skills, and other portfolio content are maintained in `src/data/portfolio.ts`.

The optional `npm run images` script regenerates the portrait and social-sharing assets. It requires `pic1.jpeg` and `pic.png` in the project root; those source images are not included in the repository. The existing generated assets are sufficient for normal development and production builds.

## Deployment

The project is built as a static Vite site. In the current setup, the GitHub repository is connected to Vercel for automatic deployment from `main`. Check the Vercel deployment status to confirm whether a particular push has completed.

## Accessibility and interaction

- The experience respects the reduced-motion preference.
- Touch devices use tap interactions and swipeable project rails.
- The opening sequence can be skipped with **Enter** or **Esc**.
- The intro reel supports **Space** to pause, **Left/Right Arrow** to change slides, and **Esc** to close.
- Project and resume overlays can be closed with **Esc**.
