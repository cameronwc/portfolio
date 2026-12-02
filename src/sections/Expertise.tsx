import { skills } from "../content/skills";

export function Expertise() {
  return (
    <section id="expertise" className="section scroll-mt-16">
      <div className="section-container">
        <p className="eyebrow">Expertise</p>
        <h2 className="section-title max-w-3xl">
          The tools and practices I work with.
        </h2>
        <dl className="mt-10 divide-y divide-line border-y border-line">
          {skills.map((category) => (
            <div
              key={category.group}
              className="grid gap-1 py-4 sm:grid-cols-[14rem_1fr] sm:gap-8"
            >
              <dt className="text-sm font-semibold text-ink">{category.group}</dt>
              <dd className="text-[0.95rem] leading-relaxed text-muted">
                {category.items.join(", ")}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
