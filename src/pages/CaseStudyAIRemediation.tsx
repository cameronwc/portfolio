import { Link } from "react-router-dom";
import { PageTransition } from "../components/PageTransition";
import { ArchitectureDiagram } from "../components/ArchitectureDiagram";
import { Reveal } from "../components/Reveal";
import { usePageMeta } from "../hooks/usePageMeta";

const META = [
  { label: "Role", value: "Architect and lead" },
  { label: "Company", value: "Wellthy" },
  { label: "Stack", value: "Claude API, CircleCI, Python" },
];

const STEPS = [
  {
    title: "Scheduled detection",
    body: "A CircleCI cron pipeline runs on a schedule and scans the vulnerability ticket queue for open remediation work, so no human has to remember to kick anything off.",
  },
  {
    title: "Codebase analysis",
    body: "For each ticket, the system pulls the affected repository and assembles context: the vulnerable dependency or code path, surrounding code, and the project's conventions.",
  },
  {
    title: "Fix generation",
    body: "Claude analyzes the vulnerability alongside that context and generates a candidate fix scoped to the actual finding.",
  },
  {
    title: "Pull request",
    body: "The pipeline opens a pull request with the generated patch, linked back to the originating ticket for SLA tracking.",
  },
  {
    title: "Human review",
    body: "An engineer reviews, validates, and merges. The system accelerates remediation; accountability stays with people.",
  },
];

const OUTCOMES = [
  { value: "99.9%+", label: "fixed within SLA in 2026" },
  { value: "~3x", label: "faster average fix time than 2025" },
  { value: "5x", label: "more findings, same headcount" },
];

export function CaseStudyAIRemediation() {
  usePageMeta(
    "AI-Powered Vulnerability Remediation — Cameron Cooper",
    "Case study: an automated vulnerability remediation system using the Claude API and CircleCI, built at Wellthy."
  );

  return (
    <PageTransition>
      <article>
        <header className="section-container pb-12 pt-10 sm:pb-16 sm:pt-16">
          <Link to="/#work" className="text-link inline-flex min-h-[44px] items-center text-sm">
            ← Selected work
          </Link>
          <p className="eyebrow mt-4">Case study</p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            AI-powered vulnerability remediation
          </h1>
          <p className="prose-measure mt-6 text-lg leading-relaxed text-muted">
            An automated pipeline that detects open vulnerability tickets,
            analyzes the affected codebase, and generates fix pull requests,
            keeping remediation ahead of strict SLAs without pulling engineers
            off product work.
          </p>
          <dl className="mt-8 flex flex-col gap-x-10 gap-y-3 border-t border-line pt-5 sm:flex-row">
            {META.map((item) => (
              <div key={item.label}>
                <dt className="text-sm text-muted">{item.label}</dt>
                <dd className="font-medium text-ink">{item.value}</dd>
              </div>
            ))}
          </dl>
        </header>

        <section className="section">
          <div className="section-container">
            <h2 className="eyebrow">The problem</h2>
            <div className="prose-measure mt-5 space-y-4 text-lg leading-relaxed text-ink/85">
              <p>
                Wellthy's security program holds every vulnerability to a fix
                deadline. On a healthcare platform handling sensitive member
                data, that bar is non-negotiable.
              </p>
              <p>
                But as the automated vulnerability pipeline matured, detection
                outpaced human capacity: findings grew 5x in a year. Every one
                pushed to the ticketing system needed an engineer to read it,
                find the affected code, write a patch, and shepherd it through
                review, across product teams with their own roadmaps and a
                security team of one. The bottleneck wasn't finding
                vulnerabilities. It was fixing them.
              </p>
            </div>
          </div>
        </section>

        <section className="section bg-surface">
          <div className="section-container">
            <p className="eyebrow">The system</p>
            <h2 className="section-title">Detection to pull request, end to end.</h2>
            <div className="mt-10">
              <ArchitectureDiagram />
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section-container">
            <h2 className="eyebrow">How it works</h2>
            <ol className="prose-measure mt-8 space-y-7">
              {STEPS.map((step, index) => (
                <Reveal key={step.title}>
                  <li className="flex gap-5">
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 flex-none items-center justify-center rounded-full border border-accent/50 font-serif text-base font-semibold text-accent"
                    >
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 leading-relaxed text-muted">{step.body}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <section className="section bg-surface">
          <div className="section-container">
            <h2 className="eyebrow">Outcomes</h2>
            <p className="prose-measure mt-5 text-lg leading-relaxed text-ink/85">
              The system is part of how the security program kept fixing
              vulnerabilities on time while the volume of findings grew and the
              security team stayed at one person.
            </p>
            <dl className="mt-10 grid gap-8 sm:grid-cols-3">
              {OUTCOMES.map((outcome) => (
                <div key={outcome.label} className="flex flex-col border-t-2 border-accent pt-4">
                  <dt className="order-2 mt-2 text-sm text-muted">{outcome.label}</dt>
                  <dd className="order-1 font-serif text-4xl font-semibold leading-none text-ink sm:text-5xl">
                    {outcome.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="section">
          <div className="section-container flex flex-wrap gap-3">
            <Link to="/#contact" className="btn-primary">
              Get in touch
            </Link>
            <Link to="/" className="btn-secondary">
              Back to home
            </Link>
          </div>
        </section>
      </article>
    </PageTransition>
  );
}
