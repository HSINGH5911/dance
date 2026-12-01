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
  title: "Bhangra AI — Athletic Choreography Telemetry",
  description:
    "High-performance sports telemetry meets rhythmic Punjabi folk dance heritage. Count-by-count choreography breakdown and pose analytics.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${geistMono.variable} dark`}
    >
      <body className="antialiased min-h-screen bg-surface text-text-primary selection:bg-primary selection:text-surface-dim font-sans">
        {children}
      </body>
    </html>
  );
}
