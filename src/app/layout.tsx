import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NoiseOverlay from "@/components/graphics/NoiseOverlay";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Apex Vision — Build, Rank, and Scale with Clarity",
    template: "%s | Apex Vision",
  },
  description:
    "Apex Vision designs high-conversion websites, ranks them with SEO, and scales growth with digital and AI marketing. Clean execution. Measurable outcomes.",
  keywords: [
    "web design",
    "web development",
    "SEO",
    "digital marketing",
    "AI marketing",
    "PPC",
    "website design agency",
    "marketing agency",
  ],
  authors: [{ name: "Apex Vision" }],
  openGraph: {
    title: "Apex Vision — Build, Rank, and Scale with Clarity",
    description:
      "High-performance websites, SEO, and AI marketing for modern brands.",
    url: "https://apexvision.co",
    siteName: "Apex Vision",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Apex Vision — Build, Rank, and Scale with Clarity",
    description:
      "High-performance websites, SEO, and AI marketing for modern brands.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased text-foreground`}
      >
        <NoiseOverlay />
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
