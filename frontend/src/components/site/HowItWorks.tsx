"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { yardSteps } from "@/data/data";

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const truckRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const truck = truckRef.current;
    if (!section || !truck) return;

    const ctx = gsap.context(() => {
      const yardTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 55%",
          end: "bottom 45%",
          scrub: 1,
        },
      });
      yardTl
        .to(truck, { left: "43%", duration: 1 })
        .to(truck, { left: "72%", top: "33%", duration: 1 })
        .to(truck, { left: "43%", top: "50%", duration: 1 })
        .to(truck, { left: "86%", duration: 1 });

      const steps = Array.from(section.querySelectorAll<HTMLElement>(".step"));
      ScrollTrigger.create({
        trigger: section,
        start: "top 55%",
        end: "bottom 45%",
        scrub: true,
        onUpdate: (self) => {
          const idx = Math.min(5, Math.floor(self.progress * 6));
          steps.forEach((s, i) => s.classList.toggle("active", i === idx));
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section id="how-it-works" ref={sectionRef}>
      <div className="container">
        <div className="section-head">
          <div>
            <div className="eyebrow">Transparent weighing</div>
            <h2>Drive in. Weigh. Unload. Get paid.</h2>
          </div>
          <p>A signature animated yard flow explaining the scale-based recycling process.</p>
        </div>
        <div className="yard-shell">
          <div className="yard-map">
            <div className="y-road"></div>
            <div className="scale"></div>
            <div className="unload"></div>
            <div className="truck" id="yardTruck" ref={truckRef}></div>
            <span className="yard-label yl1">ENTRANCE</span>
            <span className="yard-label yl2">SCALE</span>
            <span className="yard-label yl3">UNLOAD</span>
          </div>
          <div className="steps">
            {yardSteps.map((step, i) => (
              <div className="step" data-step={i + 1} key={step.n}>
                <strong>
                  {step.n} — {step.title}
                </strong>
                <p>{step.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
