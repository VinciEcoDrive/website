import type { Metadata } from "next";
import "./globals.css";
import { isRelease } from "@/lib/release";

export const metadata: Metadata = {
  title: { default: "Vinci Eco Drive", template: "%s | Vinci Eco Drive" },
  description:
    "Vinci Eco Drive: the student team of the Léonard de Vinci engineering school building ultra-efficient vehicles.",
  // Baked at build time: only a release image (X.Y.Z) is indexable.
  robots: isRelease() ? { index: true, follow: true } : { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-dvh bg-background text-foreground antialiased">{children}</body>
    </html>
  );
}
