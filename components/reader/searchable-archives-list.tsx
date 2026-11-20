"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { format } from "date-fns";
import { Search as SearchIcon, X, ArrowUpRight, Calendar, Filter } from "lucide-react";
import { ArchiveYear, ContentMeta, ContentType } from "@/lib/content";

interface SearchableArchivesListProps {
  archives: ArchiveYear[];
}

export function SearchableArchivesList({ archives }: SearchableArchivesListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<"all" | ContentType>("all");
  const [selectedYear, setSelectedYear] = useState<number | null>(null);

  // Flatten all items to compute overall counts
  const allFlattenedItems = useMemo(() => {
    return archives.flatMap((a) => a.items);
  }, [archives]);

  // Available unique years
  const availableYears = useMemo(() => {
    return archives.map((a) => a.year);
  }, [archives]);

  // Type counts
  const typeCounts = useMemo(() => {
    const counts = {
      all: allFlattenedItems.length,
      articles: 0,
      posts: 0,
      projects: 0,
    };
    for (const item of allFlattenedItems) {
      if (item.type in counts) {
        counts[item.type as ContentType]++;
      }
    }
    return counts;
  }, [allFlattenedItems]);

  // Filtered archives grouped by year
  const filteredArchives = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    return archives
      .map(({ year, items }) => {
        // Year filter
        if (selectedYear !== null && year !== selectedYear) {
          return null;
        }

        const matchingItems = items.filter((item) => {
          // Type filter
          if (selectedType !== "all" && item.type !== selectedType) {
            return false;
          }

          // Query filter
          if (!q) return true;

          const matchTitle = item.title.toLowerCase().includes(q);
          const matchDesc = item.description?.toLowerCase().includes(q) || false;
          const matchTags = item.tags.some((t) => t.toLowerCase().includes(q));
          const matchSlug = item.slug.toLowerCase().includes(q);
          const matchArch = item.architecture?.toLowerCase().includes(q) || false;

          return matchTitle || matchDesc || matchTags || matchSlug || matchArch;
        });

        if (matchingItems.length === 0) return null;

        return {
          year,
          items: matchingItems,
        };
      })
      .filter((entry): entry is ArchiveYear => entry !== null);
  }, [archives, searchQuery, selectedType, selectedYear]);

  const totalFilteredCount = useMemo(() => {
    return filteredArchives.reduce((acc, curr) => acc + curr.items.length, 0);
  }, [filteredArchives]);

  const hasActiveFilters = searchQuery.length > 0 || selectedType !== "all" || selectedYear !== null;

  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedType("all");
    setSelectedYear(null);
  };

  return (
    <div className="space-y-6 pt-4">
      {/* Search Input and Filter Bar */}
      <div className="space-y-3">
        {/* Search Input */}
        <div className="relative">
          <SearchIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search timeline archives by keyword, title, tag, or topic..."
            className="w-full pl-10 pr-10 py-2.5 text-xs sm:text-sm font-mono rounded-lg bg-zinc-50 dark:bg-zinc-900/60 border-[0.5px] border-zinc-300 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-[#ebcb00] transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search query"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Filters Bar: Content Types & Years */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
          {/* Content Type Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-mono text-zinc-400 dark:text-zinc-500 mr-1 flex items-center gap-1">
              <Filter className="h-3 w-3" />
              <span>Type:</span>
            </span>

            <button
              type="button"
              onClick={() => setSelectedType("all")}
              className={`text-[11px] font-mono px-2.5 py-1 rounded transition-colors ${
                selectedType === "all"
                  ? "bg-[#ebcb00] text-black font-semibold"
                  : "bg-zinc-100 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-200 dark:hover:bg-zinc-700"
              }`}
            >
              All ({typeCounts.all})
            </button>

            <button
              type="button"
              onClick={() => setSelectedType("articles")}
              className={`text-[11px] font-mono px-2.5 py-1 rounded transition-colors ${
                selectedType === "articles"
                  ? "bg-[#ebcb00] text-black font-semibold"
                  : "bg-zinc-100 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-200 dark:hover:bg-zinc-700"
              }`}
            >
              Articles ({typeCounts.articles})
            </button>

            <button
              type="button"
              onClick={() => setSelectedType("posts")}
              className={`text-[11px] font-mono px-2.5 py-1 rounded transition-colors ${
                selectedType === "posts"
                  ? "bg-[#ebcb00] text-black font-semibold"
                  : "bg-zinc-100 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-200 dark:hover:bg-zinc-700"
              }`}
            >
              Posts ({typeCounts.posts})
            </button>

            <button
              type="button"
              onClick={() => setSelectedType("projects")}
              className={`text-[11px] font-mono px-2.5 py-1 rounded transition-colors ${
                selectedType === "projects"
                  ? "bg-[#ebcb00] text-black font-semibold"
                  : "bg-zinc-100 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-200 dark:hover:bg-zinc-700"
              }`}
            >
              Projects ({typeCounts.projects})
            </button>
          </div>

          {/* Year Filter Pills (if more than 1 year exists) */}
          {availableYears.length > 1 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-mono text-zinc-400 dark:text-zinc-500 mr-1 flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                <span>Year:</span>
              </span>

              <button
                type="button"
                onClick={() => setSelectedYear(null)}
                className={`text-[11px] font-mono px-2 py-0.5 rounded transition-colors ${
                  selectedYear === null
                    ? "bg-[#ebcb00] text-black font-semibold"
                    : "bg-zinc-100 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
                }`}
              >
                All Years
              </button>

              {availableYears.map((year) => (
                <button
                  key={year}
                  type="button"
                  onClick={() => setSelectedYear((prev) => (prev === year ? null : year))}
                  className={`text-[11px] font-mono px-2 py-0.5 rounded transition-colors ${
                    selectedYear === year
                      ? "bg-[#ebcb00] text-black font-semibold"
                      : "bg-zinc-100 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
                  }`}
                >
                  {year}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Live Filter Counter Status */}
        {hasActiveFilters && (
          <div className="flex items-center justify-between text-xs font-mono text-zinc-500 pt-1 border-t-[0.5px] border-zinc-200 dark:border-zinc-800/60">
            <span>
              Showing {totalFilteredCount} of {allFlattenedItems.length} archived entries
              {selectedType !== "all" && <> in <span className="text-[#ebcb00] uppercase font-semibold">{selectedType}</span></>}
              {selectedYear !== null && <> for <span className="text-[#ebcb00] font-semibold">{selectedYear}</span></>}
              {searchQuery && <> matching &ldquo;<span className="text-zinc-900 dark:text-zinc-100">{searchQuery}</span>&rdquo;</>}
            </span>
            <button
              type="button"
              onClick={handleClearFilters}
              className="text-[#ebcb00] hover:underline text-xs inline-flex items-center gap-1"
            >
              <span>Reset filters</span>
              <X className="h-3 w-3" />
            </button>
          </div>
        )}
      </div>

      {/* Year Groups Timeline */}
      <div className="py-4 space-y-12">
        {filteredArchives.length > 0 ? (
          filteredArchives.map(({ year, items }) => (
            <section key={year} className="space-y-4">
              <div className="flex items-center gap-3">
                <h2 className="text-2xl font-mono font-bold text-zinc-900 dark:text-zinc-100">
                  {year}
                </h2>
                <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500 bg-transparent">
                  ({items.length} {items.length === 1 ? "entry" : "entries"})
                </span>
              </div>

              <div className="divide-y-[0.5px] divide-zinc-200/60 dark:divide-zinc-800/60 border-t-[0.5px] border-zinc-200 dark:border-zinc-800">
                {items.map((item) => (
                  <div
                    key={`${item.type}:${item.slug}`}
                    className="py-3 sm:py-3.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4 group"
                  >
                    <div className="flex items-baseline gap-2.5 flex-wrap">
                      <span className="text-[11px] font-mono text-zinc-500 uppercase font-medium bg-transparent border-b border-transparent shrink-0">
                        {item.type}
                      </span>
                      <Link
                        href={`/${item.type}/${item.slug}`}
                        className="font-mono text-sm sm:text-base text-zinc-900 dark:text-zinc-200 group-hover:text-[#ebcb00] transition-colors underline decoration-dashed underline-offset-4 decoration-zinc-300 dark:decoration-zinc-700 hover:decoration-[#ebcb00]"
                      >
                        {item.title}
                      </Link>
                      <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 text-[#ebcb00] transition-all shrink-0 inline" />
                    </div>

                    <time
                      dateTime={item.publishedAt}
                      className="text-xs font-mono text-zinc-400 dark:text-zinc-500 shrink-0 sm:text-right"
                    >
                      {(() => {
                        try {
                          return format(new Date(item.publishedAt), "MMM dd");
                        } catch {
                          return item.publishedAt;
                        }
                      })()}
                    </time>
                  </div>
                ))}
              </div>
            </section>
          ))
        ) : (
          <div className="py-16 text-center space-y-3 border border-dashed border-zinc-200 dark:border-zinc-800/80 rounded-lg my-4">
            <p className="text-sm font-mono text-zinc-700 dark:text-zinc-300 font-medium">
              No archived entries found.
            </p>
            <p className="text-xs font-mono text-zinc-500 max-w-sm mx-auto">
              No entries matched your search query or selected type filter. Try adjusting your search term.
            </p>
            <button
              type="button"
              onClick={handleClearFilters}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-black bg-[#ebcb00] hover:bg-[#ebcb00]/90 rounded-md font-semibold transition-colors mt-2"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
