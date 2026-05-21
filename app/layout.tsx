import type { Metadata } from "next";
import { Fraunces, Space_Grotesk, Caveat, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  axes: ["opsz", "SOFT", "WONK"],
  display: "swap",
});

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-hand",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://make-linkedin-weird.vercel.app"),
  title: "Make LinkedIn Weird — Issue №01",
  description:
    "A four-week cohort for people who'd rather sound like themselves than sound like a press release. Stop posting cringe. Start posting you.",
  openGraph: {
    title: "Make LinkedIn Weird",
    description: "It's just content. Relax your butthole.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Make LinkedIn Weird",
    description: "It's just content. Relax your butthole.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${grotesk.variable} ${caveat.variable} ${mono.variable}`}
    >
      <body className="min-h-screen bg-paper text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
