import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getAllContent, getContentBySlug, getAdjacentContent } from "@/lib/content";
import { ContentReader } from "@/components/reader/content-reader";
import { MdxContent } from "@/components/shared/mdx-content";
import { siteConfig } from "@/config/site";
import { JsonLdArticle } from "@/components/seo";

interface ArticlePageProps {
  params: Promise<{ slug: string[] }>;
}

export async function generateStaticParams() {
  const articles = getAllContent("articles");
  return articles.map((article) => ({
    slug: article.slug.split("/"),
  }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const slug = resolvedParams.slug.join("/");
  const article = getContentBySlug("articles", slug);

  if (!article) {
    return { title: "Article Not Found" };
  }

  const siteUrl = siteConfig.url.replace(/\/$/, "");
  const articleUrl = `${siteUrl}/articles/${slug}`;
  const imageUrl = article.ogImage
    ? article.ogImage.startsWith("http")
      ? article.ogImage
      : `${siteUrl}${article.ogImage}`
    : `${siteUrl}/profile.png`;

  return {
    title: `${article.title} | E. Ndeze Bonheur`,
    description: article.description,
    alternates: {
      canonical: `/articles/${slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.description,
      type: "article",
      url: articleUrl,
      publishedTime: article.publishedAt,
      modifiedTime: article.modifiedAt || article.publishedAt,
      authors: [siteConfig.fullName],
      tags: article.tags,
      images: [
        {
          url: imageUrl,
          alt: article.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
      creator: siteConfig.author.handle,
      images: [imageUrl],
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug.join("/");
  const article = getContentBySlug("articles", slug);

  if (!article) {
    notFound();
  }

  const { prev, next } = getAdjacentContent("articles", slug);

  return (
    <>
      <JsonLdArticle item={article} />
      <ContentReader item={article} prev={prev} next={next}>
        <MdxContent source={article.content} />
      </ContentReader>
    </>
  );
}
