import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anish Adamane",
  openGraph: {
    title: "Anish Adamane",
    description:
      "I build pricing tools at Headout and write about what stays defensible when software is cheap.",
    url: "https://anishadamane.com",
  },
  description:
    "Full stack builder on Headout's Applied AI team, building pricing intelligence and AI-native internal tools. Founded Astrazen. Writing on what stays defensible when software is cheap.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4efe6" },
    { media: "(prefers-color-scheme: dark)", color: "#0d1220" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
