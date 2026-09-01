"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { aboutSection } from "@/data/data";
import { SiteButton } from "./SiteButton";

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const statRefs = useRef<Array<HTMLSpanElement | null>>([]);

  // Counting is driven by IntersectionObserver rather than GSAP's
  // ScrollTrigger: ScrollTrigger caches the trigger element's position on
  // mount, and this section's height shifts as images/fonts finish loading
  // (and again on window resize), which threw its cached start point off
  // and made the count-up fire early, late, or not at all. A plain
  // IntersectionObserver re-checks visibility on every frame the browser
  // already recomputes anyway, so it stays correct regardless of layout
  // shifts. Unlike a one-shot version, this replays on every entry: each
  // time the section crosses the threshold the running tweens are killed,
  // every value is snapped back to 0, and the count-up starts over.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const formatStatValue = (value: number, stat: (typeof aboutSection.stats)[number]) => {
      const formattedValue = Math.round(value);
      const unitText = stat.unit ? ` ${stat.unit}` : "";

      if (stat.suffix === "+") {
        return `+ ${formattedValue}${unitText}`;
      }

      return `${formattedValue}${stat.suffix}${unitText}`;
    };

    let tweens: gsap.core.Tween[] = [];

    const playCount = () => {
      tweens.forEach((tween) => tween.kill());
      tweens = [];

      statRefs.current.forEach((el, index) => {
        if (!el) return;
        const stat = aboutSection.stats[index];
        const counter = { value: 0 };
        el.textContent = formatStatValue(0, stat);
        tweens.push(
          gsap.to(counter, {
            value: stat.target,
            duration: 1.6,
            ease: "power2.out",
            onUpdate: () => {
              el.textContent = formatStatValue(counter.value, stat);
            },
          })
        );
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) playCount();
      },
      { threshold: 0.35 }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      tweens.forEach((tween) => tween.kill());
    };
  }, []);

  return (
    <section id="about" ref={sectionRef}>
      <div className="container about-grid">
        <div className="about-primary">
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
    </section>
  );
}
