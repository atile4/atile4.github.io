import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";

// To change the font, swap Figtree for another next/font/google family (Nunito, DM_Sans, Plus_Jakarta_Sans...).
const font = Figtree({ subsets: ["latin"], variable: "--font" });

export const metadata: Metadata = {
  title: "Atticus Wong – Portfolio",
  description:
    "Computer science student portfolio: experience, projects, and tools.",
  icons: {
    icon: "/profile_icon.png",
    apple: "/profile_icon.png",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
} as const;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={font.variable}>
      <body>{children}</body>
    </html>
  );
}
