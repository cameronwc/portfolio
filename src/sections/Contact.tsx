import { profile } from "../content/profile";

export function Contact() {
  return (
    <section id="contact" className="section scroll-mt-16">
      <div className="section-container">
        <p className="eyebrow">Contact</p>
        <h2 className="section-title max-w-3xl">
          Hiring for a staff or principal security role, or need a hand with
          your security program?
        </h2>
        <p className="prose-measure mt-5 text-lg leading-relaxed text-muted">
          Email is the fastest way to reach me. I reply to every serious note.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className="btn-primary break-all">
            {profile.email}
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            LinkedIn
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
