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
import { usePageMeta } from "../hooks/usePageMeta";
import { profile } from "../content/profile";

export function Home() {
  usePageMeta(
    "Cameron Cooper — Security engineering, DevSecOps and cloud security",
    `${profile.headline} ${profile.availability}`
  );

  return (
    <PageTransition>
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
