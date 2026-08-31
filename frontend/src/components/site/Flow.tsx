import { flowSteps } from "@/data/data";

export default function Flow() {
  return (
    <section className="flow" id="flow">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="eyebrow" style={{ color: "#a9c0b0" }}>
              From scrap to resource
            </div>
            <h2>Nothing stops at the yard.</h2>
          </div>
          <p>Material moves through a clear recycling chain before returning to larger material networks.</p>
        </div>
        <div className="flow-track">
          {flowSteps.map((step) => (
            <article className="flow-card" key={step.n}>
              <div className="eyebrow">{step.n}</div>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </article>
          ))}
        </div>
        <div className="conveyor">
          <div className="belt"></div>
          <div className="scrap-item"></div>
          <div className="scrap-item"></div>
          <div className="scrap-item"></div>
          <div className="scrap-item"></div>
          <div className="scrap-item"></div>
        </div>
      </div>
    </section>
  );
}
