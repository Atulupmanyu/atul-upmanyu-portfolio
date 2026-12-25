import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Manrope,
  Space_Grotesk,
  Space_Mono,
} from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { ScrollProgress } from "@/components/ScrollProgress";
import { InteractiveCursor } from "@/components/InteractiveCursor";
import { getSiteUrl } from "@/lib/site";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant-garamond",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const viewport: Viewport = {
  themeColor: "#06080c",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  ...(siteUrl
    ? {
        metadataBase: new URL(siteUrl),
        alternates: {
          canonical: "/",
        },
      }
    : {}),
  title: "Atul Upmanyu | Web Developer",
  description:
    "Atul Upmanyu — Web Developer and CSE student at JIIT building clean, modern, and responsive websites, online stores, and landing pages.",
  keywords: [
    "Atul Upmanyu",
    "Web Developer",
    "JIIT",
    "CSE",
    "Business Website Development",
    "E-Commerce Websites",
    "Landing Page Development",
    "Next.js",
    "React",
    "Tailwind CSS",
  ],
  authors: [{ name: "Atul Upmanyu" }],
  creator: "Atul Upmanyu",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Atul Upmanyu | Web Developer",
    description:
      "Clean, modern, and responsive websites, online stores, and landing pages by Atul Upmanyu.",
    type: "website",
    locale: "en_IN",
    siteName: "Atul Upmanyu",
    ...(siteUrl ? { url: siteUrl } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: "Atul Upmanyu | Web Developer",
    description:
      "Clean, modern, and responsive websites, online stores, and landing pages by Atul Upmanyu.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${manrope.variable} ${spaceGrotesk.variable} ${spaceMono.variable}`}
    >
      <body className="min-h-screen bg-obsidian text-ivory antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-gold focus:px-4 focus:py-2.5 focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.18em] focus:text-obsidian"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <InteractiveCursor />
          <ScrollProgress />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
