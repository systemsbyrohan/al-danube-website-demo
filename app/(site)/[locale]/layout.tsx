import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Motion } from "@/components/Motion";
import { getPage, locales, type LocaleParams } from "@/content";
import { INDEXABLE, site } from "@/content/site";
import { fontVariables } from "../../fonts";
import "../../globals.css";

export const dynamicParams = false;
export const generateStaticParams = () => locales.map((locale) => ({ locale }));
export const viewport: Viewport = { themeColor: "#14283b" };

export async function generateMetadata(props: LocaleParams): Promise<Metadata> {
  const { t } = await getPage(props);
  return {
    metadataBase: new URL(site.url),
    title: { default: t.common.brand, template: `%s | ${t.common.brand}` },
    robots: INDEXABLE ? undefined : { index: false, follow: false },
  };
}

export default async function RootLayout({ children, params }: LocaleParams & { children: ReactNode }) {
  const { locale, t } = await getPage({ params });
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} className={fontVariables} data-scroll-behavior="smooth">
      <body className="font-sans antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-[60] focus:bg-navy focus:px-4 focus:py-2 focus:text-white">
          {t.common.skip}
        </a>
        <Header locale={locale} common={t.common} nav={t.nav} divisions={t.divisions} />
        <main id="main">{children}</main>
        <Footer locale={locale} t={t} />
        <Motion />
      </body>
    </html>
  );
}
