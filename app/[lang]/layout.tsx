import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Bricolage_Grotesque, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import { isLocale, locales } from "@/lib/i18n";
import SmoothScroll from "@/components/SmoothScroll";
import Sky from "@/components/Sky";
import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";
import "../globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://quentinbuilds.com"),
  title: "Quentin Feinäugle · Mr.Q builds",
  description:
    "Founder of Viralense, co-founder of Paradeq, hackathon builder and photographer from Lund, Sweden.",
  openGraph: {
    title: "Quentin Feinäugle · Mr.Q builds",
    description: "Founder, hackathon builder, photographer. Lund, Sweden.",
    url: "https://quentinbuilds.com",
    siteName: "quentinbuilds.com",
    type: "website",
  },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = { themeColor: "#070b1a" };

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={lang} className={`${display.variable} ${mono.variable} ${serif.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Sky />
        <SmoothScroll />
        <Cursor />
        <Nav lang={lang} />
        {children}
      </body>
    </html>
  );
}
