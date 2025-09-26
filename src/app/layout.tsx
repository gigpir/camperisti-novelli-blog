import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import { ThemeProvider } from "@/contexts/ThemeContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Camperisti Novelli - Diari di viaggio e guide pratiche per camperisti",
    template: "%s | Camperisti Novelli"
  },
  description: "Segui Andrea e Martina nei loro viaggi in camper attraverso l'Italia e l'Europa. Scopri itinerari, consigli pratici e guide per il tuo prossimo viaggio.",
  keywords: ["camper", "viaggi", "italia", "europa", "itinerari", "guide", "turismo", "outdoor"],
  authors: [{ name: "Andrea & Martina" }],
  creator: "Camperisti Novelli",
  publisher: "Camperisti Novelli",
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: "https://camperisti-novelli.com",
    siteName: "Camperisti Novelli",
    title: "Camperisti Novelli - Diari di viaggio e guide pratiche",
    description: "Segui Andrea e Martina nei loro viaggi in camper attraverso l'Italia e l'Europa.",
    images: [
      {
        url: "/images/hero/camper-hero.jpg",
        width: 1920,
        height: 1080,
        alt: "Camperisti Novelli - Viaggi in camper",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Camperisti Novelli - Diari di viaggio e guide pratiche",
    description: "Segui Andrea e Martina nei loro viaggi in camper attraverso l'Italia e l'Europa.",
    images: ["/images/hero/camper-hero.jpg"],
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
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#2B7A78" />
        <GoogleAnalytics />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
