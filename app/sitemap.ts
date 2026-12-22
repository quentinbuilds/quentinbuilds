import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://quentinbuilds.com";
  return ["", "/work", "/hackathons", "/playbook", "/about", "/book"].flatMap((p) => locales.map((l) => ({
    url: `${base}/${l}${p}`, alternates: { languages: Object.fromEntries(locales.map((k) => [k, `${base}/${k}${p}`])) },
  })));
}
