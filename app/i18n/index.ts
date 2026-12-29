import { en, type Dictionary } from "./en";
import { uk } from "./uk";

export const locales = ["en", "uk"] as const;
export type Locale = (typeof locales)[number];
/** English has no prefix in the address (/about); other languages do (/uk/about). */
export const defaultLocale: Locale = "en";

const dictionaries: Record<Locale, Dictionary> = { en, uk };

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

export const getDictionary = (lang: Locale): Dictionary => dictionaries[lang];

/** Address of a page in a language: localePath("uk", "/about") → "/uk/about", localePath("en", "/about") → "/about". */
export function localePath(lang: Locale, path: string): string {
  if (lang === defaultLocale) return path;
  return path === "/" ? `/${lang}` : `/${lang}${path}`;
}

/** Splits an address into its language and the page path: "/uk/about" → ["uk", "/about"]. */
export function splitLocale(pathname: string): [Locale, string] {
  // The server renders the internal address (/en/about, rewritten by proxy.ts), the browser has /about: handle both.
  for (const l of locales) {
    if (pathname === `/${l}`) return [l, "/"];
    if (pathname.startsWith(`/${l}/`)) return [l, pathname.slice(l.length + 1)];
  }
  return [defaultLocale, pathname];
}
