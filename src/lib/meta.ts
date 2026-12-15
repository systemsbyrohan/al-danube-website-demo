import type { Metadata } from "next";
import { getDictionary, hasLocale } from "@/content";

export function pageMeta(lang: string, path: string, title: string, description: string): Metadata {
  if (!hasLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    title: `${title} | ${dict.company.legal}`,
    description,
    alternates: { languages: { en: `/en/${path}`, ar: `/ar/${path}` } },
  };
}
