import React from "react";
import { ContentItem } from "@/lib/content";
import { siteConfig } from "@/config/site";

interface JsonLdProjectProps {
  item: ContentItem;
}

export function JsonLdProject({ item }: JsonLdProjectProps) {
  const baseUrl = siteConfig.url.replace(/\/$/, "");
  const projectUrl = `${baseUrl}/projects/${item.slug}`;
  const imageUrl = item.ogImage
    ? item.ogImage.startsWith("http")
      ? item.ogImage
      : `${baseUrl}${item.ogImage}`
    : `${baseUrl}/placeholder_image.png`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: item.title,
    description: item.description,
    url: projectUrl,
    image: imageUrl,
    codeRepository: item.githubUrl || siteConfig.socialLinks.github,
    programmingLanguage: item.tags || [],
    author: {
      "@type": "Person",
      name: siteConfig.fullName,
      url: baseUrl,
    },
    publisher: {
      "@type": "Person",
      name: siteConfig.fullName,
      url: baseUrl,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": projectUrl,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
