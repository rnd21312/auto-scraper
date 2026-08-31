"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { loopNodes } from "@/data/data";

export default function CircularLoop() {
  const loopRef = useRef<HTMLDivElement>(null);
  const nodesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (loopRef.current) {
        gsap.to(loopRef.current, { rotation: 360, duration: 50, repeat: -1, ease: "none" });
      }
      if (nodesRef.current) {
        const nodes = Array.from(nodesRef.current.querySelectorAll<HTMLElement>(".loop-node"));
        gsap.to(nodes, { rotation: -360, duration: 50, repeat: -1, ease: "none" });
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <section>
      <div className="container loop-wrap">
        <div>
          <div className="eyebrow">Circular materials</div>
          <h2>The best material is the material we use again.</h2>
          <p>Old vehicles and scrap metal move through sorting and processing into reusable raw material streams.</p>
        </div>
        <div className="loop" ref={loopRef}>
          <div className="loop-center">
            RECYCLE
            <br />
            AGAIN
          </div>
          <div ref={nodesRef} style={{ position: "absolute", inset: 0 }}>
            {loopNodes.map((node) => (
              <span className={`loop-node ${node.cls}`} key={node.cls}>
                {node.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
