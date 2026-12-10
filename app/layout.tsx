import type { Metadata, Viewport } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import "./globals.css";

// Archivo's width axis gives us the wide, fast italic of the logo.
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], style: ["normal", "italic"], variable: "--font-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://affairs.mt"),
  title: "AFFAIRS | Good people, better nights",
  description: "AFFAIRS: good people, better nights. House, tech and grooves in Malta, never the same room twice. Follow for the next drop.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: "AFFAIRS",
    description: "Good people, better nights.",
    url: "https://affairs.mt",
    siteName: "affairs.mt",
    locale: "en_MT",
    images: [{ url: "/og-affairs.jpg", width: 1200, height: 630, alt: "AFFAIRS" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AFFAIRS",
    description: "Good people, better nights.",
    images: ["/og-affairs.jpg"],
  },
  robots: { index: true, follow: true },
  verification: { google: "yjshzuKR6Uzc4x4zKg4sz1WvGNi6-T1fsCVbQNosP5E" },
};

export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${mono.variable}`}>
      <body>
        <div className="grain" aria-hidden />
        {children}
      </body>
    </html>
  );
}
