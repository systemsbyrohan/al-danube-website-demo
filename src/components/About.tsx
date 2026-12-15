import Image from "next/image";
import Icon from "./Icon";
import { ArrowLink, Pill } from "./ui";
import type { Dict } from "@/content";

export default function About({ dict }: { dict: Dict }) {
  const a = dict.about;
  return (
    <section id="about" className="mx-auto max-w-7xl scroll-mt-6 px-5 py-20 md:px-8 md:py-28">
      <Pill>{a.pill}</Pill>
      <div className="mt-10 grid gap-10 lg:grid-cols-[0.85fr_1.4fr] lg:gap-16">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image src="/images/city.jpg" alt="" fill sizes="(min-width:1024px) 30vw, 50vw" className="object-cover" />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image src="/images/building.jpg" alt="" fill sizes="(min-width:1024px) 30vw, 50vw" className="object-cover" />
          </div>
          <div className="relative col-span-2 aspect-[8/3] overflow-hidden rounded-2xl lg:col-span-1 lg:aspect-[4/1.4]">
            <Image src="/images/fb-mezze.jpg" alt="" fill sizes="(min-width:1024px) 30vw, 100vw" className="object-cover" />
          </div>
        </div>

        <div>
          <p className="text-2xl font-medium leading-snug tracking-tight text-ink md:text-[2.15rem] md:leading-[1.25]">
            {a.lead}
            <span className="text-muted/70">{a.rest}</span>
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <ArrowLink href="#direction" variant="brand">
              {a.button}
            </ArrowLink>
            <span className="flex items-center gap-2 text-sm text-muted">
              <span className="flex -space-x-2 rtl:space-x-reverse">
                {["bg-brand", "bg-sky", "bg-navy"].map((c) => (
                  <span key={c} className={`h-7 w-7 rounded-full border-2 border-sand ${c}`} />
                ))}
              </span>
              {a.note}
            </span>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {a.cards.map((c) => (
              <div key={c.title} className="rounded-2xl bg-white p-6 transition-shadow hover:shadow-lg hover:shadow-navy/5">
                <Icon name={c.icon} className="h-7 w-7 text-brand" />
                <h3 className="mt-5 font-semibold text-ink">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
