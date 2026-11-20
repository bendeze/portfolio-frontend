import React from "react";
import { siteConfig } from "@/config/site";

export function JsonLdPerson() {
  const baseUrl = siteConfig.url.replace(/\/$/, "");

  const sameAsLinks = [
    siteConfig.socialLinks.github,
    siteConfig.socialLinks.linkedin,
    siteConfig.socialLinks.twitter,
  ].filter(Boolean);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${baseUrl}/#person`,
        name: siteConfig.fullName,
        alternateName: siteConfig.name,
        jobTitle: siteConfig.author.role,
        description: siteConfig.author.bio,
        url: baseUrl,
        image: `${baseUrl}${siteConfig.author.avatar}`,
        sameAs: sameAsLinks,
        knowsAbout: [
          "Backend Engineering",
          "Distributed Systems",
          "High-Performance Computing",
          "Network Architecture",
          "BGP Routing",
          "eBPF Telemetry",
          "Python",
          "Django",
          "FastAPI",
          "PostgreSQL",
          "Linux Systems",
        ],
        worksFor: {
          "@type": "Organization",
          name: "Independent Systems & Network Engineering",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        url: baseUrl,
        name: siteConfig.title,
        description: siteConfig.description,
        publisher: { "@id": `${baseUrl}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${baseUrl}/#profilepage`,
        url: baseUrl,
        name: siteConfig.title,
        about: { "@id": `${baseUrl}/#person` },
        mainEntity: { "@id": `${baseUrl}/#person` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
