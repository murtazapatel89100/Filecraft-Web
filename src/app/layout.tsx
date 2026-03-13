import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://filecraft.dev"),
  title: {
    default: "Filecraft — Organize files from your terminal",
    template: "%s | Filecraft",
  },
  description:
    "Filecraft is a CLI to separate, rename, and merge files safely with dry-run previews and reversible history.",
  applicationName: "Filecraft",
  keywords: [
    "filecraft",
    "cli",
    "file organizer",
    "rename files",
    "merge directories",
    "developer tools",
  ],
  authors: [{ name: "Filecraft" }],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Filecraft",
    title: "Filecraft — Organize files from your terminal",
    description:
      "Separate, rename, and merge files with a fast CLI built for developers.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Filecraft — Organize files from your terminal",
    description:
      "Separate, rename, and merge files with a fast CLI built for developers.",
  },
  icons: {
    icon: "/favicon-v2.ico",
    shortcut: "/shortcut.png",
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#060d1a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-mono", jetbrainsMono.variable)}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
