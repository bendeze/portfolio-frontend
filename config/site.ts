export interface SiteAuthor {
  name: string;
  fullName: string;
  handle: string;
  role: string;
  bio: string;
  avatar: string;
}

export interface SiteSocialLinks {
  github: string;
  linkedin: string;
  twitter: string;
}

export interface SiteConfig {
  name: string;
  fullName: string;
  title: string;
  description: string;
  url: string;
  author: SiteAuthor;
  socialLinks: SiteSocialLinks;
  keywords: string[];
}

const resolvedUrl = (() => {
  if (process.env.NEXT_PUBLIC_SITE_URL && !process.env.NEXT_PUBLIC_SITE_URL.includes("localhost")) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "https://bonheur-ndeze.vercel.app/";
})();

export const siteConfig: SiteConfig = {
  name: "E. Ndeze Bonheur",
  fullName: "Emmanuel Ndeze Bonheur",
  title: "E. Ndeze Bonheur — Backend & Network Systems Engineer",
  description:
    "Personal engineering portfolio, technical publications, and architecture deep dives on high-concurrency backend systems, distributed architectures, BGP routing, and Linux networking.",
  url: resolvedUrl,
  author: {
    name: "E. Ndeze Bonheur",
    fullName: "Emmanuel Ndeze Bonheur",
    handle: "@ndeze_emmanuel",
    role: "Backend & Network Engineer",
    bio: "Passionate backend and network engineer specializing in high-concurrency systems, distributed architectures, Python/Django, FastAPI, and low-level Linux networking.",
    avatar: "/profile.png",
  },
  socialLinks: {
    github: "https://github.com/bendeze",
    linkedin: "https://www.linkedin.com/in/bonheur-ndeze-bne/",
    twitter: "https://x.com/ndeze_emmanuel",
  },
  keywords: [
    "Emmanuel Bonheur Ndeze",
    "Ndeze Bonheur Emmanuel",
    "Ndeze Bonheur",
    "E. Ndeze Bonheur",
    "Backend Engineer",
    "Network Engineer",
    "Distributed Systems",
    "Python",
    "Django",
    "FastAPI",
    "Linux Networking",
    "BGP Routing",
    "eBPF Telemetry",
    "PostgreSQL",
    "High-Performance Computing",
    "Software Architecture",
  ],
};
