import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { THEME_INIT } from "@/lib/theme";
import { SEO } from "@/lib/content";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://fixmeweb.com"),
  title: SEO.title,
  description: SEO.description,
  keywords: SEO.keywords,
  alternates: { canonical: "/" },
  applicationName: "FixMe",
  icons: { apple: "/apple-touch-icon.png" },
  openGraph: {
    title: SEO.title,
    description: SEO.description,
    locale: "en_LK",
    type: "website",
    images: ["/logo-lockup.png"],
  },
};

export const viewport: Viewport = { themeColor: "#1D9E75" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-LK" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
