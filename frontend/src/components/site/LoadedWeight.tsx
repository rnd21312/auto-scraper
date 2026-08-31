"use client";

import { useState } from "react";
import {
  Car,
  Check,
  CheckCircle2,
  ChevronDown,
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
import { cn } from "@/lib/utils";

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

/**
 * Four content blocks ported from the reference design: the loaded-
 * weight process cards, the value-factors grid, an expandable
 * "local scrap to recycling networks" list, and a before/after
 * accepted-materials comparison. Built on the site's own element
 * styles and tokens (see the CSS note above `.process-grid`) rather
 * than the reference's separate one-off Tailwind palette.
 */
export default function LoadedWeight() {
  const [openStep, setOpenStep] = useState<number | null>(null);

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
      </section>

      <section id="recycling">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">{recyclingNetworkSection.eyebrow}</div>
              <h2>{recyclingNetworkSection.heading}</h2>
            </div>
            <p>{recyclingNetworkSection.description}</p>
          </div>

          <div className="recycling-list">
            {recyclingNetworkSection.steps.map((step) => {
              const isOpen = openStep === step.step;
              const panelId = `recycling-panel-${step.step}`;
              return (
                <div className="recycling-row" key={step.step}>
                  <button
                    type="button"
                    className="recycling-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenStep(isOpen ? null : step.step)}
                  >
                    <span className="recycling-num">{String(step.step).padStart(2, "0")}</span>
                    <span className="recycling-title">{step.title}</span>
                    <span className="recycling-badge">{step.badge}</span>
                    <ChevronDown size={18} className={cn("recycling-chevron", isOpen && "open")} />
                  </button>
                  <div className={cn("drawer-panel", isOpen && "is-open")} id={panelId}>
                    <div>
                      <p>{step.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <SiteButton href="#hero" variant="green" className="mt-6">
            {recyclingNetworkSection.cta}
          </SiteButton>
        </div>
      </section> */}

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
