import { introServices } from "@/data/data";
import { cn } from "@/lib/utils";

export default function IntroServices() {
  return (
    <section>
      <div className="reveal-plate"></div>
      <div className="container">
        <div className="section-head">
          <div>
            <div className="eyebrow">Start here</div>
            <h2>What are you recycling today?</h2>
          </div>
          <p>
            Four direct routes into A&A: scrap metal, vehicles for recycling,
            commercial material streams and container or pickup service.
          </p>
        </div>
        <div className="services-grid">
          {introServices.map((item) => (
            <article
              className={cn("service", item.variant === "dark" && "dark", item.variant === "green" && "green")}
              key={item.title}
            >
              <span className="idx">{item.idx}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
              <a href={item.href}>{item.cta}</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
