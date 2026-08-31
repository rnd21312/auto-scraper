"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { materials, materialTabs, type MaterialCategory } from "@/data/data";
import { cn } from "@/lib/utils";

export default function WhatWeBuy() {
  const [filter, setFilter] = useState<MaterialCategory>("all");
  const gridRef = useRef<HTMLDivElement>(null);
  const firstRun = useRef(true);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const cards = Array.from(grid.querySelectorAll<HTMLElement>(".material"));
    cards.forEach((card) => {
      const cat = card.dataset.cat || "";
      const show = filter === "all" || cat.includes(filter);
      if (firstRun.current) {
        card.style.display = show ? "flex" : "none";
        return;
      }
      gsap.to(card, {
        scale: show ? 1 : 0.94,
        opacity: show ? 1 : 0,
        duration: 0.25,
        onComplete: () => {
          card.style.display = show ? "flex" : "none";
        },
      });
    });
    firstRun.current = false;
  }, [filter]);

  return (
    <section id="what-we-buy">
      <div className="reveal-plate"></div>
      <div className="container material-shell">
        <div className="section-head">
          <div>
            <div className="eyebrow">Material explorer</div>
            <h2>We buy more than cars.</h2>
          </div>
          <p>Filter common ferrous, non-ferrous, automotive and specialty recycling materials.</p>
        </div>
        <Tabs value={filter} onValueChange={(value) => setFilter(value as MaterialCategory)}>
          <TabsList className="tabs">
            {materialTabs.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className={cn("tab", filter === tab.value && "active")}
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <div className="material-grid" ref={gridRef}>
          {materials.map((material) => (
            <article className="material hoverable" data-cat={material.cat} key={material.name}>
              <span className="scan"></span>
              <div className="status">
                <span className="dot"></span>
                {material.status}
              </div>
              <div>
                <h3>{material.name}</h3>
                <p>{material.group}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
