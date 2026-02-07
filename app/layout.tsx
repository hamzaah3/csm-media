import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Social Media Center - Premium Social Media Growth Services",
  description:
    "Professional social media growth services for Instagram, YouTube, TikTok, and Facebook. Trusted by creators and businesses worldwide.",
  keywords: [
    "social media growth",
    "Instagram followers",
    "YouTube subscribers",
    "TikTok views",
    "Facebook likes",
  ],
  icons: {
    icon: [
      { url: "/logo.jpeg", sizes: "any", type: "image/jpeg" },
      { url: "/logo.jpeg", sizes: "32x32", type: "image/jpeg" },
      { url: "/logo.jpeg", sizes: "16x16", type: "image/jpeg" },
    ],
    shortcut: "/logo.jpeg",
    apple: [
      { url: "/logo.jpeg", sizes: "180x180", type: "image/jpeg" },
    ],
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
