"use client";

import { useState } from "react";
import IsoSeal from "./IsoSeal";

type Cert = { code: string; name: string; ring: string; file: string; no: string };
type Labels = { isoNo: string; isoView: string };

// Expanding cards: the active certificate opens wide, the rest stay narrow with a large number.
export default function IsoCards({ certs, labels, base }: { certs: Cert[]; labels: Labels; base: string }) {
  const [active, setActive] = useState(0);
  return (
    <div className="-mx-5 mt-12 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-4 md:-mx-8 md:px-8 lg:mx-0 lg:h-[440px] lg:overflow-visible lg:px-0 lg:pb-0">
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
            className={`group relative flex w-[78%] shrink-0 snap-start flex-col overflow-hidden rounded-3xl bg-white p-6 ring-1 ring-ink/5 transition-[flex-grow,box-shadow,margin] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] sm:w-[46%] lg:w-auto lg:min-w-0 lg:shrink lg:basis-0 ${
              open ? "lg:-my-6 lg:grow-[2.4] lg:shadow-xl lg:shadow-navy/10" : "lg:grow"
            }`}
          >
            <span
              className={`select-none text-6xl font-light tabular-nums tracking-tight text-ink/10 transition-opacity duration-300 ${
                open ? "lg:opacity-0" : ""
              }`}
              dir="ltr"
            >
              0{i + 1}.
            </span>

            {/* Large seal, shown when open */}
            <div
              className={`pointer-events-none absolute inset-x-6 top-6 hidden justify-center transition-opacity duration-500 lg:flex ${
                open ? "opacity-100" : "opacity-0"
              }`}
            >
              <IsoSeal code={c.code} ring={c.ring} id={`ring-lg-${c.file}`} className="mt-6 h-44 w-44" />
            </div>

            <div className="mt-auto">
              <div className={`mb-4 ${open ? "lg:hidden" : ""}`}>
                <IsoSeal code={c.code} ring={c.ring} id={`ring-sm-${c.file}`} className="h-12 w-12" />
              </div>
              <p className={`font-semibold text-ink transition-all duration-300 ${open ? "lg:text-3xl lg:font-medium lg:tracking-tight" : "text-base"}`} dir="ltr">
                {c.code}
              </p>
              <p className="mt-1 text-sm text-muted">{c.name}</p>
              <div className={`overflow-hidden transition-all duration-500 ${open ? "lg:max-h-40 lg:opacity-100" : "lg:max-h-0 lg:opacity-0"}`}>
                <p className="mt-4 text-sm text-muted">
                  {labels.isoNo} <span dir="ltr" className="font-medium text-ink/70">{c.no}</span>
                </p>
                <span className="mt-4 inline-block text-sm font-semibold text-brand">{labels.isoView} ↗</span>
              </div>
            </div>
          </a>
        );
      })}
    </div>
  );
}
