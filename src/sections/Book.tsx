import { Reveal } from "../components/Reveal";

export function Book() {
  return (
    <section id="book" className="section">
      <div className="section-container">
        <Reveal className="flex flex-col gap-8 sm:flex-row sm:items-center sm:gap-12">
          <img
            src={`${import.meta.env.BASE_URL}book-cover.jpg`}
            alt="Breaking into DevSecOps book cover"
            width={176}
            height={264}
            loading="lazy"
            decoding="async"
            className="h-auto w-36 flex-none rounded-md border border-line shadow-sm sm:w-44"
          />
          <div>
            <p className="eyebrow">Book</p>
            <h2 className="section-title">Breaking into DevSecOps</h2>
            <p className="mt-2 font-serif text-lg text-ink/85">
              A Practical Guide for Launching Your Career in Secure Software
              Delivery
            </p>
            <p className="prose-measure mt-4 leading-relaxed text-muted">
              A hands-on guide that runs from security fundamentals through
              building DevSecOps pipelines and threat modeling to landing a
              first role. Written for engineers, career switchers and anyone
              trying to get into the field.
            </p>
            <a
              href="https://www.amazon.com/Breaking-into-DevSecOps-Practical-Launching-ebook/dp/B0GSHSK4H5"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary mt-6"
            >
              View on Amazon
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
