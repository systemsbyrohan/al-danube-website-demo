import { CtaBand, Heading, PageHero, Photo, Proposed, Section, TextLink, delay } from "@/components/ui";
import { divisionKeys, getPage, href, pageMetadata, type LocaleParams } from "@/content";
import { SAMPLE } from "@/content/site";

const images = { fm: "fm-3.webp", re: "re-2.webp", fb: "fb-cover.webp" };

export async function generateMetadata(props: LocaleParams) {
  const { locale, t } = await getPage(props);
  return pageMetadata(locale, "projects", t.projects.metaTitle, t.projects.metaDescription);
}

export default async function Projects(props: LocaleParams) {
  const { locale, t } = await getPage(props);
  const p = t.projects;

  return (
    <>
      <PageHero title={p.title} intro={p.intro} crumb={{ locale, home: t.common.home }} />

      <Section>
        <Heading title={p.portfolioTitle} />
        <p className="-mt-3 max-w-3xl text-lg text-muted">{p.portfolio}</p>
      </Section>

      {divisionKeys.map((k, i) => (
        <Section key={k} tone={i % 2 ? "white" : "paper"}>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div className={i % 2 ? "lg:order-last" : ""} data-reveal="">
              <Photo src={images[k]} alt="" note={k === "fb" ? undefined : t.common.illustrative} className="aspect-[3/2]" />
            </div>
            <div data-reveal="" style={delay(0.12)}>
              <Heading title={t.divisions[k].name} />
              <p className="-mt-3 mb-6 text-lg text-muted">{p.areas[k]}</p>
              <TextLink to={`${href(locale, "contact")}?division=${k}`}>{p.ask}</TextLink>
            </div>
          </div>
        </Section>
      ))}

      {SAMPLE && (
        <Section tone="paper">
          <Heading title={p.clientsTitle} />
          <Proposed t={t} />
          <p className="max-w-2xl text-lg text-muted">{p.clientsBody}</p>
        </Section>
      )}

      {SAMPLE && (
        <Section>
          <Heading title={p.caseTitle} />
          <Proposed t={t} />
          <p className="mb-8 max-w-2xl text-muted">{p.casePending}</p>
          <ul className="grid max-w-4xl gap-px bg-line sm:grid-cols-2" data-reveal="">
            {p.caseFields.map((f) => (
              <li key={f} className="bg-offwhite px-5 py-4 font-semibold text-navy sm:last:odd:col-span-2">{f}</li>
            ))}
          </ul>
        </Section>
      )}

      <CtaBand locale={locale} t={t} />
    </>
  );
}
