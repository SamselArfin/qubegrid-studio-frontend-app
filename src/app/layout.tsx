import type { Metadata } from "next";
import "./globals.css";
import CursorMotion from "@/components/ThemeEditor/CursorMotion";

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
      <body className="antialiased">
        <CursorMotion />
        {children}
      </body>
    </html>
  );
}
