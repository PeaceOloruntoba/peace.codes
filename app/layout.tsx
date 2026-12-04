import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@/src/index.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://peace.codes"),
  title: "Peace Oloruntoba | Software Engineer",
  description:
    "Peace Oloruntoba is a software engineer in Lagos, Nigeria, building reliable web, backend, and mobile products with TypeScript, PHP, and Go.",
  applicationName: "PeaceCodes",
  other: {
    "format-detection": "telephone=no, date=no, email=no, address=no",
  },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://peace.codes",
    title: "Peace Oloruntoba | Software Engineer",
    description:
      "Software engineer building reliable web, backend, and mobile products.",
    siteName: "PeaceCodes",
  },
  twitter: {
    card: "summary",
    title: "Peace Oloruntoba | Software Engineer",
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
      <body>{children}</body>
    </html>
  );
}
