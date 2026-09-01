"use client";

import { useMemo, useState } from "react";
import { ChevronDown, Phone } from "lucide-react";
import { faqCategories, faqItems, siteInfo, type FaqCategory } from "@/data/data";
import { cn } from "@/lib/utils";

export default function Faq() {
  const [category, setCategory] = useState<FaqCategory>("all");
  const [openQ, setOpenQ] = useState<string>("");

  const filteredFaqs = useMemo(
    () => (category === "all" ? faqItems : faqItems.filter((item) => item.category === category)),
    [category]
  );

  return (
    <section id="faq">
      <div className="container faq-wrap">
        <div className="section-head" style={{ justifyContent: "center", textAlign: "center" }}>
          <div style={{ margin: "auto" }}>
            <div className="eyebrow">FAQ</div>
            <h2>Before you arrive.</h2>
          </div>
        </div>

        <div className="faq-tabs">
          {faqCategories.map((cat) => (
            <button
              key={cat.value}
              type="button"
              className={cn("tab", category === cat.value && "active")}
              onClick={() => setCategory(cat.value)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="faq-list">
          {filteredFaqs.map((item) => {
            const isOpen = openQ === item.q;
            return (
              <article className={cn("faq-item", isOpen && "open")} key={item.q}>
                <button
                  type="button"
                  className="faq-q"
                  aria-expanded={isOpen}
                  onClick={() => setOpenQ(isOpen ? "" : item.q)}
                >
                  <span>{item.q}</span>
                  <ChevronDown size={18} />
                </button>
                {isOpen && <div className="faq-a">{item.a}</div>}
              </article>
            );
          })}
        </div>

        <div className="faq-cta">
          <div>
            <strong>Have another question?</strong>
            <p>The Barrie yard team can walk you through material, pricing and pickup details.</p>
          </div>
          <div className="faq-cta-actions">
            <a href={`tel:${siteInfo.contact.phoneRaw}`} className="faq-cta-call">
              <Phone size={16} />
              {siteInfo.contact.phoneFormatted}
            </a>
            <a href="#location" className="btn dark">
              Ask A&amp;A
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
