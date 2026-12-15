import type { Metadata } from "next";
import Hero from "@/src/components/sections/Hero";
import Projects from "@/src/components/sections/Projects";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Peace Oloruntoba | Software Engineer & Technical Leader",
  description: "Peace Oloruntoba is a Lagos based software engineer and technical leader building web platforms, backend systems, and digital products.",
  alternates: { canonical: "/" },
  openGraph: { url: "https://peace.codes/", title: "Peace Oloruntoba | Software Engineer & Technical Leader", description: "Technical leadership and hands on product engineering from Lagos, Nigeria." },
  twitter: { title: "Peace Oloruntoba | Software Engineer & Technical Leader", description: "Technical leadership and hands on product engineering from Lagos, Nigeria." },
};

export default function HomePage() {
  return <main><Hero /><Projects limit={2} /><section className="bg-white px-6 py-16 text-center dark:bg-zinc-900"><h2 className="text-2xl font-bold">A little more about how I work</h2><p className="mx-auto mt-3 max-w-2xl text-zinc-600 dark:text-zinc-400">Product thinking, systems depth, and engineering leadership grounded in hands on delivery.</p><Link href="/about" className="mt-5 inline-block font-semibold text-sky-700 dark:text-sky-400">About Peace →</Link></section></main>;
}
