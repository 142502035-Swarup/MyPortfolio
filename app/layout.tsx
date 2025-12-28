import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vikram | Data Scientist Portfolio",
  description: "Portfolio of Vikram – Data Scientist, ML Engineer & AI Enthusiast",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-slate-950 text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
