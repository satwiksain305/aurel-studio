"use client";
import { useSearchParams } from "next/navigation";
import { Children } from "react";

type Filter = { slug: string; title: string };

export function FilterBar({
  filters,
  active,
  select,
}: {
  filters: Filter[];
  active?: string;
  select?: (slug: string) => void;
}) {
  return (
    <div className="filters" role="group" aria-label="Filter projects">
      {filters.map((filter) => (
        <button
          key={filter.slug}
          disabled={!select}
          aria-pressed={active === filter.slug}
          onClick={() => select?.(filter.slug)}
        >
          {filter.title}
        </button>
      ))}
    </div>
  );
}

export function ProjectFilters({
  filters,
  entries,
  children,
}: {
  filters: Filter[];
  entries: string[][];
  children: React.ReactNode;
}) {
  const params = useSearchParams();
  const active = params.get("filter") || "";
  const matches = entries.map((tags) => !active || tags.includes(active));
  function select(slug: string) {
    if (slug === active) return;
    const url = new URL(window.location.href);
    if (slug) url.searchParams.set("filter", slug);
    else url.searchParams.delete("filter");
    window.history.pushState(null, "", url);
  }
  return (
    <section aria-label="Portfolio">
      <FilterBar filters={filters} active={active} select={select} />
      <p className="sr-only" role="status">
        {matches.filter(Boolean).length} projects shown
      </p>
      <div>
        {matches.some(Boolean) ? (
          <div className="portfolio">
            {Children.toArray(children).filter((_, i) => matches[i])}
          </div>
        ) : (
          <div className="empty">
            <p>No concepts match this filter.</p>
            <button className="textlink" onClick={() => select("")}>
              Show all projects
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
