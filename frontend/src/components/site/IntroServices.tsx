"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { introServices } from "@/data/data";
import { cn } from "@/lib/utils";
import { FlameWrap } from "@/components/canvasui/FlameWrap";

const FLAME_ORANGE: [number, number, number] = [0.97, 0.6, 0.22];
const FLAME_BLUE: [number, number, number] = [0.28, 0.56, 1];

export default function IntroServices() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const grid = gridRef.current;
    if (!grid) return;

    const cleanupFns: Array<() => void> = [];

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".service", grid);

      // Entrance: each card drops in with a slight rotation + scale settle
      // instead of a flat fade, and its shine sweeps across right after it
      // lands — a one-shot flourish that reads as "polished metal catching
      // the light" rather than a generic reveal.
      const tl = gsap.timeline({
        scrollTrigger: { trigger: grid, start: "top 82%" },
      });
      tl.fromTo(
        cards,
        { opacity: 0, y: 52, scale: 0.92, rotate: -2.5 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotate: 0,
          duration: 0.85,
          ease: "power3.out",
          stagger: 0.12,
        }
      ).fromTo(
        gsap.utils.toArray<HTMLElement>(".service-shine", grid),
        { xPercent: -140 },
        { xPercent: 140, duration: 0.7, ease: "power2.inOut", stagger: 0.12 },
        "<0.15"
      );

      // Hover: the index number lifts and the link nudges forward, layered
      // on top of the CSS card-lift that already exists.
      cards.forEach((card) => {
        const idx = card.querySelector<HTMLElement>(".idx");
        const link = card.querySelector<HTMLElement>("a");

        const onEnter = () => {
          if (idx) gsap.to(idx, { y: -4, duration: 0.35, ease: "power2.out" });
          if (link) gsap.to(link, { x: 5, duration: 0.35, ease: "power2.out" });
        };
        const onLeave = () => {
          if (idx) gsap.to(idx, { y: 0, duration: 0.4, ease: "power2.out" });
          if (link) gsap.to(link, { x: 0, duration: 0.4, ease: "power2.out" });
        };

        card.addEventListener("mouseenter", onEnter);
        card.addEventListener("mouseleave", onLeave);
        cleanupFns.push(() => {
          card.removeEventListener("mouseenter", onEnter);
          card.removeEventListener("mouseleave", onLeave);
        });
      });
    }, grid);

    cleanupFns.push(() => ctx.revert());

    return () => cleanupFns.forEach((fn) => fn());
  }, []);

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
        <div className="services-grid" ref={gridRef}>
          {introServices.map((item, index) => {
            const card = (
              <article
                className={cn("service", item.variant === "dark" && "dark", item.variant === "green" && "green")}
                key={item.title}
              >
                <span className="service-shine" aria-hidden="true"></span>
                <span className="idx">{item.idx}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <a href={item.href}>{item.cta}</a>
              </article>
            );

            // Every card gets the flame treatment now, alternating between
            // a molten-orange and a cool-blue burn so the row reads as a
            // deliberate pattern rather than four identical fires. Tuned
            // down to a compact, tasteful glow so it reads as an accent
            // rather than a distraction.
            const flameColor = index % 2 === 0 ? FLAME_ORANGE : FLAME_BLUE;

            return (
              <FlameWrap
                key={item.title}
                className="intro-flame"
                color={flameColor}
                intensity={0.38}
                height={64}
                spread={6}
                radius={22}
                speed={0.22}
                scale={0.7}
                turbulence={0.4}
                turbulenceReach={16}
                sparks={1}
                sparkSize={0.28}
                sparkDensity={0.9}
                rim={1.6}
                melt={2}
                distortion={4}
                smoke={0.7}
                ember={1.2}
                scorch={0}
              >
                {card}
              </FlameWrap>
            );
          })}
        </div>
      </div>
    </section>
  );
}
