import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chloe & Matt — Studio",
  description: "An AI-native product design studio. Foundation online.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-canvas font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
