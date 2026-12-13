import { brand } from "../data";
import { CallToAction, PageHero } from "../components/UI";

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={`About ${brand.name}`}
        title="Bringing colour and care to every finish."
        text="Thoughtful painting, decoration and finishing for homes and businesses in Kenya."
        image="/images/photo 1.jpeg"
        imageAlt="Exterior facade with painting work in progress"
      />
      <section className="section">
        <div className="container about-content-grid">
          <div>
            <span className="eyebrow">Our approach</span>
            <h2>The details are part of the finish.</h2>
          </div>
          <div>
            <p>{brand.name} is focused on the details that shape a well-finished space: preparation, colour, clean lines and the way each surface comes together.</p>
            <p>Whether the project involves an interior room, an exterior property, ceilings, doors or decorative details, the starting point is a clear conversation about your space and the result you want.</p>
          </div>
        </div>
        <div className="container values-grid">
          <article><span>01</span><h3>Careful preparation</h3><p>A considered start creates the foundation for a neat, lasting finish.</p></article>
          <article><span>02</span><h3>Thoughtful colour</h3><p>Colour choices shaped around the character and use of your space.</p></article>
          <article><span>03</span><h3>Attention to detail</h3><p>Ceilings, walls, woodwork and exterior details brought together cleanly.</p></article>
        </div>
      </section>
      <CallToAction />
    </>
  );
}
