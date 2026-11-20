import { Metadata } from "next";
import { getArchives } from "@/lib/content";
import { SearchableArchivesList } from "@/components/reader/searchable-archives-list";
import { Archive } from "lucide-react";

export const metadata: Metadata = {
  title: "Archives | E. Ndeze Bonheur",
  description: "Chronological archive of all technical articles, posts, and projects by year.",
  alternates: {
    canonical: "/archives",
  },
  openGraph: {
    title: "Archives | E. Ndeze Bonheur",
    description: "Chronological archive of all technical articles, posts, and projects by year.",
    url: "/archives",
  },
};

export default function ArchivesPage() {
  const archives = getArchives();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
      {/* Header */}
      <div className="space-y-3 pb-8 border-b-[0.5px] border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-2 text-xs font-mono text-[#ebcb00] uppercase tracking-wider font-semibold">
          <Archive className="h-4 w-4" />
          <span>Timeline</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-mono font-bold text-zinc-900 dark:text-zinc-100 tracking-tight pt-2">
          Archives
        </h1>
        <p className="text-xs sm:text-sm font-mono text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
          A complete, chronological index of all publications, dev notes, and architecture breakdowns grouped by year.
        </p>
      </div>

      {/* Searchable Archives Timeline */}
      <SearchableArchivesList archives={archives} />
    </div>
  );
}
