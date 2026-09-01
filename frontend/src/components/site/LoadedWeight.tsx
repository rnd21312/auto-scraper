"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Car,
  Check,
  CheckCircle2,
  DollarSign,
  Flame,
  MapPin,
  Scale,
  TrendingUp,
  Truck,
  type LucideIcon,
} from "lucide-react";
import {
  beforeAfterSection,
  loadedWeightProcess,
  recyclingNetworkSection,
  valueFactorsSection,
  type ProcessIconKey,
} from "@/data/data";
import { SiteButton } from "./SiteButton";

const ICONS: Record<ProcessIconKey, LucideIcon> = {
  scale: Scale,
  truck: Truck,
  dollar: DollarSign,
  flame: Flame,
  car: Car,
  check: CheckCircle2,
  trending: TrendingUp,
  map: MapPin,
};


export default function LoadedWeight() {
  const roadmapRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const stepRefs = useRef<Array<HTMLDivElement | null>>([]);

  // Ties the roadmap's connecting line to scroll position: the line fills
  // top-to-bottom as the section scrolls through the viewport (scrub, not
  // a one-shot play), and each step's dot lights up once the fill passes it.
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const roadmap = roadmapRef.current;
    const progress = progressRef.current;
    if (!roadmap || !progress) return;

    const ctx = gsap.context(() => {
      const tween = gsap.fromTo(
        progress,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: roadmap,
            start: "top 75%",
            end: "bottom 60%",
            scrub: 0.4,
            onUpdate: (self) => {
              const steps = stepRefs.current;
              steps.forEach((step, index) => {
                if (!step) return;
                const stepPoint = (index + 1) / steps.length;
                step.classList.toggle("is-lit", self.progress >= stepPoint - 0.08);
              });
            },
          },
        }
      );
      return () => tween.scrollTrigger?.kill();
    }, roadmap);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section id="loaded-weight">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">{loadedWeightProcess.eyebrow}</div>
              <h2>{loadedWeightProcess.heading}</h2>
            </div>
          </div>

          <div className="process-grid">
            {loadedWeightProcess.steps.map((step) => {
              const Icon = ICONS[step.icon];
              return (
                <article className="process-card" key={step.number}>
                  <span className="big-num">{step.number}</span>
                  <Icon size={28} />
                  <span className="process-timing">{step.timing}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  <div className="process-note">
                    <Check size={16} /> {loadedWeightProcess.noteBadge}
                  </div>
                </article>
              );
            })}
          </div>

          <p className="process-callout">
            <strong>Before you arrive:</strong> {loadedWeightProcess.note.replace(/^Before you arrive: /i, "")}
          </p>
        </div>
      </section>

      {/* <section id="value-factors">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">{valueFactorsSection.eyebrow}</div>
              <h2>{valueFactorsSection.heading}</h2>
            </div>
            <p>{valueFactorsSection.description}</p>
          </div>

          <div className="value-grid">
            {valueFactorsSection.factors.map((factor) => {
              const Icon = ICONS[factor.icon];
              return (
                <article className="value-card" key={factor.title}>
                  <div className="value-card-head">
                    <Icon size={22} />
                    <span className="value-impact">{factor.impact}</span>
                  </div>
                  <h3>{factor.title}</h3>
                  <p>{factor.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section> */}

      <section id="recycling">
        <div className="container road">
          <div className="roadintro">
            <div className="eyebrow">{recyclingNetworkSection.eyebrow}</div>
            <h2>{recyclingNetworkSection.heading}</h2>
            <p>{recyclingNetworkSection.description}</p>
            <SiteButton href="#hero" variant="green">
              {recyclingNetworkSection.cta}
            </SiteButton>
          </div>

          <div className="roadmap" ref={roadmapRef}>
            <span className="roadmap-progress" ref={progressRef} />
            {recyclingNetworkSection.steps.map((step, index) => (
              <div
                className="road-step"
                key={step.step}
                ref={(el) => {
                  stepRefs.current[index] = el;
                }}
              >
                <span className="road-kicker">
                  {String(step.step).padStart(2, "0")} / {step.badge.toUpperCase()}
                </span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="before-after">
        <div className="container">
          <div className="section-head" style={{ justifyContent: "center", textAlign: "center" }}>
            <div style={{ margin: "auto" }}>
              <div className="eyebrow">{beforeAfterSection.eyebrow}</div>
              <h2>{beforeAfterSection.heading}</h2>
            </div>
          </div>

          <div className="compare-grid">
            <article className="compare-card excluded">
              <h3>{beforeAfterSection.excluded.title}</h3>
              <ul className="compare-list excluded">
                {beforeAfterSection.excluded.items.map((item) => (
                  <li key={item}>
                    <span className="compare-dot"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
            <article className="compare-card included">
              <h3>{beforeAfterSection.included.title}</h3>
              <ul className="compare-list included">
                {beforeAfterSection.included.items.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={16} />
                    {item}
                  </li>
                ))}
              </ul>
              <SiteButton href="#hero" variant="dark" className="mt-6">
                {beforeAfterSection.cta}
              </SiteButton>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
