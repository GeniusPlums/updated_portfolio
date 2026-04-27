import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anish Adamane",
  description: "Founder, Astrazen. Building AI voice agents.",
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
