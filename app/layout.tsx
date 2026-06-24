import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Centroid | High-Performance UGC, Meta Ads & Web Development",
  description: "We engineer growth. Centroid blends data-driven Meta ads, authentic high-converting UGC, and blazing-fast web development for high-growth e-commerce brands and tech startups.",
  keywords: ["UGC Posts", "Meta Ads", "Web Development", "E-commerce Growth", "Digital Marketing Agency", "Next.js Development", "Performance Marketing"],
  authors: [{ name: "Centroid Team" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#030303] text-zinc-100">{children}</body>
    </html>
  );
}

