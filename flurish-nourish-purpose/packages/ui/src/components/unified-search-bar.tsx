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
  placeholder = "Search across all editions…",
  className,
}: UnifiedSearchBarProps) {
  const [query, setQuery] = React.useState("");
  const [results, setResults] = React.useState<SearchResult[]>([]);
  const [isOpen, setIsOpen] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (query.length < 2) {
      setResults([]);
      setIsOpen(false);
      return;
    }
    const timer = setTimeout(() => {
      const r = onSearch(query);
      setResults(r);
      setIsOpen(r.length > 0);
    }, 150);
    return () => clearTimeout(timer);
  }, [query, onSearch]);

  React.useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function buildHref(result: SearchResult) {
    if (result.href) {
      return result.href;
    }
    const base = editionUrls[result.edition] ?? "";
    return `${base}/ingredients/${result.slug}`;
  }

  return (
    <div ref={containerRef} className={cn("relative w-full max-w-xl", className)}>
      <div className="relative">
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => results.length > 0 && setIsOpen(true)}
          placeholder={placeholder}
          className="h-11 w-full rounded-lg border bg-background pl-10 pr-4 text-sm outline-none ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        />
      </div>
      {isOpen && (
        <div className="absolute top-full left-0 z-50 mt-2 w-full rounded-lg border bg-popover shadow-lg">
          <ul className="max-h-80 overflow-y-auto py-2">
            {results.slice(0, 15).map((result) => (
              <li key={`${result.edition}-${result.id}`}>
                <a
                  href={buildHref(result)}
                  className="flex items-center justify-between px-4 py-2.5 text-sm hover:bg-muted transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  <div className="flex flex-col min-w-0">
                    <span className="font-medium truncate">{result.name_common}</span>
                    {(result.category || result.sublabel) && (
                      <span className="text-xs text-muted-foreground truncate">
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
