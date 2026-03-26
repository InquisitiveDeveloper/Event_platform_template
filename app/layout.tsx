import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EventHub - Discover Amazing Events",
  description: "Find and attend the best events near you",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
