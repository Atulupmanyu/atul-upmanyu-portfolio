import type { Metadata, Viewport } from "next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { getSiteUrl } from "@/lib/site";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const viewport: Viewport = {
  themeColor: "#070707",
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
      className={`${instrumentSerif.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-obsidian text-ivory antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-gold focus:px-4 focus:py-2.5 focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.18em] focus:text-obsidian"
        >
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
