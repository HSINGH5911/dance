import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bhangra AI — Upload Any Bhangra Video & Learn Every Step",
  description:
    "Upload any Bhangra dance video to get automated 8-count step breakdowns, biomechanical joint & prop cues, and 0.5x drill loops — for solo learners and competitive teams.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${geistMono.variable} dark scroll-smooth`}
    >
      <body className="antialiased min-h-screen bg-surface text-text-primary selection:bg-primary selection:text-surface-dim font-sans overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
