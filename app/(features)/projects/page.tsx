import { Metadata } from "next";
import Link from "next/link";
import { getAllContent, getAllTags } from "@/lib/content";
import { SearchableContentList } from "@/components/reader/searchable-content-list";
import { Layers, Archive, ArrowRight, Tag as TagIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "Projects | E. Ndeze Bonheur",
  description: "Systems, network architectures, distributed backends, and infrastructure engineering case studies.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Projects | E. Ndeze Bonheur",
    description: "Systems, network architectures, distributed backends, and infrastructure engineering case studies.",
    url: "/projects",
  },
};

export default function ProjectsPage() {
  const projects = getAllContent("projects");
  const tags = getAllTags();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
      {/* Header */}
      <div className="space-y-3 pb-8 border-b-[0.5px] border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2 text-xs font-mono text-[#ebcb00] uppercase tracking-wider font-semibold">
            <Layers className="h-4 w-4" />
            <span>Case Studies & Systems</span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/tags"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500 hover:text-[#ebcb00] transition-colors border border-dashed border-zinc-300 dark:border-zinc-800 rounded-md px-2.5 py-1 hover:border-[#ebcb00]"
            >
              <TagIcon className="h-3.5 w-3.5" />
              <span>Tech Stacks ({tags.length})</span>
            </Link>
            <Link
              href="/archives"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500 hover:text-[#ebcb00] transition-colors border border-dashed border-zinc-300 dark:border-zinc-800 rounded-md px-2.5 py-1 hover:border-[#ebcb00]"
            >
              <Archive className="h-3.5 w-3.5" />
              <span>Archives Timeline</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
        <h1 className="text-3xl sm:text-4xl font-mono font-bold text-zinc-900 dark:text-zinc-100 tracking-tight pt-2">
            Projects
        </h1>
        <p className="text-xs sm:text-sm font-mono text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
          A collection of my work across software development, systems, networking, and electronics.
        </p>
      </div>

      {/* Searchable Content List */}
      <SearchableContentList
        items={projects}
        tags={tags}
        placeholder="Search projects by architecture, stack, or name (e.g. netpulse, openwa, fastapi)..."
        typeLabel="projects"
      />
    </div>
  );
}
