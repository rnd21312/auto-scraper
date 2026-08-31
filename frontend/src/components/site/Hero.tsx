import { heroContent } from "@/data/data";
import { SiteButton } from "./SiteButton";

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <canvas id="particleCanvas"></canvas>
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow">{heroContent.eyebrow}</div>
          <h1>
            {heroContent.titleLines.map((line, i) => (
              <span key={line}>
                {line}
                {i < heroContent.titleLines.length - 1 && <br />}
              </span>
            ))}
          </h1>
          <p>{heroContent.description}</p>
          <div className="hero-actions">
            {heroContent.actions.map((action) => (
              <SiteButton href={action.href} variant={action.variant} magnet key={action.label}>
                {action.label}
              </SiteButton>
            ))}
          </div>
        </div>
        <div className="hero-art" id="heroArt">
          <div className="scrap-orbit"></div>
          <div className="metal-core"></div>
          <div className="fragment f1"></div>
          <div className="fragment f2"></div>
          <div className="fragment f3"></div>
          <div className="fragment f4"></div>
          <div className="fragment f5"></div>
          <div className="fragment f6"></div>
          {heroContent.labels.map((label, i) => (
            <span className={`label l${i + 1}`} key={label}>
              {label}
            </span>
          ))}
          <div className="scrap-bed"></div>
          <div className="hero-stat">
            <strong>{heroContent.stat.value}</strong>
            <span>{heroContent.stat.caption}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
