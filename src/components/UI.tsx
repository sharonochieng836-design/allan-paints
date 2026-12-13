import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export function SectionHeading({
  eyebrow,
  title,
  text,
  action,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  action?: ReactNode;
}) {
  return (
    <div className="section-heading">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {text && <p>{text}</p>}
      </div>
      {action}
    </div>
  );
}

export function CallToAction({ title = "Ready to give your space a fresh start?" }: { title?: string }) {
  return (
    <section className="cta-section">
      <div className="container cta-inner">
        <div>
          <span className="eyebrow eyebrow-light">Let’s make it happen</span>
          <h2>{title}</h2>
          <p>Share a few details about your project and we’ll start the conversation on WhatsApp.</p>
        </div>
        <Link className="button button-light" to="/contact">Request a quotation <ArrowUpRight size={18} /></Link>
      </div>
    </section>
  );
}

export function PageHero({
  eyebrow,
  title,
  text,
  image,
  imageAlt = "",
}: {
  eyebrow: string;
  title: string;
  text: string;
  image?: string;
  imageAlt?: string;
}) {
  return (
    <section className={`page-hero ${image ? "page-hero-with-image" : ""}`}>
      <div className="container page-hero-inner">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{text}</p>
        </div>
        {image && <img src={image} alt={imageAlt} />}
      </div>
    </section>
  );
}
