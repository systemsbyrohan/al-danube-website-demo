import Image from "next/image";
import Link from "next/link";
import Header from "./Header";
import { ArrowLink } from "./ui";
import type { Dict, Locale } from "@/content";

type Props = {
  lang: Locale;
  dict: Dict;
  image: string;
  word: string;
  title: string;
  intro: string;
  crumb: string;
  cta?: { label: string; href: string };
  compact?: boolean;
};

export default function PageHero({ lang, dict, image, word, title, intro, crumb, cta, compact }: Props) {
  return (
    <section className="relative z-30 p-2 md:p-3">
      <div className="relative isolate overflow-hidden rounded-[var(--radius-panel)] bg-navy">
        <Image src={image} alt="" fill priority quality={80} sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy/70 via-navy/35 to-navy/85" />
        <Header lang={lang} dict={dict} />
        <div className={`flex flex-col px-5 pb-8 md:px-8 ${compact ? "min-h-[480px] md:min-h-[520px]" : "min-h-[580px] md:min-h-[640px]"}`}>
          <p
            aria-hidden="true"
            className="rise select-none pt-8 text-center font-semibold leading-[0.85] tracking-tighter text-white/90"
            style={{ fontSize: "clamp(3rem, 11.5vw, 11rem)" }}
          >
            {word}
          </p>
          <div className="mt-auto pt-10">
            <nav aria-label="Breadcrumb" className="rise rise-1 glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs text-white/85">
              <Link href={`/${lang}`} className="hover:text-white">{dict.nav.home}</Link>
              <span className="opacity-50">/</span>
              <span className="font-semibold text-white">{crumb}</span>
            </nav>
            <h1 className="rise rise-2 mt-5 text-5xl font-medium tracking-tight text-white md:text-6xl">{title}</h1>
            <p className="rise rise-3 mt-4 max-w-xl text-white/80 md:text-lg">{intro}</p>
            {cta && (
              <div className="rise rise-4 mt-7">
                <ArrowLink href={cta.href}>{cta.label}</ArrowLink>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
