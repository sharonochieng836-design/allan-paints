import { Link, useParams } from "react-router-dom";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { brand, services } from "../data";
import { CallToAction, PageHero } from "../components/UI";
import NotFoundPage from "./NotFoundPage";

export function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Painting and finishing, thoughtfully done."
        text="Explore interior, exterior, residential and commercial services, with careful attention given to every final detail."
      />
      <section className="section">
        <div className="container service-list">
          {services.map((service, index) => (
            <article className="service-row" key={service.slug}>
              <Link className="service-row-image" to={`/services/${service.slug}`}><img src={service.image} alt={service.title} loading="lazy" /></Link>
              <div className="service-row-copy">
                <span className="eyebrow">Service 0{index + 1}</span>
                <h2>{service.title}</h2>
                <p>{service.text}</p>
                <Link className="text-link" to={`/services/${service.slug}`}>View service <ArrowRight size={17} /></Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CallToAction title="Not sure which service you need?" />
    </>
  );
}

export function ServiceDetailPage() {
  const { slug } = useParams();
  const service = services.find((item) => item.slug === slug);

  if (!service) return <NotFoundPage />;

  return (
    <>
      <section className="service-detail-hero">
        <div className="container service-detail-grid">
          <div>
            <Link className="back-link" to="/services">← All services</Link>
            <span className="eyebrow">{brand.name} service</span>
            <h1>{service.title}</h1>
            <p>{service.text}</p>
            <div className="hero-actions">
              <Link className="button" to={`/contact?service=${service.slug}`}>Request a quotation <ArrowUpRight size={18} /></Link>
              <Link className="text-link" to="/projects">See our work <ArrowRight size={17} /></Link>
            </div>
          </div>
          <img src={service.image} alt={service.title} />
        </div>
      </section>
      <section className="section">
        <div className="container narrow-container">
          <span className="eyebrow">Start with the details</span>
          <h2>Tell us about your space.</h2>
          <p>Share the property location, the work you have in mind, approximate size, and any useful photos. We can then discuss the right next step for your project.</p>
          <Link className="button button-outline" to={`/contact?service=${service.slug}`}>Talk to us on WhatsApp <MessageCircle size={18} /></Link>
        </div>
      </section>
      <CallToAction />
    </>
  );
}
