import { Metadata } from "next";
import Link from "next/link";
import { getAllContent, getAllTags } from "@/lib/content";
import { SearchableContentList } from "@/components/reader/searchable-content-list";
import { Terminal, Archive, ArrowRight, Tag as TagIcon } from "lucide-react";
import { YoutubeVideosSection } from "@/components/sections/youtube-videos";
import { getLatestYouTubeVideos } from "@/lib/youtube";

export const metadata: Metadata = {
  title: "Blog | E. Ndeze Bonheur",
  description: "Dev logs, engineering notes, tips, debugging post-mortems, and status updates.",
  alternates: {
    canonical: "/posts",
  },
  openGraph: {
    title: "Blog | E. Ndeze Bonheur",
    description: "Dev logs, engineering notes, tips, debugging post-mortems, and status updates.",
    url: "/posts",
  },
};

export default async function PostsPage() {
  const posts = getAllContent("posts");
  const tags = getAllTags();

  const youtubeChannelId = process.env.YOUTUBE_CHANNEL_ID || "";
  const youtubeVideos = await getLatestYouTubeVideos(youtubeChannelId, 10);

  return (
    <div className="flex flex-col min-h-screen">
      <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-10 sm:py-16">
        {/* Header */}
        <div className="space-y-3 pb-8 border-b-[0.5px] border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2 text-xs font-mono text-[#ebcb00] uppercase tracking-wider font-semibold">
              <Terminal className="h-4 w-4" />
              <span>Dev Logs & Engineering Notes</span>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href="/tags"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-500 hover:text-[#ebcb00] transition-colors border border-dashed border-zinc-300 dark:border-zinc-800 rounded-md px-2.5 py-1 hover:border-[#ebcb00]"
              >
                <TagIcon className="h-3.5 w-3.5" />
                <span>All Tags ({tags.length})</span>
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
            Blog
          </h1>
          <p className="text-xs sm:text-sm font-mono text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
            Shorter engineering thoughts, quick troubleshooting logs, tool insights, and daily progress from the terminal.
          </p>
        </div>

        {/* Searchable Content List */}
        <SearchableContentList
          items={posts}
          tags={tags}
          placeholder="Search blog posts by topic, problem, or technology..."
          typeLabel="posts"
        />
      </div>

      {/* YouTube Videos Section */}
      <YoutubeVideosSection videos={youtubeVideos} />
    </div>
  );
}
