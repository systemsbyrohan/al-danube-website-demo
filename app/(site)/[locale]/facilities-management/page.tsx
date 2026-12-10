import { Button, CheckList, CtaBand, Heading, PageHero, Photo, Review, Section, TextLink } from "@/components/ui";
import { getPage, href, pageMetadata, type LocaleParams } from "@/content";

export async function generateMetadata(props: LocaleParams) {
  const { locale, t } = await getPage(props);
  return pageMetadata(locale, "facilities-management", t.fm.metaTitle, t.fm.metaDescription);
}

export default async function FacilitiesManagement(props: LocaleParams) {
  const { locale, t } = await getPage(props);
  const p = t.fm;

  return (
    <>
      <PageHero title={p.title} intro={p.intro} image="fm-cover.webp" note={t.common.illustrative} crumb={{ locale, home: t.common.home }} />

      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <Heading title={p.overviewTitle} />
            <div className="-mt-3 space-y-4 text-lg text-muted">
              {p.overview.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
            <div className="mt-8">
              <Button to={`${href(locale, "contact")}?division=fm`}>{p.cta}</Button>
            </div>
          </div>
          <Photo src="fm-3.webp" alt="" note={t.common.illustrative} className="aspect-[4/3]" />
        </div>
      </Section>

      <Section tone="paper">
        <Heading title={p.servicesTitle} />
        <nav aria-label={p.servicesTitle} className="-mt-4 mb-8">
          <ul className="flex flex-wrap gap-2">
            {p.services.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="block rounded-full border border-navy/30 bg-white px-4 py-2 text-sm font-semibold text-navy hover:bg-navy hover:text-white">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="grid gap-6 md:grid-cols-2">
          {p.services.map((s) => (
            <article data-reveal="" key={s.id} id={s.id} className="border-t-4 border-gold bg-white p-8">
              <h3 className="text-2xl font-bold">{s.title}</h3>
              <p className="mb-6 mt-2 text-muted">{s.body}</p>
              <CheckList items={s.items} />
            </article>
          ))}
        </div>
        <Review t={t}>{p.servicesPending}</Review>
      </Section>

      <Section tone="navy">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-bold sm:text-4xl">{p.amcTitle}</h2>
          <p className="mt-5 text-lg text-white/85">{p.amcBody}</p>
          <Review t={t}>{p.amcPending}</Review>
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div data-reveal="">
            <Heading title={p.experienceTitle} />
            <p className="-mt-3 mb-6 text-lg text-muted">{t.projects.areas.fm}</p>
            <TextLink to={href(locale, "projects")}>{t.nav.projects}</TextLink>
            <Review t={t}>{p.refsPending}</Review>
          </div>
          <div className="grid grid-cols-2 gap-4" data-reveal="">
            <Photo src="fm-1.webp" alt="" note={t.common.illustrative} className="aspect-square" />
            <Photo src="fm-2.webp" alt="" note={t.common.illustrative} className="aspect-square" />
          </div>
        </div>
      </Section>

      <Section tone="paper">
        <div className="grid gap-12 lg:grid-cols-2" data-reveal="">
          <div>
            <Heading title={p.briefTitle} />
            <p className="-mt-5 text-muted">{p.briefIntro}</p>
            <div className="mt-8">
              <Button to={`${href(locale, "contact")}?division=fm`}>{p.cta}</Button>
            </div>
          </div>
          <div className="self-end bg-white p-8">
            <CheckList items={p.brief} />
          </div>
        </div>
      </Section>

      <CtaBand locale={locale} t={t} />
    </>
  );
}
