import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "CLEARHAVEN — Autonomous AI Infrastructure",
  description:
    "Precision-engineered infrastructure for autonomous AI operations at scale.",
  openGraph: {
    title: "CLEARHAVEN — Autonomous AI Infrastructure",
    description:
      "Precision-engineered infrastructure for autonomous AI operations at scale.",
    images: ["https://apps.clearhaven.ai/oscar/build-1772325220234/images/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
        <noscript>
          <style>{`.word, h1, p, button, div { opacity: 1 !important; }`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
