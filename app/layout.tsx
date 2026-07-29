import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "L'Elixir du Coco | Premium Single-Origin Virgin Coconut Oil",
  description:
    "Artisanal cold-pressed virgin coconut oil harvested from wild coral atolls. Granite millstone extracted, lauric acid dense, unrefined luxury tropical skincare.",
  keywords: [
    "coconut oil",
    "cold pressed coconut oil",
    "virgin coconut oil",
    "luxury skincare",
    "lauric acid",
    "single-origin coconut oil",
    "organic beauty",
  ],
  authors: [{ name: "L'Elixir du Coco Maison" }],
  openGraph: {
    title: "L'Elixir du Coco | Maison de Pureté",
    description:
      "Single-Origin Raw Cold-Pressed Virgin Coconut Oil Reserve. Pure Tropical Botanical Alchemy.",
    type: "website",
    locale: "en_US",
    siteName: "L'Elixir du Coco",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${plusJakarta.variable}`}>
      <body className="bg-cream-100 text-forest-900 antialiased min-h-screen flex flex-col selection:bg-gold-500 selection:text-forest-900">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
