import { commercialContent } from "@/data/data";
import { SiteButton } from "./SiteButton";

export default function Commercial() {
  const { dark, bin } = commercialContent;
  return (
    <section id="commercial">
      <div className="container commercial-grid">
        <article className="dark-panel">
          <div>
            <div className="eyebrow" style={{ color: "#bcd0c1" }}>
              {dark.eyebrow}
            </div>
            <h2>
              {dark.titleLines.map((line, i) => (
                <span key={line}>
                  {line}
                  {i < dark.titleLines.length - 1 && <br />}
                </span>
              ))}
            </h2>
            <p>{dark.description}</p>
          </div>
          <div>
            <div className="tags">
              {dark.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <div style={{ marginTop: 22 }}>
              <SiteButton href="#" style={{ color: "#fff", borderColor: "#8ca093" }}>
                {dark.cta}
              </SiteButton>
            </div>
          </div>
        </article>
        <article className="bin-panel">
          <div>
            <div className="eyebrow" style={{ color: "#d1ddd4" }}>
              {bin.eyebrow}
            </div>
            <h2>{bin.title}</h2>
            <p>{bin.description}</p>
            <SiteButton href="#" style={{ color: "#fff", borderColor: "#fff" }}>
              {bin.cta}
            </SiteButton>
          </div>
        </article>
      </div>
    </section>
  );
}
