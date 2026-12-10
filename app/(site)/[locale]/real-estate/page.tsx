import { Button, CheckList, CtaBand, Heading, PageHero, Photo, Proposed, Review, Section, TextLink, delay } from "@/components/ui";
import { getPage, href, pageMetadata, type LocaleParams } from "@/content";
import { SAMPLE } from "@/content/site";

export async function generateMetadata(props: LocaleParams) {
  const { locale, t } = await getPage(props);
  return pageMetadata(locale, "real-estate", t.re.metaTitle, t.re.metaDescription);
}

export default async function RealEstate(props: LocaleParams) {
  const { locale, t } = await getPage(props);
  const p = t.re;

  return (
    <>
      <PageHero title={p.title} intro={p.intro} image="re-2.webp" note={t.common.illustrative} stripe="bg-gold" crumb={{ locale, home: t.common.home }} />

      <Section>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">{p.overviewTitle}</h2>
          <div className="mt-6 space-y-4 text-lg text-muted">
            {p.overview.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>
        <Photo src="re-4.webp" alt="" note={t.common.illustrative} className="mt-12 aspect-[4/3] sm:aspect-[21/9]" />
      </Section>

      <Section tone="paper">
        <Heading title={p.servicesTitle} />
        <div className="grid gap-6 md:grid-cols-2">
          {p.services.map((s) => (
            <article data-reveal="" key={s.title} className="border-s-4 border-gold bg-white p-8">
              <h3 className="text-2xl font-bold">{s.title}</h3>
              <p className="mt-3 text-muted">{s.body}</p>
            </article>
          ))}
        </div>
        <Review t={t}>{p.servicesPending}</Review>
      </Section>

      <Section>
        <Heading title={p.approachTitle} />
        <ul className="divide-y divide-line border-y border-line">
          {p.approach.map((item) => (
            <li key={item.title} className="grid gap-2 py-6 md:grid-cols-[1fr_2fr]">
              <h3 className="text-xl font-bold">{item.title}</h3>
              <p className="text-muted">{item.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      {SAMPLE && (
        <Section tone="paper">
          <Heading title={p.processTitle} />
          <Proposed t={t} />
          <ol className="grid gap-6 md:grid-cols-3">
            {p.process.map((step, i) => (
              <li key={step.title} className="border-t-4 border-gold bg-white p-8" data-reveal="" style={delay(i * 0.1)}>
                <span className="text-3xl font-extrabold text-navy/30">{i + 1}</span>
                <h3 className="mt-2 text-xl font-bold">{step.title}</h3>
                <p className="mt-2 text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </Section>
      )}

      <Section>
        <div className="max-w-3xl" data-reveal="">
          <Heading title={p.experienceTitle} />
          <p className="-mt-3 mb-6 text-lg text-muted">{t.projects.areas.re}</p>
          <TextLink to={href(locale, "projects")}>{t.nav.projects}</TextLink>
          <Review t={t}>{p.refsPending}</Review>
        </div>
      </Section>

      <Section tone="paper">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <Heading title={p.briefTitle} />
            <p className="-mt-5 mb-6 text-muted">{p.briefIntro}</p>
            <CheckList items={p.brief} />
            <div className="mt-8">
              <Button to={`${href(locale, "contact")}?division=re`}>{p.cta}</Button>
            </div>
          </div>
          <Photo src="re-1.webp" alt="" note={t.common.illustrative} className="aspect-[4/3]" />
        </div>
      </Section>

      <CtaBand locale={locale} t={t} />
    </>
  );
}
