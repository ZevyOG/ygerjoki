import type { Metadata, Viewport } from "next";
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

export const viewport: Viewport = {
  themeColor: "#ef4444",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "YgerJoki - Joki Roblox Attack on Titan: Revolution Terpercaya",
  description:
    "Layanan joki game Roblox Attack on Titan: Revolution (AOTR) profesional, cepat, aman, dan bergaransi. Joki Level dan Joki Prestige dengan diskon kelipatan 5 level!",
  keywords: [
    "Joki AOTR",
    "Joki Attack on Titan Revolution",
    "Joki Roblox",
    "YgerJoki",
    "Prestige AOTR",
    "Leveling AOTR",
  ],
  manifest: "/manifest.json",
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    title: "YgerJoki - Joki Roblox Attack on Titan: Revolution Terpercaya",
    description:
      "Tingkatkan Level & Prestige karakter AOTR Anda dengan cepat, aman tanpa cheat, dan harga transparan.",
    siteName: "YgerJoki",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "YgerJoki - Joki Roblox AOTR",
    description:
      "Layanan joki AOTR Roblox termurah, aman tanpa cheat, dan pengerjaan kilat.",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "YgerJoki",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${geistSans.variable} ${geistMono.variable} dark`}>
      <head>
        <link rel="apple-touch-icon" href="/icon.svg" />
      </head>
      <body className="min-h-screen flex flex-col bg-[#090a0f] text-zinc-100 antialiased selection:bg-red-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
