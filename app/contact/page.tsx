import type { Metadata } from "next";
import Contact from "@/src/components/sections/Contact";
import PageHeading from "@/src/components/ui/PageHeading";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Peace Oloruntoba about software engineering roles, product projects, and technical leadership opportunities.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "https://peace.codes/contact", title: "Contact Peace Oloruntoba", description: "Start a conversation about a role, project, or product idea." },
  twitter: { title: "Contact Peace Oloruntoba", description: "Start a conversation about a role, project, or product idea." },
};

export default function ContactPage() { return <main><PageHeading title="Get in touch" description="Have a role, project, or idea in mind? I’d be glad to hear from you." /><Contact /></main>; }
