import type { Metadata } from "next";
import { Geist, Geist_Mono, Poppins } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: "Bungalow Builder - Interaktiver Grundriss & Möbelkonfigurator",
  description:
    "Gestalten Sie Ihren Traum-Bungalow mit unserem interaktiven 3D-Grundriss. Wählen Sie Räume aus und kaufen Sie hochwertige Möbel, Geräte und Accessoires direkt online.",
  keywords: [
    "Bungalow",
    "Grundriss",
    "Möbel",
    "Inneneinrichtung",
    "Online Shopping",
    "Wohnungsplaner",
  ],
  authors: [{ name: "Bungalow Builder Team" }],
  openGraph: {
    title: "Bungalow Builder - Interaktiver Grundriss",
    description:
      "Gestalten Sie Ihren Traum-Bungalow mit unserem interaktiven Grundriss und kaufen Sie Möbel direkt online.",
    type: "website",
    locale: "de_DE",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${poppins.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
