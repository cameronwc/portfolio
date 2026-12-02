import { Link } from "react-router-dom";
import { profile } from "../content/profile";

export function Hero() {
  return (
    <section className="pb-14 pt-12 sm:pb-20 sm:pt-20">
      <div className="section-container">
        <p className="text-sm text-muted sm:text-base">
          <span className="font-medium text-ink">{profile.name}</span>
          <span aria-hidden="true"> · </span>
          DevSecOps and cloud security
        </p>
        <h1 className="mt-5 max-w-4xl font-serif text-[2.25rem] font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-[4rem]">
          {profile.headline}
        </h1>
        <p className="prose-measure mt-6 text-lg leading-relaxed text-muted">
          I am the {profile.role} at {profile.employer}, where I own cloud,
          application and AI security for a platform that handles sensitive
          health data. {profile.availability}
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
    </section>
  );
}
