import type { Metadata } from "next";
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
    <html lang="en">
      <body className="min-h-screen bg-[#f8faf9] text-slate-900">
        {children}
      </body>
    </html>
  );
}
