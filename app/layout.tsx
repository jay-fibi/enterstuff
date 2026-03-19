import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/src/components/layout/header";
import { Footer } from "@/src/components/layout/footer";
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
  title: "The GF Enterprise | Premium Fashion & Clothing",
  description:
    "Discover premium clothing, accessories, and footwear at The GF Enterprise. Curated collections for men and women. Free shipping on orders above ₹1,999.",
  keywords: [
    "clothing",
    "fashion",
    "premium",
    "men",
    "women",
    "accessories",
    "footwear",
    "The GF Enterprise",
  ],
  openGraph: {
    title: "The GF Enterprise | Premium Fashion & Clothing",
    description:
      "Premium clothing and accessories crafted for the modern individual.",
    type: "website",
    siteName: "The GF Enterprise",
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
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
