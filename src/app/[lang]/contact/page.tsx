import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Enquiry from "@/components/Enquiry";
import Footer from "@/components/Footer";
import Icon from "@/components/Icon";
import { Pill } from "@/components/ui";
import { getDictionary, getExtra, hasLocale } from "@/content";
import { pageMeta } from "@/lib/meta";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const c = getExtra(lang).contact;
  return pageMeta(lang, "contact", c.title, c.intro);
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const c = getExtra(lang).contact;

  return (
    <main>
      <PageHero
        lang={lang}
        dict={dict}
        image="/images/hero.jpg"
        word={c.word}
        title={c.title}
        intro={c.intro}
        crumb={c.crumb}
        cta={{ label: dict.enquiry.form.submit, href: "#contact" }}
        compact
      />

      <Enquiry dict={dict} image="/images/city.jpg" />

      <section className="mx-auto max-w-7xl px-5 pb-20 md:px-8 md:pb-28">
        <Pill>{c.routesPill}</Pill>
        <h2 className="mt-6 text-4xl font-medium tracking-tight text-ink md:text-5xl">{c.routesTitle}</h2>
        <div className="mt-10 grid gap-3 md:grid-cols-3">
          {dict.divisions.items.map((d) => (
            <Link key={d.slug} href={`/${lang}/${d.slug}#contact`} className="group overflow-hidden rounded-3xl bg-white">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={d.image}
                  alt=""
                  fill
                  sizes="(min-width:768px) 30vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-wrap items-end justify-between gap-4 p-6">
                <div>
                  <p className="text-xl font-medium text-ink">{d.name}</p>
                  <p className="mt-1 text-sm text-muted">{d.short}</p>
                </div>
                <span className="flex items-center gap-1.5 text-sm font-semibold text-brand">
                  {c.routeCta}
                  <Icon name="arrowSide" className="h-4 w-4 rtl:-scale-x-100" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer lang={lang} dict={dict} />
    </main>
  );
}
