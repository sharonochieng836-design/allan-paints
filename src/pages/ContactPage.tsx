import { useSearchParams } from "react-router-dom";
import { ArrowUpRight, Check, Mail, MessageCircle, Phone } from "lucide-react";
import { brand, emailUrl, services, whatsappUrl } from "../data";
import { PageHero } from "../components/UI";

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const selectedService = services.find((service) => service.slug === searchParams.get("service"));
  const serviceText = selectedService?.title ?? "painting and finishing work";
  const message = `Hello ${brand.name}, I would like a quotation for ${serviceText}. My property is located in [area], the approximate size is [size], and I would like the work to begin around [preferred timing]. I can also share photos of the space.`;

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let’s talk about your space."
        text={`Tell us what you have in mind and start a quotation conversation with ${brand.name} on WhatsApp.`}
      />
      <section className="section">
        <div className="container contact-grid">
          <div className="contact-primary">
            <span className="eyebrow">Request a quotation</span>
            <h2>Start the conversation.</h2>
            <p>{selectedService ? `You’re enquiring about ${selectedService.title.toLowerCase()}.` : "Choose the service that best matches your project, then send us a few details on WhatsApp."}</p>
            {selectedService && <div className="selected-service"><Check size={17} /> {selectedService.title}</div>}
            <a className="button button-whatsapp" href={whatsappUrl(message)} target="_blank" rel="noreferrer"><MessageCircle size={19} /> Continue on WhatsApp <ArrowUpRight size={18} /></a>
            <div className="contact-methods">
              <a className="contact-phone" href={`tel:${brand.phoneLink}`}><Phone size={18} /><span><small>Prefer to call?</small>{brand.phoneDisplay}</span></a>
              <a className="contact-phone" href={emailUrl()} target="_blank" rel="noreferrer"><Mail size={18} /><span><small>Email via Gmail</small>{brand.email}</span></a>
            </div>
          </div>
          <aside className="contact-aside">
            <span className="eyebrow">Helpful details</span>
            <h2>What to include</h2>
            <ul className="check-list">
              <li><Check size={17} /> Property location</li>
              <li><Check size={17} /> Type of space and work needed</li>
              <li><Check size={17} /> Approximate size or number of rooms</li>
              <li><Check size={17} /> Photos of the space, if available</li>
              <li><Check size={17} /> Your preferred timing</li>
            </ul>
            <p>You can send these details directly in the WhatsApp conversation.</p>
          </aside>
        </div>
      </section>
    </>
  );
}
