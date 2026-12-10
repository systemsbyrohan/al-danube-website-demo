import { LegalPage } from "@/components/LegalPage";
import { getPage, pageMetadata, type LocaleParams } from "@/content";

export async function generateMetadata(props: LocaleParams) {
  const { locale, t } = await getPage(props);
  return pageMetadata(locale, "terms", t.legal.terms.title);
}

export default async function Terms(props: LocaleParams) {
  const { t } = await getPage(props);
  return <LegalPage t={t} page={t.legal.terms} />;
}
