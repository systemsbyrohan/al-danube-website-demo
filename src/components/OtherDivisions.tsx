import Image from "next/image";
import Link from "next/link";
import Icon from "./Icon";
import { Pill } from "./ui";
import { divisionHref, externalProps, type Dict, type Locale } from "@/content";

// The homepage leads with Facilities Management; the other divisions get a simple link each.
export default function OtherDivisions({ lang, dict }: { lang: Locale; dict: Dict }) {
  const d = dict.divisions;
  const others = d.items.filter((it) => it.slug !== "facilities-management");
  return (
    <section id="divisions" className="mx-auto max-w-7xl scroll-mt-6 px-5 pb-20 md:px-8 md:pb-28">
      <div className="grid gap-10 border-t border-ink/10 pt-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <Pill>{d.otherPill}</Pill>
          <h2 className="mt-6 text-4xl font-medium tracking-tight text-ink md:text-5xl">{d.otherTitle}</h2>
          <p className="mt-4 max-w-md text-muted">{d.otherBody}</p>
        </div>
        <ul className="divide-y divide-ink/10 border-y border-ink/10">
          {others.map((it) => (
            <li key={it.slug}>
              <Link href={divisionHref(lang, it)} {...externalProps(it)} className="group flex items-center gap-5 py-5">
                <span className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl">
                  <Image src={it.image} alt="" fill sizes="80px" className="object-cover transition-transform duration-500 group-hover:scale-110" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xl font-medium text-ink group-hover:text-brand">{it.name}</span>
                  <span className="mt-0.5 block text-sm text-muted">{it.short}</span>
                </span>
                <Icon name="arrow" className="h-5 w-5 shrink-0 text-ink/40 transition-transform group-hover:rotate-45 group-hover:text-brand rtl:-scale-x-100" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
