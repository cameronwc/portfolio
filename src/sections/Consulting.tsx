import { consulting } from "../content/consulting";
import { Reveal } from "../components/Reveal";

export function Consulting() {
  return (
    <section id="consulting" className="section scroll-mt-16 bg-surface">
      <div className="section-container">
        <p className="eyebrow">Consulting</p>
        <h2 className="section-title max-w-3xl">
          Security help for teams without a security team.
        </h2>
        <p className="prose-measure mt-5 text-lg leading-relaxed text-muted">
          {consulting.intro}
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {consulting.offers.map((offer) => (
            <Reveal key={offer.title} className="rounded-xl border border-line bg-page p-6 sm:p-7">
              <h3 className="font-serif text-xl font-semibold text-ink">
                {offer.title}
              </h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">
                {offer.body}
              </p>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="prose-measure text-sm leading-relaxed text-muted">
            <span className="font-medium text-ink">Past clients: </span>
            {consulting.pastClients.join(", ")}.
          </p>
          <a href={consulting.mailto} className="btn-primary flex-none">
            Ask about consulting
          </a>
        </div>
      </div>
    </section>
  );
}
