"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Icon from "./Icon";
import Logo from "./Logo";
import { divisionHref, externalProps, type Dict, type DivisionSlug, type Locale } from "@/content";

type Props = { lang: Locale; dict: Dict };

export default function Header({ lang, dict }: Props) {
  const pathname = usePathname() ?? `/${lang}`;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const other = lang === "en" ? "ar" : "en";
  const switchHref = pathname.replace(/^\/(en|ar)(?=\/|$)/, `/${other}`) || `/${other}`;
  const home = `/${lang}`;

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = [
    { href: home, label: dict.nav.home, active: pathname === home },
    { href: `${home}/about`, label: dict.nav.about, active: pathname.endsWith("/about") },
  ];

  return (
    <>
    {/* Holds the header's place in the banner; the header itself stays fixed at the top while scrolling */}
    <div aria-hidden="true" className="h-[60px] md:h-[64px]" />
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-2 pt-2 md:px-3 md:pt-3">
      <div
        className={`pointer-events-auto relative flex items-center justify-between gap-2 rounded-[1.75rem] transition-all duration-300 sm:gap-4 ${
          scrolled
            ? "bg-navy-900/85 px-3 py-2.5 shadow-lg shadow-navy/25 backdrop-blur-xl sm:px-4 md:px-5"
            : "px-2 pt-3 sm:px-3 md:px-5"
        }`}
      >
      <Link href={home} aria-label={dict.company.legal} className="shrink-0">
        <Logo compact className="sm:hidden" />
        <Logo className="hidden sm:flex" />
      </Link>

      <nav aria-label="Main" className="glass hidden items-center gap-1 rounded-full p-1.5 lg:flex">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              l.active ? "bg-white text-navy" : "text-white/85 hover:bg-white/10 hover:text-white"
            }`}
          >
            {l.label}
          </Link>
        ))}
        <div className="group">
          <button
            type="button"
            className="flex items-center gap-1 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium text-white/85 hover:bg-white/10 hover:text-white group-hover:bg-white/10 group-hover:text-white"
            aria-haspopup="true"
          >
            {dict.nav.divisions}
            <Icon name="chevron" className="h-4 w-4 transition-transform group-hover:rotate-180" />
          </button>
          <div className="invisible absolute inset-x-0 top-full z-50 flex justify-center px-8 pt-3 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
            <div className="grid w-full max-w-5xl translate-y-1 grid-cols-5 gap-5 rounded-3xl bg-white p-5 shadow-2xl shadow-navy/30 transition-transform duration-200 group-hover:translate-y-0">
              {dict.divisions.items.map((d) => {
                const page = dict.pages[d.slug as DivisionSlug];
                const base = `${home}/${d.slug}`;
                const main = divisionHref(lang, d);
                const subs = d.site ? [] : [
                  ...page.services.map((sv) => ({ label: sv.title, href: `${base}#services` })),
                  { label: page.highlight.pill, href: `${base}#highlight` },
                ];
                return (
                  <div key={d.slug}>
                    <Link href={main} {...externalProps(d)} className="group/card block">
                      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-sand">
                        <Image src={d.image} alt="" fill sizes="240px" className="object-cover transition-transform duration-500 group-hover/card:scale-105" />
                      </div>
                      <p className={`mt-3 text-[15px] font-semibold ${pathname.endsWith(d.slug) ? "text-brand" : "text-ink"} group-hover/card:text-brand`}>
                        {d.name}
                      </p>
                    </Link>
                    <ul className="mt-2 space-y-1.5">
                      {subs.map((sub) => (
                        <li key={sub.label}>
                          <Link href={sub.href} className="text-[13px] text-muted transition-colors hover:text-brand">
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
              <div>
                <Link href={`${home}/about`} className="group/card block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-sand">
                    <Image src="/images/meeting.jpg" alt="" fill sizes="240px" className="object-cover transition-transform duration-500 group-hover/card:scale-105" />
                  </div>
                  <p className="mt-3 text-[15px] font-semibold text-ink group-hover/card:text-brand">{dict.company.name}</p>
                </Link>
                <ul className="mt-2 space-y-1.5">
                  {[
                    { label: dict.nav.about, href: `${home}/about` },
                    { label: dict.nav.projects, href: `${home}/projects` },
                    { label: dict.nav.contact, href: `${home}/contact` },
                  ].map((sub) => (
                    <li key={sub.label}>
                      <Link href={sub.href} className="text-[13px] text-muted transition-colors hover:text-brand">
                        {sub.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
        {[
          { href: `${home}/projects`, label: dict.nav.projects },
          { href: `${home}/contact`, label: dict.nav.contact },
        ].map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              pathname === l.href ? "bg-white text-navy" : "text-white/85 hover:bg-white/10 hover:text-white"
            }`}
          >
            {l.label}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-2">
        <Link
          href={switchHref}
          lang={other}
          hrefLang={other}
          className="glass flex items-center gap-1.5 rounded-full px-3 py-2 sm:px-3.5 text-sm font-semibold text-white hover:bg-white/20"
        >
          <Icon name="globe" className="h-4 w-4" />
          <span className="hidden sm:inline">{dict.nav.switchLabel}</span>
          <span className="sm:hidden">{other === "ar" ? "ع" : "EN"}</span>
        </Link>
        <Link
          href={`${home}/contact`}
          className="hidden items-center gap-1.5 xl:flex"
        >
          <span className="whitespace-nowrap rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink">{dict.nav.cta}</span>
          <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-ink rtl:-scale-x-100">
            <Icon name="arrow" className="h-4 w-4" />
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="glass grid h-10 w-10 place-items-center rounded-full text-white lg:hidden"
          aria-label={dict.nav.menu}
          aria-expanded={open}
        >
          <Icon name="menu" />
        </button>
      </div>

      </div>

      {open && (
        <div className="fade-in pointer-events-auto fixed inset-0 z-50 flex flex-col bg-navy-900 p-6 text-white lg:hidden" role="dialog" aria-modal="true">
          <div className="flex items-center justify-between">
            <Logo compact />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="grid h-10 w-10 place-items-center rounded-full bg-white/10"
              aria-label={dict.nav.close}
            >
              <Icon name="close" />
            </button>
          </div>
          <nav className="mt-10 flex flex-col gap-1 text-2xl font-semibold" aria-label="Mobile">
            {links.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-2">
                {l.label}
              </Link>
            ))}
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-white/50">{dict.nav.divisions}</p>
            {dict.divisions.items.map((d) => (
              <Link key={d.slug} href={divisionHref(lang, d)} {...externalProps(d)} onClick={() => setOpen(false)} className="py-2 text-xl">
                {d.name}
              </Link>
            ))}
            <Link href={`${home}/projects`} onClick={() => setOpen(false)} className="mt-6 py-2">
              {dict.nav.projects}
            </Link>
            <Link href={`${home}/contact`} onClick={() => setOpen(false)} className="py-2">
              {dict.nav.contact}
            </Link>
          </nav>
          <Link
            href={`${home}/contact`}
            onClick={() => setOpen(false)}
            className="mt-auto rounded-full bg-white py-4 text-center font-semibold text-navy"
          >
            {dict.nav.cta}
          </Link>
        </div>
      )}
    </header>
    </>
  );
}
