import Link from "next/link";
import { divisionKeys, divisionPath, href, type Dictionary, type Locale } from "@/content";
import { site } from "@/content/site";
import { Container } from "./ui";

export function Footer({ locale, t }: { locale: Locale; t: Dictionary }) {
  const columns = [
    {
      title: t.footer.company,
      links: [
        [t.nav.home, href(locale)],
        [t.nav.about, href(locale, "about")],
        [t.nav.projects, href(locale, "projects")],
        [t.nav.contact, href(locale, "contact")],
      ],
    },
    { title: t.footer.divisions, links: divisionKeys.map((k) => [t.divisions[k].name, href(locale, divisionPath[k])]) },
  ];
  const other: Locale = locale === "en" ? "ar" : "en";

  return (
    <footer className="border-t-4 border-gold bg-offwhite text-sm">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo.png" alt={t.common.logoAlt} width={495} height={60} className="h-auto w-72 max-w-full" />
          <p className="mt-5 max-w-sm text-muted">{t.footer.about}</p>
        </div>
        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <p className="mb-4 font-bold text-navy">{col.title}</p>
            <ul className="space-y-2.5">
              {col.links.map(([label, to]) => (
                <li key={to}>
                  <Link href={to} className="text-muted hover:text-navy">{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div>
          <p className="mb-4 font-bold text-navy">{t.footer.contact}</p>
          <ul className="space-y-2.5 text-muted">
            <li>
              <a href={site.phone.href} className="hover:text-navy">
                <bdi dir="ltr">{site.phone.display}</bdi>
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="break-all hover:text-navy">
                <bdi dir="ltr">{site.email}</bdi>
              </a>
            </li>
            <li>{t.contact.addressValue}</li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-line">
        <Container className="flex flex-wrap items-center justify-between gap-4 py-5 text-muted">
          <p>
            © {new Date().getFullYear()} {t.common.legalName}. {t.footer.rights}
          </p>
          <ul className="flex flex-wrap gap-5">
            <li>
              <Link href={href(locale, "privacy-policy")} className="hover:text-navy">{t.legal.privacy.title}</Link>
            </li>
            <li>
              <Link href={href(locale, "terms")} className="hover:text-navy">{t.legal.terms.title}</Link>
            </li>
            <li>
              <a href={href(other)} hrefLang={other} lang={other} className="font-semibold hover:text-navy">{t.common.switchTo}</a>
            </li>
          </ul>
        </Container>
      </div>
    </footer>
  );
}
