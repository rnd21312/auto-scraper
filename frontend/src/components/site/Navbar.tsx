import { siteInfo, navLinks, navCta } from "@/data/data";
import { SiteButton } from "./SiteButton";

export default function Navbar() {
  return (
    <header className="navbar">
      <nav className="nav">
        <a href="#hero" className="logo">
          <span className="logo-mark"></span>
          <span>{siteInfo.name}</span>
        </a>
        <div className="navlinks">
          {navLinks.map((link) => (
            <a href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
        </div>
        <SiteButton href={navCta.href} variant="dark">
          {navCta.label}
        </SiteButton>
        <button className="mobile-trigger" aria-label="Open menu">
          ☰
        </button>
      </nav>
    </header>
  );
}
