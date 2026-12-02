import { Link } from "react-router-dom";
import { profile } from "../content/profile";

const estate = [
  { value: "~50", label: "engineers" },
  { value: "12", label: "AWS accounts" },
  { value: "~100", label: "repositories" },
  { value: "EKS", label: "Kubernetes throughout" },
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
            I am the only security engineer at {profile.employer}, reporting
            to the CTO as {profile.role}. I own cloud, application and AI
            security for a platform that handles sensitive health data, and I
            brief its board and executives. {profile.availability}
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
          <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-page/20 pt-5">
            {estate.map((item) => (
              <div key={item.label} className="flex flex-col">
                <dt className="order-2 text-sm opacity-75">{item.label}</dt>
                <dd className="order-1 font-serif text-2xl font-semibold leading-tight">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}
