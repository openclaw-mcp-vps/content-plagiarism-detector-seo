import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PlagiarismGuard – Detect Content Plagiarism Hurting Your SEO",
  description: "Scan your content across the web to find duplicate copies that hurt your search rankings. Built for content creators, bloggers, and SEO agencies."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="cef2e22e-9dfd-4c35-a654-6be31bebf4f5"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] font-sans antialiased">{children}</body>
    </html>
  );
}
