import type { ReactNode } from "react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Heading, PageHero, Review, Section } from "@/components/ui";
import { getPage, pageMetadata, type LocaleParams } from "@/content";
import { SAMPLE, site } from "@/content/site";

export async function generateMetadata(props: LocaleParams) {
  const { locale, t } = await getPage(props);
  return pageMetadata(locale, "contact", t.contact.metaTitle, t.contact.metaDescription);
}

const link = "font-semibold text-navy hover:underline";
const ltr = (value: string) => <bdi dir="ltr">{value}</bdi>;

export default async function Contact(props: LocaleParams) {
  const { locale, t } = await getPage(props);
  const c = t.contact;

  const details: [string, ReactNode][] = [
    [c.phone, <a key="p" href={site.phone.href} className={link}>{ltr(site.phone.display)}</a>],
    [c.whatsapp, <a key="w" href={site.whatsapp.href} className={link} target="_blank" rel="noopener noreferrer">{ltr(site.whatsapp.display)}</a>],
    [c.email, <a key="e" href={`mailto:${site.email}`} className={`${link} break-all`}>{ltr(site.email)}</a>],
    [c.fax, ltr(site.fax)],
    [c.address, c.addressValue],
  ];

  return (
    <>
      <PageHero title={c.title} intro={c.intro} crumb={{ locale, home: t.common.home }} />

      <Section tone="paper">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <Heading title={c.detailsTitle} />
            <dl className="-mt-4 divide-y divide-line border-y border-line">
              {details.map(([label, value]) => (
                <div key={label} className="py-4">
                  <dt className="text-sm text-muted">{label}</dt>
                  <dd className="mt-1">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 border border-line bg-white p-8 text-center">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="mx-auto size-10 text-navy" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M12 21s-7-6.2-7-12a7 7 0 0114 0c0 5.8-7 12-7 12z" />
                <circle cx="12" cy="9" r="2.5" />
              </svg>
              <h3 className="mt-3 font-bold">{c.mapTitle}</h3>
              <p className="text-muted">{c.mapBody}</p>
              {SAMPLE && <p className="mt-3 border-t border-line pt-3 text-sm text-muted">{c.mapPending}</p>}
            </div>
            <Review t={t}>{c.detailsPending}</Review>
          </div>
          <div className="self-start bg-white p-6 shadow-sm sm:p-10" data-reveal="">
            <h2 className="mb-6 text-2xl font-bold">{c.formTitle}</h2>
            <EnquiryForm locale={locale} t={c.form} divisions={t.divisions} />
          </div>
        </div>
      </Section>
    </>
  );
}
