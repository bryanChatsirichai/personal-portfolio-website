import type { Metadata } from "next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Literata,
} from "next/font/google";
import "./globals.scss";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
});

const literata = Literata({
  variable: "--font-literata",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Alex Chen — Software Engineer",
  description:
    "Portfolio of Alex Chen, a software engineer focused on platform engineering, developer tooling, and thoughtful interfaces.",
  themeColor: "#e8e4dc",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${literata.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
