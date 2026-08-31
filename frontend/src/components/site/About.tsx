"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { aboutSection } from "@/data/data";
import { SiteButton } from "./SiteButton";

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const statRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      statRefs.current.forEach((el, index) => {
        if (!el) return;
        const stat = aboutSection.stats[index];
        const counter = { value: 0 };
        gsap.to(counter, {
          value: stat.target,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(counter.value)}${stat.suffix}${stat.unit ? ` ${stat.unit}` : ""}`;
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef}>
      <div className="container about-grid">
        <div>
          <div className="about-photo">
            <img src={aboutSection.image} alt={aboutSection.imageAlt} />
            <div className="about-badge">
              <span className="about-badge-value">{aboutSection.badge.value}</span>
              <div className="about-badge-copy">
                <strong>{aboutSection.badge.title}</strong>
                <p>{aboutSection.badge.description}</p>
              </div>
            </div>
          </div>

          <div className="about-stats">
            {aboutSection.stats.map((stat, index) => (
              <article className="about-stat" key={stat.label}>
                <span
                  className="about-stat-value"
                  ref={(el) => {
                    statRefs.current[index] = el;
                  }}
                >
                  0{stat.suffix}
                  {stat.unit ? ` ${stat.unit}` : ""}
                </span>
                <span className="about-stat-label">{stat.label}</span>
              </article>
            ))}
          </div>
        </div>

        <div className="about-copy">
          <div className="eyebrow">{aboutSection.eyebrow}</div>
          <h2>
            {aboutSection.headingLines.map((line) => (
              <span key={line} style={{ display: "block" }}>
                {line}
              </span>
            ))}
          </h2>
          {aboutSection.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="actions">
            {aboutSection.actions.map((action) => (
              <SiteButton href={action.href} variant={action.variant} key={action.label}>
                {action.label}
              </SiteButton>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
