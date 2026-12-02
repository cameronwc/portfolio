# Cameron Cooper — Portfolio

Personal portfolio site and resume for Cameron Cooper. Built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion.

**Live site:** Deployed to GitHub Pages on push to `main`.

## Getting started

```bash
npm install
npm run dev
```

The dev server runs at [http://localhost:5173](http://localhost:5173).

## Build for production

```bash
npm run build
```

Output goes to `dist/`.

## Deployment

The GitHub Actions workflow (`.github/workflows/deploy.yml`) automatically builds and deploys to GitHub Pages on every push to `main`. No secrets or manual configuration required.

## Resume

The resume is the `/resume` page, built from the same content files as the home page (`src/content/`). After changing content, run `npm run resume` to rebuild `public/Cameron_Cooper_Resume.pdf` (needs Google Chrome installed) and commit the PDF.

`sh scripts/check-content.sh` fails if wording that must not be published appears in the source.

## Structure

```
src/
├── content/      # All copy: profile, results, experience, consulting, skills, credentials
├── components/   # Navigation, Footer, Reveal (scroll fade), ArchitectureDiagram
├── sections/     # Home page sections, in the order Home.tsx lists them
├── pages/        # Home, Resume, case study, 404
└── index.css     # Colour tokens (light and dark), shared classes, print styles
```
