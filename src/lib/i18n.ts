export const LOCALES = ["uk", "en", "de", "pl", "es", "fr", "it"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "uk";

export const LOCALE_META: Record<
  Locale,
  { code: string; label: string; nativeName: string; hrefLang: string }
> = {
  uk: { code: "UA", label: "Українська", nativeName: "Українська", hrefLang: "uk" },
  en: { code: "EN", label: "English", nativeName: "English", hrefLang: "en" },
  de: { code: "DE", label: "Deutsch", nativeName: "Deutsch", hrefLang: "de" },
  pl: { code: "PL", label: "Polski", nativeName: "Polski", hrefLang: "pl" },
  es: { code: "ES", label: "Español", nativeName: "Español", hrefLang: "es" },
  fr: { code: "FR", label: "Français", nativeName: "Français", hrefLang: "fr" },
  it: { code: "IT", label: "Italiano", nativeName: "Italiano", hrefLang: "it" },
};

export function isValidLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}
