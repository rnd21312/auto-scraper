import { ArrowRight, CheckCircle2, Clock3, Mail, MapPin, Phone, Recycle, type LucideIcon } from "lucide-react";
import {
  siteInfo,
  footerCta,
  footerStatus,
  footerServiceLinks,
  footerPageLinks,
  footerBadges,
  footerBottom,
} from "@/data/data";

const BADGE_ICONS: Record<string, LucideIcon> = {
  recycle: Recycle,
  check: CheckCircle2,
};

export default function Footer() {
  const mapQuery = encodeURIComponent(
    `${siteInfo.address.line1} ${siteInfo.address.line2} ${siteInfo.address.postalCode}`
  );

  return (
    <footer>
      <div className="footer-cta-wrap">
        <div className="container footer-cta">
          <div className="footer-cta-copy">
            <h2>{footerCta.heading}</h2>
            <p>{footerCta.description}</p>
          </div>
          <div className="footer-cta-actions">
            <a href="#hero" className="footer-primary-action">
              {footerCta.ctaLabel}
              <ArrowRight size={16} />
            </a>
            <a href={`tel:${siteInfo.contact.phoneRaw}`}>
              <Phone size={16} />
              {siteInfo.contact.phoneFormatted}
            </a>
          </div>
        </div>
      </div>

      <div className="footer-status" aria-label="Yard capabilities">
        <div className="container footer-status-inner">
          {footerStatus.map((item) => (
            <span key={item.label}>
              {item.live && <i className="status-live" />}
              {item.value && <strong>{item.value}</strong>}
              {item.label}
            </span>
          ))}
        </div>
      </div>

      <div className="footer-main">
        <div className="container footer-grid-new">
          <div className="footer-brand-panel">
            <a href="#hero" className="footer-brand" aria-label="Go to A&A home">
              <span className="footer-logo-shell">
                <img src="/images/aa-icon.png" alt="" />
              </span>
              <span>
                <strong>{siteInfo.name.toUpperCase()}</strong>
                <small>Autowreckers &amp; Metals</small>
              </span>
            </a>
            <p>
              Established Barrie recycling yard purchasing and processing scrap metal and qualifying end-of-life
              vehicles.
            </p>
            <div className="footer-badges">
              {footerBadges.map((badge) => {
                const Icon = BADGE_ICONS[badge.icon];
                return (
                  <span key={badge.label}>
                    <Icon size={15} />
                    {badge.label}
                  </span>
                );
              })}
            </div>
          </div>

          <nav aria-label="Footer services">
            <h3>Move Material</h3>
            {footerServiceLinks.map((link) => (
              <a href={link.href} key={link.label}>
                {link.label}
                <ArrowRight size={14} />
              </a>
            ))}
          </nav>

          <nav aria-label="Footer pages">
            <h3>Explore A&amp;A</h3>
            {footerPageLinks.map((link) => (
              <a href={link.href} key={link.label}>
                {link.label}
                <ArrowRight size={14} />
              </a>
            ))}
          </nav>

          <div className="footer-contact-panel">
            <h3>Visit the Barrie Yard</h3>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
              target="_blank"
              rel="noreferrer"
            >
              <MapPin size={18} />
              <span>
                <small>Yard address</small>
                {siteInfo.address.line1}
                <br />
                {siteInfo.address.line2}
              </span>
            </a>
            <a href={`tel:${siteInfo.contact.phoneRaw}`}>
              <Phone size={18} />
              <span>
                <small>Direct phone</small>
                {siteInfo.contact.phoneFormatted}
              </span>
            </a>
            <a href={`mailto:${siteInfo.contact.email}`}>
              <Mail size={18} />
              <span>
                <small>Email</small>
                {siteInfo.contact.email}
              </span>
            </a>
            <div className="footer-contact-row">
              <Clock3 size={18} />
              <span>
                <small>Yard hours</small>
                {siteInfo.contact.hours}
              </span>
            </div>
          </div>
        </div>

        <div className="container footer-bottom-new">
          {footerBottom.lines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </div>
      </div>
    </footer>
  );
}
