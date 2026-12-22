import type { Metadata, Viewport } from "next";
import { locales } from "@/lib/i18n";
import { getLang, type Params } from "@/lib/page";
import { ui } from "@/content/site";
import Nav from "@/components/Nav";
import Stage from "@/components/Stage";
import { look, lookVars } from "@/lib/look";
import "../globals.css";
import "../looks.css";

export const metadata: Metadata = { metadataBase: new URL("https://quentinbuilds.com"), icons: { icon: "/icon.svg" } };
export const viewport: Viewport = { themeColor: look.sky[0].top };
export const generateStaticParams = () => locales.map((lang) => ({ lang }));
export const dynamicParams = false;

export default async function RootLayout({ children, params }: Params & { children: React.ReactNode }) {
  const lang = await getLang(params);
  return (
    <html lang={lang} data-tone={look.dawn < 0 ? "day" : "night"} data-look={look.id} style={lookVars() as React.CSSProperties} suppressHydrationWarning>
      <head><link rel="preload" href="/fonts/anybody.woff2" as="font" type="font/woff2" crossOrigin="" /></head>
      <body>
        <a className="skip" href="#main">{ui.skip[lang]}</a>
        <Stage />
        <Nav lang={lang} />
        {children}
      </body>
    </html>
  );
}
