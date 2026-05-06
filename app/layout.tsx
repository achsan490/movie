import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { WatchlistProvider } from "@/context/WatchlistContext";
import { RecommendationProvider } from "@/context/RecommendationContext";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "CineStream - Watch Movies Online",
  description: "Stream the latest movies and TV shows. Your ultimate entertainment destination.",
  manifest: "/manifest.json",
  themeColor: "#0a0a0a",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "CineStream",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
      </head>
      <body className={inter.className}>
        <WatchlistProvider>
          <RecommendationProvider>
            {children}
          </RecommendationProvider>
        </WatchlistProvider>
      </body>
    </html>
  );
}
