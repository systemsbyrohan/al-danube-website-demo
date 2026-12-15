import Image from "next/image";
import { Pill } from "./ui";
import type { Dict } from "@/content";

export default function Direction({ dict }: { dict: Dict }) {
  const d = dict.direction;
  return (
    <section id="direction" className="scroll-mt-6 px-2 md:px-3">
      <div className="mx-auto grid max-w-7xl gap-3 lg:grid-cols-[1fr_1.2fr]">
        <div className="relative min-h-[360px] overflow-hidden rounded-[var(--radius-panel)]">
          <Image src="/images/meeting.jpg" alt="" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-8">
            <Pill tone="dark">{d.pill}</Pill>
            <h2 className="mt-5 text-4xl font-medium tracking-tight text-white md:text-5xl">{d.title}</h2>
          </div>
        </div>
        <div className="grid gap-3">
          {[
            { label: d.visionLabel, text: d.vision, tone: "bg-white text-ink" },
            { label: d.missionLabel, text: d.mission, tone: "bg-brand text-white" },
          ].map((c) => (
            <div key={c.label} className={`flex flex-col rounded-[var(--radius-panel)] p-8 md:p-10 ${c.tone}`}>
              <span className="text-5xl leading-none opacity-30" aria-hidden="true">
                &ldquo;
              </span>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] opacity-70">{c.label}</p>
              <p className="mt-3 text-xl font-medium leading-snug md:text-2xl">{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
