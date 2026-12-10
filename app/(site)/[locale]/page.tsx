import { Hero } from "@/components/Hero";
import { accent, CheckList, CtaBand, Heading, Photo, Proposed, Review, Section, TextLink, delay } from "@/components/ui";
import { divisionKeys, divisionPath, getPage, href, pageMetadata, type LocaleParams } from "@/content";
import { SAMPLE, site } from "@/content/site";

export async function generateMetadata(props: LocaleParams) {
  const { locale, t } = await getPage(props);
  return pageMetadata(locale, "", t.home.metaTitle, t.home.metaDescription);
}

const proofImages = { fm: "fm-2.webp", re: "re-1.webp", fb: "fb-7.webp" };
const cardImages = { fm: "fm-cover.webp", re: "re-2.webp", fb: "fb-cover.webp" };

export default async function Home(props: LocaleParams) {
  const { locale, t } = await getPage(props);
  const h = t.home;

  return (
    <>
      <Hero locale={locale} home={h} divisions={t.divisions} common={t.common} />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <Heading eyebrow={h.aboutEyebrow} title={h.aboutTitle} />
            <div className="-mt-3 max-w-2xl space-y-4 text-lg text-muted">
              {h.aboutBody.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="mt-8">
              <TextLink to={href(locale, "about")}>{h.aboutLink}</TextLink>
            </p>
          </div>
          <div className="border-s-4 border-gold bg-offwhite px-8 py-12 text-center" data-reveal="" style={delay(0.15)}>
            <p className="text-7xl font-extrabold tracking-tighter text-navy sm:text-8xl">{site.established}</p>
            <p className="mt-2 font-semibold text-navy">{h.sinceLabel}</p>
          </div>
        </div>
      </Section>

      <Section tone="paper" id="divisions">
        <Heading eyebrow={h.divisionsEyebrow} title={h.divisionsTitle} />
        <div className="space-y-6">
          {divisionKeys.map((k, i) => (
            <article key={k} data-reveal="" className="group grid bg-white lg:grid-cols-2">
              <Photo src={cardImages[k]} alt="" note={k === "fb" ? undefined : t.common.illustrative} imgClassName="transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]" className={`min-h-64 lg:min-h-96 ${i % 2 ? "lg:order-last" : ""}`} />
              <div className={`border-t-4 p-8 sm:p-12 ${accent[k].border}`}>
                <h3 className="text-2xl font-bold sm:text-3xl">{t.divisions[k].name}</h3>
                <p className="mt-4 text-muted">{t.divisions[k].summary}</p>
                <div className="my-6">
                  <CheckList items={t.divisions[k].points} />
                </div>
                <TextLink to={href(locale, divisionPath[k])} color={accent[k].text}>{t.divisions[k].cta}</TextLink>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <Heading eyebrow={h.expertiseEyebrow} title={h.expertiseTitle} />
        <div className="grid gap-10 md:grid-cols-3">
          {divisionKeys.map((k, i) => (
            <div key={k} data-reveal="" style={delay(i * 0.1)} className={`border-t-2 pt-6 ${accent[k].border}`}>
              <h3 className="mb-5 text-xl font-bold">{t.divisions[k].name}</h3>
              <ul className="divide-y divide-line">
                {h.expertise[k].map((item) => (
                  <li key={item} className="py-3 text-muted">{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* 6. Experience and proof */}
      <Section tone="paper">
        <Heading eyebrow={h.proofEyebrow} title={h.proofTitle} />
        <p className="-mt-6 mb-10 max-w-2xl text-lg text-muted">{h.proofBody}</p>
        <div className="grid gap-6 md:grid-cols-3">
          {divisionKeys.map((k, i) => (
            <article key={k} className="group flex flex-col bg-white" data-reveal="" style={delay(i * 0.1)}>
              <Photo src={proofImages[k]} alt="" note={k === "fb" ? undefined : t.common.illustrative} className="aspect-[3/2]" imgClassName="transition-transform duration-700 ease-out-soft group-hover:scale-105" />
              <div className="flex grow flex-col border-t-4 border-gold p-6">
                <h3 className="text-lg font-bold">{t.divisions[k].name}</h3>
                <p className="mb-4 mt-2 grow text-muted">{t.projects.areas[k]}</p>
                <TextLink to={`${href(locale, "contact")}?division=${k}`}>{t.projects.ask}</TextLink>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-8">
          <TextLink to={href(locale, "projects")}>{h.proofLink}</TextLink>
        </p>
        <Review t={t}>{h.proofPending}</Review>
      </Section>

      {/* 7. Why Al Danube */}
      <Section>
        <Heading eyebrow={h.whyEyebrow} title={h.whyTitle} />
        <div className="grid gap-6 md:grid-cols-3">
          {h.why.map((item, i) => (
            <div key={item.title} className="border-t-4 border-gold bg-offwhite p-8" data-reveal="" style={delay(i * 0.1)}>
              <h3 className="text-xl font-bold">{item.title}</h3>
              <p className="mt-3 text-muted">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 8. Vision, mission and values */}
      <Section tone="paper">
        <Heading eyebrow={t.statements.eyebrow} title={t.statements.title} />
        <div className="grid gap-6 md:grid-cols-2" data-reveal="">
          {[
            [t.statements.visionLabel, t.statements.vision],
            [t.statements.missionLabel, t.statements.mission],
          ].map(([label, text]) => (
            <figure key={label} className="border-s-4 border-gold bg-white p-8">
              <figcaption className="mb-3 font-bold text-navy">{label}</figcaption>
              <p className="text-xl font-medium text-navy sm:text-2xl">{text}</p>
            </figure>
          ))}
        </div>
        {SAMPLE && (
          <div className="mt-14" data-reveal="">
            <h3 className="mb-3 text-2xl font-bold">{t.about.valuesTitle}</h3>
            <Proposed t={t} />
            <dl className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
              {t.about.values.map((v) => (
                <div key={v.title} className="border-t border-navy/20 py-5">
                  <dt className="font-bold text-navy">{v.title}</dt>
                  <dd className="mt-1 text-muted">{v.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </Section>

      <CtaBand locale={locale} t={t} />
    </>
  );
}
