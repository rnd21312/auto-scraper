import { finalCtaContent } from "@/data/data";
import { SiteButton } from "./SiteButton";

export default function FinalCta() {
  return (
    <section className="final" id="contact">
      <div className="ring"></div>
      <div className="container">
        <div className="eyebrow" style={{ color: "#364039" }}>
          {finalCtaContent.eyebrow}
        </div>
        <h2>
          {finalCtaContent.titleLines.map((line) => (
            <span key={line}>
              {line}
              <br />
            </span>
          ))}
        </h2>
        <p style={{ maxWidth: 680, color: "#40443f" }}>{finalCtaContent.description}</p>
        <div style={{ display: "flex", gap: 9, flexWrap: "wrap" }}>
          {finalCtaContent.actions.map((action) => (
            <SiteButton href={action.href} variant={action.variant} key={action.label}>
              {action.label}
            </SiteButton>
          ))}
        </div>
      </div>
    </section>
  );
}
