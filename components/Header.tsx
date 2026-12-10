"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { divisionImage, divisionKeys, divisionPath, href, type Dictionary, type Locale } from "@/content";
import { site } from "@/content/site";
import { Arrow } from "./ui";

type Props = { locale: Locale; common: Dictionary["common"]; nav: Dictionary["nav"]; divisions: Dictionary["divisions"] };

export function Header({ locale, common, nav, divisions }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [panel, setPanel] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const [indicator, setIndicator] = useState<{ left: number; width: number } | null>(null);
  const navRef = useRef<HTMLElement>(null);

  const otherLocale: Locale = locale === "en" ? "ar" : "en";
  const otherHref = pathname.replace(/^\/(en|ar)/, `/${otherLocale}`);
  const links = { home: href(locale), about: href(locale, "about"), projects: href(locale, "projects"), contact: href(locale, "contact") };
  const inDivision = divisionKeys.some((k) => pathname === href(locale, divisionPath[k]));
  const active = inDivision ? "divisions" : (Object.keys(links) as (keyof typeof links)[]).find((k) => links[k] === pathname) ?? null;
  // The highlight follows the pointer and rests on the current page.
  const target = panel ? "divisions" : (hover ?? active);

  useEffect(() => {
    setOpen(false);
    setPanel(false);
    setHover(null);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setPanel(false);
      }
    };
    // Retreat while reading down the page, return on the first scroll up.
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 480);
        setPanel(false);
        setHover(null);
        last = y;
      }
    };
    const wide = window.matchMedia("(min-width: 80rem)");
    const onWide = () => wide.matches && setOpen(false);

    onScroll();
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
      wide.removeEventListener("change", onWide);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const behind = document.querySelectorAll<HTMLElement>("main, footer");
    document.documentElement.style.overflow = "hidden";
    behind.forEach((el) => (el.inert = true));
    return () => {
      document.documentElement.style.overflow = "";
      behind.forEach((el) => (el.inert = false));
    };
  }, [open]);

  useLayoutEffect(() => {
    const place = () => {
      const el = target ? navRef.current?.querySelector<HTMLElement>(`[data-nav="${target}"]`) : null;
      setIndicator(el?.offsetWidth ? { left: el.offsetLeft, width: el.offsetWidth } : null);
    };
    place();
    document.fonts.ready.then(place);
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [target]);

  const item = "relative flex h-10 cursor-pointer items-center gap-2 whitespace-nowrap rounded-[4px] px-3.5 text-[0.925rem] text-navy";
  const navLink = (key: keyof typeof links) => (
    <Link
      href={links[key]}
      data-nav={key}
      aria-current={active === key ? "page" : undefined}
      className={`${item} ${active === key ? "font-medium" : ""}`}
      onMouseEnter={() => {
        setHover(key);
        setPanel(false);
      }}
      onFocus={() => setPanel(false)}
    >
      {nav[key]}
    </Link>
  );
  const reveal = (shown: boolean) => `transition-[opacity,translate] duration-500 ease-out-soft ${shown ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`;
  const stagger = (shown: boolean, i: number) => ({ transitionDelay: shown ? `${80 + i * 55}ms` : "0ms" });

  return (
    <>
      <nav
        id="mobile-menu"
        aria-label={common.menu}
        inert={!open}
        className={`fixed inset-0 z-40 flex flex-col overflow-y-auto bg-offwhite px-5 pb-8 pt-28 text-navy transition-[clip-path,visibility] duration-500 ease-out-soft sm:px-8 xl:hidden ${open ? "visible [clip-path:inset(0_0_0_0)]" : "invisible [clip-path:inset(0_0_100%_0)]"}`}
      >
        <ul className="divide-y divide-navy/15 text-2xl font-light">
          {[
            [links.home, nav.home],
            [links.about, nav.about],
          ].map(([to, label], i) => (
            <li key={to} className={reveal(open)} style={stagger(open, i)}>
              <Link href={to} className="block py-3.5">{label}</Link>
            </li>
          ))}
          <li className={`py-4 ${reveal(open)}`} style={stagger(open, 2)}>
            <span className="text-sm text-muted">{nav.divisions}</span>
            <ul className="mt-3 grid gap-2">
              {divisionKeys.map((k) => (
                <li key={k}>
                  <Link href={href(locale, divisionPath[k])} className="flex items-center gap-4 text-lg">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/images/${divisionImage[k]}`} alt="" className="h-14 w-20 shrink-0 rounded-[4px] object-cover" />
                    {divisions[k].name}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
          {[
            [links.projects, nav.projects],
            [links.contact, nav.contact],
          ].map(([to, label], i) => (
            <li key={to} className={reveal(open)} style={stagger(open, i + 3)}>
              <Link href={to} className="block py-3.5">{label}</Link>
            </li>
          ))}
        </ul>
        <div className={`mt-auto pt-8 ${reveal(open)}`} style={stagger(open, 5)}>
          <Link href={links.contact} className="flex min-h-12 items-center justify-center rounded-[4px] bg-navy font-medium text-white">
            {common.enquire}
          </Link>
          <p className="mt-5 flex flex-wrap justify-between gap-x-6 gap-y-2 text-sm text-muted">
            <a href={site.phone.href}><bdi dir="ltr">{site.phone.display}</bdi></a>
            <a href={`mailto:${site.email}`}><bdi dir="ltr">{site.email}</bdi></a>
          </p>
        </div>
      </nav>

      <header
        className={`pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 transition-[translate] duration-500 ease-out-soft focus-within:translate-y-0 sm:px-5 sm:pt-4 ${hidden && !panel && !open ? "-translate-y-full" : "translate-y-0"}`}
      >
        <div
          className="enter-down pointer-events-auto relative mx-auto max-w-[80rem]"
          onMouseLeave={() => {
            setPanel(false);
            setHover(null);
          }}
          onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setPanel(false)}
        >
          <div
            className={`relative flex items-center justify-between gap-3 rounded-lg border border-navy/10 bg-white pe-2.5 ps-4 transition-[height,box-shadow] duration-300 ease-out-soft sm:ps-6 ${
              scrolled ? "h-16 shadow-[0_18px_40px_-18px_rgba(15,31,46,0.45)]" : "h-[4.5rem] shadow-[0_10px_30px_-20px_rgba(15,31,46,0.35)]"
            }`}
          >
            <Link href={links.home} className="min-w-0 shrink">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/logo.png" alt={common.logoAlt} width={495} height={60} className="h-auto w-[16rem] max-w-full" />
            </Link>

            <nav ref={navRef} aria-label={common.menu} className="relative hidden items-center xl:flex" onMouseLeave={() => !panel && setHover(null)}>
              {indicator && (
                <span aria-hidden="true" className="absolute top-0 h-10 rounded-[4px] bg-offwhite transition-[left,width] duration-300 ease-out-soft" style={indicator}>
                  <span className={`absolute inset-x-3.5 bottom-1 h-0.5 bg-gold transition-opacity ${target === active ? "opacity-100" : "opacity-0"}`} />
                </span>
              )}
              {navLink("home")}
              {navLink("about")}
              <button
                type="button"
                data-nav="divisions"
                aria-expanded={panel}
                aria-controls="divisions-panel"
                // A keyboard press toggles; a pointer click only opens, since hover already did.
                onClick={(e) => setPanel(e.detail === 0 ? !panel : true)}
                onMouseEnter={() => {
                  setHover("divisions");
                  setPanel(true);
                }}
                className={`${item} ${inDivision ? "font-medium" : ""}`}
              >
                {nav.divisions}
                <svg aria-hidden="true" viewBox="0 0 12 12" className={`size-2.5 transition-transform duration-300 ${panel ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M1.5 4L6 8.5 10.5 4" />
                </svg>
              </button>
              {navLink("projects")}
              {navLink("contact")}
            </nav>

            <div className="flex shrink-0 items-center gap-1.5">
              {/* A full page load so <html lang> and dir are rebuilt for the other language. */}
              <a href={otherHref} hrefLang={otherLocale} lang={otherLocale} className="flex h-10 items-center rounded-[4px] px-3 text-sm font-medium text-navy transition-colors hover:bg-offwhite [&:lang(ar)]:text-base">
                {common.switchTo}
              </a>
              <Link href={links.contact} className="group/link hidden h-11 items-center gap-2.5 whitespace-nowrap rounded-[4px] bg-navy px-5 text-sm font-medium text-white transition-colors hover:bg-navy-deep xl:inline-flex">
                {common.enquire}
                <Arrow />
              </Link>
              <button type="button" className="relative size-11 cursor-pointer rounded-[4px] bg-navy text-white xl:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? common.close : common.menu} onClick={() => setOpen(!open)}>
                <span aria-hidden="true" className={`absolute left-3 h-px w-5 bg-current transition-all duration-300 ${open ? "top-[1.35rem] rotate-45" : "top-[1.1rem]"}`} />
                <span aria-hidden="true" className={`absolute left-3 h-px w-5 bg-current transition-all duration-300 ${open ? "top-[1.35rem] -rotate-45" : "top-[1.6rem]"}`} />
              </button>
            </div>
            <span aria-hidden="true" className="scroll-progress absolute inset-x-4 bottom-0 h-0.5 bg-gold" />
          </div>

          <div
            id="divisions-panel"
            inert={!panel}
            className={`absolute inset-x-0 top-full hidden pt-2 transition-[opacity,translate,visibility] duration-300 ease-out-soft xl:block ${panel ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"}`}
          >
            <div className="rounded-lg border border-navy/10 bg-white p-3 shadow-[0_32px_60px_-28px_rgba(15,31,46,0.5)]">
              <ul className="grid grid-cols-3 gap-3">
                {divisionKeys.map((k, i) => (
                  <li key={k} className={reveal(panel)} style={stagger(panel, i)}>
                    <Link href={href(locale, divisionPath[k])} onClick={() => setPanel(false)} className="group group/link block rounded-[4px] p-2 transition-colors hover:bg-offwhite">
                      <span className="block h-40 overflow-hidden rounded-[4px] bg-line">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={`/images/${divisionImage[k]}`} alt="" className="size-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105" />
                      </span>
                      <span className="mt-4 flex items-center justify-between gap-3 px-1 font-medium text-navy">
                        {divisions[k].name}
                        <Arrow />
                      </span>
                      <span className="mt-1 block px-1 pb-1 text-sm text-muted">{divisions[k].short}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-3 flex justify-between gap-6 rounded-[4px] bg-offwhite px-5 py-3 text-sm text-muted">
                <span>{common.location}</span>
                <span className="flex gap-8">
                  <a href={site.phone.href} className="text-navy underline-offset-4 hover:underline hover:decoration-gold"><bdi dir="ltr">{site.phone.display}</bdi></a>
                  <a href={`mailto:${site.email}`} className="text-navy underline-offset-4 hover:underline hover:decoration-gold"><bdi dir="ltr">{site.email}</bdi></a>
                </span>
              </p>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
