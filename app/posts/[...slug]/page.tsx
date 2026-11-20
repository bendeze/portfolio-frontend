import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getAllContent, getContentBySlug, getAdjacentContent } from "@/lib/content";
import { ContentReader } from "@/components/reader/content-reader";
import { MdxContent } from "@/components/shared/mdx-content";
import { siteConfig } from "@/config/site";
import { JsonLdArticle } from "@/components/seo";

interface PostPageProps {
  params: Promise<{ slug: string[] }>;
}

export async function generateStaticParams() {
  const posts = getAllContent("posts");
  return posts.map((post) => ({
    slug: post.slug.split("/"),
  }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const slug = resolvedParams.slug.join("/");
  const post = getContentBySlug("posts", slug);

  if (!post) {
    return { title: "Post Not Found" };
  }

  const siteUrl = siteConfig.url.replace(/\/$/, "");
  const postUrl = `${siteUrl}/posts/${slug}`;
  const imageUrl = post.ogImage
    ? post.ogImage.startsWith("http")
      ? post.ogImage
      : `${siteUrl}${post.ogImage}`
    : `${siteUrl}/profile.png`;

  return {
    title: `${post.title} | E. Ndeze Bonheur`,
    description: post.description,
    alternates: {
      canonical: `/posts/${slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      url: postUrl,
      publishedTime: post.publishedAt,
      modifiedTime: post.modifiedAt || post.publishedAt,
      authors: [siteConfig.fullName],
      tags: post.tags,
      images: [
        {
          url: imageUrl,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      creator: siteConfig.author.handle,
      images: [imageUrl],
    },
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug.join("/");
  const post = getContentBySlug("posts", slug);

  if (!post) {
    notFound();
  }

  const { prev, next } = getAdjacentContent("posts", slug);

  return (
    <>
      <JsonLdArticle item={post} />
      <ContentReader item={post} prev={prev} next={next}>
        <MdxContent source={post.content} />
      </ContentReader>
    </>
  );
}
