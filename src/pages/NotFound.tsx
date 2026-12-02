import { Link } from "react-router-dom";
import { PageTransition } from "../components/PageTransition";
import { usePageMeta } from "../hooks/usePageMeta";

export function NotFound() {
  usePageMeta("Page not found — Cameron Cooper", "Page not found.");

  return (
    <PageTransition>
      <section className="section-container py-24 sm:py-32">
        <p className="eyebrow">404</p>
        <h1 className="section-title">That page doesn't exist.</h1>
        <Link to="/" className="btn-primary mt-8">
          Back to home
        </Link>
      </section>
    </PageTransition>
  );
}
