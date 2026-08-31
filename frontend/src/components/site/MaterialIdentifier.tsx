"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { materialIdentifierResults } from "@/data/data";

export default function MaterialIdentifier() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return materialIdentifierResults;
    return materialIdentifierResults.filter((r) => r.name.toLowerCase().includes(q));
  }, [query]);

  return (
    <section className="identifier">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="eyebrow">Material identifier</div>
            <h2>Not sure what you have?</h2>
          </div>
          <p>Search common material examples. A&A does not buy spare parts or tires.</p>
        </div>
        <div className="searchbox">
          <span>⌕</span>
          <Input
            id="materialSearch"
            placeholder="Search a metal, vehicle component or recyclable material..."
            aria-label="Search materials"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="results" id="searchResults">
          {filtered.map((result) => (
            <article className="result" data-name={result.name.toLowerCase()} key={result.name}>
              <div className="status">
                <span className="dot"></span>
                ACCEPTED
              </div>
              <h3>{result.name}</h3>
              <p>{result.group}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
