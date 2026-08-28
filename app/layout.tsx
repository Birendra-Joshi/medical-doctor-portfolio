import type { Metadata } from "next";
import { DM_Sans, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dr. [Name] | Licensed Medical Doctor",
  description: "Premium medical doctor portfolio. Compassionate care, grounded in medical knowledge.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://doctor-portfolio.example.com",
    title: "Dr. [Name] | Licensed Medical Doctor",
    description: "Premium medical doctor portfolio. Compassionate care, grounded in medical knowledge.",
    siteName: "Dr. [Name] Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. [Name] | Licensed Medical Doctor",
    description: "Premium medical doctor portfolio. Compassionate care, grounded in medical knowledge.",
  },
  robots: "index, follow",
  alternates: {
    canonical: "https://doctor-portfolio.example.com",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#ffffff" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body
        className={`${dmSans.variable} ${inter.variable} bg-white text-medical-800 antialiased`}
      >
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
