import type { Metadata } from "next";
import { AppShell } from "@/components/AppShell";
import { CivicProvider } from "@/context/CivicContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "NaijaVote 2027 | Voter Education & Polling Unit Locator",
  description:
    "Non-partisan civic tool for the 2027 Nigeria General Elections. Locate polling units, check PVC steps, and read voting guides in English, Pidgin, Hausa, Yoruba, and Igbo.",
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
      </head>
      <body className="min-h-screen bg-[#f4f3ee] font-sans text-[#0d1b14] antialiased selection:bg-[#006b3f] selection:text-white">
        <CivicProvider>
          <AppShell>{children}</AppShell>
        </CivicProvider>
      </body>
    </html>
  );
}
