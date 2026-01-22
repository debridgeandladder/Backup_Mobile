import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "deBridge | Instant Cross-Chain Swaps & Transfers",
  description: "The fastest way to own any opportunity onchain. Trade everything, at lightspeed. Because DeFi doesn't wait.",
  keywords: ["deBridge", "cross-chain", "DeFi", "bridge", "crypto", "blockchain"],
  authors: [{ name: "deBridge" }],
  openGraph: {
    title: "deBridge | Instant Cross-Chain Swaps & Transfers",
    description: "The fastest way to own any opportunity onchain. Trade everything, at lightspeed.",
    type: "website",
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
        <Header />
        {children}
      </body>
    </html>
  );
}
