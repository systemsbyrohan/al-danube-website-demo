import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Enquiry from "@/components/Enquiry";
import Footer from "@/components/Footer";
import Icon from "@/components/Icon";
import { Pill } from "@/components/ui";
import { externalProps, getDictionary, getExtra, hasLocale } from "@/content";
import { pageMeta } from "@/lib/meta";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const c = getExtra(lang).contact;
  return pageMeta(lang, "contact", c.title, c.intro);
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const c = getExtra(lang).contact;

  return (
    <main>
      <PageHero
        lang={lang}
        dict={dict}
        image="/images/hero.jpg"
        word={c.word}
        title={c.title}
        intro={c.intro}
        crumb={c.crumb}
        cta={{ label: dict.enquiry.form.submit, href: "#contact" }}
        compact
      />

      <Enquiry dict={dict} image="/images/city.jpg" />

      <section className="mx-auto max-w-7xl px-5 pb-20 md:px-8 md:pb-28">
        <Pill>{c.routesPill}</Pill>
        <h2 className="mt-6 text-4xl font-medium tracking-tight text-ink md:text-5xl">{c.routesTitle}</h2>
        <div className="mt-10 grid gap-3 md:grid-cols-3">
          {dict.divisions.items.map((d) => (
            <Link key={d.slug} href={d.site || `/${lang}/${d.slug}#contact`} {...externalProps(d)} className="group overflow-hidden rounded-3xl bg-white">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={d.image}
                  alt=""
                  fill
                  sizes="(min-width:768px) 30vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-wrap items-end justify-between gap-4 p-6">
                <div>
                  <p className="text-xl font-medium text-ink">{d.name}</p>
                  <p className="mt-1 text-sm text-muted">{d.short}</p>
                </div>
                <span className="flex items-center gap-1.5 text-sm font-semibold text-brand">
                  {c.routeCta}
                  <Icon name="arrowSide" className="h-4 w-4 rtl:-scale-x-100" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Office map */}
      <section className="mx-auto max-w-7xl px-5 pb-20 md:px-8 md:pb-28">
        <div className="grid gap-10 border-t border-ink/10 pt-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <Pill>{c.mapPill}</Pill>
            <h2 className="mt-6 text-4xl font-medium tracking-tight text-ink md:text-5xl">{c.mapTitle}</h2>
            <p className="mt-5 whitespace-pre-line text-muted">{dict.enquiry.address}</p>
            <p className="mt-2 text-muted">{dict.enquiry.hours}</p>
            <a
              href={`mailto:${dict.enquiry.email}`}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand"
            >
              <Icon name="mail" className="h-4 w-4" />
              {c.emailCta}
            </a>
            <p className="mt-3 text-sm text-muted">{dict.enquiry.email}</p>
          </div>
          <div className="relative min-h-[360px] overflow-hidden rounded-3xl bg-sand ring-1 ring-ink/10">
            <iframe
              title={c.mapTitle}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(c.mapQuery)}&z=13&output=embed`}
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <Footer lang={lang} dict={dict} />
    </main>
  );
}
