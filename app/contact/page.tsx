import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/contact";

export const metadata: Metadata = {
  title: "Contact | E. Ndeze Bonheur",
  description: "Get in touch for systems architecture consulting, backend engineering, or technical collaboration.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact | E. Ndeze Bonheur",
    description: "Get in touch for systems architecture consulting, backend engineering, or technical collaboration.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <ContactSection />
  );
}
