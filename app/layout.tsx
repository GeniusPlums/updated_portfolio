import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anish Adamane",
  description:
    "Operator-researcher on AI reliability. OpenEnv environments for role drift. Founder, Astrazen.",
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
