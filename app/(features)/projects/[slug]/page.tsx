import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getAllContent, getContentBySlug, getAdjacentContent } from "@/lib/content";
import { ContentReader } from "@/components/reader/content-reader";
import { MdxContent } from "@/components/shared/mdx-content";
import { siteConfig } from "@/config/site";
import { JsonLdProject } from "@/components/seo";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = getAllContent("projects");
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const project = getContentBySlug("projects", resolvedParams.slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  const siteUrl = siteConfig.url.replace(/\/$/, "");
  const projectUrl = `${siteUrl}/projects/${project.slug}`;
  const imageUrl = project.ogImage
    ? project.ogImage.startsWith("http")
      ? project.ogImage
      : `${siteUrl}${project.ogImage}`
    : `${siteUrl}/placeholder_image.png`;

  return {
    title: `${project.title} | E. Ndeze Bonheur`,
    description: project.description,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: project.title,
      description: project.description,
      type: "article",
      url: projectUrl,
      publishedTime: project.publishedAt,
      modifiedTime: project.modifiedAt || project.publishedAt,
      images: [
        {
          url: imageUrl,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
      creator: siteConfig.author.handle,
      images: [imageUrl],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const resolvedParams = await params;
  const project = getContentBySlug("projects", resolvedParams.slug);

  if (!project) {
    notFound();
  }

  const { prev, next } = getAdjacentContent("projects", resolvedParams.slug);

  return (
    <>
      <JsonLdProject item={project} />
      <ContentReader item={project} prev={prev} next={next}>
        <MdxContent source={project.content} />
      </ContentReader>
    </>
  );
}
