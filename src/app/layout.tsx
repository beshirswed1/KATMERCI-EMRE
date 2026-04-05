import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Toaster } from "sonner";
import ReduxProvider from "@/components/providers/ReduxProvider";
import { RESTAURANT } from "@/constants/restaurant-data";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: RESTAURANT.seo.title,
  description: RESTAURANT.seo.description,
  keywords: RESTAURANT.seo.keywords,
  openGraph: {
    title: RESTAURANT.seo.title,
    description: RESTAURANT.seo.description,
    images: [RESTAURANT.seo.ogImage],
    url: RESTAURANT.seo.siteUrl,
    type: "website",
    locale: "tr_TR",
  },
  twitter: {
    card: "summary_large_image",
    title: RESTAURANT.seo.title,
    description: RESTAURANT.seo.description,
    images: [RESTAURANT.seo.ogImage],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={`${inter.variable} ${playfair.variable}`}>
      <head>
      </head>
      <body className={`${inter.className} font-sans`}>
        <ReduxProvider>
          {children}
        </ReduxProvider>
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: "var(--card)",
              color: "var(--foreground)",
              border: "1px solid var(--border)",
            },
          }}
        />
      </body>
    </html>
  );
}
