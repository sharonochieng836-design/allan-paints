import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function NotFoundPage() {
  return (
    <section className="not-found">
      <div className="container">
        <span className="eyebrow">404 · Page not found</span>
        <h1>This page needs a fresh coat.</h1>
        <p>The page you’re looking for doesn’t exist or may have moved.</p>
        <Link className="button" to="/">Back to home <ArrowRight size={17} /></Link>
      </div>
    </section>
  );
}
