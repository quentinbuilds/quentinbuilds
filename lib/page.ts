import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, locales, type Locale, type T } from "@/lib/i18n";
import { meta } from "@/content/site";

export type Params = { params: Promise<{ lang: string }> };

export async function getLang(params: Params["params"]): Promise<Locale> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return lang;
}

/** Title, description, language alternates and share card for a page. */
export const metadataFor = (path: string, title?: T, description: T = meta.description) => async ({ params }: Params): Promise<Metadata> => {
  const lang = await getLang(params);
  const full = title ? `${title[lang]} · ${meta.home[lang]}` : `${meta.home[lang]} · Quentin Feinäugle`;
  return {
    title: full, description: description[lang],
    alternates: { canonical: `/${lang}${path}`, languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])), "x-default": `/en${path}` } },
    openGraph: { title: full, description: description[lang], url: `/${lang}${path}`, siteName: "quentinbuilds.com", type: "website", locale: lang, images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", images: ["/og.jpg"] },
  };
};
