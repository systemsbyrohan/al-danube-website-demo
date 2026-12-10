import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { REVIEW } from "@/content/site";
import { divisionKeys, href, type Dictionary, type DivisionKey, type Locale } from "@/content";

/** Staggers an .enter or [data-reveal] element by the given seconds. */
export const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties;

export const accent: Record<DivisionKey, { text: string; bg: string; border: string }> = {
  fm: { text: "text-navy", bg: "bg-gold", border: "border-gold" },
  re: { text: "text-navy", bg: "bg-gold", border: "border-gold" },
  fb: { text: "text-navy", bg: "bg-gold", border: "border-gold" },
};

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Section({ children, tone = "white", id }: { children: ReactNode; tone?: "white" | "paper" | "navy"; id?: string }) {
  const tones = { white: "bg-white", paper: "bg-offwhite", navy: "on-dark bg-navy text-white" };
  return (
    <section id={id} className={`py-16 sm:py-24 ${tones[tone]}`}>
      <Container>{children}</Container>
    </section>
  );
}

export function Heading({ eyebrow, title, color = "text-navy" }: { eyebrow?: string; title: string; color?: string }) {
  return (
    <div className="mb-10 max-w-3xl" data-reveal="">
      <span aria-hidden="true" className="rule mb-4 block h-1 w-12 bg-gold" />
      {eyebrow && <p className={`mb-3 text-sm font-bold uppercase tracking-[0.14em] ${color}`}>{eyebrow}</p>}
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
    </div>
  );
}

/** Marks content that Al Danube has not yet approved. */
export function Proposed({ t }: { t: Dictionary }) {
  return <p className="mb-6 inline-block rounded-[4px] border border-gold bg-white px-3 py-1 text-xs font-semibold text-charcoal">{t.common.proposed}</p>;
}

export function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4 shrink-0 transition-transform duration-300 ease-out-soft group-hover/link:translate-x-1 rtl:-scale-x-100 rtl:group-hover/link:-translate-x-1" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 10h13M11 5l5 5-5 5" />
    </svg>
  );
}

const buttonStyles = {
  solid: "bg-navy text-white hover:bg-navy-deep",
  light: "bg-gold text-navy hover:bg-white",
  ghost: "border border-white/50 text-white hover:bg-white/10",
  outline: "border border-navy/30 text-navy hover:border-navy hover:bg-navy hover:text-white",
};

export function Button({ to, children, variant = "solid" }: { to: string; children: ReactNode; variant?: keyof typeof buttonStyles }) {
  return (
    <Link href={to} className={`group/link inline-flex min-h-12 items-center justify-center gap-3 rounded-[4px] px-6 py-3 text-sm font-bold transition-[background-color,color,border-color,transform] duration-300 ease-out-soft active:scale-[0.98] ${buttonStyles[variant]}`}>
      {children}
      <Arrow />
    </Link>
  );
}

export function TextLink({ to, children, color = "text-navy" }: { to: string; children: ReactNode; color?: string }) {
  return (
    <Link href={to} className={`group/link inline-flex min-h-11 items-center gap-2 font-bold underline-offset-4 hover:underline hover:decoration-gold ${color}`}>
      {children}
      <Arrow />
    </Link>
  );
}

/** Internal note for the client review. Renders nothing in the launch build. */
export function Review({ t, children }: { t: Dictionary; children: ReactNode }) {
  if (!REVIEW) return null;
  return (
    <aside className="mt-8 rounded-sm border border-dashed border-gold bg-offwhite px-5 py-4 text-sm text-charcoal">
      <p className="mb-1 font-bold">{t.common.review}</p>
      <div>{children}</div>
    </aside>
  );
}

export function Photo({
  src,
  alt,
  className = "",
  imgClassName = "",
  note,
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  note?: string;
  eager?: boolean;
}) {
  return (
    <figure className={`relative overflow-hidden bg-line ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/images/${src}`} alt={alt} loading={eager ? "eager" : "lazy"} className={`absolute inset-0 size-full object-cover ${imgClassName}`} />
      {note && <figcaption className="absolute bottom-0 end-0 bg-navy/80 px-2 py-1 text-[11px] text-white">{note}</figcaption>}
    </figure>
  );
}

export function CheckList({ items, color = "text-gold" }: { items: string[]; color?: string }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <svg aria-hidden="true" viewBox="0 0 20 20" className={`mt-1 size-4 shrink-0 ${color}`} fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M4 10.5l4 4 8-9" />
          </svg>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function PageHero({ title, intro, image, imagePosition, note, stripe = "bg-gold", crumb }: { title: string; intro: string; image?: string; imagePosition?: string; note?: string; stripe?: string; crumb: { locale: Locale; home: string } }) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-navy text-white">
      {image && (
        <>
          <Photo src={image} alt="" eager className="!absolute inset-0 -z-20" imgClassName={`settle ${imagePosition ?? ""}`} />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy via-navy/85 to-navy/35 rtl:bg-linear-to-l" />
        </>
      )}
      <Container className={`flex flex-col justify-end pb-14 pt-32 ${image ? "min-h-[26rem] sm:min-h-[32rem]" : "sm:pt-40"}`}>
        <nav aria-label="Breadcrumb" className="enter mb-6 text-sm text-white/70">
          <Link href={href(crumb.locale)} className="underline-offset-4 hover:underline">
            {crumb.home}
          </Link>
          <span className="mx-2">/</span>
          <span aria-current="page">{title}</span>
        </nav>
        <span className={`enter mb-5 block h-1.5 w-16 ${stripe}`} style={delay(0.05)} />
        <h1 className="enter max-w-3xl text-4xl font-extrabold tracking-tight sm:text-6xl" style={delay(0.1)}>{title}</h1>
        <p className="enter mt-5 max-w-2xl text-lg text-white/85" style={delay(0.2)}>{intro}</p>
      </Container>
      {note && <p className="absolute bottom-0 end-0 bg-navy/80 px-2 py-1 text-[11px] text-white">{note}</p>}
    </section>
  );
}

export function CtaBand({ locale, t }: { locale: Locale; t: Dictionary }) {
  const contact = href(locale, "contact");
  return (
    <Section tone="navy">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
        <div data-reveal="">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{t.cta.title}</h2>
          <p className="mt-3 text-white/75">{t.cta.body}</p>
        </div>
        <ul className="grid gap-px bg-white/15 sm:grid-cols-2" data-reveal="" style={delay(0.12)}>
          {[...divisionKeys, "general" as const].map((key) => (
            <li key={key} className="bg-navy">
              <Link href={`${contact}?division=${key}`} className="group/link flex h-full min-h-20 items-center justify-between gap-4 px-5 py-4 font-bold transition-colors hover:bg-white/10">
                <span className="flex items-center gap-3">
                  <span className={`h-6 w-1.5 ${key === "general" ? "bg-white/60" : accent[key].bg}`} />
                  {key === "general" ? t.cta.general : t.divisions[key].name}
                </span>
                <Arrow />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
