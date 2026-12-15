import type { Metadata } from "next";
import Projects from "@/src/components/sections/Projects";
import PageHeading from "@/src/components/ui/PageHeading";

export const metadata: Metadata = {
  title: "Selected Projects",
  description: "Selected web, backend, platform, and mobile products built or led by Peace Oloruntoba.",
  alternates: { canonical: "/work" },
  openGraph: { url: "https://peace.codes/work", title: "Selected Projects | Peace Oloruntoba", description: "Product, platform, and web experiences built for real teams and users." },
  twitter: { title: "Selected Projects | Peace Oloruntoba", description: "Product, platform, and web experiences built for real teams and users." },
};

export default function WorkPage() { return <main><PageHeading title="Selected projects" description="Web, backend, platform, and mobile products built for real teams and users." /><Projects /></main>; }
