import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: {
    default: "Startly — Startup Landing Page",
    template: "%s • Startly",
  },
  description:
    "Startly helps startups launch beautiful, responsive landing pages optimized for conversion. Built with Next.js and Tailwind.",
  keywords: [
    "Startup Landing",
    "Next.js",
    "TailwindCSS",
    "SaaS",
    "MVP",
    "Conversion",
  ],
  openGraph: {
    title: "Startly — Startup Landing Page",
    description: "Launch your startup landing page 10x faster.",
    url: "http://localhost:3000",
    siteName: "Startly",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Startly — Startup Landing Page",
    description: "Launch your startup landing page 10x faster.",
    creator: "@startly",
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
