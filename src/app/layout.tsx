import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? new URL(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`)
    : undefined,
  title: "Pour Sarah — Joyeux Noël",
  description:
    "Un voyage de Sourdun jusqu'au pied du sapin, pour découvrir ton dernier cadeau de Noël.",
  openGraph: {
    title: "Pour Sarah — Joyeux Noël",
    description:
      "Un voyage de Sourdun jusqu'au pied du sapin, pour découvrir ton dernier cadeau de Noël.",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/images/opening-bamboo.png",
        width: 1024,
        height: 1024,
        alt: "Pour Sarah — Joyeux Noël",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pour Sarah — Joyeux Noël",
    description:
      "Un voyage de Sourdun jusqu'au pied du sapin, pour découvrir ton dernier cadeau de Noël.",
    images: ["/images/opening-bamboo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${plusJakarta.variable} ${cormorant.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#F7F5F0] text-[#1D231E] font-sans selection:bg-[#8FA893]/30 selection:text-[#1D231E] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
