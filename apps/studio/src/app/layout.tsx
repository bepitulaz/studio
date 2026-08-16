import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chloe & Matt — AI-native product design studio",
  description:
    "Chloe & Matt is a small, AI-native product design studio. We design and build digital products — for clients, and for ourselves.",
  openGraph: {
    title: "Chloe & Matt — AI-native product design studio",
    description:
      "We design and build digital products — fast, at a premium bar. For clients, and for ourselves.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
