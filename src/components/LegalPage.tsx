import PageHero from "./PageHero";
import Footer from "./Footer";
import type { Dict, Extra, Locale } from "@/content";

type Doc = Extra["legal"]["privacy"];

export default function LegalPage({ lang, dict, extra, doc }: { lang: Locale; dict: Dict; extra: Extra; doc: Doc }) {
  return (
    <main>
      <PageHero
        lang={lang}
        dict={dict}
        image="/images/building.jpg"
        word={doc.title}
        title={doc.title}
        intro={extra.legal.updated}
        crumb={doc.title}
        compact
      />
      <section className="mx-auto max-w-3xl px-5 py-20 md:px-8 md:py-24">
        <p className="rounded-2xl border border-dashed border-ink/20 px-5 py-4 text-sm text-muted">{extra.legal.draft}</p>
        <div className="mt-12 divide-y divide-ink/10 border-y border-ink/10">
          {doc.sections.map((s, i) => (
            <div key={s.h} className="grid gap-3 py-8 md:grid-cols-[3rem_1fr]">
              <span className="text-sm font-medium tabular-nums text-brand">0{i + 1}</span>
              <div>
                <h2 className="text-xl font-medium text-ink">{s.h}</h2>
                <p className="mt-2 leading-relaxed text-muted">{s.p}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <Footer lang={lang} dict={dict} />
    </main>
  );
}
