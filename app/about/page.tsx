import type { Metadata } from "next";
import About from "@/src/components/sections/About";
import Skills from "@/src/components/sections/Skills";
import PageHeading from "@/src/components/ui/PageHeading";

export const metadata: Metadata = {
  title: "About",
  description: "Meet Peace Oloruntoba, a Lagos based software engineer and CTO focused on product engineering, backend systems, and technical leadership.",
  alternates: { canonical: "/about" },
  openGraph: { url: "https://peace.codes/about", title: "About Peace Oloruntoba", description: "Product minded software engineering and technical leadership." },
  twitter: { title: "About Peace Oloruntoba", description: "Product minded software engineering and technical leadership." },
};

export default function AboutPage() { return <main><PageHeading title="About Peace" description="Product minded engineering and technical leadership, grounded in hands on delivery." /><About /><Skills /></main>; }
