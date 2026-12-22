export const locales = ["en", "sv", "de"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

/** A string in every language the site ships. */
export type T = Record<Locale, string>;
