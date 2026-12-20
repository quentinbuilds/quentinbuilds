export const locales = ["en", "sv", "de"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** A string in every language the site ships. */
export type T = Record<Locale, string>;

export function t(value: T, lang: Locale): string {
  return value[lang] ?? value.en;
}
