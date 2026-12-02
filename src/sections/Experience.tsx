import { earlierRoles, wellthy } from "../content/experience";
import type { Role } from "../content/experience";
import { Reveal } from "../components/Reveal";

function RoleHeader({
  company,
  title,
  location,
  period,
  current = false,
  promotedFrom,
}: {
  company: string;
  title: string;
  location: string;
  period: string;
  current?: boolean;
  promotedFrom?: Role["promotedFrom"];
}) {
  if (promotedFrom) {
    const start = promotedFrom.period.split(" – ")[0];
    const end = period.split(" – ")[1];
    return (
      <div>
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
          <h3 className="font-serif text-2xl font-semibold text-ink">{company}</h3>
          <p className="text-sm text-muted sm:flex-none sm:text-right">
            {start} – {end}
            <span aria-hidden="true"> · </span>
            {location}
          </p>
        </div>
        <ol className="mt-4 border-l-2 border-accent pl-5">
          <li>
            <p className="font-medium text-ink">
              {title}
              <span className="ml-3 inline-block rounded-full bg-accent px-2.5 py-0.5 align-middle text-xs font-semibold text-on-accent">
                {promotedFrom.note}
              </span>
            </p>
            <p className="text-sm text-muted">{period}</p>
          </li>
          <li className="mt-3">
            <p className="text-ink/85">{promotedFrom.title}</p>
            <p className="text-sm text-muted">{promotedFrom.period}</p>
          </li>
        </ol>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
      <div>
        <h3 className="font-serif text-2xl font-semibold text-ink">
          {company}
          {current && (
            <span className="ml-3 inline-block rounded-full border border-accent/40 px-2.5 py-0.5 align-middle font-sans text-xs font-medium text-accent">
              Current
            </span>
          )}
        </h3>
        <p className="mt-1 text-ink/85">{title}</p>
      </div>
      <p className="text-sm text-muted sm:flex-none sm:text-right">
        {period}
        <span aria-hidden="true"> · </span>
        {location}
      </p>
    </div>
  );
}

export function Experience() {
  return (
    <section id="experience" className="section scroll-mt-16">
      <div className="section-container">
        <p className="eyebrow">Experience</p>
        <h2 className="section-title max-w-3xl">
          Securing software since 2017, in healthcare, enterprise and defense.
        </h2>

        <Reveal className="card mt-10 sm:p-9">
          <RoleHeader {...wellthy} current />
          <p className="prose-measure mt-4 leading-relaxed text-muted">
            {wellthy.summary}
          </p>
          <div className="mt-8 grid gap-x-12 gap-y-9 lg:grid-cols-2">
            {wellthy.themes.map((theme) => (
              <div key={theme.name}>
                <h4 className="border-b border-line pb-2 text-sm font-semibold text-accent">
                  {theme.name}
                </h4>
                <ul className="bullets mt-3">
                  {theme.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-4 divide-y divide-line">
          {earlierRoles.map((role) => (
            <Reveal key={role.company} className="py-8">
              <RoleHeader {...role} />
              <ul className="bullets prose-measure mt-4">
                {role.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
