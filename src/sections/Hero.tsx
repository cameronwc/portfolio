import { Link } from "react-router-dom";
import { profile } from "../content/profile";

const coverage = [
  "Cloud",
  "Application",
  "AI and LLM",
  "Supply chain",
  "Vulnerability management",
  "Incident response",
];

export function Hero() {
  return (
    <section className="pb-14 pt-10 sm:pb-20 sm:pt-16 lg:pt-20">
      <div className="section-container grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-16">
        <div>
          <p className="text-sm text-muted sm:text-base">
            <span className="font-medium text-ink">{profile.name}</span>
            <span aria-hidden="true"> · </span>
            DevSecOps and cloud security
          </p>
          <h1 className="mt-5 font-serif text-[2.5rem] font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-[3.75rem]">
            I built and run security engineering for a{" "}
            <span className="whitespace-nowrap">600-person</span> healthcare
            company, as{" "}
            <em className="whitespace-nowrap text-accent">one engineer</em>{" "}
            with AI agents.
          </h1>
          <p className="prose-measure mt-6 text-lg leading-relaxed text-muted sm:text-xl sm:leading-relaxed">
            I lead security engineering at {profile.employer} as{" "}
            {profile.role}: cloud, application and AI security for a platform
            that handles sensitive health data, and the security briefings to
            its board and executives. {profile.availability}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/resume" className="btn-primary">
              View resume
            </Link>
            <a href="#contact" className="btn-secondary">
              Get in touch
            </a>
          </div>
          <p className="mt-8 text-sm text-muted">
            Case study:{" "}
            <Link to="/work/ai-remediation" className="text-link">
              AI agents that turn vulnerability tickets into fix pull requests
            </Link>
          </p>
        </div>

        {/* The ratio is the pitch: one security engineer for the whole company */}
        <aside
          aria-label="Scope at a glance"
          className="rounded-2xl bg-ink px-7 py-8 text-page sm:px-9 sm:py-10"
        >
          <p className="font-serif text-[4.5rem] font-semibold leading-none tracking-tight sm:text-[5.5rem]">
            1<span className="mx-2 opacity-50">:</span>600
          </p>
          <p className="mt-3 text-base leading-snug opacity-80">
            One security engineer for about 600 employees.
          </p>
          <ul className="mt-7 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-page/20 pt-5 text-sm lg:grid-cols-1">
            {coverage.map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="flex-none opacity-70">
                  <path d="M2.5 7.5l3 3 6-7" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
