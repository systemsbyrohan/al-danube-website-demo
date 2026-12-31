import Image from "next/image";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Direction from "@/components/Direction";
import Enquiry from "@/components/Enquiry";
import Footer from "@/components/Footer";
import IsoSeal from "@/components/IsoSeal";
import { Pill } from "@/components/ui";
import { getDictionary, getExtra, hasLocale } from "@/content";
import { pageMeta } from "@/lib/meta";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const a = getExtra(lang).about;
  return pageMeta(lang, "about", a.title, a.intro);
}

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const a = getExtra(lang).about;

  return (
    <main>
      <PageHero lang={lang} dict={dict} image="/images/city.jpg" word={a.word} title={a.title} intro={a.intro} crumb={a.crumb} />

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <Pill>{a.overviewPill}</Pill>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-16">
          <p className="text-2xl font-medium leading-snug tracking-tight text-ink md:text-[2.15rem] md:leading-[1.25]">
            {a.overviewLead}
            <span className="text-muted/70">{a.overviewRest}</span>
          </p>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image src="/images/building.jpg" alt="" fill sizes="(min-width:1024px) 35vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="px-2 md:px-3">
        <div className="rounded-[var(--radius-panel)] bg-navy-900 px-5 py-16 text-white md:px-8 md:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div className="lg:sticky lg:top-8 lg:self-start">
              <Pill tone="dark">{a.storyPill}</Pill>
              <h2 className="mt-6 text-4xl font-medium tracking-tight md:text-5xl">{a.storyTitle}</h2>
              <div className="relative mt-10 hidden aspect-[4/3] overflow-hidden rounded-3xl lg:block">
                <Image src="/images/hero.jpg" alt="" fill sizes="35vw" className="object-cover" />
              </div>
            </div>
            <ol>
              {a.story.map((s) => (
                <li
                  key={s.title}
                  className="grid grid-cols-[4rem_1fr] gap-x-4 border-t border-white/15 py-8 last:border-b md:grid-cols-[5.5rem_1fr] md:py-10"
                >
                  <span className="pt-1.5 text-sm font-medium tabular-nums text-sky" dir="ltr">
                    {s.label}
                  </span>
                  <div>
                    <h3 className="text-2xl font-medium tracking-tight md:text-[1.75rem]">{s.title}</h3>
                    <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/65">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Philosophy: the founder */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <div className="grid gap-10 border-t border-ink/10 pt-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Pill>{a.peoplePill}</Pill>
            <h2 className="mt-6 text-4xl font-medium tracking-tight text-ink md:text-5xl">{a.peopleTitle}</h2>
            <div className="mt-10 border-s-2 border-brand ps-5">
              <p className="text-2xl font-medium text-ink">{a.ownerName}</p>
              <p className="mt-1 text-sm font-medium text-brand">{a.ownerRole}</p>
            </div>
          </div>
          <div className="text-[17px] leading-relaxed text-muted">
            <p className="text-xl leading-relaxed text-ink md:text-2xl md:leading-snug">{a.ownerBio}</p>
            {a.founderParas.map((t) => (
              <p key={t} className="mt-8">{t}</p>
            ))}
            <ul className="mt-5 divide-y divide-ink/10 border-y border-ink/10">
              {a.founderSectors.map((t, i) => (
                <li key={t} className="flex gap-5 py-3.5 text-ink">
                  <span className="w-6 text-sm tabular-nums text-brand">0{i + 1}</span>
                  {t}
                </li>
              ))}
            </ul>
            <h3 className="mt-12 text-2xl font-medium tracking-tight text-ink">{a.growthTitle}</h3>
            {a.growthParas.map((t) => (
              <p key={t} className="mt-4">{t}</p>
            ))}
          </div>
        </div>
      </section>

      <div className="pb-20 md:pb-28">
        <Direction dict={dict} />
      </div>

      {/* Core business values */}
      <section className="mx-auto max-w-7xl px-5 md:px-8">
        <Pill>{a.valuesPill}</Pill>
        <h2 className="mt-6 text-4xl font-medium tracking-tight text-ink md:text-5xl">{a.valuesTitle}</h2>
        <ol className="mt-12 grid border-t border-ink/10 md:grid-cols-2 lg:grid-cols-4">
          {a.values.map((v, i) => (
            <li key={v.title} className="border-b border-ink/10 py-8 md:pe-8 lg:border-b-0 lg:border-e lg:px-6 lg:first:ps-0 lg:last:border-e-0">
              <span className="text-sm font-medium tabular-nums text-brand">0{i + 1}</span>
              <h3 className="mt-4 text-xl font-medium text-ink">{v.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{v.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ISO certificates */}
      <section id="iso" className="mx-auto max-w-7xl scroll-mt-28 px-5 pt-20 md:px-8 md:pt-28">
        <div className="border-t border-ink/10 pt-16">
          <Pill>{a.isoPill}</Pill>
          <h2 className="mt-6 text-4xl font-medium tracking-tight text-ink md:text-5xl">{a.isoTitle}</h2>
          <p className="mt-4 max-w-xl text-muted">{a.isoBody}</p>
          <div className="mt-12 grid gap-3 lg:grid-cols-2">
            {a.iso.map((c) => (
              <a
                key={c.code}
                href={`${base}/iso/${c.file}.pdf`}
                target="_blank"
                rel="noopener"
                className="group rounded-3xl bg-white p-6 ring-1 ring-ink/5 transition-shadow hover:shadow-lg hover:shadow-navy/5 md:p-8"
              >
                <div className="flex items-center gap-6">
                  <IsoSeal code={c.code} ring={c.ring} id={`ring-${c.file}`} />
                  <div className="min-w-0">
                    <p className="text-xl font-semibold text-ink/80" dir="ltr">
                      {c.code} {a.isoCertified}
                    </p>
                    <p className="mt-1 text-sm text-muted">{c.name}</p>
                    <p className="mt-2 text-sm text-muted">
                      {a.isoNo} <span dir="ltr" className="font-medium text-ink/70">{c.no}</span>
                    </p>
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-ink/10 pt-5">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">{a.isoVerify}</span>
                  {c.verify.map((l) => (
                    <Image
                      key={l}
                      src={`/iso/logo-${l}.png`}
                      alt={l.toUpperCase()}
                      width={120}
                      height={60}
                      className="h-11 w-auto opacity-60 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
                    />
                  ))}
                  <span className="ms-auto text-sm font-semibold text-brand">{a.isoView} ↗</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <Enquiry dict={dict} image="/images/meeting.jpg" />
      <Footer lang={lang} dict={dict} />
    </main>
  );
}
