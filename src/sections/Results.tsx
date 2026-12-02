import { results } from "../content/results";
import { Reveal } from "../components/Reveal";

export function Results() {
  return (
    <section aria-labelledby="results-title" className="border-y border-line bg-surface">
      <div className="section-container py-10 sm:py-14">
        <h2 id="results-title" className="eyebrow">
          Results at Wellthy, 2026
        </h2>
        <Reveal>
          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4 md:gap-x-0">
            {results.map((result, index) => (
              <div
                key={result.label}
                className={`flex flex-col md:px-6 ${
                  index === 0 ? "md:pl-0" : "md:border-l md:border-line"
                }`}
              >
                <dt className="order-2 mt-2 text-sm font-medium text-ink">
                  {result.label}
                </dt>
                <dd className="order-1 whitespace-nowrap font-serif text-[2rem] font-semibold leading-none tracking-tight text-ink sm:text-5xl">
                  {result.value}
                </dd>
                <dd className="order-3 mt-1 text-sm leading-snug text-muted">
                  {result.note}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
