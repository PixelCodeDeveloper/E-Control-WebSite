import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url || "http://localhost:3000"),
  title: { default: "E controls — Smart Business Management & Automation Solutions", template: "%s | E controls" },
  description: "Management software, smart hardware and automation for businesses and institutions.",
};

// Empty contact values are left out of the structured data.
const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "E controls",
  description: "Smart Business Management & Automation Solutions",
  url: site.url || undefined,
  email: site.email || undefined,
  telephone: site.phone || undefined,
  address: site.address || undefined,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={manrope.variable}>
      <body>
        <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:z-30 focus:bg-white focus:p-3">Skip to content</a>
        <Header />
        <main id="content">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
