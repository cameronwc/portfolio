import { Link } from "react-router-dom";
import { Reveal } from "../components/Reveal";

const projects = [
  {
    name: "Smoke Signal",
    role: "Creator and developer",
    description:
      "An iOS app for off-grid group communication that pairs with LoRa radios: live GPS mapping, end-to-end encrypted messaging, emergency SOS alerts and GPX route import, with no cloud dependency. Built in Swift.",
    link: "https://usesmokesignal.com",
  },
  {
    name: "Home server platform",
    role: "Architect and operator",
    description:
      "A 150TB Unraid virtualization and NAS environment for 80+ users, running 30+ Docker services including Bitwarden, Nextcloud and Home Assistant, with automated off-site backups and Cloudflare-protected ingress.",
  },
  {
    name: "GraphQL-Cop",
    role: "Open-source contributor",
    description:
      "Added cookie authentication and a Dockerfile to the open-source GraphQL security scanner, so it can test authenticated endpoints inside CI pipelines.",
  },
  {
    name: "Deauthentication detector",
    role: "Hardware security",
    description:
      "A Raspberry Pi device that spots Wi-Fi deauthentication attacks and reports what it can about the source. Python, Node.js, MongoDB and Aircrack-ng.",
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

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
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
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link mt-auto inline-flex min-h-[44px] items-end pt-3 text-sm"
                >
                  usesmokesignal.com
                </a>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
