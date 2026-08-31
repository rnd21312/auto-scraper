"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { vehicleContent } from "@/data/data";
import { SiteButton } from "./SiteButton";

export default function Vehicles() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const carTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 60%",
          end: "bottom 20%",
          scrub: 1,
        },
      });
      carTl
        .to(".wl", { x: -110, y: 50, rotation: -70 }, 0)
        .to(".wr", { x: 110, y: 50, rotation: 70 }, 0)
        .to(".car", { scaleX: 0.78, scaleY: 0.72, rotation: 3 }, 0)
        .fromTo(".explode-label", { opacity: 0, y: 10 }, { opacity: 1, y: 0, stagger: 0.08 }, 0.1);
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section className="vehicle-section" id="vehicles" ref={sectionRef}>
      <div className="container vehicle-grid">
        <div className="vehicle-copy">
          <div className="eyebrow">{vehicleContent.eyebrow}</div>
          <h2>{vehicleContent.title}</h2>
          <p>{vehicleContent.description}</p>
          <div className="vehicle-steps">
            {vehicleContent.steps.map((step) => (
              <div className="vehicle-step" key={step.n}>
                <strong>{step.n}</strong>
                <p>{step.copy}</p>
              </div>
            ))}
          </div>
          <SiteButton href="#" variant="dark">
            {vehicleContent.cta}
          </SiteButton>
        </div>
        <div className="vehicle-art" id="vehicleArt">
          <div className="car"></div>
          <div className="wheel wl"></div>
          <div className="wheel wr"></div>
          {vehicleContent.explodeLabels.map((item) => (
            <span className={`explode-label ${item.cls}`} key={item.cls}>
              {item.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
