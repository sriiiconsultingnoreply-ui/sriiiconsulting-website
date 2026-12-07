"use client";

import Image from "next/image";
import { Bookmark, CalendarDays, FileText, Search, SlidersHorizontal } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { resourceCategories, resources } from "@/data/resources";
import { trackResourceDownload } from "@/config/ctas";

export function ResourceLibrary({ query, onQueryChange }: { query: string; onQueryChange: (value: string) => void }) {
  const [category, setCategory] = useState("All Resources");
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [showSaved, setShowSaved] = useState(false);
  const [savedItemsLoaded, setSavedItemsLoaded] = useState(false);
  const [storageWarning, setStorageWarning] = useState(false);

  useEffect(() => {
    let active = true;
    let loadedIds: string[] = [];
    let warning = false;
    try {
      const saved = window.localStorage.getItem("srii_saved_resources");
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          loadedIds = parsed.filter((id): id is string =>
            typeof id === "string" && resources.some((resource) => resource.id === id),
          );
        }
      }
    } catch {
      warning = true;
    }
    queueMicrotask(() => {
      if (!active) return;
      setSavedIds(loadedIds);
      setStorageWarning(warning);
      setSavedItemsLoaded(true);
    });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!savedItemsLoaded) return;
    let active = true;
    try {
      window.localStorage.setItem("srii_saved_resources", JSON.stringify(savedIds));
    } catch {
      queueMicrotask(() => {
        if (active) setStorageWarning(true);
      });
    }
    return () => { active = false; };
  }, [savedIds, savedItemsLoaded]);

  const filtered = useMemo(() => resources.filter((resource) => {
    const matchesText = `${resource.title} ${resource.description} ${resource.category}`.toLowerCase().includes(query.trim().toLowerCase());
    const matchesCategory = category === "All Resources" || resource.category === category;
    const matchesSaved = !showSaved || savedIds.includes(resource.id);
    return matchesText && matchesCategory && matchesSaved;
  }), [category, query, savedIds, showSaved]);

  function toggleSaved(id: string) {
    setSavedIds((current) => current.includes(id) ? current.filter((saved) => saved !== id) : [...current, id]);
  }

  return (
    <>
      <section className="resource-controls">
        <div className="container">
          <div className="resource-filter-row">
            <div className="category-pills" aria-label="Filter resources by category">
              {resourceCategories.map((item) => <button className={`filter-pill${category === item ? " active" : ""}`} key={item} onClick={() => setCategory(item)} type="button">{item}</button>)}
            </div>
            <button className={`saved-toggle${showSaved ? " active" : ""}`} onClick={() => setShowSaved(!showSaved)} type="button"><Bookmark size={15} /> Saved Items ({savedIds.length})</button>
          </div>
          <div className="resource-result-count"><span><SlidersHorizontal size={15} /> Showing {filtered.length} {filtered.length === 1 ? "result" : "results"}</span><button className="reset-filters" type="button" onClick={() => { setCategory("All Resources"); onQueryChange(""); setShowSaved(false); }}>Clear filters</button></div>
          {storageWarning && <p className="resource-storage-warning" role="status">Saved items are available only for this visit because browser storage is unavailable.</p>}
          {filtered.length ? <div className="resource-grid">
            {filtered.map((resource) => {
              const isSaved = savedIds.includes(resource.id);
              return <article className="resource-card" key={resource.id}>
                <div className="resource-image">
                  <Image src={resource.image} alt="" fill sizes="(max-width: 760px) 100vw, (max-width: 1050px) 50vw, 33vw" priority={resource.id === resources[0].id} />
                  <span className="resource-category">{resource.category}</span>
                  <button className={`bookmark-button${isSaved ? " saved" : ""}`} aria-label={isSaved ? `Remove ${resource.title} from saved items` : `Save ${resource.title}`} aria-pressed={isSaved} onClick={() => toggleSaved(resource.id)} type="button"><Bookmark size={17} fill={isSaved ? "currentColor" : "none"} /></button>
                </div>
                <div className="resource-content">
                  <div className="resource-meta"><span><FileText size={13} />{resource.kind}</span><span><CalendarDays size={13} />{resource.date}</span></div>
                  <h2>{resource.title}</h2><p>{resource.description}</p>
                  <div className="resource-card-bottom">
                    <span>{resource.readTime}</span>
                    <a
                      href={resource.filePath}
                      download
                      onClick={() => trackResourceDownload(resource.id, resource.filePath, "/resources")}
                    >
                      {resource.downloadLabel} <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </div>
              </article>;
            })}
          </div> : <div className="empty-resources"><Search size={25} /><h2>No resources found</h2><p>Try another search or clear the filters to see all resources.</p><button className="button button-outline" onClick={() => { setCategory("All Resources"); onQueryChange(""); setShowSaved(false); }} type="button">Show all resources</button></div>}
        </div>
      </section>
    </>
  );
}

export function ResourceSearch({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return <form className="resource-search" onSubmit={(event) => event.preventDefault()}>
    <label className="sr-only" htmlFor="resource-query">Search guides, templates, and videos</label>
    <Search size={18} />
    <input id="resource-query" placeholder="Search for guides, templates, videos..." value={value} onChange={(event) => onChange(event.target.value)} />
    <button className="button" type="submit">Search Resources</button>
  </form>;
}
