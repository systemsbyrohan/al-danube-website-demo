import { Button, Section } from "@/components/ui";
import { getPage, href, type LocaleParams } from "@/content";

export async function generateMetadata(props: LocaleParams) {
  const { t } = await getPage(props);
  return { title: t.thankYou.title, robots: { index: false } };
}

export default async function ThankYou(props: LocaleParams) {
  const { locale, t } = await getPage(props);
  return (
    <Section>
      <div className="mx-auto max-w-xl pb-12 pt-24 text-center" role="status">
        <h1 className="text-[2.45rem] leading-tight tracking-[-0.02em]">{t.thankYou.title}</h1>
        <p className="mb-8 mt-4 text-lg text-muted">{t.thankYou.body}</p>
        <Button to={href(locale)}>{t.thankYou.back}</Button>
      </div>
    </Section>
  );
}
