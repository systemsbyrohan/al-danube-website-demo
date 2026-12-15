import Image from "next/image";
import Link from "next/link";
import Header from "./Header";
import Icon from "./Icon";
import { ArrowLink } from "./ui";
import type { Dict, Locale } from "@/content";

export default function Hero({ lang, dict }: { lang: Locale; dict: Dict }) {
  const h = dict.hero;
  return (
    <section className="p-2 md:p-3">
      <div className="relative isolate overflow-hidden rounded-[var(--radius-panel)] bg-navy">
        <Image
          src="/images/hero.jpg"
          alt=""
          fill
          priority
          quality={80}
          sizes="100vw"
          className="-z-10 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy/55 via-navy/10 to-navy/80" />

        <Header lang={lang} dict={dict} />

        <div className="flex min-h-[calc(100svh-1.5rem)] flex-col px-5 pb-6 md:min-h-[760px] md:px-8 md:pb-8">
          {/* Oversized company name, like the reference's "Solar Power" */}
          <p
            aria-hidden="true"
            className="rise select-none pt-6 text-center font-semibold leading-[0.85] tracking-tighter text-white/95 md:pt-4"
            style={{ fontSize: lang === "ar" ? "clamp(5rem, 19vw, 17rem)" : "clamp(3.6rem, 15.5vw, 15rem)" }}
          >
            {h.word}
          </p>

          <div className="mt-auto grid gap-6 pt-10 lg:grid-cols-[1.15fr_1fr] lg:items-end">
            <div>
              <span className="rise rise-1 glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-white/90">
                <Icon name="pin" className="h-3.5 w-3.5" />
                {h.tag}
              </span>
              <h1 className="rise rise-2 mt-5 whitespace-pre-line text-4xl font-medium leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl">
                {h.title}
              </h1>
              <p className="rise rise-3 mt-4 max-w-xl text-base text-white/80 md:text-lg">{h.intro}</p>
              <div className="rise rise-4 mt-7 flex flex-wrap items-center gap-3">
                <ArrowLink href="#divisions">{h.primary}</ArrowLink>
                <Link
                  href="#contact"
                  className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  {h.secondary}
                </Link>
              </div>
            </div>

            <div className="rise rise-4 grid gap-3 sm:grid-cols-[0.8fr_1.2fr]">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-1">
                {[h.stat1, h.stat2].map((s) => (
                  <div key={s.label} className="glass-dark rounded-2xl p-4">
                    <p className="text-3xl font-semibold text-white md:text-4xl">{s.value}</p>
                    <p className="mt-1 text-xs text-white/70">{s.label}</p>
                    <div className="mt-3 h-0.5 w-8 rounded-full bg-sky" />
                  </div>
                ))}
              </div>
              <Link
                href={`/${lang}/facilities-management`}
                className="glass-dark group flex gap-3 rounded-2xl p-3 transition-colors hover:bg-navy/60"
              >
                <div className="relative w-28 shrink-0 overflow-hidden rounded-xl sm:w-32">
                  <Image src="/images/fm-hvac.jpg" alt="" fill sizes="140px" className="object-cover" />
                </div>
                <div className="flex flex-col py-1">
                  <p className="text-sm font-semibold leading-snug text-white">{h.feature.title}</p>
                  <p className="mt-1.5 line-clamp-4 text-xs leading-relaxed text-white/65">{h.feature.body}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-xs font-semibold text-sky">
                    {h.feature.cta}
                    <Icon name="arrowSide" className="h-3.5 w-3.5 rtl:-scale-x-100" />
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
