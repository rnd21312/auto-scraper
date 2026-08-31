import { pricingMaterials } from "@/data/data";
import { SiteButton } from "./SiteButton";

export default function Pricing() {
  return (
    <section className="pricing" id="pricing">
      <div className="container pricing-grid">
        <div>
          <div className="eyebrow" style={{ color: "#a8c0af" }}>
            Pricing
          </div>
          <h2>Market-based pricing. Straightforward valuation.</h2>
          <p>
            Pricing varies with commodity markets, grade, contamination,
            weight and quantity. Contact A&A for current rates.
          </p>
          <div style={{ display: "flex", gap: 9, flexWrap: "wrap" }}>
            <SiteButton href="#" variant="green">
              View Scrap Pricing ↗
            </SiteButton>
            <SiteButton href="#" style={{ color: "white", borderColor: "#4b544d" }}>
              Call for Today&rsquo;s Price ↗
            </SiteButton>
          </div>
        </div>
        <div className="price-list">
          {pricingMaterials.map((name) => (
            <div className="price-row hoverable" key={name}>
              <div className="price-icon"></div>
              <strong>{name}</strong>
              <span>REQUEST CURRENT PRICE</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
