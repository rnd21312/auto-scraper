import { heroContent } from "@/data/data";
import { SiteButton } from "./SiteButton";
import Form from "./Form";

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <canvas id="particleCanvas"></canvas>
      <div className="container hero-grid ">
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
              <SiteButton
                href={action.href}
                variant={action.variant}
                magnet
                key={action.label}
              >
                {action.label}
              </SiteButton>
            ))}
          </div>
        </div>
        <div className="">
          <Form />
        </div>
      </div>
    </section>
  );
}
