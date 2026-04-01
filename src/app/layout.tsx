import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Dialogue Polisher",
  description: "Polish and refine screenplay dialogue",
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
