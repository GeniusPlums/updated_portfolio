import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anish Adamane",
  description:
    "Full stack builder on Headout's Applied AI team, building pricing intelligence and AI-native internal tools. Founded Astrazen. Writing on what stays defensible when software is cheap.",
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
