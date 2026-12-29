"use client";

import { useState } from "react";
import { Eyebrow, HeroStats } from "@/components/ui";
import { ResourceLibrary, ResourceSearch } from "@/components/resource-library";

export function ResourcePage() {
  const [query, setQuery] = useState("");
  return (
    <>
      <section className="resource-hero">
        <div className="container">
          <Eyebrow>THE RESOURCE LIBRARY</Eyebrow>
          <h1>Master the Art of <span>Smart Hustle.</span></h1>
          <p>Unlock our curated collection of frameworks, workshops, and guides designed specifically for purpose-driven entrepreneurs ready to grow without burning out.</p>
          <HeroStats variant="resources" stats={[
            { value: "Curated", label: "practical resources" },
            { value: "Searchable", label: "knowledge library" },
            { value: "Download", label: "usable guides and tools" },
          ]} />
          <span data-concierge-target="resources"><ResourceSearch value={query} onChange={setQuery} /></span>
        </div>
      </section>
      <ResourceLibrary query={query} onQueryChange={setQuery} />
    </>
  );
}
