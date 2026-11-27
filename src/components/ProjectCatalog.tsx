"use client";

import { useState, useSyncExternalStore, type ReactNode, type MouseEvent } from "react";
import { copy, localPath, type Locale } from "@/lib/i18n";

type Filter = { id: string; label: string; count: number };

function subscribe(callback: () => void) {
  window.addEventListener("popstate", callback);
  return () => window.removeEventListener("popstate", callback);
}

function getCategory() {
  return new URLSearchParams(window.location.search).get("category") || "all";
}

export function ProjectCatalog({ filters, children, locale }: { filters: Filter[]; children: ReactNode; locale: Locale }) {
  const t = copy[locale];
  const category = useSyncExternalStore(subscribe, getCategory, () => "all");
  const selected = filters.find((filter) => filter.id === category) ?? filters[0];
  const [view, setView] = useState<"grid" | "list">("grid");

  function selectCategory(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    if (selected.id === id) return;
    const url = new URL(window.location.href);
    if (id === "all") url.searchParams.delete("category");
    else url.searchParams.set("category", id);
    url.hash = "work";
    window.history.pushState(null, "", url);
    window.dispatchEvent(new PopStateEvent("popstate"));
  }

  return (
    <div className="catalog" data-filter={selected.id} data-view={view}>
      <div className="catalog-toolbar">
        <nav className="project-filters" aria-label={t.filterLabel}>
          {filters.map((filter) => (
            <a key={filter.id} href={localPath(locale, filter.id === "all" ? "/#work" : `/?category=${filter.id}#work`)} aria-current={filter.id === selected.id ? "true" : undefined} onClick={(event) => selectCategory(event, filter.id)}>
              {filter.label} <span className="filter-count">{filter.count}</span>
            </a>
          ))}
        </nav>
        <div className="view-controls" role="group" aria-label={t.projectView}>
          <button type="button" aria-label={t.gridView} title={t.gridView} aria-pressed={view === "grid"} onClick={() => setView("grid")}>
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z" /></svg>
          </button>
          <button type="button" aria-label={t.listView} title={t.listView} aria-pressed={view === "list"} onClick={() => setView("list")}>
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M2 4h20M2 12h20M2 20h20" /></svg>
          </button>
        </div>
      </div>
      <p className="sr-only" role="status" aria-live="polite">{t.showing} {selected.count} {t.projects}. {selected.label}.</p>
      <div className="project-grid">{children}</div>
    </div>
  );
}
