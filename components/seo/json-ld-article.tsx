import React from "react";
import { ContentItem } from "@/lib/content";
import { siteConfig } from "@/config/site";

interface JsonLdArticleProps {
  item: ContentItem;
}

export function JsonLdArticle({ item }: JsonLdArticleProps) {
  const baseUrl = siteConfig.url.replace(/\/$/, "");
  const articleUrl = `${baseUrl}/${item.type}/${item.slug}`;
  const imageUrl = item.ogImage
    ? item.ogImage.startsWith("http")
      ? item.ogImage
      : `${baseUrl}${item.ogImage}`
    : `${baseUrl}/placeholder_image.png`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: item.title,
    description: item.description,
    url: articleUrl,
    datePublished: item.publishedAt,
    dateModified: item.modifiedAt || item.publishedAt,
    image: imageUrl,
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
      "@id": articleUrl,
    },
    keywords: item.tags?.join(", ") || "",
    inLanguage: "en-US",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
