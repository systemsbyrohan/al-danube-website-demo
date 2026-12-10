import { LegalPage } from "@/components/LegalPage";
import { getPage, pageMetadata, type LocaleParams } from "@/content";

export async function generateMetadata(props: LocaleParams) {
  const { locale, t } = await getPage(props);
  return pageMetadata(locale, "privacy-policy", t.legal.privacy.title);
}

export default async function Privacy(props: LocaleParams) {
  const { t } = await getPage(props);
  return <LegalPage t={t} page={t.legal.privacy} />;
}
