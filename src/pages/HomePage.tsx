import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check, Mail, Paintbrush } from "lucide-react";
import { brand, emailUrl, projects, services, videos } from "../data";
import { CallToAction, SectionHeading } from "../components/UI";

export default function HomePage() {
  const [emailCopied, setEmailCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(brand.email);
    } catch {
      const field = document.createElement("textarea");
      field.value = brand.email;
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      const copied = document.execCommand("copy");
      field.remove();
      if (!copied) return;
    }

    setEmailCopied(true);
    window.setTimeout(() => setEmailCopied(false), 2000);
  };

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Painting · Decoration · Finishing</span>
            <h1>Thoughtful colour.<br /><em>Beautifully finished</em> homes.</h1>
            <p>{brand.name} is a purpose-driven painting company delivering high-quality interior and exterior finishes with precision and care.</p>
            <div className="hero-purpose">
              <span className="eyebrow">Our purpose</span>
              <p>We believe paint has the power to transform spaces and lives. While growing from residential projects into large-scale developments, our mission extends beyond business — using our craft to support, paint, and help build schools in rural communities across Africa. Every project we complete moves us closer to creating environments where people can learn, live, and thrive.</p>
            </div>
            <div className="hero-actions">
              <Link className="button" to="/contact">Request a quotation <ArrowUpRight size={18} /></Link>
              <Link className="text-link" to="/projects">Explore our work <ArrowRight size={17} /></Link>
            </div>
            <div className="hero-email-row">
              <a className="hero-email" href={emailUrl()} target="_blank" rel="noreferrer" aria-label={`Email ${brand.name} via Gmail`}><Mail size={17} /> {brand.email}</a>
              <button className="copy-email" type="button" onClick={copyEmail}>{emailCopied ? "Copied" : "Copy address"}</button>
            </div>
            <div className="hero-points">
              <span><Check size={16} /> Homes & businesses</span>
              <span><Check size={16} /> Interior & exterior</span>
              <span><Check size={16} /> Detail-led finishing</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-image-wrap">
              <img src="/images/hero.jpeg" alt="ALLAN PAINTS representative standing outdoors" fetchPriority="high" />
            </div>
            <div className="hero-note">
              <span className="hero-note-icon"><Paintbrush size={22} /></span>
              <div><strong>From first coat to final detail.</strong><span>{brand.tagline}</span></div>
            </div>
            <div className="colour-swatch swatch-one" />
            <div className="colour-swatch swatch-two" />
          </div>
        </div>
      </section>

      <section className="intro-strip">
        <div className="container intro-strip-inner">
          <span>Considered preparation</span><i />
          <span>Thoughtful colour</span><i />
          <span>Neat finishing</span><i />
          <span>Homes & businesses</span>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="What we do"
            title="A considered finish for every space."
            text="From a single room to a complete property, explore painting and finishing services shaped around your space."
            action={<Link className="text-link" to="/services">View all services <ArrowRight size={17} /></Link>}
          />
          <div className="service-grid">
            {services.slice(0, 6).map((service, index) => (
              <Link className="service-card" to={`/services/${service.slug}`} key={service.slug}>
                <div className="service-card-image"><img src={service.image} alt={service.title} loading="lazy" /><span>0{index + 1}</span></div>
                <div className="service-card-body">
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <span className="card-link">Explore service <ArrowUpRight size={16} /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tinted">
        <div className="container">
          <SectionHeading
            eyebrow="Project gallery"
            title="Painting and finishing, up close."
            text="Interior, exterior and woodwork details captured on site."
            action={<Link className="text-link" to="/projects#wall-master">View the Wall Master gallery <ArrowRight size={17} /></Link>}
          />
          <div className="project-grid">
            {projects.map((project) => (
              <Link className="project-card" to="/projects" key={project.id}>
                <div className="project-card-image"><img src={project.image} alt={project.title} loading="lazy" /><span className="project-category">{project.category}</span></div>
                <div className="project-card-body"><h3>{project.title}</h3><ArrowUpRight size={20} /></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section video-section" id="videos">
        <div className="container">
          <SectionHeading
            eyebrow="Project videos"
            title="See the work in motion."
            text="Watch on-site painting and finishing footage from our projects."
          />
          <div className="video-grid">
            {videos.map((video) => (
              <article className="video-card" key={video.id}>
                <video controls playsInline preload="metadata" poster={video.poster} aria-label={video.title}>
                  <source src={video.src} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                <div className="video-card-body">
                  <h3>{video.title}</h3>
                  <p>{video.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-preview">
        <div className="container about-preview-grid">
          <div className="about-preview-image"><img src="/images/paint 3.jpeg" alt="Timber door and frame finishing details" loading="lazy" /></div>
          <div>
            <span className="eyebrow">The {brand.name} approach</span>
            <h2>Good finishing starts with care and attention.</h2>
            <p>We believe a well-finished space is built on thoughtful preparation, considered colour and neat details. Our work brings those elements together for homes and businesses.</p>
            <ul className="check-list">
              <li><Check size={17} /> Careful preparation before the final finish</li>
              <li><Check size={17} /> Colour guidance shaped around your space</li>
              <li><Check size={17} /> Attention to ceilings, walls, wood and exterior details</li>
            </ul>
            <Link className="button button-outline" to="/about">More about us <ArrowRight size={17} /></Link>
          </div>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
