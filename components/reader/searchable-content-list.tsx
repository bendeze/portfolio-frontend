"use client";

import React, { useState, useMemo } from "react";
import { Search as SearchIcon, X, SlidersHorizontal, ArrowUpDown } from "lucide-react";
import { ContentMeta, TagCount } from "@/lib/content";
import { ContentCard } from "@/components/reader/content-card";

interface SearchableContentListProps {
  items: ContentMeta[];
  tags?: TagCount[];
  placeholder?: string;
  typeLabel?: string;
  showType?: boolean;
}

export function SearchableContentList({
  items,
  tags = [],
  placeholder = "Search by keyword, topic, or tag...",
  typeLabel = "items",
  showType = false,
}: SearchableContentListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");

  const filteredItems = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    const filtered = items.filter((item) => {
      // Tag filter
      if (selectedTag && !item.tags.map((t) => t.toLowerCase()).includes(selectedTag.toLowerCase())) {
        return false;
      }

      // Text query filter
      if (!q) return true;

      const titleMatch = item.title.toLowerCase().includes(q);
      const descMatch = item.description?.toLowerCase().includes(q) || false;
      const tagMatch = item.tags.some((t) => t.toLowerCase().includes(q));
      const slugMatch = item.slug.toLowerCase().includes(q);
      const archMatch = item.architecture?.toLowerCase().includes(q) || false;

      return titleMatch || descMatch || tagMatch || slugMatch || archMatch;
    });

    // Sorting
    return filtered.sort((a, b) => {
      const dateA = new Date(a.publishedAt).getTime();
      const dateB = new Date(b.publishedAt).getTime();
      return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
    });
  }, [items, searchQuery, selectedTag, sortOrder]);

  const hasActiveFilters = searchQuery.length > 0 || selectedTag !== null;

  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedTag(null);
  };

  return (
    <div className="space-y-6">
      {/* Search Input Bar & Controls */}
      <div className="space-y-3 pt-4">
        <div className="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center justify-between">
          {/* Search Box */}
          <div className="relative flex-1">
            <SearchIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={placeholder}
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

          {/* Sort Order Toggle */}
          <button
            type="button"
            onClick={() => setSortOrder((prev) => (prev === "newest" ? "oldest" : "newest"))}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-mono rounded-lg border-[0.5px] border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:border-[#ebcb00] transition-colors shrink-0"
          >
            <ArrowUpDown className="h-3.5 w-3.5" />
            <span>{sortOrder === "newest" ? "Newest first" : "Oldest first"}</span>
          </button>
        </div>

        {/* Quick Tag Filter Bar */}
        {tags.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <span className="text-[11px] font-mono text-zinc-400 dark:text-zinc-500 mr-1 flex items-center gap-1">
              <SlidersHorizontal className="h-3 w-3" />
              <span>Filter:</span>
            </span>

            <button
              type="button"
              onClick={() => setSelectedTag(null)}
              className={`text-[11px] font-mono px-2 py-0.5 rounded transition-colors ${
                selectedTag === null
                  ? "bg-[#ebcb00] text-black font-semibold"
                  : "bg-zinc-100 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-200 dark:hover:bg-zinc-700"
              }`}
            >
              All ({items.length})
            </button>

            {tags.slice(0, 8).map(({ tag, count }) => {
              const isSelected = selectedTag?.toLowerCase() === tag.toLowerCase();
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag((prev) => (prev?.toLowerCase() === tag.toLowerCase() ? null : tag))}
                  className={`text-[11px] font-mono px-2 py-0.5 rounded transition-colors ${
                    isSelected
                      ? "bg-[#ebcb00] text-black font-semibold"
                      : "bg-zinc-100 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-200 dark:hover:bg-zinc-700"
                  }`}
                >
                  #{tag}
                  <span className="opacity-60 text-[10px] ml-1">({count})</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Live Filter Counter Status */}
        {hasActiveFilters && (
          <div className="flex items-center justify-between text-xs font-mono text-zinc-500 pt-1">
            <span>
              Showing {filteredItems.length} of {items.length} {typeLabel}
              {searchQuery && <> for &ldquo;<span className="text-zinc-900 dark:text-zinc-100">{searchQuery}</span>&rdquo;</>}
              {selectedTag && <> tagged with <span className="text-[#ebcb00]">#{selectedTag}</span></>}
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

      {/* Content Cards List */}
      <div className="divide-y-[0.5px] divide-zinc-200/60 dark:divide-zinc-800/60 pt-2">
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <ContentCard key={`${item.type}:${item.slug}`} item={item} showType={showType} />
          ))
        ) : (
          <div className="py-16 text-center space-y-3 border border-dashed border-zinc-200 dark:border-zinc-800/80 rounded-lg my-4">
            <p className="text-sm font-mono text-zinc-700 dark:text-zinc-300 font-medium">
              No matching {typeLabel} found.
            </p>
            <p className="text-xs font-mono text-zinc-500 max-w-sm mx-auto">
              No entries matched your search query or selected tag filter. Try adjusting your search keywords.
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
