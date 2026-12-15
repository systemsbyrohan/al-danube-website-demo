import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Icon from "@/components/Icon";
import Enquiry from "@/components/Enquiry";
import Footer from "@/components/Footer";
import { ArrowLink, Pill } from "@/components/ui";
import { divisionHref, externalProps, divisionSlugs, getDictionary, hasLocale, isDivision, locales } from "@/content";

export function generateStaticParams() {
  return locales.flatMap((lang) => divisionSlugs.map((division) => ({ lang, division })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/[division]">): Promise<Metadata> {
  const { lang, division } = await params;
  if (!hasLocale(lang) || !isDivision(division)) return {};
  const dict = getDictionary(lang);
  const page = dict.pages[division];
  return {
    title: `${page.title} | ${dict.company.legal}`,
    description: page.intro,
    alternates: { languages: { en: `/en/${division}`, ar: `/ar/${division}` } },
  };
}

export default async function DivisionPage({ params }: PageProps<"/[lang]/[division]">) {
  const { lang, division } = await params;
  if (!hasLocale(lang) || !isDivision(division)) notFound();
  const dict = getDictionary(lang);
  const page = dict.pages[division];
  const t = dict.divisionPage;
  const index = divisionSlugs.indexOf(division);
  const others = dict.divisions.items.filter((d) => d.slug !== division);

  return (
    <main>
      {/* Hero */}
      <section className="relative z-30 p-2 md:p-3">
        <div className="relative isolate overflow-hidden rounded-[var(--radius-panel)] bg-navy">
          <Image src={page.hero} alt="" fill priority quality={80} sizes="100vw" className="-z-10 object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy/70 via-navy/35 to-navy/85" />
          <Header lang={lang} dict={dict} />
          <div className="flex min-h-[620px] flex-col px-5 pb-8 md:min-h-[680px] md:px-8">
            <p
              aria-hidden="true"
              className="rise select-none pt-8 text-center font-semibold leading-[0.85] tracking-tighter text-white/90"
              style={{ fontSize: "clamp(3rem, 11.5vw, 11rem)" }}
            >
              {page.word}
            </p>
            <div className="mt-auto grid gap-6 pt-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
              <div>
                <nav aria-label="Breadcrumb" className="rise rise-1 glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs text-white/85">
                  <Link href={`/${lang}`} className="hover:text-white">{dict.nav.home}</Link>
                  <span className="opacity-50">/</span>
                  <span>{t.breadcrumb}</span>
                  <span className="opacity-50">/</span>
                  <span className="font-semibold text-white">{page.title}</span>
                </nav>
                <h1 className="rise rise-2 mt-5 text-5xl font-medium tracking-tight text-white md:text-6xl">{page.title}</h1>
                <p className="rise rise-3 mt-4 max-w-xl text-white/80 md:text-lg">{page.intro}</p>
                <div className="rise rise-4 mt-7">
                  <ArrowLink href="#contact">{t.request}</ArrowLink>
                </div>
              </div>
              <div className="rise rise-4 glass-dark rounded-2xl p-5 text-white lg:max-w-sm lg:justify-self-end">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand text-sm font-bold text-white">
                    0{index + 1}
                  </span>
                  <p className="font-semibold">{t.partOf}</p>
                </div>
                <p className="mt-3 text-sm text-white/70">{t.partOfBody}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section id="overview" className="mx-auto scroll-mt-6 max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-16">
          <p className="text-2xl font-medium leading-snug tracking-tight text-ink md:text-[2.15rem] md:leading-[1.25]">
            {page.overviewLead}
            <span className="text-muted/70">{page.overviewRest}</span>
          </p>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image src={page.overviewImage} alt="" fill sizes="(min-width:1024px) 35vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="scroll-mt-6 px-2 md:px-3">
        <div className="rounded-[var(--radius-panel)] bg-navy-900 px-5 py-16 text-white md:px-8 md:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div className="lg:sticky lg:top-8 lg:self-start">
              <Pill tone="dark">{t.servicesPill}</Pill>
              <h2 className="mt-6 text-4xl font-medium tracking-tight md:text-5xl">{page.servicesTitle}</h2>
              <p className="mt-5 max-w-md text-white/60">{page.intro}</p>
              <div className="relative mt-10 hidden aspect-[4/3] overflow-hidden rounded-3xl lg:block">
                <Image src={page.highlight.gallery[0]} alt="" fill sizes="35vw" className="object-cover" />
              </div>
            </div>

            <ol>
              {page.services.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[3rem_1fr] gap-x-4 border-t border-white/15 py-8 last:border-b md:grid-cols-[4.5rem_1fr] md:py-10">
                  <span className="pt-1.5 text-sm font-medium tabular-nums text-sky">0{i + 1}</span>
                  <div>
                    <h3 className="text-2xl font-medium tracking-tight md:text-[1.75rem]">{s.title}</h3>
                    <ul className="mt-5 grid gap-x-10 gap-y-3 sm:grid-cols-2">
                      {s.points.map((p) => (
                        <li key={p} className="border-s border-white/20 ps-4 text-[15px] leading-relaxed text-white/65">
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Highlight */}
      <section id="highlight" className="mx-auto scroll-mt-6 max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-16">
          <div>
            <Pill>{page.highlight.pill}</Pill>
            <h2 className="mt-6 text-4xl font-medium leading-[1.1] tracking-tight text-ink md:text-5xl">{page.highlight.title}</h2>
            <p className="mt-5 max-w-lg text-lg text-muted">{page.highlight.body}</p>
            <ArrowLink href="#contact" variant="brand" className="mt-8">
              {t.request}
            </ArrowLink>
          </div>
          <div className="grid grid-cols-[1fr_0.5fr] gap-3">
            <div className="relative min-h-[380px] overflow-hidden rounded-3xl">
              <Image src={page.highlight.image} alt="" fill sizes="(min-width:1024px) 35vw, 65vw" className="object-cover" />
            </div>
            <div className="grid gap-3">
              {page.highlight.gallery.map((src) => (
                <div key={src} className="relative overflow-hidden rounded-3xl">
                  <Image src={src} alt="" fill sizes="20vw" className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Other divisions */}
      <section className="mx-auto max-w-7xl px-5 md:px-8">
        <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-muted">{t.other}</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {others.map((o) => (
            <Link key={o.slug} href={divisionHref(lang, o)} {...externalProps(o)} className="group relative flex min-h-[220px] items-end overflow-hidden rounded-3xl p-6">
              <Image src={o.image} alt="" fill sizes="(min-width:768px) 45vw, 100vw" className="-z-10 object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/90 to-navy/10" />
              <div className="flex w-full items-end justify-between gap-4 text-white">
                <div>
                  <p className="text-xs text-white/70">{o.short}</p>
                  <p className="mt-1 text-2xl font-semibold">{o.name}</p>
                </div>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-white text-navy transition-transform group-hover:rotate-45 rtl:-scale-x-100">
                  <Icon name="arrow" className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Enquiry dict={dict} preset={page.enquiry} image={page.highlight.image} />
      <Footer lang={lang} dict={dict} />
    </main>
  );
}
