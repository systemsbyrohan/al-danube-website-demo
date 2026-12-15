import Image from "next/image";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Enquiry from "@/components/Enquiry";
import Footer from "@/components/Footer";
import { getDictionary, getExtra, hasLocale } from "@/content";
import { pageMeta } from "@/lib/meta";

export async function generateMetadata({ params }: PageProps<"/[lang]/projects">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const p = getExtra(lang).projects;
  return pageMeta(lang, "projects", p.title, p.intro);
}

export default async function ProjectsPage({ params }: PageProps<"/[lang]/projects">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const p = getExtra(lang).projects;

  return (
    <main>
      <PageHero lang={lang} dict={dict} image="/images/fm-team.jpg" word={p.word} title={p.title} intro={p.intro} crumb={p.crumb} />

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <p className="max-w-4xl text-2xl font-medium leading-snug tracking-tight text-ink md:text-[2.15rem] md:leading-[1.25]">
          {p.lead}
          <span className="text-muted/70">{p.rest}</span>
        </p>

        <div className="mt-16 space-y-3">
          {p.items.map((it, i) => (
            <article key={it.title} className="grid overflow-hidden rounded-3xl bg-white md:grid-cols-[1fr_1.1fr]">
              <div className={`relative min-h-[260px] ${i % 2 ? "md:order-2" : ""}`}>
                <Image src={it.image} alt="" fill sizes="(min-width:768px) 45vw, 100vw" className="object-cover" />
              </div>
              <div className="flex flex-col p-7 md:p-10">
                <p className="text-sm font-medium tabular-nums text-brand">0{i + 1}</p>
                <h2 className="mt-3 text-3xl font-medium tracking-tight text-ink">{it.title}</h2>
                {it.client && <p className="mt-1 text-muted">{it.client}</p>}
                <dl className="mt-8 divide-y divide-ink/10 border-y border-ink/10 text-sm">
                  {[
                    [p.labels.division, it.division],
                    [p.labels.location, it.location],
                    [p.labels.scope, it.scope],
                    [p.labels.role, it.role],
                  ].map(([k, v]) => (
                    <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-4 py-3">
                      <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">{k}</dt>
                      <dd className="text-ink">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-3 rounded-3xl border border-dashed border-ink/20 p-8 text-center md:p-10">
          <h2 className="text-xl font-medium text-ink">{p.pendingTitle}</h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-muted">{p.pendingBody}</p>
        </div>
      </section>

      <Enquiry dict={dict} image="/images/re-villa2.jpg" />
      <Footer lang={lang} dict={dict} />
    </main>
  );
}
