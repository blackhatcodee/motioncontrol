import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MotionControl — Magnific Studio",
  description: "Generate AI video, motion control, and music with Magnific (Freepik) API"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-black text-neutral-200 font-sans">{children}</body>
    </html>
  );
}
