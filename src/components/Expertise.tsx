import Image from "next/image";
import Icon from "./Icon";
import { ArrowLink, Pill } from "./ui";
import type { Dict, Locale } from "@/content";

export default function Expertise({ lang, dict }: { lang: Locale; dict: Dict }) {
  const e = dict.expertise;
  return (
    <section id="facilities" className="mx-auto max-w-7xl scroll-mt-6 px-5 py-20 md:px-8 md:py-28">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div className="grid min-h-[380px] gap-3 sm:min-h-[480px] sm:grid-cols-[0.42fr_1fr]">
          <div className="hidden grid-rows-3 gap-3 sm:grid">
            {["/images/fm-plumbing.jpg", "/images/fm-panel.jpg", "/images/fm-hvac.jpg"].map((src) => (
              <div key={src} className="relative overflow-hidden rounded-2xl">
                <Image src={src} alt="" fill sizes="20vw" className="object-cover" />
              </div>
            ))}
          </div>
          <div className="relative overflow-hidden rounded-3xl">
            <Image src="/images/fm-electrician.jpg" alt="" fill sizes="(min-width:1024px) 35vw, 60vw" className="object-cover" />
            <div className="glass absolute inset-x-3 bottom-3 rounded-2xl p-4 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/70">{e.pill}</p>
              <p className="mt-1 text-sm font-medium">{dict.hero.feature.title}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <Pill>{e.pill}</Pill>
          <h2 className="mt-6 text-4xl font-medium leading-[1.1] tracking-tight text-ink md:text-5xl">{e.title}</h2>
          <p className="mt-4 max-w-lg text-muted">{e.body}</p>

          <div className="mt-8 divide-y divide-ink/5 rounded-3xl bg-white p-2">
            {e.items.map((it) => (
              <div key={it.title} className="flex items-start gap-4 p-4">
                <Icon name={it.icon} className="mt-0.5 h-6 w-6 shrink-0 text-brand" />
                <div>
                  <h3 className="font-semibold text-ink">{it.title}</h3>
                  <p className="mt-1 text-sm text-muted">{it.body}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ArrowLink href={`/${lang}/facilities-management`} variant="brand">
              {e.cta}
            </ArrowLink>
            <a
              href="#contact"
              className="rounded-full border border-ink/20 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink/50"
            >
              {e.quote}
            </a>
          </div>
        </div>
      </div>

      <div className="mt-3 grid overflow-hidden rounded-3xl bg-navy-900 text-white md:grid-cols-[1.2fr_1fr]">
        <div className="p-8 md:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky">{e.amcPill}</p>
          <h3 className="mt-4 text-3xl font-medium tracking-tight md:text-4xl">{dict.hero.feature.title}</h3>
          <p className="mt-4 max-w-lg text-white/65">{dict.hero.feature.body}</p>
          <a href="#contact" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-sky">
            {e.quote}
            <Icon name="arrowSide" className="h-4 w-4 rtl:-scale-x-100" />
          </a>
        </div>
        <div className="relative min-h-[260px]">
          <Image src="/images/fm-team.jpg" alt="" fill sizes="(min-width:768px) 40vw, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
