import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ar } from "./ar";
import { en, type Dictionary } from "./en";

export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];
export type { Dictionary };

const dictionaries: Record<Locale, Dictionary> = { en, ar };

export type LocaleParams = { params: Promise<{ locale: string }> };

export async function getPage({ params }: LocaleParams) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  return { locale: locale as Locale, t: dictionaries[locale as Locale] };
}

export const divisionKeys = ["fm", "re", "fb"] as const;
export type DivisionKey = (typeof divisionKeys)[number];

export const divisionPath: Record<DivisionKey, string> = {
  fm: "facilities-management",
  re: "real-estate",
  fb: "food-beverage",
};

export const divisionImage: Record<DivisionKey, string> = { fm: "fm-3.webp", re: "re-4.webp", fb: "fb-3.webp" };

/** path is the part after the locale, e.g. "about" or "" for home. */
export const href = (locale: Locale, path = "") => `/${locale}/${path ? `${path}/` : ""}`;

export function pageMetadata(locale: Locale, path: string, title: string, description?: string): Metadata {
  return {
    title: path ? title : { absolute: title },
    description,
    alternates: {
      canonical: href(locale, path),
      languages: { en: href("en", path), ar: href("ar", path), "x-default": href("en", path) },
    },
    openGraph: { title, description, url: href(locale, path), locale: locale === "ar" ? "ar_OM" : "en_OM", type: "website" },
  };
}
