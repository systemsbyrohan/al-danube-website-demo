import Image from "next/image";
import Icon from "./Icon";
import { ArrowLink, Pill } from "./ui";
import type { Dict, Locale } from "@/content";

export default function Expertise({ lang, dict }: { lang: Locale; dict: Dict }) {
  const e = dict.expertise;
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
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
          <ArrowLink href={`/${lang}/facilities-management`} variant="brand" className="mt-8">
            {e.cta}
          </ArrowLink>
        </div>
      </div>
    </section>
  );
}
