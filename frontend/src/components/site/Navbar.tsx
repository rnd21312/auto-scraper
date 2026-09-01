import { ArrowRight, Phone } from "lucide-react";
import { siteInfo, navLinks, navCta } from "@/data/data";
import { SiteButton } from "./SiteButton";

export default function Navbar() {
  return (
    <header className="navbar">
      <nav className="nav">
        <a href="#hero" className="logo">
          <img src="/images/aa-icon.png" alt="" width={38} height={38} />
          <span className="logo-word">
            {siteInfo.shortName}
            <em> {siteInfo.name.replace(`${siteInfo.shortName} `, "")}</em>
          </span>
        </a>
        <div className="navlinks">
          {navLinks.map((link) => (
            <a href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
        </div>
        <div className="nav-actions">
          <a
            href={`tel:${siteInfo.contact.phoneRaw}`}
            className="nav-phone"
            aria-label={`Call ${siteInfo.contact.phoneFormatted}`}
          >
            <Phone size={16} />
            <span>{siteInfo.contact.phoneFormatted}</span>
          </a>
          <SiteButton href={navCta.href} variant="dark" className="nav-cta">
            {navCta.label.replace(/\s*↗$/, "")}
            <ArrowRight size={15} />
          </SiteButton>
          <button className="mobile-trigger" aria-label="Open menu">
            ☰
          </button>
        </div>
      </nav>
    </header>
  );
}
