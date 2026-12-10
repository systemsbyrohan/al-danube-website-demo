import type { Dictionary } from "@/content";
import { Review, Section } from "./ui";

export function LegalPage({ t, page }: { t: Dictionary; page: Dictionary["legal"]["privacy"] }) {
  return (
    <Section>
      <div className="mx-auto max-w-3xl pt-16">
        <h1 className="text-[2.45rem] leading-tight tracking-[-0.02em]">{page.title}</h1>
        <Review t={t}>{t.legal.draft}</Review>
        {page.sections.map((s) => (
          <div key={s.h} className="mt-10">
            <h2 className="text-xl">{s.h}</h2>
            <p className="mt-3 text-muted">{s.p}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
