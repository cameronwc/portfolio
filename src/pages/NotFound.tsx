import { Link } from "react-router-dom";
import { Head } from "vite-react-ssg";
import { PageTransition } from "../components/PageTransition";

export function NotFound() {
  return (
    <PageTransition>
      <Head>
        <title>Page not found — Cameron Cooper</title>
        <meta name="description" content="Page not found." />
        <meta name="robots" content="noindex, follow" />
      </Head>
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
