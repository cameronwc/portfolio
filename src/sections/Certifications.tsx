import { certifications, education } from "../content/credentials";

export function Certifications() {
  return (
    <section id="credentials" className="section">
      <div className="section-container">
        <p className="eyebrow">Credentials</p>
        <h2 className="section-title">Certifications and education.</h2>
        <ul className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ...certifications,
            { name: education.degree, issuer: education.school, year: education.year },
          ].map((item) => (
            <li key={item.name} className="border-t border-line py-4">
              <p className="font-medium text-ink">{item.name}</p>
              <p className="mt-0.5 text-sm text-muted">
                {item.issuer}
                {item.year && `, ${item.year}`}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
