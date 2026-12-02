# Staff-level repositioning, calm redesign and new resume

Date: 2026-12-02

## Intent

Cameron is a Senior DevSecOps Engineer II who wants staff or principal roles and is open to consulting. The site and resume currently present a senior engineer with a long task list, in a visual style Cameron calls "too edgy". They should instead present someone you would trust to own a security program: a one-person DevSecOps function covering Wellthy (which acquired Cleo) and its roughly 600 employees, run with AI agents, with results to show for it.

Two audiences: hiring panels for staff/principal security roles, and buyers of security consulting.

## Goals

- Lead with scope and outcomes, not the current job title.
- Bring the content up to date with 2024–2026 work (source: Cameron's Linear-derived draft).
- Give consulting a clear path on the site.
- Replace the dark "hacker" look with a calm, light, editorial one.
- Work well from 360px phones to wide desktops.
- A 2-page resume PDF generated from the repo, with a working link on the site.

## Non-goals

- No new case-study content. The existing AI remediation case study is restyled only.
- No CMS, blog, analytics or contact form backend.
- No change to hosting (GitHub Pages, deploy on push to `main`).

## Anti-goals

- Anything that reads like leaked internal reporting.
- Claiming the title "Staff" or "Principal". The copy shows staff-level scope; the title stays truthful.
- A site that looks like a toned-down version of the current one.

## Confidentiality rules (Cameron's decision: rounded numbers, respect company confidentiality)

Allowed, rounded:

| Published wording | Notes |
|---|---|
| 99.9%+ of vulnerabilities fixed within SLA (2026) | |
| About 3x faster average fix time than 2025 | |
| Critical and high issues fixed in under a week | |
| 5x more findings handled year over year, with the same headcount | |
| About 600 employees supported | |
| A security team of one | |
| 420+ dependency and end-of-life vulnerabilities remediated | from Linear, approximate |

Not published: attack-traffic counts, raw finding counts, SLA day counts, rehearsal/worst-case scenarios, vendor contract or pricing details, client names, incident specifics (what was exposed, where), anything about board reporting.

Naming:

- Wellthy is named (already public on the site).
- Wellthy acquired Cleo, so the copy treats it as one company: "Wellthy, about 600 employees". Cleo is not called out separately. (Cameron's decision.)
- Tools and vendors are named as skills (Datadog, Wiz, GHAS and so on), as is normal on a resume.
- Incident work is described generically, for example "led remediation of an API authorization issue: codebase audit, custom CodeQL query, access logging and abuse alerting".

Image signing and the production guard for AI coding tools are described as complete. (Cameron's decision; the Linear draft had them in progress.)

## Content corrections

- Drop the "0-day MTTR" claim everywhere. It conflicts with the real figure (critical/high fixed in days).
- "7+ years" becomes "9+ years" (first paid security and engineering work was January 2017). My call.
- Pentest years become 2023–2026.
- Fix typos carried in the old resume ("HIPPA", "databased", "sects").
- The resume carries email, phone and LinkedIn. (Cameron's decision.)

## Settled after review (all my calls unless marked)

- **Older numbers:** the table above covers Wellthy figures. "4,000+ engineers supported" (CVS Health) and "79% conversion lift, $300k revenue" (Formulated, Cameron's own company) stay; both are already public. "7+ teams" and "17+ programs" are dropped in favour of the new figures.
- **Case study:** "restyled only" gives way to the 0-day correction. Its 0-day MTTR and "7+ teams" stats are replaced with the rounded Results figures, with the smallest copy edits that keep the Problem and Outcomes sections true. No new sections.
- **Past clients:** "client names not published" means the employer's customers. The four small-business clients from the Formulated years, already on the site, are listed under Consulting. Employers and UCCS are not listed as clients.
- **Resume facts:** the old root PDF is the source for education, certifications and dates. The two Aetna entries merge into "DevSecOps Engineer, then Senior DevSecOps Engineer, May 2020 – January 2022".
- **Email:** the address already used in the site's Contact section.
- **Consulting contact:** the same email link with a "Consulting" subject line. No booking tool.

## Source for 2024–2026 content

Cameron's Linear-derived draft (shared as a photo in the working session, not in the repo). Themes and the work under each, before confidentiality edits:

- **Cloud security platform:** two platform migrations end to end (2024 PoCs of three CSPM vendors and rollout; 2026 move to Datadog Cloud Security, App and API Protection and Sensitive Data Scanner across every AWS account, EKS cluster and Azure); a 2-week parity evaluation ending in a go/no-go that consolidated tools; Kubernetes Pod Security Admission replacing a vendor admission controller; IAM Access Analyzer for least privilege; a posture dashboard for leadership.
- **AI and LLM security:** AI security audit of the LLM platform before a major launch (threat model, prompt injection, RAG poisoning, tool-call abuse, model DoS); chose and deployed an LLM prompt/response firewall with PII/PHI inspection, including the ADR and procurement; browser extension covering employee AI use; guardrails for AI coding agents (production guard, security skills, background agents that fix vulnerabilities in CI).
- **Software supply chain:** container image signing and verification; move to hardened base images after benchmarking vendors; Dependency-Track ecosystem with SBOM ingestion, license enforcement, ownership mapping and automatic EOL tickets; 420+ dependency and EOL vulnerabilities remediated; fast stack-wide response to critical CVEs.
- **Vulnerability management and automation:** single pipeline from all scanners and pentests into one system with automatic tickets, SLAs, exceptions and monthly reporting; LLM enrichment of findings with PII redaction; DAST replacement after testing six tools; GraphQL API security testing in CI.
- **Incident response and AppSec:** remediation of an API authorization issue (codebase audit, custom CodeQL query, object-access logging, abuse alerting, webhook signature verification); user session management and revocation; credential rotation response; PII scrubbed from error telemetry.
- **Edge and resilience:** backup WAF with automatic failover, all in Terraform, with runbook and cost analysis; primary WAF brought fully under Terraform; CSAM detection at edge and storage.
- **Security program and compliance:** annual third-party pentests 2023–2026 (web, iOS, Android, AI scope); company threat model with data-flow diagrams; security training platform integrated with the HRIS; evidence for ISO 27001, NIST CSF and an enterprise customer's AI security audit; monitoring for privilege changes and API abuse; SOC 2 Type II audits passed.

## Changes after Cameron's review (2026-12-02)

- **Compliance:** Cameron does not own compliance. The copy says he works with the compliance officer, helps shape controls and supplies technical evidence. No "led and passed" audit claims.
- **CVS Health:** shown as two titles with a promotion (DevSecOps Engineer, May–Sep 2020; Senior DevSecOps Engineer, Sep 2020 – Jan 2022), as two entries on the resume.
- **Hero:** larger headline with "one engineer" emphasised, plus a "1 : 600" scope panel.
- **Resume:** the download button sits beside the name.
- **Fonts:** self-hosted in `public/fonts` and preloaded, with width-matched system fallbacks, to remove layout shift. Lighthouse: 99–100 in every category on home, resume and case study.

## Changes after the independent hiring review (2026-12-02)

Facts supplied by Cameron: he is the lead at Wellthy; he presents security to the board, investors and C-suite; he sits on a security leadership group that meets every two weeks, and designs and roadmaps have changed because of it; tooling spend fell about 30% with wider coverage; findings run in the thousands per year; agents write the fixes and about 95% merge after human review, which exists because the agent has produced bad fixes; at CVS he led a team of 10 and hired about half; Formulated was part-time alongside his degree.

- Hero reframed to "I built and run security engineering for a 600-person healthcare company, as one engineer with AI agents."
- Results strip has six figures, adding "~95% of agent-written fixes merged" and "~30% lower security tooling spend". Finding volume is published only as "thousands".
- New first Wellthy theme, "Leadership and influence".
- Case study gains "Why a human stays in the loop".
- "9+ years" replaced by "7+ years full-time … consulting since 2017".
- Resume skills cut to four lines.

## Approaches considered

1. **Calm dark.** Keep the dark theme, strip the effects. Smallest change, but still reads as the same site.
2. **Light editorial.** Warm off-white page, serif headlines, navy ink, one accent, large plain numbers. Chosen by Cameron: furthest from "edgy", suits both audiences, and the resume can share the look.
3. **Light with a navy hero.** Option 2 with a dark top band. More dramatic than wanted.

For the resume, considered (a) a hand-maintained PDF, (b) a separate HTML file, (c) a `/resume` route in the site that prints to PDF. Going with (c), my call: one source of content for site and resume, and the resume is also readable on the web.

## Design

### Visual system

- **Colour:** CSS variables, light by default, dark via `prefers-color-scheme`. Light: page `#FAF8F3`, surface `#FFFFFF`, ink `#16213A`, muted text `#55607A`, hairline `#E4DFD3`, accent a deep teal `#0E5E66` (a calm descendant of today's cyan). Dark: page `#10151F`, ink `#EDEAE3`, accent lightened to pass AA. No glows, no gradients on text.
- **Type:** serif for headlines and big numbers (Source Serif 4), Inter for body. JetBrains Mono is removed. Small labels are sentence case, not tracked all-caps mono.
- **Motion:** one gentle fade-up on scroll, disabled under reduced motion. Removed: WebGL terrain, scanlines, cursor spotlight, radar pulse, magnetic buttons, per-letter name cascade, count-up numbers, timeline glow.
- **Dependencies removed:** `three`, `@types/three`. `framer-motion` stays for the fade and page transition.
- **Layout:** single column up to 720px text measure inside a 1120px container; grids collapse to one column below `sm`. Tap targets at least 44px. No horizontal scroll at 360px.
- **Performance and accessibility:** keep the Lighthouse 100s from commit `ae6e175`; AA contrast in both themes.

### Page structure (home)

```
Nav        Cameron Cooper        Work · Experience · Consulting · Resume · Contact
Hero       [serif] Security engineering for a 600-person healthcare
           company, run by one engineer and a fleet of AI agents.
           Cameron Cooper · DevSecOps and cloud security · Wellthy
           Open to staff and principal roles, and to consulting.
           [View resume]  [Get in touch]
Results    99.9%+        ~3x faster      < 1 week        5x
           fixed in SLA  average fix     critical/high   findings handled
How I work Three short paragraphs: scope (~600 people, 1 engineer),
           how agents do the volume work, what stays human (judgment, vendors, audits).
Experience Wellthy, grouped into themes, 2–3 bullets each:
             Cloud security platform · AI and LLM security · Software supply chain ·
             Vulnerability management and automation · Incident response and AppSec ·
             Edge and resilience · Security program and compliance
           Then CVS Health/Aetna, Parsons, Formulated: 3–4 bullets each.
Selected   AI remediation case study (existing page) + existing projects.
work
Expertise  Trimmed, grouped skills list.
Consulting What I take on (for example security program build-out, AI/LLM security
           review, vulnerability pipeline automation, audit readiness) and how to start.
           Past clients listed here as plain text.
Beyond     Certifications, book, photography: kept, compact, near the bottom.
work
Contact    Email and LinkedIn.
```

The Leadership section is folded into Experience and How I work. The Metrics and Clients sections become Results and part of Consulting.

### Resume

- Route `/resume`, same type and colours, single column, print stylesheet for US Letter, 2 pages.
- Order: header, 3-line summary, Wellthy (themes, strongest first, about 12 bullets), earlier roles (2–4 bullets each; the two Aetna entries merge), skills line, certifications (AWS Security Specialty, Terraform Associate, AWS Cloud Practitioner; Udemy courses dropped), education. Hobby projects dropped from the resume, kept on the site.
- `npm run resume` builds the site, serves the preview and prints `/resume` to `public/Cameron_Cooper_Resume.pdf` with headless Chrome. The PDF is committed, so CI needs no browser.
- The stale `Cameron Cooper Resume.pdf` at the repo root is deleted once the new one exists.
- Shared content lives in `src/content/` and feeds both the home page and `/resume`.

### Meta

Page title and description, Open Graph text and `public/og-image.png` (via `scripts/og-template.html`) are updated to the new positioning and look.

## Left to the builder

- Exact copy, within the rules above. Cameron reviews the copy before anything ships.
- Component breakdown, spacing scale, final dark-theme values.
- Which existing projects stay in Selected work.

## Verification

- `npm run build` clean.
- Screenshots at 375, 768 and 1440 wide, both themes, checked by eye.
- Resume PDF is exactly 2 pages and its text is selectable.
- The Resume link resolves.

## Delivery

New branch off `case-study-drama-polish` (which is 20 commits ahead of `main`). Nothing is pushed or merged without Cameron's say-so, since a push to `main` deploys.
