import en, { type Dict, type DivisionSlug } from "./en";
import ar from "./ar";

export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];

const dictionaries: Record<Locale, Dict> = { en, ar };

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);
export const getDictionary = (locale: Locale): Dict => dictionaries[locale];
export const divisionSlugs = Object.keys(en.pages) as DivisionSlug[];
export const isDivision = (value: string): value is DivisionSlug => (divisionSlugs as string[]).includes(value);

export type { Dict, DivisionSlug };

import { extra, type Extra } from "./extra";
export const getExtra = (locale: Locale): Extra => extra[locale];
export type { Extra };

/** Where a division links to: its own website if it has one, otherwise its page here. */
export const divisionHref = (lang: Locale, d: { slug: string; site?: string }) => d.site || `/${lang}/${d.slug}`;
export const externalProps = (d: { site?: string }) => (d.site ? { target: "_blank", rel: "noopener" } : {});
