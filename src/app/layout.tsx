import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#1A3A6B",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Vote India — Voting Awareness Platform",
  description: "India's official voting awareness platform. Learn how to vote, register, and participate in democracy. Interactive EVM simulator, eligibility checker, and multilingual voter education.",
  keywords: "voting india, voter education, EVM simulator, voter registration, election commission india, matdan, civic tech, NOTA, election 2026",
  authors: [{ name: "Dhruv Ribadiya" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Vote India — Voting Awareness Platform",
    description: "India's official voting awareness platform. Learn how to vote, register, and participate in democracy.",
    type: "website",
    siteName: "Vote India",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vote India — Voting Awareness Platform",
    description: "India's official voting awareness platform. Learn how to vote, register, and participate in democracy.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <meta name="theme-color" content="#1A3A6B" />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
