import { whyAABento } from "@/data/data";

export default function WhyAA() {
  return (
    <section id="why-aa">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="eyebrow">Why A&A</div>
            <h2>A serious recycling operation, built locally.</h2>
          </div>
          <p>
            One yard, multiple recycling streams and a model designed for
            both recurring suppliers and individual sellers.
          </p>
        </div>
        <div className="bento">
          {whyAABento.map((item) => (
            <article key={item.title}>
              {item.eyebrow && <div className="eyebrow">{item.eyebrow}</div>}
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
