import { Link } from "react-router-dom";
import { Reveal } from "../components/Reveal";

const projects: {
  name: string;
  role: string;
  description: string;
  link?: { href: string; label: string };
}[] = [
  {
    name: "Sluice",
    role: "Creator, open source",
    description:
      "An AI governance control plane for regulated industries. One control plane with three ways in (browser extension, LiteLLM proxy and SDK), a Cedar policy engine, PII and PHI scanning, ClickHouse audit logging and a Next.js dashboard. Apache-2.0.",
    link: { href: "https://cameronwc.github.io/sluice-ai-website/", label: "Sluice website" },
  },
  {
    name: "GraphQL-Cop",
    role: "Open-source contributor",
    description:
      "Added cookie authentication and a Dockerfile to the open-source GraphQL security scanner, so it can test authenticated endpoints inside CI pipelines.",
  },
  {
    name: "Smoke Signal",
    role: "Creator and developer",
    description:
      "An iOS app for off-grid group communication that pairs with LoRa radios: live GPS mapping, end-to-end encrypted messaging, emergency SOS alerts and GPX route import, with no cloud dependency. Built in Swift.",
    link: { href: "https://usesmokesignal.com", label: "usesmokesignal.com" },
  },
  {
    name: "Cairn",
    role: "Creator and developer",
    description:
      "Turns a folder of geotagged hike photos into a pair of 3D-printable models, terrain and trail, for a two-colour print with the route raised on the mountain. A Python pipeline of standalone CLI stages. Alpha.",
  },
  {
    name: "iOS apps",
    role: "Solo developer",
    description:
      "LEAP!, a platform jump game live on the App Store. Preplate, a nutrition and meal-planning app, and suzfit, a workout tracker, both built in Swift and SwiftUI and submitted to App Store review in August 2026.",
    link: {
      href: "https://apps.apple.com/us/app/leap-platform-jump-game/id6762069983",
      label: "LEAP! on the App Store",
    },
  },
  {
    name: "Home server platform",
    role: "Architect and operator",
    description:
      "A 150TB virtualization and storage environment for 80+ users, running 30+ Docker services with off-site backups and Cloudflare-protected ingress.",
  },
];

export function Projects() {
  return (
    <section id="work" className="section scroll-mt-16">
      <div className="section-container">
        <p className="eyebrow">Selected work</p>
        <h2 className="section-title max-w-3xl">
          One case study, and things I build on my own time.
        </h2>

        <Reveal className="mt-10">
          <Link
            to="/work/ai-remediation"
            className="card group block transition-colors hover:border-accent/60 sm:p-9"
          >
            <p className="text-sm font-medium text-accent">Case study · Wellthy</p>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-ink sm:text-3xl">
              AI-powered vulnerability remediation
            </h3>
            <p className="prose-measure mt-3 leading-relaxed text-muted">
              How a scheduled pipeline on the Claude API turns vulnerability
              tickets into fix pull requests that engineers review and merge.
            </p>
            <span className="text-link mt-5 inline-block">
              Read the case study
            </span>
          </Link>
        </Reveal>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <Reveal key={project.name} className="card flex flex-col">
              <p className="text-sm text-muted">{project.role}</p>
              <h3 className="mt-1 font-serif text-xl font-semibold text-ink">
                {project.name}
              </h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
                {project.description}
              </p>
              {project.link && (
                <a
                  href={project.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link mt-auto inline-flex min-h-[44px] items-end pt-3 text-sm"
                >
                  {project.link.label}
                </a>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
