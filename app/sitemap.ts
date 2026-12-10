import type { MetadataRoute } from "next";
import { divisionKeys, divisionPath, href, locales } from "@/content";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "about", ...divisionKeys.map((k) => divisionPath[k]), "projects", "contact", "privacy-policy", "terms"];
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: site.url + href(locale, path),
      alternates: { languages: { en: site.url + href("en", path), ar: site.url + href("ar", path) } },
    })),
  );
}
