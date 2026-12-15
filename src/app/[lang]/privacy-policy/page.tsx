import { notFound } from "next/navigation";
import LegalPage from "@/components/LegalPage";
import { getDictionary, getExtra, hasLocale } from "@/content";
import { pageMeta } from "@/lib/meta";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy-policy">) {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const doc = getExtra(lang).legal.privacy;
  return pageMeta(lang, "privacy-policy", doc.title, doc.sections[0].p);
}

export default async function PrivacyPage({ params }: PageProps<"/[lang]/privacy-policy">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const extra = getExtra(lang);
  return <LegalPage lang={lang} dict={getDictionary(lang)} extra={extra} doc={extra.legal.privacy} />;
}
