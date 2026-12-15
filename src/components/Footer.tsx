import Image from "next/image";
import Link from "next/link";
import Icon from "./Icon";
import type { Dict, Locale } from "@/content";

export default function Footer({ lang, dict }: { lang: Locale; dict: Dict }) {
  const f = dict.footer;
  const e = dict.enquiry;
  const home = `/${lang}`;
  return (
    <footer className="p-2 pt-3 md:p-3">
      <div className="rounded-[var(--radius-panel)] bg-navy-900 px-6 pb-8 pt-14 text-white md:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div>
            <Image src="/images/logo.png" alt={dict.company.legal} width={495} height={60} className="logo-white h-9 w-auto" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">{f.about}</p>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/45">{f.company}</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li><Link href={home} className="hover:text-sky">{dict.nav.home}</Link></li>
              <li><Link href={`${home}/about`} className="hover:text-sky">{dict.nav.about}</Link></li>
              <li><Link href={`${home}/projects`} className="hover:text-sky">{dict.nav.projects}</Link></li>
              <li><Link href={`${home}/contact`} className="hover:text-sky">{dict.nav.contact}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/45">{f.divisions}</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {dict.divisions.items.map((d) => (
                <li key={d.slug}>
                  <Link href={`${home}/${d.slug}`} className="hover:text-sky">{d.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/45">{f.contact}</h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li className="flex gap-3"><Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-sky" /><span className="whitespace-pre-line">{e.address}</span></li>
              <li className="flex gap-3"><Icon name="phone" className="h-4 w-4 shrink-0 text-sky" /><a href={e.phoneHref} dir="ltr" className="hover:text-sky">{e.phone}</a></li>
              <li className="flex gap-3"><Icon name="mail" className="h-4 w-4 shrink-0 text-sky" /><a href={`mailto:${e.email}`} className="hover:text-sky">{e.email}</a></li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-14 flex max-w-7xl flex-col gap-4 border-t border-white/10 pt-6 text-xs text-white/45 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {dict.company.legal}. {f.rights}</p>
          <div className="flex gap-5">
            <Link href={`${home}/privacy-policy`} className="hover:text-white">{f.privacy}</Link>
            <Link href={`${home}/terms`} className="hover:text-white">{f.terms}</Link>
          </div>
        </div>
        <p className="mx-auto mt-4 max-w-7xl text-[11px] text-white/35">{f.sample}</p>
      </div>
    </footer>
  );
}
