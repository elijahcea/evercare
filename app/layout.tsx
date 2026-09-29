import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { Footer } from "@/components/footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EverCare Agency | Guided Healthcare Options",
  description:
    "Compare Medicare and ACA health insurance options with licensed agents at EverCare Agency — at no cost to you.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white font-sans">
        <SiteHeader />
        {children}
        <Footer />
      </body>
    </html>
  );
}
