import { customerTypes } from "@/data/data";
import { SiteButton } from "./SiteButton";

export default function CustomerTypes() {
  return (
    <section id="customer-types">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="eyebrow">Customer types</div>
            <h2>Built for every kind of supplier.</h2>
          </div>
          <p>
            Industrial operators, automotive businesses and members of the
            public all get a clear path through the same recycling ecosystem.
          </p>
        </div>
        <div className="customer-panels">
          {customerTypes.map((panel) => (
            <article className="customer hoverable" key={panel.idx}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={panel.image} alt={panel.alt} />
              <div className="customer-content">
                <div className="eyebrow" style={{ color: "#c9d7cd" }}>
                  {panel.idx}
                </div>
                <h3>{panel.title}</h3>
                <p>{panel.description}</p>
                <ul>
                  {panel.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <SiteButton href={panel.href}>{panel.cta}</SiteButton>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
