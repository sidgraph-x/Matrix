import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });
// Newsreader ships with the site (variable weight, Latin): fetching it from Google at build time
// breaks the Vercel build, since Google now answers with a font URL next/font cannot resolve.
const newsreader = localFont({
  variable: "--font-newsreader",
  src: [
    { path: "./fonts/newsreader-normal.woff2", weight: "200 800", style: "normal" },
    { path: "./fonts/newsreader-italic.woff2", weight: "200 800", style: "italic" },
  ],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Matrix Intelligence PBC — a research lab for energy, taste and intelligence",
  description:
    "Matrix Intelligence PBC studies the full stack of personal intelligence: its own energy, its own silicon, its own link to the world, and a model that learns its user. We build it into one machine, the Matrix Intelligence Node.",
  icons: { icon: "/fav.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${newsreader.variable}`}>
      <body className="flex min-h-screen flex-col antialiased">
        <a href="#main" className="skip">Skip to content</a>
        <Navbar />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
