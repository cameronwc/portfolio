import { useEffect } from "react";
import { Head } from "vite-react-ssg";
import { PageTransition } from "../components/PageTransition";
import { profile } from "../content/profile";
import { earlierRoles, wellthy } from "../content/experience";
import { resumeSkills } from "../content/skills";
import { certifications, education } from "../content/credentials";

const PDF_URL = `${import.meta.env.BASE_URL}Cameron_Cooper_Resume.pdf`;
const stripProtocol = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "");

function SectionHeading({ children }: { children: string }) {
  return (
    <h2 className="resume-heading mb-2 mt-5 border-b border-ink/70 pb-0.5 font-serif text-[1.05em] font-semibold uppercase tracking-wide text-ink">
      {children}
    </h2>
  );
}

function RoleBlock({
  title,
  company,
  location,
  period,
  bullets,
}: {
  title: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
}) {
  return (
    <section className="mt-3 first:mt-0">
      <div className="resume-keep">
        <h3 className="font-semibold text-ink">{title}</h3>
        <p className="text-muted">
          {company}, {location} | {period}
        </p>
      </div>
      <ul className="resume-list mt-1">
        {bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
    </section>
  );
}

export function Resume() {
  // The resume is always dark-on-white, on screen and in print
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = "light";
    return () => {
      delete root.dataset.theme;
    };
  }, []);

  // Resume order differs from the site: the automation work leads
  const resumeOrder = [
    "Vulnerability management and automation",
    "Leadership and influence",
    "Cloud security platform",
    "AI and LLM security",
    "Incident response and application security",
    "Software supply chain",
    "Edge and resilience",
    "Security program and compliance support",
  ];
  const wellthyBullets = [
    wellthy.resumeLead,
    ...resumeOrder.flatMap(
      (name) => wellthy.themes.find((theme) => theme.name === name)?.resume ?? []
    ),
  ];

  return (
    <PageTransition>
      <Head>
        <title>Resume — Cameron Cooper</title>
        <meta name="description" content="Resume of Cameron Cooper: security engineering, DevSecOps, cloud security and application security." />
        <link rel="canonical" href="https://cameroncooper.co/resume" />
        <meta property="og:title" content="Resume — Cameron Cooper" />
        <meta property="og:description" content="Resume of Cameron Cooper: security engineering, DevSecOps, cloud security and application security." />
        <meta property="og:url" content="https://cameroncooper.co/resume" />
        <meta name="twitter:title" content="Resume — Cameron Cooper" />
        <meta name="twitter:description" content="Resume of Cameron Cooper: security engineering, DevSecOps, cloud security and application security." />
      </Head>
      <div className="bg-page print:bg-white">
        <article className="resume mx-auto max-w-[8.5in] px-5 pb-16 pt-8 text-[0.95rem] leading-snug text-ink sm:px-10 sm:pt-12 print:max-w-none print:p-0">
          <header>
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
              <h1 className="font-serif text-3xl font-semibold tracking-tight text-ink print:text-[22pt]">
                {profile.name}
              </h1>
              <a href={PDF_URL} className="btn-secondary print:hidden" download>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="mr-2">
                  <path d="M8 2v8m0 0L5 7m3 3l3-3M3 13h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Download PDF
              </a>
            </div>
            <p className="mt-0.5 font-medium text-ink">
              Security Engineering Lead: DevSecOps, Cloud Security, Application Security
            </p>
            <p className="mt-1 text-muted">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              {" | "}
              {profile.phone}
              {" | "}
              <a href={profile.linkedin}>{stripProtocol(profile.linkedin)}</a>
              {" | "}
              <a href={profile.site}>{stripProtocol(profile.site)}</a>
            </p>
          </header>

          <SectionHeading>Summary</SectionHeading>
          <p>{profile.summary.join(" ")}</p>

          <SectionHeading>Experience</SectionHeading>
          <RoleBlock {...wellthy} bullets={wellthyBullets} />
          {earlierRoles.flatMap((role) => [
            <RoleBlock key={role.company} {...role} bullets={role.resume} />,
            ...(role.promotedFrom
              ? [
                  <RoleBlock
                    key={`${role.company}-earlier`}
                    {...role}
                    title={role.promotedFrom.title}
                    period={role.promotedFrom.period}
                    bullets={role.promotedFrom.resume}
                  />,
                ]
              : []),
          ])}

          <SectionHeading>Skills</SectionHeading>
          <ul className="space-y-0.5">
            {resumeSkills.map((category) => (
              <li key={category.group}>
                <span className="font-semibold">{category.group}: </span>
                {category.items.join(", ")}
              </li>
            ))}
          </ul>

          <SectionHeading>Certifications</SectionHeading>
          <ul className="space-y-0.5">
            {certifications
              .filter((cert) => cert.resume)
              .map((cert) => (
                <li key={cert.name}>
                  {cert.name}, {cert.issuer}, {cert.year}
                </li>
              ))}
          </ul>

          <SectionHeading>Publications</SectionHeading>
          <p>
            Author, Breaking into DevSecOps: A Practical Guide for Launching
            Your Career in Secure Software Delivery
          </p>

          <SectionHeading>Education</SectionHeading>
          <p>
            {education.degree}, {education.school}, {education.year}
          </p>
        </article>
      </div>
    </PageTransition>
  );
}
