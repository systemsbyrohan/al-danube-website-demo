import Link from "next/link";
import { accent, CtaBand, Heading, PageHero, Proposed, Review, Section } from "@/components/ui";
import { divisionKeys, divisionPath, getPage, href, pageMetadata, type LocaleParams } from "@/content";
import { SAMPLE, site } from "@/content/site";

export async function generateMetadata(props: LocaleParams) {
  const { locale, t } = await getPage(props);
  return pageMetadata(locale, "about", t.about.metaTitle, t.about.metaDescription);
}

export default async function About(props: LocaleParams) {
  const { locale, t } = await getPage(props);
  const a = t.about;

  return (
    <>
      <PageHero title={a.title} intro={a.intro} crumb={{ locale, home: t.common.home }} />

      <Section>
        <Heading title={a.overviewTitle} />
        <div className="-mt-3 max-w-3xl space-y-4 text-lg text-muted">
          {a.overview.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Section>

      <Section tone="paper">
        <Heading title={a.historyTitle} />
        <ol className="max-w-3xl border-s-2 border-gold">
          <li className="relative ps-8">
            <span className="absolute -start-[7px] top-3 size-3 rounded-full bg-gold" />
            <p className="text-3xl font-extrabold text-navy">{site.established}</p>
            <p className="mt-1 text-muted">{a.milestone}</p>
          </li>
        </ol>
        <Review t={t}>{a.historyPending}</Review>
      </Section>

      <Section>
        <Heading title={t.statements.title} />
        <div className="grid gap-px bg-line md:grid-cols-2">
          {[
            [t.statements.visionLabel, t.statements.vision],
            [t.statements.missionLabel, t.statements.mission],
          ].map(([label, text]) => (
            <div key={label} className="bg-offwhite p-8 sm:p-10">
              <h3 className="mb-4 text-lg font-bold">{label}</h3>
              <p className="text-xl text-muted">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Values and leadership appear only once management has approved them. */}
      {SAMPLE && (
        <Section tone="paper">
          <Heading title={a.valuesTitle} />
          <Proposed t={t} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {a.values.map((v) => (
              <div key={v.title} className="border-t-2 border-gold bg-white p-6">
                <h3 className="font-bold">{v.title}</h3>
                <p className="mt-2 text-muted">{v.body}</p>
              </div>
            ))}
          </div>
          <Review t={t}>{a.valuesPending}</Review>
        </Section>
      )}

      {SAMPLE && (
        <Section>
          <Heading title={a.leadershipTitle} />
          <Proposed t={t} />
          <p className="max-w-2xl text-lg text-muted">{a.leadershipBody}</p>
          <Review t={t}>{a.leadershipPending}</Review>
        </Section>
      )}

      <Section tone="paper">
        <Heading title={a.structureTitle} />
        <div className="mx-auto max-w-4xl text-center">
          <p className="inline-block bg-navy px-8 py-4 font-bold text-white">{t.common.legalName}</p>
          <div className="mx-auto h-8 w-px bg-navy/40" />
          <ul className="grid gap-4 border-navy/40 sm:grid-cols-3 sm:border-t sm:pt-8">
            {divisionKeys.map((k) => (
              <li key={k}>
                <Link href={href(locale, divisionPath[k])} className={`block h-full border-t-4 bg-white px-4 py-6 font-bold text-navy hover:shadow-lg ${accent[k].border}`}>
                  {t.divisions[k].name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <Review t={t}>{a.structurePending}</Review>
      </Section>

      <CtaBand locale={locale} t={t} />
    </>
  );
}
