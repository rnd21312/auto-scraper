import { siteInfo, footerColumns, footerBottom } from "@/data/data";

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div>
            <a href="#hero" className="logo">
              <span className="logo-mark"></span>
              <span>{siteInfo.name}</span>
            </a>
            <p style={{ color: "#9fa7a0" }}>Scrap metal and end-of-life vehicle recycling in Barrie, Ontario.</p>
          </div>
          {footerColumns.map((column) => (
            <div className="footer-col" key={column.heading}>
              <strong>{column.heading}</strong>
              {column.links.map((link) => (
                <a href={link.href} key={link.label}>
                  {link.label}
                </a>
              ))}
            </div>
          ))}
          <div className="footer-col">
            <strong>LOCATION</strong>
            <p style={{ color: "#c1c7c2" }}>
              {siteInfo.address.line1}
              <br />
              Barrie, ON
              <br />
              {siteInfo.address.postalCode}
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>{footerBottom.copyright}</span>
          <span>{footerBottom.legal}</span>
        </div>
      </div>
    </footer>
  );
}
