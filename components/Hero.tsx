"use client";

import Link from "next/link";
import { useState } from "react";
import { divisionImage, divisionKeys, divisionPath, href, type Dictionary, type Locale } from "@/content";
import { Arrow, Button, Container, delay } from "./ui";

type Props = { locale: Locale; home: Dictionary["home"]; divisions: Dictionary["divisions"]; common: Dictionary["common"] };

/**
 * One company, three divisions: the picture moves through them in turn and the
 * row underneath shows where you are. The timing is the progress line's own CSS
 * animation (.hero-progress), so reduced motion also stops the rotation.
 */
export function Hero({ locale, home, divisions, common }: Props) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const key = divisionKeys[active];

  return (
    <section className="hero on-dark bg-navy text-white" data-paused={paused || undefined}>
      <Container className="flex flex-col pt-28 sm:pt-32 lg:min-h-[min(100svh,56rem)]">
        <div className="grid flex-1 items-center gap-10 pb-10 pt-4 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="enter flex items-center gap-4 text-sm font-semibold text-white/70">
              <span aria-hidden="true" className="h-0.5 w-10 shrink-0 bg-gold" />
              {home.eyebrow}
            </p>
            <h1 className="mt-6 text-[2.6rem] font-extrabold leading-[1.06] tracking-[-0.03em] sm:text-6xl xl:text-[4.25rem] rtl:leading-[1.4]">
              <span className="enter block" style={delay(0.08)}>{home.titleLead}</span>
              <span className="enter block text-gold" style={delay(0.18)}>{home.titleEnd}</span>
            </h1>
            <p className="enter mt-6 max-w-lg text-lg text-white/80" style={delay(0.28)}>{home.intro}</p>
            <div className="enter mt-9 flex flex-wrap gap-3" style={delay(0.36)}>
              <Button to="#divisions" variant="light">{home.primary}</Button>
              <Button to={href(locale, "contact")} variant="ghost">{home.secondary}</Button>
            </div>
          </div>

          <div className="enter-image relative lg:col-span-6" style={delay(0.2)} data-hold="">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-navy-deep lg:aspect-[6/5]">
              {divisionKeys.map((k, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={k}
                  src={`/images/${divisionImage[k]}`}
                  alt=""
                  className={`absolute inset-0 size-full object-cover transition-[opacity,scale] duration-[1400ms] ease-out-soft ${i === active ? "scale-100 opacity-100" : "scale-110 opacity-0"}`}
                />
              ))}
              {key !== "fb" && <p className="absolute end-0 top-0 bg-navy/80 px-2 py-1 text-[11px]">{common.illustrative}</p>}
              <button
                type="button"
                onClick={() => setPaused(!paused)}
                aria-label={paused ? common.play : common.pause}
                className="absolute start-3 top-3 grid size-11 cursor-pointer place-items-center rounded-full bg-navy/70 transition-colors hover:bg-navy motion-reduce:hidden"
              >
                <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5" fill="currentColor">
                  {paused ? <path d="M4 2.5v11l9-5.5z" /> : <path d="M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z" />}
                </svg>
              </button>
            </div>

            <Link
              key={key}
              href={href(locale, divisionPath[key])}
              className="enter group/link relative z-10 -mt-8 ms-4 me-4 flex items-center justify-between gap-6 rounded-[4px] border-s-4 border-gold bg-white p-5 text-navy shadow-[0_24px_48px_-24px_rgba(15,31,46,0.8)] sm:absolute sm:bottom-5 sm:start-5 sm:m-0 sm:w-[22rem]"
            >
              <span>
                <span className="block text-lg font-bold">{divisions[key].name}</span>
                <span className="mt-0.5 block text-sm text-muted">{divisions[key].short}</span>
              </span>
              <Arrow />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 border-t border-white/15 sm:gap-8" data-hold="">
          {divisionKeys.map((k, i) => (
            <button key={k} type="button" aria-pressed={i === active} onClick={() => setActive(i)} className="relative cursor-pointer py-4 text-start sm:py-6">
              {i === active && <span aria-hidden="true" className="hero-progress absolute inset-x-0 -top-px h-0.5 bg-gold" onAnimationEnd={() => setActive((n) => (n + 1) % divisionKeys.length)} />}
              <span className={`block text-sm font-bold leading-snug transition-colors sm:text-lg ${i === active ? "text-white" : "text-white/55"}`}>{divisions[k].name}</span>
              <span className={`mt-1 hidden text-sm sm:block ${i === active ? "text-white/75" : "text-white/45"}`}>{divisions[k].short}</span>
            </button>
          ))}
        </div>
      </Container>
    </section>
  );
}
