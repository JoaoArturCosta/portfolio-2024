import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "https://joao-costa.vercel.app"),
  title: "João Costa — AI Product Engineer & Founding Engineer",
  description:
    "I took an AI content planner and writer from concept to production at XEO360. Explore both products and the autonomous development systems I built to ship them.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
