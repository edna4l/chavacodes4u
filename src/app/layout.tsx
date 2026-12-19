import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import VisitPing from "@/components/VisitPing";
import ConversionAnalytics from "@/components/ConversionAnalytics";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ChavaCodes4U — Web Design & Development for Small Businesses",
  description:
    "Independent website design, development, and website fixes for small businesses, creators, and founders. Request a quote from Edna.",
  ...(process.env.VERCEL_ENV === "preview" ? { robots: { index: false, follow: false } } : {}),
  metadataBase: new URL("https://chavacodes4u.com"),
  openGraph: {
    title: "ChavaCodes4U — Web Design & Development for Small Businesses",
    description:
      "Mobile-friendly websites, website fixes, and creative support with straightforward pricing.",
    url: "https://chavacodes4u.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} antialiased`}>
      <body className="min-h-screen flex flex-col bg-white text-gray-900 font-sans">
        <VisitPing />
        <ConversionAnalytics />
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
