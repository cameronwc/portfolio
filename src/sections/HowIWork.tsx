import { howIWork } from "../content/profile";
import { Reveal } from "../components/Reveal";

export function HowIWork() {
  return (
    <section id="about" className="py-16 sm:py-24">
      <div className="section-container">
        <p className="eyebrow">How I work</p>
        <h2 className="section-title max-w-3xl">
          A security team of one, built to cover the work of several.
        </h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
          {howIWork.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.05}>
              <h3 className="border-t-2 border-accent pt-4 font-serif text-xl font-semibold text-ink">
                {item.title}
              </h3>
              <p className="mt-3 leading-relaxed text-muted">{item.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
