import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans", // Keeping variable name to match globals.css or I should change globals.css too. 
  // Better to change variable name to --font-sans in globals.css if I change it here.
  // But globals.css uses --font-geist-sans mapping to --font-sans.
  // I will just map Inter to --font-geist-sans for minimal diff, or rename it properly.
  // Let's rename it properly to --font-sans in layout and globals.
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Seelios | High-End Streetwear",
  description: "High-end streetwear e-commerce platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} antialiased`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
