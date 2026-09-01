"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Global page interactions ported from the original static build:
 * custom cursor, hero particle field, magnetic hero pieces, entry
 * animations and scroll-triggered reveals. Section-specific timelines
 * (yard truck, exploded vehicle, material filters, circular loop,
 * search, FAQ) live inside their own components.
 */
export default function SiteInteractions() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const cleanupFns: Array<() => void> = [];

    /* ---------- custom cursor ---------- */
    const cursor = document.getElementById("cursor");
    if (cursor) {
      const onMove = (e: MouseEvent) => {
        gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.16, ease: "power3.out" });
      };
      window.addEventListener("mousemove", onMove);
      cleanupFns.push(() => window.removeEventListener("mousemove", onMove));

      const hoverables = document.querySelectorAll(".hoverable,.btn,.tab");
      const onEnter = () => cursor.classList.add("big");
      const onLeave = () => cursor.classList.remove("big");
      hoverables.forEach((el) => {
        el.addEventListener("mouseenter", onEnter);
        el.addEventListener("mouseleave", onLeave);
      });
      cleanupFns.push(() => {
        hoverables.forEach((el) => {
          el.removeEventListener("mouseenter", onEnter);
          el.removeEventListener("mouseleave", onLeave);
        });
      });
    }

    /* ---------- hero metallic particle field ---------- */
    const canvas = document.getElementById("particleCanvas") as HTMLCanvasElement | null;
    if (canvas) {
      const ctx2d = canvas.getContext("2d");
      let W = 0;
      let H = 0;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const mouse = { x: -9999, y: -9999 };
      type Particle = { x: number; y: number; r: number; vx: number; vy: number; a: number; depth: number };
      let particles: Particle[] = [];
      let rafId = 0;

      function resize() {
        W = canvas!.clientWidth;
        H = canvas!.clientHeight;
        canvas!.width = W * dpr;
        canvas!.height = H * dpr;
        ctx2d?.setTransform(dpr, 0, 0, dpr, 0, 0);
        particles = Array.from({ length: 90 }, () => ({
          x: Math.random() * W,
          y: Math.random() * H,
          r: Math.random() * 3 + 1,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25,
          a: Math.random() * 0.45 + 0.12,
          depth: Math.random() * 1.6 + 0.4,
        }));
      }
      resize();
      window.addEventListener("resize", resize);
      const onMouseMove = (e: MouseEvent) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      };
      window.addEventListener("mousemove", onMouseMove);

      function loop() {
        if (!ctx2d) return;
        ctx2d.clearRect(0, 0, W, H);
        particles.forEach((p) => {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 140) {
            p.vx += (dx / dist) * 0.004;
            p.vy += (dy / dist) * 0.004;
          }
          p.x += p.vx * p.depth;
          p.y += p.vy * p.depth;
          p.vx *= 0.994;
          p.vy *= 0.994;
          if (p.x < -20) p.x = W + 20;
          if (p.x > W + 20) p.x = -20;
          if (p.y < -20) p.y = H + 20;
          if (p.y > H + 20) p.y = -20;
          ctx2d.beginPath();
          ctx2d.fillStyle = `rgba(210,217,212,${p.a})`;
          ctx2d.arc(p.x, p.y, p.r * p.depth, 0, Math.PI * 2);
          ctx2d.fill();
        });
        rafId = requestAnimationFrame(loop);
      }
      loop();

      cleanupFns.push(() => {
        cancelAnimationFrame(rafId);
        window.removeEventListener("resize", resize);
        window.removeEventListener("mousemove", onMouseMove);
      });
    }

    const ctx = gsap.context(() => {
      /* ---------- magnetic hero pieces ---------- */
      const heroArt = document.getElementById("heroArt");
      if (heroArt) {
        const onHeroMove = (e: MouseEvent) => {
          const r = heroArt.getBoundingClientRect();
          const mx = (e.clientX - r.left) / r.width - 0.5;
          const my = (e.clientY - r.top) / r.height - 0.5;
          document.querySelectorAll(".fragment,.label,.metal-core").forEach((el, i) => {
            gsap.to(el, {
              x: mx * (18 + (i % 3) * 10),
              y: my * (14 + (i % 4) * 6),
              rotation: `+=${mx * 1.5}`,
              duration: 0.45,
              ease: "power3.out",
            });
          });
        };
        const onHeroLeave = () => {
          gsap.to(".fragment,.label,.metal-core", { x: 0, y: 0, duration: 0.7, ease: "power3.out" });
        };
        heroArt.addEventListener("mousemove", onHeroMove);
        heroArt.addEventListener("mouseleave", onHeroLeave);
        cleanupFns.push(() => {
          heroArt.removeEventListener("mousemove", onHeroMove);
          heroArt.removeEventListener("mouseleave", onHeroLeave);
        });
      }

      /* ---------- entry + mechanical reveal ---------- */
      gsap.from(".hero-copy>*", { y: 35, opacity: 0, duration: 0.9, stagger: 0.12, ease: "power3.out" });
      gsap.from(".hero-art", { scale: 0.92, opacity: 0, duration: 1.2, ease: "power4.out", delay: 0.15 });

      gsap.utils.toArray<HTMLElement>(".reveal-plate").forEach((plate) => {
        gsap.to(plate, {
          scaleX: 0,
          duration: 1.1,
          ease: "power4.inOut",
          scrollTrigger: { trigger: plate.parentElement, start: "top 80%" },
        });
      });

      // .service cards get their own richer entrance + hover treatment
      // inside IntroServices.tsx, so they're excluded here to avoid two
      // competing GSAP tweens fighting over the same elements.
      gsap.utils.toArray<HTMLElement>(".material,.bento article,.flow-card,.job").forEach((el) => {
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: 0.65,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%" },
        });
      });
    });

    cleanupFns.push(() => ctx.revert());

    return () => {
      cleanupFns.forEach((fn) => fn());
    };
  }, []);

  return null;
}
