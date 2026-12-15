import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@/src/index.css";
import Header from "@/src/components/sections/Header";
import Footer from "@/src/components/sections/Footer";
import { contactInfo } from "@/src/data/contact";

export const metadata: Metadata = {
  metadataBase: new URL("https://peace.codes"),
  title: { default: "Peace Oloruntoba | Software Engineer & Technical Leader", template: "%s | Peace Oloruntoba" },
  description:
    "Peace Oloruntoba is a software engineer in Lagos, Nigeria, building reliable web, backend, and mobile products with TypeScript, PHP, and Go.",
  applicationName: "PeaceCodes",
  other: {
    "format-detection": "telephone=no, date=no, email=no, address=no",
  },
  openGraph: {
    type: "website",
    title: "Peace Oloruntoba | Software Engineer & Technical Leader",
    description:
      "Software engineer building reliable web, backend, and mobile products.",
    siteName: "PeaceCodes",
  },
  twitter: {
    card: "summary",
    title: "Peace Oloruntoba | Software Engineer & Technical Leader",
    description:
      "Software engineer building reliable web, backend, and mobile products.",
  },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#fafafa",
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased bg-zinc-50 text-zinc-950 dark:bg-zinc-950 dark:text-zinc-50">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Peace Oloruntoba",
          url: "https://peace.codes/",
          jobTitle: "Software Engineer and Technical Leader",
          email: contactInfo.email,
          address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
          sameAs: [contactInfo.linkedinUrl, contactInfo.githubUrl, contactInfo.twitterUrl],
        }).replace(/</g, "\\u003c") }} />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
