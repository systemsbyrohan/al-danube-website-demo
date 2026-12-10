import { Button, CtaBand, Heading, PageHero, Photo, Review, Section, delay } from "@/components/ui";
import { getPage, href, pageMetadata, type LocaleParams } from "@/content";

export async function generateMetadata(props: LocaleParams) {
  const { locale, t } = await getPage(props);
  return pageMetadata(locale, "food-beverage", t.fb.metaTitle, t.fb.metaDescription);
}

const gallery = ["fb-1.webp", "fb-3.webp", "fb-4.webp", "fb-5.webp", "fb-6.webp", "fb-7.webp"];

export default async function FoodBeverage(props: LocaleParams) {
  const { locale, t } = await getPage(props);
  const p = t.fb;

  return (
    <>
      <PageHero title={p.title} intro={p.intro} image="fb-cover.webp" imagePosition="object-bottom" stripe="bg-gold" crumb={{ locale, home: t.common.home }} />

      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <Heading title={p.overviewTitle} color="text-navy" />
            <div className="-mt-3 space-y-4 text-lg text-muted">
              {p.overview.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
            <Review t={t}>{p.relationshipPending}</Review>
          </div>
          <Photo src="fb-6.webp" alt={p.galleryAlt[4]} className="aspect-[4/3] rounded-2xl" />
        </div>
      </Section>

      <section className="bg-navy py-16 text-white sm:py-24 on-dark">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="mb-10 text-3xl font-bold sm:text-4xl">{p.cuisineTitle}</h2>
          <div className="grid gap-8 md:grid-cols-3">
            {p.cuisine.map((c) => (
              <div key={c.title} className="border-t border-gold/60 pt-6">
                <h3 className="text-2xl font-bold !text-gold">{c.title}</h3>
                <p className="mt-3 text-white/80">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Section tone="paper">
        <Heading title={p.galleryTitle} color="text-navy" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((src, i) => (
            <div key={src} className="group" data-reveal="" style={delay((i % 3) * 0.1)}>
              <Photo src={src} alt={p.galleryAlt[i]} imgClassName={`transition-transform duration-700 ease-out-soft group-hover:scale-105 ${src === "fb-1.webp" ? "object-top" : ""}`} className="aspect-[4/3] rounded-xl" />
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <Heading title={p.locationsTitle} color="text-navy" />
        <ul className="grid gap-6 md:grid-cols-2">
          {p.locations.map((l) => (
            <li key={l.title} className="border-s-4 border-gold bg-offwhite p-8">
              <h3 className="text-xl font-bold">{l.title}</h3>
              <p className="mt-2 text-muted">{p.locationNote}</p>
            </li>
          ))}
        </ul>
        <Review t={t}>{p.locationsPending}</Review>
        <div className="mt-8">
          <Button to={`${href(locale, "contact")}?division=fb`}>{p.cta}</Button>
        </div>
      </Section>

      <CtaBand locale={locale} t={t} />
    </>
  );
}
