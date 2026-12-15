import type { Metadata } from "next";
import Experience from "@/src/components/sections/Experience";
import PageHeading from "@/src/components/ui/PageHeading";

export const metadata: Metadata = {
  title: "Engineering Experience",
  description: "Explore Peace Oloruntoba’s software engineering and technical leadership experience across product teams and industries.",
  alternates: { canonical: "/experience" },
  openGraph: { url: "https://peace.codes/experience", title: "Engineering Experience | Peace Oloruntoba", description: "Career history, engineering leadership, and product delivery." },
  twitter: { title: "Engineering Experience | Peace Oloruntoba", description: "Career history, engineering leadership, and product delivery." },
};

export default function ExperiencePage() { return <main><PageHeading title="Engineering experience" description="Career history across software engineering, product delivery, and technical leadership." /><Experience /></main>; }
