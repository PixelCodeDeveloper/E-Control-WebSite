import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url || "http://localhost:3000"),
  title: { default: "E controls — Business management app for coaching, PG and shops", template: "%s | E controls" },
  description: "Admissions, fees, rent, attendance, staff and accounts, with a separate app for your students and tenants.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
