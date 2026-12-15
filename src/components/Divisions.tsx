"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Icon from "./Icon";
import { Pill } from "./ui";
import { divisionHref, externalProps, type Dict, type Locale } from "@/content";

export default function Divisions({ lang, dict }: { lang: Locale; dict: Dict }) {
  const d = dict.divisions;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = d.items.length;
  const item = d.items[index];
  const go = (step: number) => setIndex((i) => (i + step + count) % count);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % count), 6000);
    return () => clearTimeout(t);
  }, [index, paused, count]);

  return (
    <section id="divisions" className="scroll-mt-6 px-2 md:px-3">
      <div
        className="relative overflow-hidden rounded-[var(--radius-panel)] bg-navy-900 text-white"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
      >
        <div className="pointer-events-none absolute -end-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-brand/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-48 -start-24 h-[24rem] w-[24rem] rounded-full bg-brand/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[1fr_1.05fr] lg:items-center">
          <div className="flex h-full flex-col">
            <Pill tone="dark">{d.pill}</Pill>
            <h2 className="mt-8 whitespace-pre-line text-4xl font-medium leading-[1.08] tracking-tight md:text-5xl">
              {d.title}
            </h2>
            <p className="mt-5 max-w-md text-white/65">{d.body}</p>

            <ol className="mt-10 space-y-1 lg:mt-auto lg:pt-12">
              {d.items.map((it, i) => (
                <li key={it.slug}>
                  <button
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-current={i === index}
                    className={`flex w-full items-center gap-4 border-t border-white/10 py-4 text-start transition-colors ${
                      i === index ? "text-white" : "text-white/45 hover:text-white/80"
                    }`}
                  >
                    <span className="text-xs font-semibold tabular-nums">0{i + 1}</span>
                    <span className="text-lg font-medium md:text-xl">{it.name}</span>
                    <span
                      className={`ms-auto h-2 w-2 rounded-full transition-colors ${i === index ? "bg-sky" : "bg-white/20"}`}
                    />
                  </button>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex items-stretch gap-4">
            <article key={item.slug} className="fade-in flex-1 overflow-hidden rounded-3xl bg-white/[0.06] p-3 ring-1 ring-white/10">
              <div className="relative aspect-[16/11] overflow-hidden rounded-2xl">
                <Image src={item.image} alt="" fill sizes="(min-width:1024px) 40vw, 90vw" className="object-cover" />
                <span className="absolute start-3 top-3 rounded-full bg-navy-900/70 px-3 py-1 text-xs font-semibold backdrop-blur">
                  0{index + 1} / 0{count}
                </span>
              </div>
              <div className="p-4 md:p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h3 className="text-xl font-semibold">{item.name}</h3>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-sky">
                    {item.short}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-white/65">{item.body}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((t) => (
                    <span key={t} className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/75">
                      {t}
                    </span>
                  ))}
                </div>
                <Link
                  href={divisionHref(lang, item)}
                  {...externalProps(item)}
                  className="group mt-6 inline-flex items-center gap-2 rounded-full border border-white/30 py-1.5 pe-1.5 ps-5 text-sm font-semibold transition-colors hover:bg-white hover:text-navy"
                >
                  {d.explore}
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-navy rtl:-scale-x-100">
                    <Icon name="arrow" className="h-4 w-4" />
                  </span>
                </Link>
              </div>
            </article>

            <div className="hidden flex-col items-center justify-between py-2 sm:flex">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label={d.prev}
                className="grid h-10 w-10 place-items-center rounded-full bg-white text-navy transition-transform hover:scale-105"
              >
                <Icon name="up" className="h-4 w-4" />
              </button>
              <div className="flex flex-1 flex-col items-center gap-2 py-6">
                {d.items.map((it, i) => (
                  <span
                    key={it.slug}
                    className={`w-0.5 flex-1 rounded-full transition-colors ${i === index ? "bg-sky" : "bg-white/15"}`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label={d.next}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/10"
              >
                <Icon name="down" className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
