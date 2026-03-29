"use client";

import * as React from "react";
import { cn } from "../index";
import { Badge } from "./badge";

type Edition = "herbal" | "cosmetology" | "vitality";

interface SearchResult {
  id: string;
  name_common: string;
  slug: string;
  category?: string;
  sublabel?: string;
  edition: Edition;
  href?: string;
}

interface UnifiedSearchBarProps {
  onSearch: (query: string) => SearchResult[];
  editionUrls: Record<Edition, string>;
  placeholder?: string;
  className?: string;
}

const editionColors: Record<Edition, string> = {
  herbal: "bg-herbal-100 text-herbal-800 dark:bg-herbal-900/30 dark:text-herbal-300",
  cosmetology: "bg-plum-100 text-plum-800 dark:bg-plum-900/30 dark:text-plum-300",
  vitality: "bg-navy-100 text-navy-800 dark:bg-navy-900/30 dark:text-navy-300",
};

const editionLabels: Record<Edition, string> = {
  herbal: "Herbal",
  cosmetology: "Cosmetology",
  vitality: "Vitality",
};

export function UnifiedSearchBar({
  onSearch,
  editionUrls,
  placeholder = "Search…",
  className,
}: UnifiedSearchBarProps) {
  const [query, setQuery] = React.useState("");
  const [results, setResults] = React.useState<SearchResult[]>([]);
  const [isDropdownOpen, setIsDropdownOpen] = React.useState(false);
  const [isExpanded, setIsExpanded] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (query.length < 2) {
      setResults([]);
      setIsDropdownOpen(false);
      return;
    }
    const timer = setTimeout(() => {
      const r = onSearch(query);
      setResults(r);
      setIsDropdownOpen(r.length > 0);
    }, 150);
    return () => clearTimeout(timer);
  }, [query, onSearch]);

  React.useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsDropdownOpen(false);
        setIsExpanded(false);
        setQuery("");
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleIconClick() {
    setIsExpanded(true);
    setTimeout(() => inputRef.current?.focus(), 0);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Escape") {
      setIsExpanded(false);
      setIsDropdownOpen(false);
      setQuery("");
    }
  }

  function buildHref(result: SearchResult) {
    if (result.href) return result.href;
    const base = editionUrls[result.edition] ?? "";
    return `${base}/ingredients/${result.slug}`;
  }

  return (
    <div ref={containerRef} className={cn("relative flex items-center justify-end", className)}>
      {isExpanded ? (
        <div className="flex items-center gap-1.5 border-b border-ring pb-0.5">
          <SearchIcon className="h-4 w-4 shrink-0 text-muted-foreground" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => results.length > 0 && setIsDropdownOpen(true)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className="w-40 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>
      ) : (
        <button
          onClick={handleIconClick}
          className="flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground"
          aria-label="Open search"
        >
          <SearchIcon className="h-4 w-4" />
        </button>
      )}
      {isDropdownOpen && (
        <div className="absolute top-full right-0 z-50 mt-2 w-72 overflow-hidden rounded-lg border bg-background shadow-lg">
          <ul className="max-h-80 overflow-y-auto px-2 py-3 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden [&>li+li]:mt-1">
            {results.slice(0, 15).map((result) => (
              <li key={`${result.edition}-${result.id}`}>
                <a
                  href={buildHref(result)}
                  className="flex items-center justify-between rounded-md px-3 py-3 text-sm transition-colors hover:bg-muted"
                  onClick={() => { setIsDropdownOpen(false); setIsExpanded(false); setQuery(""); }}
                >
                  <div className="flex flex-col min-w-0">
                    <span className="truncate font-medium leading-tight">{result.name_common}</span>
                    {(result.category || result.sublabel) && (
                      <span className="truncate pt-0.5 text-xs leading-tight text-muted-foreground">
                        {[result.category, result.sublabel].filter(Boolean).join(" • ")}
                      </span>
                    )}
                  </div>
                  <Badge variant="outline" className={cn("ml-3 shrink-0 text-[10px]", editionColors[result.edition])}>
                    {editionLabels[result.edition]}
                  </Badge>
                </a>
              </li>
            ))}
          </ul>
          {results.length > 15 && (
            <div className="border-t px-4 py-2 text-xs text-muted-foreground text-center">
              {results.length - 15} more results…
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function SearchIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}
