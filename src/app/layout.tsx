import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import StructuredData from "../components/StructuredData";
import CookieBanner from "../components/CookieBanner";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Larsen El ApS | Din lokale elektriker i Holbæk og omegn",
  description: "Larsen El ApS udfører alle former for el-installationsopgaver. Nybyggeri, renovering, vedligehold og service for private og erhverv.",
  keywords: ["elektriker", "Holbæk", "Vipperød", "Larsen El", "el-installation", "elarbejde", "elektriker Holbæk"],
  authors: [{ name: "Larsen El ApS" }],
  openGraph: {
    title: "Larsen El ApS | Din lokale elektriker",
    description: "Larsen El udfører alt elarbejde - stort som småt.",
    url: "https://larsen-el.dk/",
    siteName: "Larsen El ApS",
    images: [
      {
        url: "https://files.builder.nu/27/34/2734d421-6cfa-45e7-808b-efde96a95ad8.png",
        width: 800,
        height: 600,
      },
    ],
    locale: "da_DK",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://larsen-el.dk',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="da" className={`${inter.variable} ${outfit.variable}`}>
      <head>
        <StructuredData />
      </head>
      <body>
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
