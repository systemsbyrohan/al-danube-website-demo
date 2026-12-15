import Image from "next/image";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Direction from "@/components/Direction";
import Enquiry from "@/components/Enquiry";
import Footer from "@/components/Footer";
import { Pill } from "@/components/ui";
import { getDictionary, getExtra, hasLocale } from "@/content";
import { pageMeta } from "@/lib/meta";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const a = getExtra(lang).about;
  return pageMeta(lang, "about", a.title, a.intro);
}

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

      <div className="py-20 md:py-28">
        <Direction dict={dict} />
      </div>

      <section className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-10 border-t border-ink/10 pt-16 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div>
            <Pill>{a.peoplePill}</Pill>
            <h2 className="mt-6 text-4xl font-medium tracking-tight text-ink md:text-5xl">{a.peopleTitle}</h2>
          </div>
          <div>
            <div className="grid gap-6 rounded-3xl bg-white p-6 sm:grid-cols-[9rem_1fr] md:p-8">
              <div className="grid aspect-square w-36 place-items-center rounded-2xl bg-sand text-ink/25">
                <svg viewBox="0 0 24 24" className="h-16 w-16" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
                </svg>
              </div>
              <div>
                <p className="text-2xl font-medium text-ink">{a.ownerName}</p>
                <p className="mt-1 text-sm font-medium text-brand">{a.ownerRole}</p>
                <p className="mt-4 leading-relaxed text-muted">{a.ownerBio}</p>
              </div>
            </div>
            <p className="mt-6 text-muted">{a.peopleBody}</p>
            <p className="mt-4 inline-block rounded-full border border-dashed border-ink/25 px-4 py-2 text-xs font-medium text-ink/70">
              {a.peopleNote}
            </p>
          </div>
        </div>
      </section>

      <Enquiry dict={dict} image="/images/meeting.jpg" />
      <Footer lang={lang} dict={dict} />
    </main>
  );
}
