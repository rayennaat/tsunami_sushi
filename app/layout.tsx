import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { MotionController } from "./components/MotionController";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display"
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans"
});

export const metadata: Metadata = {
  title: "Tsunami Sushi | Modern Sushi Restaurant",
  description:
    "Tsunami Sushi is a modern sushi restaurant serving omakase, signature rolls, sashimi, sake, and private dining."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body><MotionController />{children}</body>
    </html>
  );
}
