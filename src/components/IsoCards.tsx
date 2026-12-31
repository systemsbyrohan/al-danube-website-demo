"use client";

import Image from "next/image";
import { useState } from "react";
import IsoSeal from "./IsoSeal";

type Cert = { code: string; name: string; ring: string; file: string; no: string };
type Labels = { isoNo: string; isoView: string };

// Expanding cards: the active certificate is taller and wide, the rest stay narrow with a large number.
export default function IsoCards({ certs, labels, base }: { certs: Cert[]; labels: Labels; base: string }) {
  const [active, setActive] = useState(0);
  return (
    <div className="-mx-5 mt-12 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-4 md:-mx-8 md:px-8 lg:mx-0 lg:h-[560px] lg:items-end lg:overflow-visible lg:px-0 lg:pb-0">
      {certs.map((c, i) => {
        const open = i === active;
        return (
          <a
            key={c.code}
            href={`${base}/iso/${c.file}.pdf`}
            target="_blank"
            rel="noopener"
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            className={`group relative flex w-[78%] shrink-0 snap-start flex-col overflow-hidden rounded-3xl bg-white p-6 ring-1 ring-ink/5 transition-all duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] sm:w-[46%] lg:w-auto lg:min-w-0 lg:shrink lg:basis-0 ${
              open ? "lg:h-full lg:grow-[2.2] lg:shadow-xl lg:shadow-navy/10" : "lg:h-[420px] lg:grow"
            }`}
          >
            {/* Number on narrow cards */}
            <span
              className={`select-none text-6xl font-light tabular-nums tracking-tight text-ink/10 transition-opacity duration-300 ${
                open ? "lg:hidden" : ""
              }`}
              dir="ltr"
            >
              0{i + 1}.
            </span>

            {/* Certificate image on the open card */}
            <div
              className={`relative -mx-3 -mt-3 hidden overflow-hidden rounded-2xl bg-sand ring-1 ring-ink/5 transition-all duration-500 ${
                open ? "lg:block lg:h-[44%]" : "lg:h-0"
              }`}
            >
              <Image src={`/iso/${c.file}.jpg`} alt={`${c.code} certificate`} fill sizes="35vw" className="object-cover object-top" />
            </div>

            <div className={open ? "lg:mt-6" : "mt-auto"}>
              <IsoSeal code={c.code} ring={c.ring} id={`ring-${c.file}`} className={open ? "h-20 w-20" : "h-16 w-16"} />
              <p
                className={`mt-4 text-ink transition-all duration-300 ${
                  open ? "text-xl font-semibold lg:text-4xl lg:font-medium lg:leading-tight lg:tracking-tight" : "text-base font-semibold"
                }`}
                dir="ltr"
              >
                {c.code}
              </p>
              <p className={`mt-1 text-sm text-muted ${open ? "lg:hidden" : ""}`}>{c.name}</p>
            </div>

            <div className={`mt-auto hidden ${open ? "lg:block" : ""}`}>
              <p className="text-[15px] leading-relaxed text-muted">{c.name}</p>
              <p className="mt-2 text-sm text-muted">
                {labels.isoNo} <span dir="ltr" className="font-medium text-ink/70">{c.no}</span>
              </p>
              <span className="mt-4 inline-block text-sm font-semibold text-brand">{labels.isoView} ↗</span>
            </div>

            {/* Phones and tablets: number and link always visible */}
            <div className="mt-4 lg:hidden">
              <p className="text-xs text-muted">
                {labels.isoNo} <span dir="ltr" className="font-medium text-ink/70">{c.no}</span>
              </p>
              <span className="mt-3 inline-block text-sm font-semibold text-brand">{labels.isoView} ↗</span>
            </div>
          </a>
        );
      })}
    </div>
  );
}
