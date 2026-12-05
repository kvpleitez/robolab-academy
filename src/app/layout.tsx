import type { Metadata, Viewport } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "RoboLab Academy · Explore. Learn. Imagine.",
    template: "%s · RoboLab Academy",
  },
  description:
    "Aprende inteligencia artificial, robótica y tecnología desde cero con conceptos sencillos, visuales y divertidos.",
  keywords: ["inteligencia artificial", "robótica", "Arduino", "ESP32", "Python", "educación", "principiantes"],
  openGraph: {
    title: "RoboLab Academy",
    description: "Explore. Learn. Imagine. Aprende IA y robótica desde cero.",
    type: "website",
    locale: "es_ES",
  },
};

export const viewport: Viewport = {
  themeColor: "#28205F",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="flex min-h-screen flex-col">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-sun focus:px-4 focus:py-2 focus:font-bold focus:text-ink"
        >
          Saltar al contenido
        </a>
        <Header />
        <main id="contenido" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
