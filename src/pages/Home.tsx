import { Head } from "vite-react-ssg";
import { Hero } from "../sections/Hero";
import { Results } from "../sections/Results";
import { HowIWork } from "../sections/HowIWork";
import { Experience } from "../sections/Experience";
import { Projects } from "../sections/Projects";
import { Expertise } from "../sections/Expertise";
import { Consulting } from "../sections/Consulting";
import { Certifications } from "../sections/Certifications";
import { Book } from "../sections/Book";
import { Photography } from "../sections/Photography";
import { Contact } from "../sections/Contact";
import { PageTransition } from "../components/PageTransition";
import { profile } from "../content/profile";

export function Home() {
  const title = "Cameron Cooper — Security engineering, DevSecOps and cloud security";
  const description = `${profile.headline} ${profile.availability}`;

  return (
    <PageTransition>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href="https://cameroncooper.co/" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content="https://cameroncooper.co/" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            "mainEntity": {
              "@type": "Person",
              "name": profile.name,
              "url": "https://cameroncooper.co/",
              "image": "https://cameroncooper.co/og-image.png",
              "jobTitle": profile.role,
              "description": description,
              "email": `mailto:${profile.email}`,
              "worksFor": { "@type": "Organization", "name": profile.employer },
              "alumniOf": [
                { "@type": "Organization", "name": "CVS Health / Aetna Health" },
                { "@type": "Organization", "name": "Parsons" },
              ],
              "knowsAbout": [
                "DevSecOps",
                "Cloud Security",
                "Application Security",
                "AI and LLM Security",
                "Vulnerability Management",
                "Software Supply Chain Security",
                "Threat Modeling",
                "AWS Security",
                "CI/CD Security",
                "Incident Response",
              ],
              "sameAs": [
                profile.github,
                profile.linkedin,
                "https://cameroncooperphotography.com",
                "https://www.amazon.com/Breaking-into-DevSecOps-Practical-Launching-ebook/dp/B0GSHSK4H5",
              ],
            },
          })}
        </script>
      </Head>
      <Hero />
      <Results />
      <HowIWork />
      <Experience />
      <Projects />
      <Expertise />
      <Consulting />
      <Certifications />
      <Book />
      <Photography />
      <Contact />
    </PageTransition>
  );
}
