import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "LUMEN — Light in Motion",
  description:
    "LUMEN is a cinematic showcase of the next LUMEN vehicle. Explore performance, design, and technology in one continuous scroll.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-body antialiased bg-void text-chrome">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
