import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "QubeGrid Studio",
  description: "E-commerce Storefront Theme Customizer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
