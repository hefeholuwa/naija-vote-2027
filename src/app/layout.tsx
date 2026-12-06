import type { Metadata } from "next";
import { AppShell } from "@/components/AppShell";
import { CivicProvider } from "@/context/CivicContext";
import "./globals.css";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://naijavote2027.ng";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "NaijaVote 2027 | Voter Education & Polling Unit Locator",
    template: "%s | NaijaVote 2027",
  },
  description:
    "Non-partisan civic tool for the 2027 Nigeria General Elections. Locate 176,846 INEC polling units, preview ballots, verify Form EC8A tallies, and read voting guides in English, Pidgin, Hausa, Yoruba, and Igbo.",
  keywords: [
    "Nigeria 2027 elections",
    "INEC polling unit locator",
    "NaijaVote 2027",
    "PVC voter guide Nigeria",
    "BVAS accreditation",
    "IReV Form EC8A",
    "Nigerian political parties 2027",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: SITE_URL,
    siteName: "NaijaVote 2027",
    title: "NaijaVote 2027 | Voter Education & Polling Unit Locator",
    description:
      "Locate any of Nigeria's 176,846 INEC polling units, preview 2027 ballots, and monitor the 2027 Election Situation Room.",
  },
  twitter: {
    card: "summary_large_image",
    title: "NaijaVote 2027 | Voter Education & Polling Unit Locator",
    description:
      "Non-partisan Nigerian 2027 civic desk: Polling Unit Locator, Situation Room, Readiness Audit, and Voter Playbook in 5 languages.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
    },
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "NaijaVote 2027",
      url: SITE_URL,
      description:
        "Non-partisan Nigerian civic education, polling unit locator, and 2027 election readiness platform.",
      inLanguage: ["en", "pcm", "ha", "yo", "ig"],
    },
    {
      "@type": "WebApplication",
      name: "NaijaVote 2027",
      url: SITE_URL,
      applicationCategory: "CivicApplication",
      operatingSystem: "Web",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "NGN",
      },
    },
    {
      "@type": "Organization",
      name: "NaijaVote 2027",
      url: SITE_URL,
      description:
        "Independent, non-partisan Nigerian civic education initiative.",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;600;700&family=Outfit:wght@500;600;700;800&family=Work+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </head>
      <body className="min-h-screen bg-[#f4f3ee] font-sans text-[#0d1b14] antialiased selection:bg-[#006b3f] selection:text-white">
        <CivicProvider>
          <AppShell>{children}</AppShell>
        </CivicProvider>
      </body>
    </html>
  );
}
