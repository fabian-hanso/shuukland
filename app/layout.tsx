import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
// Teko (Latin-Subset, variabel 300–700) lokal eingebunden, um die Metriken zu korrigieren:
// Im Original liegt unter der Grundlinie viel mehr Raum als über den Großbuchstaben,
// dadurch sitzt Text in Buttons zu hoch. Die Overrides zentrieren die Versalhöhe (622/1000)
// in der Zeile, bei gleicher Gesamthöhe (958 + 475 = 1433).
const teko = localFont({
  src: "./fonts/teko-latin.woff2",
  weight: "300 700",
  variable: "--font-teko",
  display: "swap",
  declarations: [
    { prop: "ascent-override", value: "102.75%" },
    { prop: "descent-override", value: "40.55%" },
    { prop: "line-gap-override", value: "0%" },
  ],
});

// viewport-fit=cover: Die Seite nutzt den ganzen Bildschirm inkl. Statusleiste. Der Header
// füllt den Bereich oben selbst (safe-area-inset-top), damit dort kein Content durchscheint.
export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#070707",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  title: {
    default: "Shuukland — Events & Records",
    template: "%s — Shuukland",
  },
  description:
    "Shuukland: Techno-Events und Recording-Studio aus Stuttgart. Termine, Tickets, Shuukland Records.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="de"
      className={`${geistSans.variable} ${geistMono.variable} ${teko.variable} antialiased`}
    >
      <body className="grain flex min-h-dvh flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
