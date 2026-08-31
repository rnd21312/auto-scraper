"use client";

import { useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqItems } from "@/data/data";
import { cn } from "@/lib/utils";

export default function Faq() {
  const [openValue, setOpenValue] = useState<string>("");

  return (
    <section id="faq">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="eyebrow">FAQ</div>
            <h2>Before you arrive.</h2>
          </div>
          <p>Quick answers for public sellers, businesses, dealers and vehicle owners.</p>
        </div>
        <Accordion
          type="single"
          collapsible
          className="faq"
          value={openValue}
          onValueChange={(value) => setOpenValue(value)}
        >
          {faqItems.map((item, i) => {
            const value = String(i);
            const isOpen = openValue === value;
            return (
              <AccordionItem value={value} key={item.q} className={cn("faq-item", isOpen && "open")}>
                <AccordionTrigger className="faq-q" showChevron={false}>
                  {item.q}
                  <span>{isOpen ? "−" : "+"}</span>
                </AccordionTrigger>
                <AccordionContent forceMount className="faq-a">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </div>
    </section>
  );
}
