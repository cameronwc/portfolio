# Staff Positioning Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reposition the portfolio and resume for staff/principal roles and consulting, in a calm light editorial design that works from 360px to wide desktop.

**Architecture:** Content moves out of section components into typed modules under `src/content/`, which feed both the home page and a new `/resume` route. Styling moves to CSS-variable colour tokens (light default, dark by system setting) exposed through Tailwind. The resume PDF is printed from `/resume` by headless Chrome and committed.

**Tech Stack:** React 18, TypeScript, Tailwind 3, Vite 6, framer-motion (fade only), react-router 6. `three` is removed.

**Spec:** `docs/superpowers/specs/2026-12-02-staff-positioning-redesign-design.md`

## Global Constraints

- Published numbers, exactly: "99.9%+" fixed within SLA (2026); "about 3x faster" average fix time than 2025; critical and high fixed "in under a week"; "5x" more findings handled with the same headcount; "about 600 employees"; "420+" dependency and end-of-life vulnerabilities; "4,000+ engineers" (CVS); "79%" and "$300k" (Formulated).
- Never published: "0-day", "Cleo", attack-traffic counts, raw finding counts, SLA day counts, rehearsal scenarios, contract or pricing details, employer customer names, incident specifics, board reporting.
- No "Staff" or "Principal" as a held title. Current title is "Senior DevSecOps Engineer II".
- "9+ years". Pentests "2023–2026". Spell "HIPAA".
- Image signing and the production guard for AI coding tools are described as complete.
- Colours: light page `#FAF8F3`, surface `#FFFFFF`, ink `#16213A`, muted `#55607A`, hairline `#E4DFD3`, accent `#0E5E66`; dark page `#10151F`, ink `#EDEAE3`. AA contrast in both themes.
- Type: Source Serif 4 for headlines and large numbers, Inter for body. No monospace, no tracked all-caps labels.
- Motion: one fade-up on scroll, off under `prefers-reduced-motion`.
- No horizontal scroll at 360px. Tap targets at least 44px.
- Nothing is pushed or merged; a push to `main` deploys.

## Review Focus

1. A 360px-wide phone: long tokens ("Dependency-Track", email address, tool lists) must wrap, not widen the page. Pinned in Task 6.
2. A visitor whose system is in dark mode prints or opens `/resume`: the resume must render and print dark-on-white. Pinned in Task 5.
3. A direct visit or refresh on `/resume` on GitHub Pages (served through `404.html`): the route must render, and the PDF link must resolve under `import.meta.env.BASE_URL`. Pinned in Task 5.
4. Dark theme: accent text and muted text on the dark page must still pass AA. Pinned in Task 6.
5. Banned wording creeping back in through copied old copy. Pinned in Task 2 with a grep that runs again in Task 6.

---

### Task 1: Theme foundation and removal of effects

**Files:**
- Modify: `tailwind.config.ts`, `src/index.css`, `index.html`, `package.json`, `src/components/Navigation.tsx`, `src/components/Footer.tsx`, `src/components/PageTransition.tsx`
- Delete: `src/components/WireframeTerrain.tsx`, `src/components/Magnetic.tsx`

**Interfaces:**
- Produces: Tailwind colours `page`, `surface`, `ink`, `muted`, `line`, `accent` (each backed by a CSS variable, usable as `bg-page`, `text-ink`, `border-line` and so on); font families `font-serif` (Source Serif 4) and `font-sans` (Inter); CSS classes `.section-container` (max width 1120px, 20px side padding, 32px from `sm`), `.prose-measure` (max width 720px), `.eyebrow` (small sentence-case label in `muted`), `.card` (surface, hairline border, 12px radius), `.btn-primary`, `.btn-secondary` (min height 44px); component `<Reveal>` exported from `src/components/Reveal.tsx` (children fade up once on scroll; renders children unanimated under reduced motion).
- Nav links, in order: Work (`#work`), Experience (`#experience`), Consulting (`#consulting`), Resume (`/resume`), Contact (`#contact`).

- [ ] **Step 1:** Create branch `calm-redesign` from the current branch.
- [ ] **Step 2:** `npm uninstall three @types/three`; delete the two components.
- [ ] **Step 3:** Define the tokens in `src/index.css` on `:root`, with dark values under `@media (prefers-color-scheme: dark)`; map them in `tailwind.config.ts`. Remove `.glass`, `.glow`, `.scanlines`, `.gradient-border`, glow shadows and the `accent` 50–950 scale. Set `color-scheme: light dark`.
- [ ] **Step 4:** In `index.html`, swap the font request to Inter (400, 500, 600) and Source Serif 4 (400, 600), keeping the non-blocking load pattern; update `theme-color` for both schemes.
- [ ] **Step 5:** Restyle Navigation (plain bar, hairline bottom border on scroll, no progress bar glow; mobile menu full-width with 44px rows) and Footer. Add `Reveal`.
- [ ] **Step 6:** Run `npx tsc --noEmit`. Expected: errors only in files that imported the deleted components (fixed in Task 3).
- [ ] **Step 7:** Commit.

### Task 2: Content modules

**Files:**
- Create: `src/content/profile.ts`, `src/content/results.ts`, `src/content/experience.ts`, `src/content/consulting.ts`, `src/content/skills.ts`, `src/content/credentials.ts`, `scripts/check-content.sh`

**Interfaces:**
- Produces:
  - `profile: { name: string; role: string; employer: string; headline: string; availability: string; email: string; linkedin: string; summary: string[] }`
  - `results: { value: string; label: string; note: string }[]` (four entries, values from Global Constraints)
  - `howIWork: { title: string; body: string }[]` (three entries) in `profile.ts`
  - `wellthy: { company: string; title: string; location: string; period: string; summary: string; themes: { name: string; bullets: string[]; resume: string[] }[] }` where `resume` is the subset of bullets printed on the resume (about 12 in total)
  - `earlierRoles: { company: string; title: string; location: string; period: string; bullets: string[]; resume: string[] }[]`
  - `consulting: { offers: { title: string; body: string }[]; pastClients: string[]; mailto: string }`
  - `skills: { group: string; items: string[] }[]`
  - `certifications: { name: string; issuer: string; year: string }[]`, `education: { degree: string; school: string; year: string }`

- [ ] **Step 1:** Write `scripts/check-content.sh`: fails if `grep -rniE "0-day|cleo|58,000|HIPPA|1,868|99\.94|principal engineer at|staff engineer at" src public/*.html index.html` matches. Run it. Expected: FAIL on the existing "0-day" copy.
- [ ] **Step 2:** Write the modules. Wellthy themes and their source material are listed in the spec under "Source for 2024–2026 content"; apply the confidentiality rules. Seven themes, two or three bullets each. Email and LinkedIn are copied from `src/sections/Contact.tsx`. Past clients: Resident Inspect, Innovative Property Solutions, Logan Cooper Counseling, Coast Party Rental. Earlier roles: CVS Health / Aetna (May 2020 – January 2022, one merged entry), Parsons, Formulated. Certifications: AWS Certified Security – Specialty (2022), HashiCorp Certified Terraform Associate (2022), AWS Certified Cloud Practitioner (2021). Education: BS Computer Security, University of Colorado Colorado Springs, 2019.
- [ ] **Step 3:** Commit.

### Task 3: Home page sections

**Files:**
- Modify: `src/pages/Home.tsx`, `src/sections/Hero.tsx`, `src/sections/Experience.tsx`, `src/sections/Expertise.tsx`, `src/sections/Projects.tsx`, `src/sections/Certifications.tsx`, `src/sections/Book.tsx`, `src/sections/Photography.tsx`, `src/sections/Contact.tsx`
- Create: `src/sections/Results.tsx`, `src/sections/HowIWork.tsx`, `src/sections/Consulting.tsx`
- Delete: `src/sections/Metrics.tsx`, `src/sections/Clients.tsx`, `src/sections/Leadership.tsx`, `src/sections/About.tsx`

**Interfaces:**
- Consumes: everything Task 1 and Task 2 produce.
- Produces: section ids `work`, `experience`, `consulting`, `contact`.

- [ ] **Step 1:** Home order: Hero, Results, HowIWork, Experience, Projects (id `work`, titled "Selected work"), Expertise, Consulting, Certifications, Book, Photography, Contact.
- [ ] **Step 2:** Hero: left-aligned, serif headline from `profile.headline` (clamp 2.25rem to 4rem), a line with name, role and employer, the availability line, two buttons ("View resume" to `/resume`, "Get in touch" to `#contact`), and a text link to the case study. No background effects. Height is content-driven, not `min-h-screen`.
- [ ] **Step 3:** Results: four figures in serif, 2 columns on phones, 4 from `md`, hairline dividers. Static numbers.
- [ ] **Step 4:** Experience: Wellthy card with themes as a 2-column grid from `lg` (one column below), each theme a small heading and its bullets, all visible (no "show more"). Earlier roles as compact entries beneath.
- [ ] **Step 5:** Consulting: offers as cards (1 column, 2 from `sm`), past clients as one line of text, button using `consulting.mailto`.
- [ ] **Step 6:** Restyle the remaining sections with the tokens; Certifications, Book and Photography become compact. Photography keeps its images, with `loading="lazy"`.
- [ ] **Step 7:** Run `npm run build`. Expected: succeeds.
- [ ] **Step 8:** Commit.

### Task 4: Case study and not-found pages

**Files:**
- Modify: `src/pages/CaseStudyAIRemediation.tsx`, `src/components/ArchitectureDiagram.tsx`, `src/pages/NotFound.tsx`

- [ ] **Step 1:** Restyle all three with the tokens; the diagram's strokes and labels use `ink`, `muted` and `accent` so it reads in both themes.
- [ ] **Step 2:** Replace the "0-day MTTR" and "7+ teams" stats and any sentence built on them with the Results figures, changing as little other copy as possible.
- [ ] **Step 3:** Run `npm run build` and `sh scripts/check-content.sh`. Expected: both pass.
- [ ] **Step 4:** Commit.

### Task 5: Resume route and PDF

**Files:**
- Create: `src/pages/Resume.tsx`, `scripts/build-resume.sh`, `public/Cameron_Cooper_Resume.pdf`
- Modify: `src/App.tsx`, `src/index.css`, `package.json`
- Delete: `Cameron Cooper Resume.pdf`

**Interfaces:**
- Consumes: Task 2 modules (`resume` arrays, `skills`, `certifications`, `education`, `profile`).
- Produces: route `/resume`; npm script `resume`; the PDF at `${import.meta.env.BASE_URL}Cameron_Cooper_Resume.pdf`.

- [ ] **Step 1:** `Resume.tsx`: single column, order per the spec (header, summary, Wellthy by theme, earlier roles, skills, certifications, education). A "Download PDF" link shown on screen only. Header carries email, phone ((719) 900-8036) and LinkedIn. The page forces the light palette regardless of system theme (a `data-theme="light"` wrapper that resets the variables).
- [ ] **Step 2:** Print CSS: `@page { size: Letter; margin: 0.6in }`; hide nav, footer and the download link; 10pt body; `break-inside: avoid` on role headers and bullets.
- [ ] **Step 3:** `scripts/build-resume.sh`: `npm run build`, start `vite preview` on a free port, run Chrome headless with `--print-to-pdf=public/Cameron_Cooper_Resume.pdf --no-pdf-header-footer --virtual-time-budget=5000` against `/resume`, stop the preview. Add `"resume": "sh scripts/build-resume.sh"`.
- [ ] **Step 4:** Run `npm run resume`, then `mdls -name kMDItemNumberOfPages public/Cameron_Cooper_Resume.pdf`. Expected: `2`. If not, trim `resume` bullets in the content modules, not the font size below 9.5pt.
- [ ] **Step 4a (resume scanners):** The resume must parse cleanly in applicant tracking systems:
  - Section headings are exactly "Summary", "Experience", "Skills", "Certifications", "Education".
  - One column, real `h1`/`h2`/`h3`/`ul` markup, no tables, no icons or images, no text in page headers or footers. Contact details are plain text in the body, with the email and LinkedIn URL written out in full.
  - Each role prints as title, company, location and dates on predictable lines, with dates as "Jan 2022 – Present" (month and year, same format throughout).
  - Skills are a plain comma-separated list per group, using the terms job postings use, with the acronym and the full name where both are searched (for example "SAST (static analysis)", "CSPM (cloud security posture management)").
  - The summary names the target role family in plain words ("security engineering", "DevSecOps", "cloud security", "application security").
  - Verify by extracting the PDF's text (`mdimport -d2` or `textutil`/`pdftotext` if available, otherwise Chrome's text layer): the text comes out in reading order, every bullet is present, no ligature or symbol garbage, and bullets use a plain "•" or "-".
- [ ] **Step 5:** With the preview running, request `/resume` directly. Expected: the resume renders (the build copies `index.html` to `404.html`).
- [ ] **Step 6:** `git rm "Cameron Cooper Resume.pdf"`; commit.

### Task 6: Meta, social image and full check

**Files:**
- Modify: `index.html`, `src/hooks/usePageMeta.ts` call sites, `scripts/og-template.html`, `public/og-image.png`, `README.md`

- [ ] **Step 1:** Title "Cameron Cooper — Security engineering, DevSecOps and cloud security"; description built from `profile.headline`. Update Open Graph and Twitter tags to match.
- [ ] **Step 2:** Rework `scripts/og-template.html` in the new look and re-render `public/og-image.png` at 1200×630 with headless Chrome.
- [ ] **Step 3:** Screenshot `/`, `/work/ai-remediation` and `/resume` at 360, 768 and 1440 wide in light and dark. Check by eye: no clipped or overlapping text, no horizontal scroll (also assert `document.documentElement.scrollWidth <= innerWidth` at 360), accent and muted text legible in dark.
- [ ] **Step 4:** Run `npm run build` and `sh scripts/check-content.sh`. Expected: both pass.
- [ ] **Step 5:** Note `npm run resume` in the README; commit.
