"use client";

import { useMemo, useState } from "react";
import { Check, PackageCheck, Recycle } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { metalStreamCategories, metalStreamsSection } from "@/data/data";
import { cn } from "@/lib/utils";
import { SiteButton } from "./SiteButton";
import { Button } from "../ui/button";

/**
 * "Metal streams accepted at the Barrie yard" — a tabbed material
 * showcase (tab bar + one detail panel: image, description, weight/
 * condition and bullet points) sitting between CustomerTypes and the
 * full WhatWeBuy material grid. Built with the site's own design
 * tokens/classes (.eyebrow, .tabs/.tab, .btn, var(--ink) etc.) rather
 * than one-off colors, so it reads as part of the same system as
 * every other section.
 */
export default function MetalStreams() {
  const [activeId, setActiveId] = useState(metalStreamCategories[0].id);
  const [erroredId, setErroredId] = useState<string | null>(null);

  const activeMaterial = useMemo(
    () => metalStreamCategories.find((m) => m.id === activeId) ?? metalStreamCategories[0],
    [activeId]
  );
  const imageFailed = erroredId === activeMaterial.id;

  return (
    <section id="metal-streams">
      <div className="reveal-plate"></div>
      <div className="container material-shell">
        <div className="section-head">
          <div>
            <div className="eyebrow">{metalStreamsSection.eyebrow}</div>
            <h2>{metalStreamsSection.heading}</h2>
          </div>
          <Button variant={"default"}>{metalStreamsSection.guideCta}</Button>
        </div>

        <Tabs value={activeId} onValueChange={setActiveId}>
          <TabsList className="tabs" aria-label="Material categories">
            {metalStreamCategories.map((material) => (
              <TabsTrigger
                key={material.id}
                value={material.id}
                className={cn("tab", activeId === material.id && "active")}
              >
                {material.title}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <article className="stream-panel">
          <div className="stream-media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageFailed ? "/images/hero-tow-truck.webp" : activeMaterial.image}
              alt={activeMaterial.title}
              onError={() => setErroredId(activeMaterial.id)}
            />
            <span className="stream-badge">
              <PackageCheck size={14} /> {metalStreamsSection.panelBadge}
            </span>
          </div>
          <div className="stream-content">
            <div className="stream-header">
              <div className="eyebrow">{activeMaterial.subtitle}</div>
              <h3>{activeMaterial.title}</h3>
              <p>{activeMaterial.description}</p>
            </div>
            <div className="stream-meta">
              <div className="stream-stats">
                <div>
                  <span className="stream-meta-label">{metalStreamsSection.weightLabel}</span>
                  <span className="stream-meta-value">{activeMaterial.typicalWeight}</span>
                </div>
                <div>
                  <span className="stream-meta-label">{metalStreamsSection.conditionLabel}</span>
                  <span className="stream-meta-value">{activeMaterial.typicalCondition}</span>
                </div>
              </div>
              <ul className="stream-list">
                {activeMaterial.bulletPoints.map((point) => (
                  <li key={point}>
                    <Check size={15} />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <div className="stream-footer">
              <span className="stream-footer-note">
                <Recycle size={15} /> {metalStreamsSection.panelFooterNote}
              </span>
              <SiteButton href="#hero" variant="dark">
                {metalStreamsSection.materialCta}
              </SiteButton>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
