import Image from "next/image";
import Link from "next/link";
import Header from "./Header";
import Icon from "./Icon";
import { ArrowLink } from "./ui";
import { divisionHref, externalProps, type Dict, type DivisionSlug, type Locale } from "@/content";

// One fixed banner: the company, its message, and every division with its main services.
export default function Hero({ lang, dict }: { lang: Locale; dict: Dict }) {
  const h = dict.hero;
  return (
    <section className="relative z-30 p-2 md:p-3">
      <div className="relative isolate overflow-hidden rounded-[var(--radius-panel)] bg-navy">
        <Image src="/images/hero.jpg" alt="" fill priority quality={80} sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy/60 via-navy/20 to-navy/90" />

        <Header lang={lang} dict={dict} />

        <div className="flex min-h-[calc(100svh-1.5rem)] flex-col px-5 pb-5 md:min-h-[820px] md:px-8 md:pb-6">
          <p
            aria-hidden="true"
            className="rise select-none pt-6 text-center font-semibold leading-[0.85] tracking-tighter text-white/95 md:pt-4"
            style={{ fontSize: lang === "ar" ? "clamp(5rem, 17vw, 15rem)" : "clamp(3.4rem, 14vw, 13.5rem)" }}
          >
            {h.word}
          </p>

          <div className="mt-auto grid gap-6 pt-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <div>
              <span className="rise rise-1 glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-white/90">
                <Icon name="pin" className="h-3.5 w-3.5" />
                {h.tag}
              </span>
              <h1 className="rise rise-2 mt-5 whitespace-pre-line text-4xl font-medium leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl">
                {h.title}
              </h1>
              <p className="rise rise-3 mt-4 max-w-xl text-base text-white/80 md:text-lg">{h.intro}</p>
            </div>
            <div className="rise rise-4 flex flex-wrap items-center gap-3 lg:justify-end">
              <ArrowLink href="#facilities">{h.primary}</ArrowLink>
              <Link
                href="#contact"
                className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                {h.secondary}
              </Link>
            </div>
          </div>

          {/* All divisions and their services, in one fixed strip */}
          <nav aria-label={h.bannerLabel} className="rise rise-4 glass-dark mt-8 rounded-3xl p-2">
            <ul className="flex snap-x snap-mandatory gap-1 overflow-x-auto lg:grid lg:grid-cols-5 lg:overflow-visible">
              {dict.divisions.items.map((d, i) => {
                const page = dict.pages[d.slug as DivisionSlug];
                const featured = i === 0;
                return (
                  <li key={d.slug} className="w-[78%] shrink-0 snap-start sm:w-[44%] lg:w-auto">
                    <Link
                      href={divisionHref(lang, d)}
                      {...externalProps(d)}
                      className={`group flex h-full flex-col rounded-2xl p-4 transition-colors ${
                        featured ? "bg-white text-ink" : "text-white hover:bg-white/10"
                      }`}
                    >
                      <span className="flex items-center justify-between gap-2">
                        <span className={`text-xs font-medium tabular-nums ${featured ? "text-brand" : "text-sky"}`}>0{i + 1}</span>
                        <Icon
                          name="arrow"
                          className={`h-4 w-4 transition-transform group-hover:rotate-45 rtl:-scale-x-100 ${featured ? "text-brand" : "text-white/60"}`}
                        />
                      </span>
                      <span className="mt-3 text-base font-semibold">{d.name}</span>
                      <span className={`mt-1.5 text-xs leading-relaxed ${featured ? "text-muted" : "text-white/60"}`}>
                        {page.services.map((s) => s.title).join(" · ")}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}
