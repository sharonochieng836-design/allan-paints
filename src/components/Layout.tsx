import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowRight, ArrowUpRight, ChevronRight, Mail, Menu, MessageCircle, Paintbrush, X } from "lucide-react";
import { brand, emailUrl, services, whatsappUrl } from "../data";

const navigation = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Our work", to: "/projects" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    closeMenu();
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen) {
      mobileNavRef.current?.querySelector("a")?.focus();
    }
  }, [menuOpen]);

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 901px)");
    const closeOnDesktop = () => {
      if (desktopQuery.matches) closeMenu();
    };

    desktopQuery.addEventListener("change", closeOnDesktop);
    window.addEventListener("resize", closeOnDesktop);
    return () => {
      desktopQuery.removeEventListener("change", closeOnDesktop);
      window.removeEventListener("resize", closeOnDesktop);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" to="/" aria-label={`${brand.name} home`}>
          <span className="brand-mark"><Paintbrush size={22} strokeWidth={1.8} /></span>
          <span className="brand-name">{brand.name}</span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === "/"}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <Link className="button button-small header-cta" to="/contact">
          Get a quotation <ArrowUpRight size={16} />
        </Link>

        <button
          ref={menuButtonRef}
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <nav ref={mobileNavRef} id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          {navigation.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === "/"} onClick={closeMenu}>
              {item.label} <ChevronRight size={18} />
            </NavLink>
          ))}
          <Link className="button" to="/contact" onClick={closeMenu}>Request a quotation <ArrowRight size={17} /></Link>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link className="brand brand-light" to="/">
            <span className="brand-mark"><Paintbrush size={22} strokeWidth={1.8} /></span>
            <span className="brand-name">{brand.name}</span>
          </Link>
          <p>Thoughtful painting, decoration and finishing for homes and businesses in Kenya.</p>
          <a
            className="footer-whatsapp"
            href={whatsappUrl(`Hello ${brand.name}, I would like to discuss a painting project.`)}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={18} /> Chat on WhatsApp
          </a>
          <a className="footer-email" href={emailUrl()} target="_blank" rel="noreferrer">
            <Mail size={18} /> {brand.email}
          </a>
        </div>

        <div>
          <h2>Explore</h2>
          <div className="footer-links">
            {navigation.slice(1).map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}
          </div>
        </div>

        <div>
          <h2>Services</h2>
          <div className="footer-links">
            {services.slice(0, 4).map((service) => (
              <Link key={service.slug} to={`/services/${service.slug}`}>{service.title}</Link>
            ))}
          </div>
        </div>

        <div>
          <h2>Start a conversation</h2>
          <p>Tell us about your space and what you would like to achieve.</p>
          <Link className="text-link text-link-light" to="/contact">Request a quotation <ArrowRight size={16} /></Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {brand.name}.</span>
        <span>{brand.tagline}</span>
      </div>
    </footer>
  );
}

export function WhatsAppButton() {
  return (
    <a
      className="floating-whatsapp"
      href={whatsappUrl(`Hello ${brand.name}, I would like to ask about your painting services.`)}
      target="_blank"
      rel="noreferrer"
      aria-label={`Chat with ${brand.name} on WhatsApp`}
    >
      <MessageCircle size={22} />
      <span>Chat with us</span>
    </a>
  );
}
