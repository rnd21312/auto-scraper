import { siteInfo, locationActions } from "@/data/data";
import { SiteButton } from "./SiteButton";

export default function LocationSection() {
  const { address } = siteInfo;
  return (
    <section id="location">
      <div className="container location-grid">
        <div>
          <div className="eyebrow">Barrie yard</div>
          <h2>Your local recycling yard.</h2>
          <p>
            <strong>
              {address.line1}
              <br />
              {address.line2}
              <br />
              {address.postalCode}
              <br />
              {address.country}
            </strong>
          </p>
          <p>Located in Barrie&apos;s industrial area with convenient access from Highway 400.</p>
          <div style={{ display: "flex", gap: 9, flexWrap: "wrap" }}>
            {locationActions.map((action) => (
              <SiteButton href={action.href} variant={action.variant} key={action.label}>
                {action.label}
              </SiteButton>
            ))}
          </div>
        </div>
        <div className="map">
          <div className="pin"></div>
        </div>
      </div>
    </section>
  );
}
